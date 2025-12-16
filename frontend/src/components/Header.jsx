import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Menu, X, ChevronDown, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { menuItems, accessoiresList } from '../data/mock';
import SearchBar from './SearchBar';

const Header = () => {
  const { cartCount, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const handleDropdown = (menu) => {
    setActiveDropdown(activeDropdown === menu ? null : menu);
  };

  // Grouper les accessoires par type pour l'affichage
  const sportItems = accessoiresList.filter(item => item.type === 'sport');
  const accessoireItems = accessoiresList.filter(item => item.type === 'accessoire');
  
  // Produits populaires (top marché)
  const popularItems = accessoireItems.filter(item => item.popular);

  // Grouper les accessoires par catégorie pour l'affichage en colonnes (triés par popularité)
  const accessoiresByCategory = {
    '🔥 Électronique': accessoireItems.filter(i => i.slug === 'electronique'),
    '💧 Hydratation': accessoireItems.filter(i => i.slug === 'hydratation'),
    '💆 Récupération': accessoireItems.filter(i => i.slug === 'recuperation'),
    '🧘 Tapis & Yoga': accessoireItems.filter(i => i.slug === 'tapis'),
    '💪 Élastiques': accessoireItems.filter(i => i.slug === 'elastiques'),
    '👜 Sacs': accessoireItems.filter(i => i.slug === 'sacs'),
    '🧤 Gants': accessoireItems.filter(i => i.slug === 'gants'),
    '👕 Textile': accessoireItems.filter(i => i.slug === 'textile'),
    '🏔️ Outdoor': accessoireItems.filter(i => i.slug === 'outdoor'),
  };

  const renderMegaMenu = (gender, accentColor) => (
    <div 
      className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[900px] bg-[#0a0a0a]/98 border rounded-xl overflow-hidden transition-all duration-300 ${activeDropdown === gender ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}
      style={{ borderColor: `${accentColor}50` }}
      onMouseEnter={() => setActiveDropdown(gender)}
      onMouseLeave={() => setActiveDropdown(null)}
    >
      <div className="p-6">
        {/* TOP TENDANCES - Produits populaires */}
        <div className="mb-6 p-4 rounded-lg" style={{ backgroundColor: `${accentColor}10` }}>
          <h4 className="text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-2" style={{ color: accentColor }}>
            🔥 Top Tendances
          </h4>
          <div className="flex flex-wrap gap-2">
            {popularItems.slice(0, 12).map((item, idx) => (
              <Link
                key={`${gender}-pop-${item.slug}-${idx}`}
                to={`/${gender}/${item.slug}`}
                className="px-3 py-2 rounded-full text-sm font-medium transition-all hover:scale-105"
                style={{ 
                  backgroundColor: accentColor,
                  color: '#000'
                }}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Sports Section */}
        <div className="mb-6">
          <h4 className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: accentColor }}>
            ⚽ Sports
          </h4>
          <div className="flex flex-wrap gap-2">
            {sportItems.map((item) => (
              <Link
                key={`${gender}-${item.slug}-${item.name}`}
                to={`/${gender}/${item.slug}`}
                className="px-3 py-2 rounded-full text-sm transition-all hover:scale-105"
                style={{ 
                  backgroundColor: `${accentColor}15`,
                  color: accentColor,
                  border: `1px solid ${accentColor}30`
                }}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Accessoires Section */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: accentColor }}>
            🛍️ Tous les Accessoires
          </h4>
          <div className="grid grid-cols-3 gap-4">
            {Object.entries(accessoiresByCategory).map(([category, items]) => (
              <div key={category}>
                <h5 className="text-white font-semibold text-sm mb-2">{category}</h5>
                <div className="space-y-1">
                  {items.map((item, idx) => (
                    <Link
                      key={`${gender}-${item.slug}-${item.name}-${idx}`}
                      to={`/${gender}/${item.slug}`}
                      className={`block text-sm hover:pl-2 transition-all ${item.popular ? 'font-medium' : ''}`}
                      style={{ color: item.popular ? accentColor : '#9ca3af' }}
                      onMouseEnter={(e) => e.target.style.color = accentColor}
                      onMouseLeave={(e) => e.target.style.color = item.popular ? accentColor : '#9ca3af'}
                    >
                      {item.popular && '★ '}{item.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* View All Link */}
        <div className="mt-6 pt-4 border-t" style={{ borderColor: `${accentColor}20` }}>
          <Link
            to={`/${gender}`}
            className="inline-flex items-center gap-2 text-sm font-semibold transition-all hover:gap-3"
            style={{ color: accentColor }}
          >
            Voir tous les produits {gender === 'hommes' ? 'Homme' : 'Femme'}
            <span>→</span>
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-md border-b border-[#39ff14]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex flex-col items-center">
              <span className="text-3xl font-black text-[#39ff14] neon-text-green animate-pulse-slow tracking-wider">
                FORCE FIT
              </span>
              <span className="text-[10px] text-[#39ff14]/70 tracking-widest mt-1 neon-text-green-subtle">
                N°1 DES ACCESSOIRES SPORT HAUT DE GAMME
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              <Link to="/" className="nav-link-neon text-[#39ff14]">
                Accueil
              </Link>

              {/* Hommes Mega Menu */}
              <div className="relative">
                <button
                  className="nav-link-neon text-[#39ff14] flex items-center gap-1"
                  onMouseEnter={() => setActiveDropdown('hommes')}
                >
                  Hommes <ChevronDown size={16} />
                </button>
                {renderMegaMenu('hommes', '#00bfff')}
              </div>

              {/* Femmes Mega Menu */}
              <div className="relative">
                <button
                  className="nav-link-neon text-[#39ff14] flex items-center gap-1"
                  onMouseEnter={() => setActiveDropdown('femmes')}
                >
                  Femmes <ChevronDown size={16} />
                </button>
                {renderMegaMenu('femmes', '#ff1493')}
              </div>

              {/* Blog Dropdown */}
              <div className="relative group">
                <button
                  className="nav-link-neon text-[#39ff14] flex items-center gap-1"
                  onMouseEnter={() => setActiveDropdown('blog')}
                >
                  Blog <ChevronDown size={16} />
                </button>
                <div
                  className={`absolute top-full left-0 mt-2 w-56 bg-[#0a0a0a]/95 border border-[#39ff14]/50 rounded-lg overflow-hidden transition-all duration-300 ${activeDropdown === 'blog' ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
                  onMouseEnter={() => setActiveDropdown('blog')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  {menuItems.blog.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/blog/${item.slug}`}
                      className="block px-4 py-3 text-[#39ff14]/80 hover:bg-[#39ff14]/20 transition-colors"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Qui sommes-nous Dropdown */}
              <div className="relative group">
                <button
                  className="nav-link-neon text-[#39ff14] flex items-center gap-1"
                  onMouseEnter={() => setActiveDropdown('about')}
                >
                  Qui sommes-nous <ChevronDown size={16} />
                </button>
                <div
                  className={`absolute top-full left-0 mt-2 w-48 bg-[#0a0a0a]/95 border border-[#39ff14]/50 rounded-lg overflow-hidden transition-all duration-300 ${activeDropdown === 'about' ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
                  onMouseEnter={() => setActiveDropdown('about')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  {menuItems.about.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/about/${item.slug}`}
                      className="block px-4 py-3 text-[#39ff14]/80 hover:bg-[#39ff14]/20 transition-colors"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>

              <Link to="/contact" className="nav-link-neon text-[#39ff14]">
                Nous contacter
              </Link>
            </nav>

            {/* Search, Cart & Mobile Menu */}
            <div className="flex items-center gap-3">
              {/* Search Button */}
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 text-[#39ff14] hover:text-[#39ff14]/80 transition-colors"
                aria-label="Rechercher"
              >
                <Search size={24} className="neon-icon-green" />
              </button>

              {/* Cart Button */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-[#39ff14] hover:text-[#39ff14]/80 transition-colors"
              >
                <ShoppingCart size={24} className="neon-icon-green" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#ff1493] text-white text-xs rounded-full flex items-center justify-center font-bold neon-badge-pink">
                    {cartCount}
                  </span>
                )}
              </button>

              <button
                className="lg:hidden p-2 text-[#39ff14]"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden py-4 border-t border-[#39ff14]/20 max-h-[80vh] overflow-y-auto">
              <nav className="flex flex-col space-y-2">
                <Link to="/" className="mobile-nav-link text-[#39ff14]" onClick={() => setMobileMenuOpen(false)}>
                  Accueil
                </Link>
                
                {/* Mobile Hommes */}
                <div>
                  <button
                    className="mobile-nav-link text-[#39ff14] w-full flex items-center justify-between"
                    onClick={() => handleDropdown('hommes-mobile')}
                  >
                    Hommes <ChevronDown size={16} className={`transition-transform ${activeDropdown === 'hommes-mobile' ? 'rotate-180' : ''}`} />
                  </button>
                  {activeDropdown === 'hommes-mobile' && (
                    <div className="pl-4 mt-2 space-y-1 border-l-2 border-[#00bfff]/50 max-h-60 overflow-y-auto">
                      <p className="text-[#00bfff] text-xs font-bold uppercase mb-2">Sports</p>
                      {sportItems.map((item) => (
                        <Link
                          key={`mobile-h-${item.slug}`}
                          to={`/hommes/${item.slug}`}
                          className="block py-1 text-[#00bfff] text-sm"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {item.name}
                        </Link>
                      ))}
                      <p className="text-[#00bfff] text-xs font-bold uppercase mt-3 mb-2">Accessoires</p>
                      {accessoireItems.slice(0, 20).map((item, idx) => (
                        <Link
                          key={`mobile-h-acc-${item.slug}-${idx}`}
                          to={`/hommes/${item.slug}`}
                          className="block py-1 text-gray-400 text-sm hover:text-[#00bfff]"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Mobile Femmes */}
                <div>
                  <button
                    className="mobile-nav-link text-[#39ff14] w-full flex items-center justify-between"
                    onClick={() => handleDropdown('femmes-mobile')}
                  >
                    Femmes <ChevronDown size={16} className={`transition-transform ${activeDropdown === 'femmes-mobile' ? 'rotate-180' : ''}`} />
                  </button>
                  {activeDropdown === 'femmes-mobile' && (
                    <div className="pl-4 mt-2 space-y-1 border-l-2 border-[#ff1493]/50 max-h-60 overflow-y-auto">
                      <p className="text-[#ff1493] text-xs font-bold uppercase mb-2">Sports</p>
                      {sportItems.map((item) => (
                        <Link
                          key={`mobile-f-${item.slug}`}
                          to={`/femmes/${item.slug}`}
                          className="block py-1 text-[#ff1493] text-sm"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {item.name}
                        </Link>
                      ))}
                      <p className="text-[#ff1493] text-xs font-bold uppercase mt-3 mb-2">Accessoires</p>
                      {accessoireItems.slice(0, 20).map((item, idx) => (
                        <Link
                          key={`mobile-f-acc-${item.slug}-${idx}`}
                          to={`/femmes/${item.slug}`}
                          className="block py-1 text-gray-400 text-sm hover:text-[#ff1493]"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Mobile Blog */}
                <div>
                  <button
                    className="mobile-nav-link text-[#39ff14] w-full flex items-center justify-between"
                    onClick={() => handleDropdown('blog-mobile')}
                  >
                    Blog <ChevronDown size={16} className={`transition-transform ${activeDropdown === 'blog-mobile' ? 'rotate-180' : ''}`} />
                  </button>
                  {activeDropdown === 'blog-mobile' && (
                    <div className="pl-4 mt-2 space-y-2 border-l-2 border-[#39ff14]/50">
                      {menuItems.blog.map((item) => (
                        <Link
                          key={item.slug}
                          to={`/blog/${item.slug}`}
                          className="block py-2 text-[#39ff14]/80 text-sm"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Mobile About */}
                <div>
                  <button
                    className="mobile-nav-link text-[#39ff14] w-full flex items-center justify-between"
                    onClick={() => handleDropdown('about-mobile')}
                  >
                    Qui sommes-nous <ChevronDown size={16} className={`transition-transform ${activeDropdown === 'about-mobile' ? 'rotate-180' : ''}`} />
                  </button>
                  {activeDropdown === 'about-mobile' && (
                    <div className="pl-4 mt-2 space-y-2 border-l-2 border-[#39ff14]/50">
                      {menuItems.about.map((item) => (
                        <Link
                          key={item.slug}
                          to={`/about/${item.slug}`}
                          className="block py-2 text-[#39ff14]/80 text-sm"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link to="/contact" className="mobile-nav-link text-[#39ff14]" onClick={() => setMobileMenuOpen(false)}>
                  Nous contacter
                </Link>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Search Overlay */}
      <SearchBar isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};

export default Header;
