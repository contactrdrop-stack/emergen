import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Menu, X, ChevronDown, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { menuItems } from '../data/mock';
import SearchBar from './SearchBar';

const Header = () => {
  const { cartCount, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const handleDropdown = (menu) => {
    setActiveDropdown(activeDropdown === menu ? null : menu);
  };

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

              {/* Hommes Dropdown */}
              <div className="relative group">
                <button
                  className="nav-link-neon text-[#39ff14] flex items-center gap-1"
                  onMouseEnter={() => setActiveDropdown('hommes')}
                >
                  Hommes <ChevronDown size={16} />
                </button>
                <div
                  className={`absolute top-full left-0 mt-2 w-48 bg-[#0a0a0a]/95 border border-[#00bfff]/50 rounded-lg overflow-hidden transition-all duration-300 ${activeDropdown === 'hommes' ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
                  onMouseEnter={() => setActiveDropdown('hommes')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  {menuItems.hommes.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/hommes/${item.slug}`}
                      className="block px-4 py-3 text-[#00bfff] hover:bg-[#00bfff]/20 transition-colors neon-text-blue-subtle"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Femmes Dropdown */}
              <div className="relative group">
                <button
                  className="nav-link-neon text-[#39ff14] flex items-center gap-1"
                  onMouseEnter={() => setActiveDropdown('femmes')}
                >
                  Femmes <ChevronDown size={16} />
                </button>
                <div
                  className={`absolute top-full left-0 mt-2 w-48 bg-[#0a0a0a]/95 border border-[#ff1493]/50 rounded-lg overflow-hidden transition-all duration-300 ${activeDropdown === 'femmes' ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
                  onMouseEnter={() => setActiveDropdown('femmes')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  {menuItems.femmes.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/femmes/${item.slug}`}
                      className="block px-4 py-3 text-[#ff1493] hover:bg-[#ff1493]/20 transition-colors neon-text-pink-subtle"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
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
            <div className="lg:hidden py-4 border-t border-[#39ff14]/20">
              <nav className="flex flex-col space-y-2">
                <Link to="/" className="mobile-nav-link text-[#39ff14]" onClick={() => setMobileMenuOpen(false)}>
                  Accueil
                </Link>
                
                <div>
                  <button
                    className="mobile-nav-link text-[#39ff14] w-full flex items-center justify-between"
                    onClick={() => handleDropdown('hommes-mobile')}
                  >
                    Hommes <ChevronDown size={16} className={`transition-transform ${activeDropdown === 'hommes-mobile' ? 'rotate-180' : ''}`} />
                  </button>
                  {activeDropdown === 'hommes-mobile' && (
                    <div className="pl-4 mt-2 space-y-2 border-l-2 border-[#00bfff]/50">
                      {menuItems.hommes.map((item) => (
                        <Link
                          key={item.slug}
                          to={`/hommes/${item.slug}`}
                          className="block py-2 text-[#00bfff] text-sm"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <button
                    className="mobile-nav-link text-[#39ff14] w-full flex items-center justify-between"
                    onClick={() => handleDropdown('femmes-mobile')}
                  >
                    Femmes <ChevronDown size={16} className={`transition-transform ${activeDropdown === 'femmes-mobile' ? 'rotate-180' : ''}`} />
                  </button>
                  {activeDropdown === 'femmes-mobile' && (
                    <div className="pl-4 mt-2 space-y-2 border-l-2 border-[#ff1493]/50">
                      {menuItems.femmes.map((item) => (
                        <Link
                          key={item.slug}
                          to={`/femmes/${item.slug}`}
                          className="block py-2 text-[#ff1493] text-sm"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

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
