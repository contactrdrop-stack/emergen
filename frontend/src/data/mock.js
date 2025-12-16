// Force Fit - Mock Data avec tous les mots-clés et catégories

export const categories = [
  { id: 'accessoires', name: 'Accessoires sport', icon: '🎒' },
  { id: 'materiel', name: 'Matériel de sport', icon: '🏋️' },
  { id: 'hydratation', name: 'Hydratation', icon: '💧' },
  { id: 'sacs', name: 'Sacs de sport', icon: '👜' },
  { id: 'tapis', name: 'Tapis & Yoga', icon: '🧘' },
  { id: 'elastiques', name: 'Élastiques & Résistance', icon: '💪' },
  { id: 'gants', name: 'Gants de sport', icon: '🧤' },
  { id: 'recuperation', name: 'Récupération', icon: '🔄' },
  { id: 'textile', name: 'Textile sport', icon: '👕' },
  { id: 'electronique', name: 'Électronique sport', icon: '⌚' },
  { id: 'outdoor', name: 'Outdoor', icon: '🏔️' }
];

export const searchKeywords = [
  'accessoires sport', 'matériel de sport', 'gourde', 'gourdes', 'bouteille sport',
  'bouteille isotherme', 'serviette sport', 'sac de sport', 'sacs de sport',
  'sac à chaussures', 'ceinture running', 'brassard téléphone', 'tapis de sport',
  'tapis yoga', 'élastiques fitness', 'bandes de résistance', 'corde à sauter',
  'poids chevilles', 'poids poignets', 'sangles de tirage', 'ceinture de maintien',
  'gants de sport', 'mitaines sport', 'gants fitness', 'gants musculation',
  'gants techniques', 'rouleau de massage', 'balle de massage', 'pistolet de massage',
  'accessoires récupération', 'casquette sport', 'sac banane sport',
  'chaussettes de compression', 'bonnet sport', 'tour de cou sport',
  'lampe frontale', 'lunettes de soleil sport', 'montre sport', 'bracelet sport'
];

export const products = [
  // === HYDRATATION ===
  {
    id: 1,
    name: "Gourde Isotherme Pro 750ml",
    price: 29.99,
    originalPrice: 39.99,
    category: "unisex",
    sport: "hydratation",
    keywords: ["gourde", "gourdes", "bouteille sport", "bouteille isotherme"],
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400",
    isNew: true,
    isPromo: true,
    description: "Gourde isotherme double paroi, garde froid 24h et chaud 12h"
  },
  {
    id: 2,
    name: "Bouteille Sport 1L",
    price: 19.99,
    originalPrice: 24.99,
    category: "unisex",
    sport: "hydratation",
    keywords: ["bouteille sport", "gourde", "hydratation"],
    image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400",
    isNew: false,
    isPromo: true,
    description: "Bouteille sport avec bouchon à pression, sans BPA"
  },

  // === SACS DE SPORT ===
  {
    id: 3,
    name: "Sac de Sport Premium 50L",
    price: 79.99,
    originalPrice: 99.99,
    category: "unisex",
    sport: "sacs",
    keywords: ["sac de sport", "sacs de sport", "accessoires sport"],
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
    isNew: true,
    isPromo: false,
    description: "Sac de sport grande capacité avec compartiment chaussures"
  },
  {
    id: 4,
    name: "Sac à Chaussures Ventilé",
    price: 24.99,
    originalPrice: 34.99,
    category: "unisex",
    sport: "sacs",
    keywords: ["sac à chaussures", "sac de sport", "accessoires sport"],
    image: "https://images.unsplash.com/photo-1575537302964-96cd47c06b1b?w=400",
    isNew: false,
    isPromo: true,
    description: "Sac à chaussures avec zones ventilées anti-odeurs"
  },
  {
    id: 5,
    name: "Sac Banane Sport Running",
    price: 34.99,
    originalPrice: 44.99,
    category: "unisex",
    sport: "sacs",
    keywords: ["sac banane sport", "ceinture running", "brassard téléphone"],
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400",
    isNew: true,
    isPromo: false,
    description: "Sac banane ergonomique avec poche téléphone étanche"
  },

  // === TEXTILE SPORT ===
  {
    id: 6,
    name: "Serviette Sport Microfibre XL",
    price: 19.99,
    originalPrice: 29.99,
    category: "unisex",
    sport: "textile",
    keywords: ["serviette sport", "accessoires sport", "textile sport"],
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400",
    isNew: false,
    isPromo: true,
    description: "Serviette sport séchage rapide, ultra absorbante"
  },
  {
    id: 7,
    name: "Chaussettes Compression Running",
    price: 24.99,
    originalPrice: 34.99,
    category: "unisex",
    sport: "textile",
    keywords: ["chaussettes de compression", "textile sport", "running"],
    image: "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=400",
    isNew: true,
    isPromo: false,
    description: "Chaussettes de compression graduée pour la récupération"
  },
  {
    id: 8,
    name: "Casquette Sport Respirante",
    price: 29.99,
    originalPrice: 39.99,
    category: "unisex",
    sport: "textile",
    keywords: ["casquette sport", "textile sport", "accessoires sport"],
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400",
    isNew: false,
    isPromo: true,
    description: "Casquette légère avec technologie anti-transpiration"
  },
  {
    id: 9,
    name: "Bonnet Sport Technique",
    price: 22.99,
    originalPrice: 29.99,
    category: "unisex",
    sport: "textile",
    keywords: ["bonnet sport", "textile sport", "outdoor"],
    image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=400",
    isNew: true,
    isPromo: false,
    description: "Bonnet thermique respirant pour sports d'hiver"
  },
  {
    id: 10,
    name: "Tour de Cou Multifonction",
    price: 14.99,
    originalPrice: 19.99,
    category: "unisex",
    sport: "textile",
    keywords: ["tour de cou sport", "textile sport", "outdoor"],
    image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=400",
    isNew: false,
    isPromo: true,
    description: "Tour de cou multifonction, protection UV et respirant"
  },

  // === TAPIS & YOGA ===
  {
    id: 11,
    name: "Tapis de Yoga Premium 6mm",
    price: 49.99,
    originalPrice: 69.99,
    category: "unisex",
    sport: "tapis",
    keywords: ["tapis yoga", "tapis de sport", "yoga", "fitness"],
    image: "https://images.pexels.com/photos/4397840/pexels-photo-4397840.jpeg?w=400",
    isNew: true,
    isPromo: true,
    description: "Tapis de yoga antidérapant, écologique et extra confort"
  },
  {
    id: 12,
    name: "Tapis de Sport Fitness",
    price: 39.99,
    originalPrice: 54.99,
    category: "unisex",
    sport: "tapis",
    keywords: ["tapis de sport", "tapis yoga", "fitness", "musculation"],
    image: "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=400",
    isNew: false,
    isPromo: true,
    description: "Tapis de sport épais pour exercices au sol"
  },

  // === ÉLASTIQUES & RÉSISTANCE ===
  {
    id: 13,
    name: "Set Élastiques Fitness 5 Niveaux",
    price: 34.99,
    originalPrice: 49.99,
    category: "unisex",
    sport: "elastiques",
    keywords: ["élastiques fitness", "bandes de résistance", "fitness"],
    image: "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=400",
    isNew: true,
    isPromo: true,
    description: "Set complet de 5 élastiques de résistance progressive"
  },
  {
    id: 14,
    name: "Bandes de Résistance Pro",
    price: 29.99,
    originalPrice: 39.99,
    category: "unisex",
    sport: "elastiques",
    keywords: ["bandes de résistance", "élastiques fitness", "musculation"],
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400",
    isNew: false,
    isPromo: false,
    description: "Bandes de résistance longues pour traction et musculation"
  },
  {
    id: 15,
    name: "Corde à Sauter Pro Speed",
    price: 24.99,
    originalPrice: 34.99,
    category: "unisex",
    sport: "elastiques",
    keywords: ["corde à sauter", "cardio", "fitness", "matériel de sport"],
    image: "https://images.unsplash.com/photo-1434608519344-49d77a699e1d?w=400",
    isNew: true,
    isPromo: false,
    description: "Corde à sauter haute vitesse avec compteur digital"
  },
  {
    id: 16,
    name: "Poids Chevilles 2x1kg",
    price: 29.99,
    originalPrice: 39.99,
    category: "unisex",
    sport: "elastiques",
    keywords: ["poids chevilles", "fitness", "musculation", "matériel de sport"],
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400",
    isNew: false,
    isPromo: true,
    description: "Poids pour chevilles ajustables avec velcro"
  },
  {
    id: 17,
    name: "Poids Poignets 2x0.5kg",
    price: 19.99,
    originalPrice: 29.99,
    category: "unisex",
    sport: "elastiques",
    keywords: ["poids poignets", "fitness", "musculation", "matériel de sport"],
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400",
    isNew: true,
    isPromo: false,
    description: "Poids pour poignets confortables et réglables"
  },
  {
    id: 18,
    name: "Sangles de Tirage TRX Style",
    price: 59.99,
    originalPrice: 79.99,
    category: "unisex",
    sport: "elastiques",
    keywords: ["sangles de tirage", "suspension training", "musculation"],
    image: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=400",
    isNew: false,
    isPromo: true,
    description: "Sangles de suspension pour entraînement complet du corps"
  },
  {
    id: 19,
    name: "Ceinture de Maintien Lombaire",
    price: 34.99,
    originalPrice: 49.99,
    category: "unisex",
    sport: "elastiques",
    keywords: ["ceinture de maintien", "musculation", "protection"],
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400",
    isNew: true,
    isPromo: false,
    description: "Ceinture de maintien lombaire pour charges lourdes"
  },

  // === GANTS DE SPORT ===
  {
    id: 20,
    name: "Gants Musculation Pro",
    price: 29.99,
    originalPrice: 39.99,
    category: "unisex",
    sport: "gants",
    keywords: ["gants musculation", "gants fitness", "gants de sport"],
    image: "https://images.unsplash.com/photo-1620188526357-ff08e03da266?w=400",
    isNew: true,
    isPromo: true,
    description: "Gants de musculation avec protection paume renforcée"
  },
  {
    id: 21,
    name: "Gants Fitness Respirants",
    price: 24.99,
    originalPrice: 34.99,
    category: "unisex",
    sport: "gants",
    keywords: ["gants fitness", "gants de sport", "mitaines sport"],
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400",
    isNew: false,
    isPromo: false,
    description: "Gants fitness légers avec dos respirant"
  },
  {
    id: 22,
    name: "Gants Techniques Running",
    price: 34.99,
    originalPrice: 44.99,
    category: "unisex",
    sport: "gants",
    keywords: ["gants techniques", "gants de sport", "running"],
    image: "https://images.unsplash.com/photo-1544526226-d4568090ffb8?w=400",
    isNew: true,
    isPromo: false,
    description: "Gants techniques tactiles pour running par temps frais"
  },
  {
    id: 23,
    name: "Mitaines Sport Crossfit",
    price: 19.99,
    originalPrice: 29.99,
    category: "unisex",
    sport: "gants",
    keywords: ["mitaines sport", "gants fitness", "crossfit"],
    image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=400",
    isNew: false,
    isPromo: true,
    description: "Mitaines sport pour protection des paumes en crossfit"
  },

  // === RÉCUPÉRATION ===
  {
    id: 24,
    name: "Rouleau de Massage Foam Roller",
    price: 34.99,
    originalPrice: 49.99,
    category: "unisex",
    sport: "recuperation",
    keywords: ["rouleau de massage", "accessoires récupération", "foam roller"],
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400",
    isNew: true,
    isPromo: true,
    description: "Rouleau de massage pour automassage et récupération musculaire"
  },
  {
    id: 25,
    name: "Balle de Massage Lacrosse",
    price: 12.99,
    originalPrice: 19.99,
    category: "unisex",
    sport: "recuperation",
    keywords: ["balle de massage", "accessoires récupération", "massage"],
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400",
    isNew: false,
    isPromo: true,
    description: "Balle de massage pour points trigger et fascias"
  },
  {
    id: 26,
    name: "Pistolet de Massage Pro",
    price: 149.99,
    originalPrice: 199.99,
    category: "unisex",
    sport: "recuperation",
    keywords: ["pistolet de massage", "accessoires récupération", "massage"],
    image: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=400",
    isNew: true,
    isPromo: true,
    description: "Pistolet de massage percussion avec 6 têtes interchangeables"
  },

  // === ÉLECTRONIQUE SPORT ===
  {
    id: 27,
    name: "Montre Sport GPS Cardio",
    price: 299.99,
    originalPrice: 349.99,
    category: "unisex",
    sport: "electronique",
    keywords: ["montre sport", "bracelet sport", "GPS", "cardio"],
    image: "https://images.unsplash.com/photo-1758193605669-411b2e461672?w=400",
    isNew: true,
    isPromo: false,
    description: "Montre sport avec GPS intégré et capteur cardio optique"
  },
  {
    id: 28,
    name: "Bracelet Sport Fitness Tracker",
    price: 79.99,
    originalPrice: 99.99,
    category: "unisex",
    sport: "electronique",
    keywords: ["bracelet sport", "montre sport", "fitness tracker"],
    image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400",
    isNew: false,
    isPromo: true,
    description: "Bracelet connecté avec suivi d'activité et sommeil"
  },
  {
    id: 29,
    name: "Brassard Téléphone Running",
    price: 24.99,
    originalPrice: 34.99,
    category: "unisex",
    sport: "electronique",
    keywords: ["brassard téléphone", "running", "accessoires sport"],
    image: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=400",
    isNew: true,
    isPromo: false,
    description: "Brassard universel pour smartphone jusqu'à 6.7 pouces"
  },

  // === OUTDOOR ===
  {
    id: 30,
    name: "Lampe Frontale LED 1000lm",
    price: 44.99,
    originalPrice: 59.99,
    category: "unisex",
    sport: "outdoor",
    keywords: ["lampe frontale", "outdoor", "running", "trail"],
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
    isNew: true,
    isPromo: true,
    description: "Lampe frontale rechargeable USB avec 5 modes d'éclairage"
  },
  {
    id: 31,
    name: "Lunettes de Soleil Sport Polarisées",
    price: 59.99,
    originalPrice: 79.99,
    category: "unisex",
    sport: "outdoor",
    keywords: ["lunettes de soleil sport", "outdoor", "cyclisme", "running"],
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400",
    isNew: false,
    isPromo: true,
    description: "Lunettes sport polarisées avec verres interchangeables"
  },
  {
    id: 32,
    name: "Ceinture Running Hydratation",
    price: 39.99,
    originalPrice: 54.99,
    category: "unisex",
    sport: "outdoor",
    keywords: ["ceinture running", "hydratation", "running", "trail"],
    image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=400",
    isNew: true,
    isPromo: false,
    description: "Ceinture running avec 2 gourdes souples 250ml"
  },

  // === PRODUITS SPORTS SPÉCIFIQUES ===
  {
    id: 33,
    name: "Raquette Tennis Elite Carbon",
    price: 199.99,
    originalPrice: 249.99,
    category: "unisex",
    sport: "tennis",
    keywords: ["tennis", "raquette", "matériel de sport"],
    image: "https://images.unsplash.com/photo-1759819699495-d112601c0d24?w=400",
    isNew: true,
    isPromo: true,
    description: "Raquette de tennis haute performance en carbone"
  },
  {
    id: 34,
    name: "Ballon Football Pro Match",
    price: 49.99,
    originalPrice: 59.99,
    category: "unisex",
    sport: "football",
    keywords: ["football", "ballon", "matériel de sport"],
    image: "https://images.pexels.com/photos/16513602/pexels-photo-16513602.jpeg?w=400",
    isNew: true,
    isPromo: false,
    description: "Ballon de football officiel thermosoudé"
  },
  {
    id: 35,
    name: "Kit Haltères Ajustables 20kg",
    price: 149.99,
    originalPrice: 189.99,
    category: "unisex",
    sport: "fitness",
    keywords: ["haltères", "musculation", "fitness", "matériel de sport"],
    image: "https://images.unsplash.com/photo-1591311630200-ffa9120a540f?w=400",
    isNew: true,
    isPromo: true,
    description: "Set d'haltères ajustables de 2 à 20kg"
  }
];

export const articles = [
  {
    id: 1,
    title: "PSG vs Real Madrid : Le choc des titans",
    category: "football",
    date: "2025-08-15",
    image: "https://images.pexels.com/photos/16513602/pexels-photo-16513602.jpeg?w=400",
    excerpt: "Analyse complète du match retour de la Ligue des Champions...",
    stats: { score: "2-1", possession: "52%", tirs: 18 },
    players: ["Mbappé", "Vinicius Jr", "Bellingham"],
    gender: "hommes"
  },
  {
    id: 2,
    title: "NBA Finals : Lakers en finale",
    category: "basket",
    date: "2025-08-12",
    image: "https://images.unsplash.com/photo-1610456756490-0f7069c202d7?w=400",
    excerpt: "Les Lakers se qualifient pour les finales NBA après une série intense...",
    stats: { score: "112-108", rebounds: 45, assists: 28 },
    players: ["LeBron James", "Anthony Davis"],
    gender: "hommes"
  },
  {
    id: 3,
    title: "Roland-Garros : Finale historique",
    category: "tennis",
    date: "2025-08-10",
    image: "https://images.pexels.com/photos/209977/pexels-photo-209977.jpeg?w=400",
    excerpt: "Une finale mémorable sur la terre battue parisienne...",
    stats: { sets: "3-2", aces: 12, winners: 48 },
    players: ["Alcaraz", "Sinner"],
    gender: "hommes"
  },
  {
    id: 4,
    title: "Équipe de France Féminine : Victoire éclatante",
    category: "football",
    date: "2025-08-08",
    image: "https://images.unsplash.com/photo-1637714409323-d5e6e9731252?w=400",
    excerpt: "Les Bleues s'imposent 4-0 face à l'Allemagne...",
    stats: { score: "4-0", possession: "58%", tirs: 22 },
    players: ["Katoto", "Diani", "Renard"],
    gender: "femmes"
  }
];

export const collaborators = [
  {
    id: 1,
    name: "Jack \"SportAddict\" Harper",
    country: "USA",
    flag: "🇺🇸",
    specialty: "Basket & Football",
    emojis: "🏀⚽",
    image: "https://images.unsplash.com/photo-1610456756490-0f7069c202d7?w=300",
    bio: "Expert en équipements NBA et NFL"
  },
  {
    id: 2,
    name: "Min-Jae \"SpeedKorea\" Lee",
    country: "Corée",
    flag: "🇰🇷",
    specialty: "Arts martiaux & Fitness",
    emojis: "🥋💪",
    image: "https://images.unsplash.com/photo-1620188526357-ff08e03da266?w=300",
    bio: "Champion de Taekwondo et coach fitness"
  },
  {
    id: 3,
    name: "Liam \"LondonPunch\" Smith",
    country: "UK",
    flag: "🇬🇧",
    specialty: "Boxe & Musculation",
    emojis: "🥊🏋️",
    image: "https://images.unsplash.com/photo-1591311630200-ffa9120a540f?w=300",
    bio: "Ancien boxeur professionnel reconverti coach"
  },
  {
    id: 4,
    name: "Sofia \"GoalQueen\" Rossi",
    country: "Italie",
    flag: "🇮🇹",
    specialty: "Football féminin",
    emojis: "⚽👑",
    image: "https://images.unsplash.com/photo-1637714409323-d5e6e9731252?w=300",
    bio: "Joueuse internationale et ambassadrice"
  },
  {
    id: 5,
    name: "Carlos \"TrackStar\" Ramirez",
    country: "Espagne",
    flag: "🇪🇸",
    specialty: "Athlétisme",
    emojis: "🏃‍♂️",
    image: "https://images.unsplash.com/photo-1758193605669-411b2e461672?w=300",
    bio: "Sprinteur olympique et testeur produits"
  },
  {
    id: 6,
    name: "Hana \"PowerLift\" Kim",
    country: "Corée",
    flag: "🇰🇷",
    specialty: "Haltérophilie",
    emojis: "🏋️",
    image: "https://images.pexels.com/photos/4397840/pexels-photo-4397840.jpeg?w=300",
    bio: "Championne d'haltérophilie et influenceuse"
  },
  {
    id: 7,
    name: "Ethan \"CourtKing\" Brown",
    country: "USA",
    flag: "🇺🇸",
    specialty: "Tennis & Basket",
    emojis: "🎾🏀",
    image: "https://images.pexels.com/photos/209977/pexels-photo-209977.jpeg?w=300",
    bio: "Coach multi-sports et analyste"
  },
  {
    id: 8,
    name: "Aiko \"RunFast\" Tanaka",
    country: "Japon",
    flag: "🇯🇵",
    specialty: "Marathon",
    emojis: "🏃",
    image: "https://images.unsplash.com/photo-1637714409323-d5e6e9731252?w=300",
    bio: "Marathonienne élite et testeuse chaussures"
  },
  {
    id: 9,
    name: "Oliver \"RugbyBeast\" Jones",
    country: "UK",
    flag: "🇬🇧",
    specialty: "Rugby",
    emojis: "🏉",
    image: "https://images.unsplash.com/photo-1610456756490-0f7069c202d7?w=300",
    bio: "Ancien joueur du XV d'Angleterre"
  }
];

export const blogPosts = [
  {
    id: 1,
    title: "Comment choisir ses chaussures de running",
    category: "conseils",
    date: "2025-08-14",
    image: "https://images.unsplash.com/photo-1591311630200-ffa9120a540f?w=400",
    excerpt: "Guide complet pour trouver la paire parfaite selon votre foulée..."
  },
  {
    id: 2,
    title: "Les tendances fitness 2025",
    category: "actualites",
    date: "2025-08-13",
    image: "https://images.unsplash.com/photo-1637714409323-d5e6e9731252?w=400",
    excerpt: "Découvrez les nouvelles tendances qui révolutionnent le fitness..."
  },
  {
    id: 3,
    title: "Interview : Jack Harper nous parle de son parcours",
    category: "interviews",
    date: "2025-08-11",
    image: "https://images.unsplash.com/photo-1610456756490-0f7069c202d7?w=400",
    excerpt: "Notre collaborateur américain partage son expérience..."
  },
  {
    id: 4,
    title: "Promo Flash : -30% sur les accessoires récupération",
    category: "promotions",
    date: "2025-08-10",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400",
    excerpt: "Profitez de nos offres exceptionnelles sur tout le rayon récupération..."
  }
];

// Liste complète des accessoires (identique pour Hommes et Femmes)
// Classés par popularité sur le marché du sport
export const accessoiresList = [
  // Sports populaires (par ordre de marché)
  { name: "Fitness", slug: "fitness", type: "sport" },
  { name: "Football", slug: "football", type: "sport" },
  { name: "Yoga", slug: "yoga", type: "sport" },
  { name: "Basket", slug: "basket", type: "sport" },
  { name: "Tennis", slug: "tennis", type: "sport" },
  { name: "Rugby", slug: "rugby", type: "sport" },
  { name: "F1", slug: "f1", type: "sport" },
  
  // === ACCESSOIRES CLASSÉS PAR POPULARITÉ MARCHÉ ===
  
  // 🔥 TOP VENTES - Électronique connectée (très tendance)
  { name: "Montre sport", slug: "electronique", type: "accessoire", popular: true },
  { name: "Bracelet sport", slug: "electronique", type: "accessoire", popular: true },
  { name: "Brassard téléphone", slug: "electronique", type: "accessoire", popular: true },
  
  // 🔥 TOP VENTES - Hydratation (essentiel)
  { name: "Gourde", slug: "hydratation", type: "accessoire", popular: true },
  { name: "Gourdes", slug: "hydratation", type: "accessoire", popular: true },
  { name: "Bouteille isotherme", slug: "hydratation", type: "accessoire", popular: true },
  { name: "Bouteille sport", slug: "hydratation", type: "accessoire" },
  
  // 🔥 TOP VENTES - Récupération (tendance bien-être)
  { name: "Pistolet de massage", slug: "recuperation", type: "accessoire", popular: true },
  { name: "Rouleau de massage", slug: "recuperation", type: "accessoire", popular: true },
  { name: "Balle de massage", slug: "recuperation", type: "accessoire" },
  { name: "Accessoires récupération", slug: "recuperation", type: "accessoire" },
  
  // 🔥 TOP VENTES - Yoga & Fitness (très demandé)
  { name: "Tapis yoga", slug: "tapis", type: "accessoire", popular: true },
  { name: "Tapis de sport", slug: "tapis", type: "accessoire", popular: true },
  { name: "Bandes de résistance", slug: "elastiques", type: "accessoire", popular: true },
  { name: "Élastiques fitness", slug: "elastiques", type: "accessoire", popular: true },
  { name: "Corde à sauter", slug: "elastiques", type: "accessoire", popular: true },
  
  // 🔥 TOP VENTES - Sacs (indispensable)
  { name: "Sac de sport", slug: "sacs", type: "accessoire", popular: true },
  { name: "Sacs de sport", slug: "sacs", type: "accessoire" },
  { name: "Sac banane sport", slug: "sacs", type: "accessoire", popular: true },
  { name: "Sac à chaussures", slug: "sacs", type: "accessoire" },
  
  // 🔥 TOP VENTES - Gants (populaire musculation)
  { name: "Gants musculation", slug: "gants", type: "accessoire", popular: true },
  { name: "Gants fitness", slug: "gants", type: "accessoire", popular: true },
  { name: "Gants de sport", slug: "gants", type: "accessoire" },
  { name: "Gants techniques", slug: "gants", type: "accessoire" },
  { name: "Mitaines sport", slug: "gants", type: "accessoire" },
  
  // Textile sport (populaire)
  { name: "Casquette sport", slug: "textile", type: "accessoire", popular: true },
  { name: "Chaussettes de compression", slug: "textile", type: "accessoire", popular: true },
  { name: "Serviette sport", slug: "textile", type: "accessoire" },
  { name: "Bonnet sport", slug: "textile", type: "accessoire" },
  { name: "Tour de cou sport", slug: "textile", type: "accessoire" },
  
  // Running & Outdoor
  { name: "Ceinture running", slug: "outdoor", type: "accessoire", popular: true },
  { name: "Lunettes de soleil sport", slug: "outdoor", type: "accessoire", popular: true },
  { name: "Lampe frontale", slug: "outdoor", type: "accessoire" },
  
  // Poids & Musculation
  { name: "Poids chevilles", slug: "elastiques", type: "accessoire" },
  { name: "Poids poignets", slug: "elastiques", type: "accessoire" },
  { name: "Sangles de tirage", slug: "elastiques", type: "accessoire" },
  { name: "Ceinture de maintien", slug: "elastiques", type: "accessoire" },
  
  // Général
  { name: "Accessoires sport", slug: "accessoires", type: "accessoire" },
  { name: "Matériel de sport", slug: "materiel", type: "accessoire" }
];

export const menuItems = {
  hommes: accessoiresList,
  femmes: accessoiresList,
  blog: [
    { name: "Tous les articles", slug: "tous" },
    { name: "Actualités sportives", slug: "actualites" },
    { name: "Conseils & entraînements", slug: "conseils" },
    { name: "Interviews / Collaborateurs", slug: "interviews" },
    { name: "Promotions & nouveautés", slug: "promotions" }
  ],
  about: [
    { name: "Notre histoire", slug: "histoire" },
    { name: "Notre équipe", slug: "equipe" },
    { name: "Nos valeurs", slug: "valeurs" },
    { name: "Nos partenaires", slug: "partenaires" }
  ]
};

// Fonction de recherche
export const searchProducts = (query) => {
  if (!query || query.trim() === '') return [];
  
  const searchTerm = query.toLowerCase().trim();
  
  return products.filter(product => {
    // Recherche dans le nom
    if (product.name.toLowerCase().includes(searchTerm)) return true;
    
    // Recherche dans la description
    if (product.description.toLowerCase().includes(searchTerm)) return true;
    
    // Recherche dans les mots-clés
    if (product.keywords.some(kw => kw.toLowerCase().includes(searchTerm))) return true;
    
    // Recherche dans le sport/catégorie
    if (product.sport.toLowerCase().includes(searchTerm)) return true;
    
    return false;
  });
};

// Obtenir les produits par catégorie
export const getProductsByCategory = (categorySlug) => {
  return products.filter(p => p.sport === categorySlug);
};

// Obtenir tous les produits (pour hommes et femmes)
export const getAllProducts = () => products;

// Obtenir les nouveautés
export const getNewProducts = () => products.filter(p => p.isNew);

// Obtenir les promotions
export const getPromoProducts = () => products.filter(p => p.isPromo);
