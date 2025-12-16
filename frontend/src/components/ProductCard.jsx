import React from 'react';
import { ShoppingCart, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="group relative bg-[#1a1a1a] rounded-xl overflow-hidden border border-[#39ff14]/10 hover:border-[#39ff14]/40 transition-all duration-300">
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
        {product.isNew && (
          <span className="px-3 py-1 bg-[#39ff14] text-black text-xs font-bold rounded-full">
            NOUVEAU
          </span>
        )}
        {product.isPromo && (
          <span className="px-3 py-1 bg-[#ff1493] text-white text-xs font-bold rounded-full neon-badge-pink">
            PROMO
          </span>
        )}
      </div>

      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent opacity-60" />
        
        {/* Quick Actions */}
        <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
          <Link
            to={`/product/${product.id}`}
            className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-[#39ff14] hover:text-black transition-all"
          >
            <Eye size={20} />
          </Link>
          <button
            onClick={() => addToCart(product)}
            className="w-12 h-12 rounded-full bg-[#39ff14] flex items-center justify-center text-black hover:bg-[#39ff14]/80 transition-all"
          >
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <span className="text-[#39ff14]/60 text-xs uppercase tracking-wider">
          {product.sport}
        </span>
        <h3 className="text-white font-semibold mt-1 mb-2 group-hover:text-[#39ff14] transition-colors">
          {product.name}
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-[#39ff14] font-bold text-lg">
            {product.price.toFixed(2)} €
          </span>
          {product.isPromo && (
            <span className="text-gray-500 line-through text-sm">
              {product.originalPrice.toFixed(2)} €
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
