import React from 'react';
import { useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/mock';

const categoryNames = {
  football: 'Football',
  basket: 'Basketball',
  tennis: 'Tennis',
  rugby: 'Rugby',
  f1: 'Formule 1',
  'football-feminin': 'Football Féminin',
  'basket-feminin': 'Basketball Féminin',
  'tennis-feminin': 'Tennis Féminin',
  fitness: 'Fitness',
  yoga: 'Yoga'
};

const CategoryPage = () => {
  const { gender, category } = useParams();
  const isWomen = gender === 'femmes';
  const accentColor = isWomen ? '#ff1493' : '#00bfff';
  
  // Filter products (mock - would be from backend)
  const filteredProducts = products.filter(p => 
    p.category === gender || p.category === 'unisex'
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <span 
            className="text-sm font-semibold uppercase tracking-wider"
            style={{ color: accentColor }}
          >
            {gender === 'hommes' ? 'Collection Homme' : 'Collection Femme'}
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white mt-2">
            {categoryNames[category] || category}
          </h1>
          <p className="text-gray-400 mt-4 max-w-2xl">
            Découvrez notre sélection d'accessoires {categoryNames[category]?.toLowerCase()} haut de gamme. 
            Équipements professionnels pour athlètes exigeants.
          </p>
        </div>

        {/* Filters placeholder */}
        <div className="flex flex-wrap gap-3 mb-8">
          <button 
            className="px-4 py-2 rounded-full text-sm font-medium text-black"
            style={{ backgroundColor: accentColor }}
          >
            Tous
          </button>
          <button className="px-4 py-2 rounded-full text-sm font-medium bg-[#1a1a1a] text-gray-400 hover:text-white transition-colors">
            Nouveautés
          </button>
          <button className="px-4 py-2 rounded-full text-sm font-medium bg-[#1a1a1a] text-gray-400 hover:text-white transition-colors">
            Promotions
          </button>
          <button className="px-4 py-2 rounded-full text-sm font-medium bg-[#1a1a1a] text-gray-400 hover:text-white transition-colors">
            Prix croissant
          </button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">Aucun produit trouvé dans cette catégorie.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;
