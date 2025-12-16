import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Trash2, Bot, User } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState('');
  const messagesEndRef = useRef(null);

  // Générer ou récupérer l'ID de session
  useEffect(() => {
    let storedSessionId = localStorage.getItem('forceFitChatSession');
    if (!storedSessionId) {
      storedSessionId = `chat_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem('forceFitChatSession', storedSessionId);
    }
    setSessionId(storedSessionId);
    
    // Charger l'historique
    loadChatHistory(storedSessionId);
  }, []);

  // Scroll automatique vers le bas
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const loadChatHistory = async (sid) => {
    try {
      const response = await axios.get(`${API}/chat/history/${sid}`);
      if (response.data.messages && response.data.messages.length > 0) {
        setMessages(response.data.messages.map(msg => ({
          role: msg.role,
          content: msg.content
        })));
      } else {
        // Message de bienvenue
        setMessages([{
          role: 'assistant',
          content: "Bonjour ! 👋 Je suis l'assistant virtuel Force Fit. Je suis disponible 24h/24 pour répondre à vos questions sur nos produits, commandes, livraisons et retours. Comment puis-je vous aider aujourd'hui ?"
        }]);
      }
    } catch (error) {
      // Message de bienvenue par défaut en cas d'erreur
      setMessages([{
        role: 'assistant',
        content: "Bonjour ! 👋 Je suis l'assistant virtuel Force Fit. Je suis disponible 24h/24 pour répondre à vos questions sur nos produits, commandes, livraisons et retours. Comment puis-je vous aider aujourd'hui ?"
      }]);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = inputMessage.trim();
    setInputMessage('');
    
    // Ajouter le message utilisateur immédiatement
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await axios.post(`${API}/chat`, {
        session_id: sessionId,
        message: userMessage
      });

      // Ajouter la réponse du bot
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: response.data.response 
      }]);
    } catch (error) {
      console.error('Erreur chat:', error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: "Désolé, je rencontre un problème technique. Vous pouvez nous contacter à contact@forcefit.com ou au +33 1 23 45 67 89. 📞"
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearHistory = async () => {
    try {
      await axios.delete(`${API}/chat/history/${sessionId}`);
      // Générer une nouvelle session
      const newSessionId = `chat_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem('forceFitChatSession', newSessionId);
      setSessionId(newSessionId);
      setMessages([{
        role: 'assistant',
        content: "Conversation réinitialisée ! 🔄 Comment puis-je vous aider ?"
      }]);
    } catch (error) {
      console.error('Erreur suppression:', error);
    }
  };

  const quickQuestions = [
    "Quels sont les délais de livraison ?",
    "Comment retourner un article ?",
    "Avez-vous des promotions ?",
    "Quel tapis yoga me conseillez-vous ?"
  ];

  return (
    <>
      {/* Bouton flottant pour ouvrir le chat */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-16 h-16 bg-[#39ff14] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-50 group"
          style={{ boxShadow: '0 0 30px rgba(57, 255, 20, 0.5)' }}
        >
          <MessageCircle size={28} className="text-black" />
          <span className="absolute -top-2 -right-2 w-6 h-6 bg-[#ff1493] rounded-full flex items-center justify-center text-white text-xs font-bold animate-pulse">
            24h
          </span>
        </button>
      )}

      {/* Fenêtre de chat */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-[380px] h-[550px] bg-[#0a0a0a] border border-[#39ff14]/40 rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden"
          style={{ boxShadow: '0 0 40px rgba(57, 255, 20, 0.2)' }}
        >
          {/* Header */}
          <div className="bg-[#39ff14] px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
                <Bot size={20} className="text-[#39ff14]" />
              </div>
              <div>
                <h3 className="text-black font-bold text-sm">Assistant Force Fit</h3>
                <p className="text-black/70 text-xs flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></span>
                  En ligne 24h/24
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={clearHistory}
                className="p-2 text-black/60 hover:text-black transition-colors"
                title="Nouvelle conversation"
              >
                <Trash2 size={18} />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-black/60 hover:text-black transition-colors"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  msg.role === 'user' 
                    ? 'bg-[#00bfff]/20' 
                    : 'bg-[#39ff14]/20'
                }`}>
                  {msg.role === 'user' 
                    ? <User size={16} className="text-[#00bfff]" />
                    : <Bot size={16} className="text-[#39ff14]" />
                  }
                </div>
                <div className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm ${
                  msg.role === 'user'
                    ? 'bg-[#00bfff] text-white rounded-br-none'
                    : 'bg-[#1a1a1a] text-gray-200 rounded-bl-none border border-[#39ff14]/20'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            
            {/* Loading indicator */}
            {isLoading && (
              <div className="flex gap-2">
                <div className="w-8 h-8 rounded-full bg-[#39ff14]/20 flex items-center justify-center">
                  <Bot size={16} className="text-[#39ff14]" />
                </div>
                <div className="bg-[#1a1a1a] px-4 py-3 rounded-2xl rounded-bl-none border border-[#39ff14]/20">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-[#39ff14] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-2 h-2 bg-[#39ff14] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-2 h-2 bg-[#39ff14] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions (seulement si peu de messages) */}
          {messages.length <= 2 && (
            <div className="px-4 pb-2">
              <p className="text-gray-500 text-xs mb-2">Questions fréquentes :</p>
              <div className="flex flex-wrap gap-2">
                {quickQuestions.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => setInputMessage(q)}
                    className="px-3 py-1 bg-[#1a1a1a] border border-[#39ff14]/30 rounded-full text-xs text-gray-400 hover:text-[#39ff14] hover:border-[#39ff14] transition-all"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <form onSubmit={sendMessage} className="p-4 border-t border-[#39ff14]/20">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Tapez votre message..."
                disabled={isLoading}
                className="flex-1 px-4 py-3 bg-[#1a1a1a] border border-[#39ff14]/30 rounded-full text-white text-sm outline-none focus:border-[#39ff14] transition-colors disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={isLoading || !inputMessage.trim()}
                className="w-12 h-12 bg-[#39ff14] rounded-full flex items-center justify-center text-black hover:bg-[#39ff14]/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={18} />
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
};

export default ChatBot;
