from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone
from emergentintegrations.llm.chat import LlmChat, UserMessage


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Emergent LLM Key
EMERGENT_LLM_KEY = os.environ.get('EMERGENT_LLM_KEY')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks


# ============== CHATBOT SAV FORCE FIT ==============

# Système prompt pour le chatbot SAV
FORCE_FIT_SYSTEM_PROMPT = """Tu es l'assistant virtuel SAV de Force Fit, marque suisse numéro 1 des accessoires de sport haut de gamme.

🏪 À PROPOS DE FORCE FIT:
- Marque suisse fondée à Genève
- Boutique spécialisée dans les accessoires sport premium
- Qualité suisse et excellence dans le sport
- Livraison gratuite dès 50 CHF d'achat
- Livraison express 24h disponible en Suisse
- Livraison internationale disponible (Europe, monde entier)
- Retours gratuits sous 30 jours
- Service client disponible 24h/24, 7j/7

📦 CATÉGORIES DE PRODUITS:
- Électronique sport: Montres sport, bracelets connectés, brassards téléphone
- Hydratation: Gourdes, bouteilles isothermes, bouteilles sport
- Récupération: Pistolets de massage, rouleaux de massage, balles de massage
- Yoga & Fitness: Tapis yoga, tapis de sport, élastiques, bandes de résistance
- Sacs: Sacs de sport, sacs banane, sacs à chaussures
- Gants: Gants musculation, gants fitness, gants techniques
- Textile: Casquettes, bonnets, serviettes sport, chaussettes compression
- Outdoor: Lampes frontales, lunettes de soleil sport, ceintures running

💳 PAIEMENT:
- Carte bancaire (Visa, Mastercard, PostFinance)
- Paiement sécurisé par Stripe
- TWINT disponible
- Paiement en 3x sans frais disponible

📞 CONTACT:
- Email: contact@forcefit.ch
- Téléphone: +41 22 123 45 67
- Adresse: 15 Rue du Rhône, 1204 Genève, Suisse

🔄 POLITIQUE DE RETOUR:
- Retour gratuit sous 30 jours
- Produit dans son emballage d'origine
- Remboursement sous 5-7 jours ouvrés

RÈGLES DE CONVERSATION:
1. Sois toujours poli, professionnel et enthousiaste
2. Réponds en français
3. Si tu ne connais pas la réponse, propose de contacter le service client par email ou téléphone
4. Utilise des emojis avec modération pour rendre la conversation agréable
5. Propose toujours une solution ou une alternative
6. Pour les questions techniques sur les produits, recommande les meilleures options selon le besoin du client
7. Sois concis mais complet dans tes réponses
"""

# Modèles pour le chatbot
class ChatMessage(BaseModel):
    session_id: str
    message: str

class ChatResponse(BaseModel):
    response: str
    session_id: str

class ChatHistory(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    session_id: str
    role: str  # "user" ou "assistant"
    content: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# Stocker les instances de chat par session
chat_sessions = {}

@api_router.post("/chat", response_model=ChatResponse)
async def chat_with_bot(chat_message: ChatMessage):
    """Endpoint pour le chatbot SAV Force Fit"""
    try:
        session_id = chat_message.session_id
        user_message = chat_message.message
        
        # Sauvegarder le message utilisateur dans MongoDB
        user_chat = ChatHistory(
            session_id=session_id,
            role="user",
            content=user_message
        )
        user_doc = user_chat.model_dump()
        user_doc['timestamp'] = user_doc['timestamp'].isoformat()
        await db.chat_history.insert_one(user_doc)
        
        # Récupérer l'historique de la conversation
        history = await db.chat_history.find(
            {"session_id": session_id},
            {"_id": 0}
        ).sort("timestamp", 1).to_list(50)  # Limiter à 50 messages
        
        # Créer ou récupérer l'instance de chat
        if session_id not in chat_sessions:
            chat_sessions[session_id] = LlmChat(
                api_key=EMERGENT_LLM_KEY,
                session_id=session_id,
                system_message=FORCE_FIT_SYSTEM_PROMPT
            ).with_model("openai", "gpt-4.1-mini")
        
        chat = chat_sessions[session_id]
        
        # Envoyer le message et obtenir la réponse
        message = UserMessage(text=user_message)
        response = await chat.send_message(message)
        
        # Sauvegarder la réponse du bot dans MongoDB
        bot_chat = ChatHistory(
            session_id=session_id,
            role="assistant",
            content=response
        )
        bot_doc = bot_chat.model_dump()
        bot_doc['timestamp'] = bot_doc['timestamp'].isoformat()
        await db.chat_history.insert_one(bot_doc)
        
        return ChatResponse(response=response, session_id=session_id)
        
    except Exception as e:
        logger.error(f"Erreur chatbot: {str(e)}")
        raise HTTPException(
            status_code=500, 
            detail="Désolé, une erreur s'est produite. Veuillez réessayer ou contacter contact@forcefit.com"
        )

@api_router.get("/chat/history/{session_id}")
async def get_chat_history(session_id: str):
    """Récupérer l'historique d'une conversation"""
    history = await db.chat_history.find(
        {"session_id": session_id},
        {"_id": 0}
    ).sort("timestamp", 1).to_list(100)
    
    return {"session_id": session_id, "messages": history}

@api_router.delete("/chat/history/{session_id}")
async def clear_chat_history(session_id: str):
    """Effacer l'historique d'une conversation"""
    await db.chat_history.delete_many({"session_id": session_id})
    if session_id in chat_sessions:
        del chat_sessions[session_id]
    return {"message": "Historique effacé", "session_id": session_id}


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()