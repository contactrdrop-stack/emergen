// Force Fit - Mock Data

export const products = [
  {
    id: 1,
    name: "Gants de Boxe Pro",
    price: 89.99,
    originalPrice: 119.99,
    category: "hommes",
    sport: "fitness",
    image: "https://images.unsplash.com/photo-1620188526357-ff08e03da266?w=400",
    isNew: true,
    isPromo: false,
    description: "Gants de boxe professionnels en cuir véritable"
  },
  {
    id: 2,
    name: "Raquette Tennis Elite",
    price: 199.99,
    originalPrice: 249.99,
    category: "hommes",
    sport: "tennis",
    image: "https://images.unsplash.com/photo-1759819699495-d112601c0d24?w=400",
    isNew: true,
    isPromo: true,
    description: "Raquette de tennis haute performance"
  },
  {
    id: 3,
    name: "Montre Sport GPS",
    price: 299.99,
    originalPrice: 349.99,
    category: "unisex",
    sport: "fitness",
    image: "https://images.unsplash.com/photo-1758193605669-411b2e461672?w=400",
    isNew: true,
    isPromo: false,
    description: "Montre connectée avec suivi GPS et cardio"
  },
  {
    id: 4,
    name: "Casquette Running",
    price: 34.99,
    originalPrice: 44.99,
    category: "unisex",
    sport: "running",
    image: "https://images.unsplash.com/photo-1729550249173-f9b9df6f0272?w=400",
    isNew: false,
    isPromo: true,
    description: "Casquette légère et respirante"
  },
  {
    id: 5,
    name: "Kit Haltères Premium",
    price: 149.99,
    originalPrice: 189.99,
    category: "hommes",
    sport: "fitness",
    image: "https://images.unsplash.com/photo-1591311630200-ffa9120a540f?w=400",
    isNew: true,
    isPromo: true,
    description: "Set complet d'haltères ajustables"
  },
  {
    id: 6,
    name: "Tapis Yoga Pro",
    price: 59.99,
    originalPrice: 79.99,
    category: "femmes",
    sport: "yoga",
    image: "https://images.pexels.com/photos/4397840/pexels-photo-4397840.jpeg?w=400",
    isNew: false,
    isPromo: true,
    description: "Tapis de yoga antidérapant premium"
  },
  {
    id: 7,
    name: "Ballon Football Pro",
    price: 49.99,
    originalPrice: 59.99,
    category: "hommes",
    sport: "football",
    image: "https://images.pexels.com/photos/16513602/pexels-photo-16513602.jpeg?w=400",
    isNew: true,
    isPromo: false,
    description: "Ballon officiel match professionnel"
  },
  {
    id: 8,
    name: "Brassière Sport Femme",
    price: 44.99,
    originalPrice: 54.99,
    category: "femmes",
    sport: "fitness",
    image: "https://images.unsplash.com/photo-1637714409323-d5e6e9731252?w=400",
    isNew: true,
    isPromo: false,
    description: "Brassière haute performance respirante"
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
    title: "Promo Flash : -30% sur les raquettes",
    category: "promotions",
    date: "2025-08-10",
    image: "https://images.unsplash.com/photo-1759819699495-d112601c0d24?w=400",
    excerpt: "Profitez de nos offres exceptionnelles sur tout le rayon tennis..."
  }
];

export const menuItems = {
  hommes: [
    { name: "Football", slug: "football" },
    { name: "Basket", slug: "basket" },
    { name: "Tennis", slug: "tennis" },
    { name: "Rugby", slug: "rugby" },
    { name: "F1", slug: "f1" }
  ],
  femmes: [
    { name: "Football féminin", slug: "football-feminin" },
    { name: "Basket", slug: "basket-feminin" },
    { name: "Tennis", slug: "tennis-feminin" },
    { name: "Fitness", slug: "fitness" },
    { name: "Yoga", slug: "yoga" }
  ],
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
