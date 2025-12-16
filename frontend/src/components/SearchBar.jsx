import React, { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { searchProducts, searchKeywords } from '../data/mock';
import { useCart } from '../context/CartContext';

const SearchBar = ({ onClose, isOpen }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef(null);
  const { addToCart } = useCart();

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (query.length >= 2) {
      const searchResults = searchProducts(query);
      setResults(searchResults);
      
      // Filtrer les suggestions de mots-clés
      const matchingSuggestions = searchKeywords
        .filter(kw => kw.toLowerCase().includes(query.toLowerCase()))
        .slice(0, 5);
      setSuggestions(matchingSuggestions);
      setShowSuggestions(true);
    } else {
      setResults([]);
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [query]);

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion);
    setShowSuggestions(false);
  };

  const handleAddToCart = (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-md">
      <div className="max-w-4xl mx-auto pt-8 px-4">
        {/* Search Input */}
        <div className="relative">
          <div className="flex items-center gap-4 bg-[#1a1a1a] border-2 border-[#39ff14] rounded-full px-6 py-4">
            <Search className="text-[#39ff14]" size={24} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher : gourde, tapis yoga, gants musculation..."
              className="flex-1 bg-transparent text-white text-lg outline-none placeholder-gray-500"
            />
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-[#39ff14] transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Suggestions */}
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-[#1a1a1a] border border-[#39ff14]/30 rounded-xl overflow-hidden">
              <div className="p-3 border-b border-[#39ff14]/20">
                <span className="text-[#39ff14] text-xs font-semibold uppercase">Suggestions</span>
              </div>
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="w-full px-4 py-3 text-left text-gray-300 hover:bg-[#39ff14]/10 hover:text-[#39ff14] transition-colors flex items-center gap-3"
                >
                  <Search size={16} className="text-gray-500" />
                  {suggestion}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Keywords Cloud */}
        {query.length < 2 && (
          <div className="mt-8">
            <h3 className="text-[#39ff14] font-semibold mb-4">Recherches populaires</h3>
            <div className="flex flex-wrap gap-2">
              {['gourde', 'tapis yoga', 'gants musculation', 'bandes de résistance', 
                'montre sport', 'sac de sport', 'pistolet de massage', 'corde à sauter',
                'casquette sport', 'lunettes de soleil sport'].map((keyword) => (
                <button
                  key={keyword}
                  onClick={() => setQuery(keyword)}
                  className="px-4 py-2 bg-[#1a1a1a] border border-[#39ff14]/30 rounded-full text-gray-400 hover:text-[#39ff14] hover:border-[#39ff14] transition-all text-sm"
                >
                  {keyword}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        {results.length > 0 && (
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[#39ff14] font-semibold">
                {results.length} résultat{results.length > 1 ? 's' : ''} trouvé{results.length > 1 ? 's' : ''}
              </h3>
              <span className="text-gray-500 text-sm">Hommes & Femmes</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[60vh] overflow-y-auto pb-8">
              {results.map((product) => (
                <div
                  key={product.id}
                  className="bg-[#1a1a1a] rounded-xl overflow-hidden border border-[#39ff14]/10 hover:border-[#39ff14]/40 transition-all group"
                >
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {product.isNew && (
                      <span className="absolute top-2 left-2 px-2 py-1 bg-[#39ff14] text-black text-xs font-bold rounded-full">
                        NOUVEAU
                      </span>
                    )}
                    {product.isPromo && (
                      <span className="absolute top-2 right-2 px-2 py-1 bg-[#ff1493] text-white text-xs font-bold rounded-full">
                        PROMO
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <span className="text-[#39ff14]/60 text-xs uppercase">{product.sport}</span>
                    <h4 className="text-white font-semibold text-sm mt-1 line-clamp-1">
                      {product.name}
                    </h4>
                    <p className="text-gray-500 text-xs mt-1 line-clamp-1">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-2">
                        <span className="text-[#39ff14] font-bold">{product.price.toFixed(2)} €</span>
                        {product.isPromo && (
                          <span className="text-gray-500 line-through text-xs">
                            {product.originalPrice.toFixed(2)} €
                          </span>
                        )}
                      </div>
                      <button
                        onClick={(e) => handleAddToCart(product, e)}
                        className="px-3 py-1 bg-[#39ff14] text-black text-xs font-semibold rounded-full hover:bg-[#39ff14]/80 transition-colors"
                      >
                        Ajouter
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* No Results */}
        {query.length >= 2 && results.length === 0 && (
          <div className="mt-12 text-center">
            <p className="text-gray-400 text-lg">Aucun résultat pour "{query}"</p>
            <p className="text-gray-500 mt-2">Essayez avec d'autres mots-clés</p>
          </div>
        )}

        {/* Categories Quick Access */}
        <div className="mt-8 pt-8 border-t border-[#39ff14]/20">
          <h3 className="text-white font-semibold mb-4">Catégories</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {[
              { name: 'Hydratation', icon: '💧', slug: 'hydratation' },
              { name: 'Sacs de sport', icon: '👜', slug: 'sacs' },
              { name: 'Tapis & Yoga', icon: '🧘', slug: 'tapis' },
              { name: 'Élastiques', icon: '💪', slug: 'elastiques' },
              { name: 'Gants', icon: '🧤', slug: 'gants' },
              { name: 'Récupération', icon: '🔄', slug: 'recuperation' },
              { name: 'Électronique', icon: '⌚', slug: 'electronique' },
              { name: 'Outdoor', icon: '🏔️', slug: 'outdoor' }
            ].map((cat) => (
              <Link
                key={cat.slug}
                to={`/categorie/${cat.slug}`}
                onClick={onClose}
                className="flex items-center gap-3 px-4 py-3 bg-[#1a1a1a] rounded-xl border border-[#39ff14]/10 hover:border-[#39ff14]/40 transition-all"
              >
                <span className="text-2xl">{cat.icon}</span>
                <span className="text-gray-300 text-sm">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
