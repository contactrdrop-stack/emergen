import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/mock';
import { Filter, Grid, List, SlidersHorizontal } from 'lucide-react';

const categoryNames = {
  // Sports - Hommes
  football: 'Football',
  basket: 'Basketball',
  tennis: 'Tennis',
  rugby: 'Rugby',
  f1: 'Formule 1',
  // Sports - Femmes
  'football-feminin': 'Football Féminin',
  'basket-feminin': 'Basketball Féminin',
  'tennis-feminin': 'Tennis Féminin',
  fitness: 'Fitness',
  yoga: 'Yoga',
  // Catégories accessoires
  hydratation: 'Hydratation',
  sacs: 'Sacs de Sport',
  textile: 'Textile Sport',
  tapis: 'Tapis & Yoga',
  elastiques: 'Élastiques & Résistance',
  gants: 'Gants de Sport',
  recuperation: 'Récupération',
  electronique: 'Électronique Sport',
  outdoor: 'Outdoor'
};

const CategoryPage = () => {
  const { gender, category } = useParams();
  const [sortBy, setSortBy] = useState('default');
  const [filterNew, setFilterNew] = useState(false);
  const [filterPromo, setFilterPromo] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [showFilters, setShowFilters] = useState(false);

  const isWomen = gender === 'femmes';
  const accentColor = isWomen ? '#ff1493' : gender === 'hommes' ? '#00bfff' : '#39ff14';
  
  // Filtrer les produits
  const filteredProducts = useMemo(() => {
    let result = products;

    // Filtre par sport ou catégorie
    if (category) {
      result = result.filter(p => 
        p.sport === category || 
        p.keywords.some(kw => kw.toLowerCase().includes(category.toLowerCase()))
      );
    }

    // Filtre nouveautés
    if (filterNew) {
      result = result.filter(p => p.isNew);
    }

    // Filtre promos
    if (filterPromo) {
      result = result.filter(p => p.isPromo);
    }

    // Filtre prix
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Tri
    switch (sortBy) {
      case 'price-asc':
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case 'name':
        result = [...result].sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    return result;
  }, [category, sortBy, filterNew, filterPromo, priceRange]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link to="/" className="hover:text-[#39ff14]">Accueil</Link>
            <span>/</span>
            {gender && (
              <>
                <Link to={`/${gender}`} className="hover:text-[#39ff14] capitalize">{gender}</Link>
                <span>/</span>
              </>
            )}
            <span style={{ color: accentColor }}>{categoryNames[category] || category}</span>
          </div>
          
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <span 
                className="text-sm font-semibold uppercase tracking-wider"
                style={{ color: accentColor }}
              >
                {gender === 'hommes' ? 'Collection Homme' : gender === 'femmes' ? 'Collection Femme' : 'Tous les produits'}
              </span>
              <h1 className="text-4xl md:text-5xl font-black text-white mt-2">
                {categoryNames[category] || category}
              </h1>
              <p className="text-gray-400 mt-2">
                {filteredProducts.length} produit{filteredProducts.length > 1 ? 's' : ''} disponible{filteredProducts.length > 1 ? 's' : ''}
              </p>
            </div>

            {/* Sort & Filter Toggle */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 bg-[#1a1a1a] border border-[#39ff14]/30 rounded-full text-gray-400 hover:text-[#39ff14] hover:border-[#39ff14] transition-all"
              >
                <SlidersHorizontal size={18} />
                Filtres
              </button>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 bg-[#1a1a1a] border border-[#39ff14]/30 rounded-full text-gray-400 outline-none focus:border-[#39ff14] transition-all"
              >
                <option value="default">Tri par défaut</option>
                <option value="price-asc">Prix croissant</option>
                <option value="price-desc">Prix décroissant</option>
                <option value="name">Nom A-Z</option>
              </select>
            </div>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="mb-8 p-6 bg-[#1a1a1a] rounded-xl border border-[#39ff14]/20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Quick Filters */}
              <div>
                <h4 className="text-white font-semibold mb-3">Filtres rapides</h4>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setFilterNew(!filterNew)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      filterNew 
                        ? 'bg-[#39ff14] text-black' 
                        : 'bg-[#0a0a0a] text-gray-400 hover:text-[#39ff14] border border-[#39ff14]/30'
                    }`}
                  >
                    Nouveautés
                  </button>
                  <button
                    onClick={() => setFilterPromo(!filterPromo)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      filterPromo 
                        ? 'bg-[#ff1493] text-white' 
                        : 'bg-[#0a0a0a] text-gray-400 hover:text-[#ff1493] border border-[#ff1493]/30'
                    }`}
                  >
                    Promotions
                  </button>
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h4 className="text-white font-semibold mb-3">Prix (€)</h4>
                <div className="flex items-center gap-4">
                  <input
                    type="number"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                    className="w-24 px-3 py-2 bg-[#0a0a0a] border border-[#39ff14]/30 rounded-lg text-white text-sm outline-none focus:border-[#39ff14]"
                    placeholder="Min"
                  />
                  <span className="text-gray-500">-</span>
                  <input
                    type="number"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                    className="w-24 px-3 py-2 bg-[#0a0a0a] border border-[#39ff14]/30 rounded-lg text-white text-sm outline-none focus:border-[#39ff14]"
                    placeholder="Max"
                  />
                </div>
              </div>

              {/* Categories */}
              <div>
                <h4 className="text-white font-semibold mb-3">Catégories</h4>
                <div className="flex flex-wrap gap-2">
                  {categories.slice(0, 6).map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/categorie/${cat.id}`}
                      className="px-3 py-1 bg-[#0a0a0a] border border-[#39ff14]/30 rounded-full text-gray-400 hover:text-[#39ff14] hover:border-[#39ff14] transition-all text-sm"
                    >
                      {cat.icon} {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg mb-4">Aucun produit trouvé dans cette catégorie.</p>
            <Link
              to="/"
              className="inline-block px-6 py-3 bg-[#39ff14] text-black rounded-full font-semibold hover:bg-[#39ff14]/80 transition-colors"
            >
              Retour à l'accueil
            </Link>
          </div>
        )}

        {/* Related Categories */}
        <div className="mt-16 pt-8 border-t border-[#39ff14]/20">
          <h3 className="text-2xl font-bold text-white mb-6">Autres catégories</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/categorie/${cat.id}`}
                className="flex flex-col items-center gap-2 p-4 bg-[#1a1a1a] rounded-xl border border-[#39ff14]/10 hover:border-[#39ff14]/40 transition-all group"
              >
                <span className="text-3xl">{cat.icon}</span>
                <span className="text-gray-400 text-sm text-center group-hover:text-[#39ff14] transition-colors">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
