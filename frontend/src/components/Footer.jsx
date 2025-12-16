import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0a0a0a] border-t border-[#39ff14]/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Logo & Social */}
          <div>
            <Link to="/" className="inline-block mb-6">
              <span className="text-2xl font-black text-[#39ff14] neon-text-green">
                FORCE FIT
              </span>
            </Link>
            <p className="text-gray-400 text-sm mb-6">
              Le numéro 1 des accessoires de sport haut de gamme. Équipez-vous comme un pro.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#39ff14]/50 flex items-center justify-center text-[#39ff14] hover:bg-[#39ff14]/20 transition-all"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#39ff14]/50 flex items-center justify-center text-[#39ff14] hover:bg-[#39ff14]/20 transition-all"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#39ff14]/50 flex items-center justify-center text-[#39ff14] hover:bg-[#39ff14]/20 transition-all"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#39ff14]/50 flex items-center justify-center text-[#39ff14] hover:bg-[#39ff14]/20 transition-all"
              >
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links - Hommes */}
          <div>
            <h4 className="text-[#00bfff] font-bold mb-4 neon-text-blue-subtle">HOMMES</h4>
            <ul className="space-y-3">
              <li><Link to="/hommes/football" className="text-gray-400 hover:text-[#00bfff] transition-colors text-sm">Football</Link></li>
              <li><Link to="/hommes/basket" className="text-gray-400 hover:text-[#00bfff] transition-colors text-sm">Basket</Link></li>
              <li><Link to="/hommes/tennis" className="text-gray-400 hover:text-[#00bfff] transition-colors text-sm">Tennis</Link></li>
              <li><Link to="/hommes/rugby" className="text-gray-400 hover:text-[#00bfff] transition-colors text-sm">Rugby</Link></li>
              <li><Link to="/hommes/f1" className="text-gray-400 hover:text-[#00bfff] transition-colors text-sm">F1</Link></li>
            </ul>
          </div>

          {/* Quick Links - Femmes */}
          <div>
            <h4 className="text-[#ff1493] font-bold mb-4 neon-text-pink-subtle">FEMMES</h4>
            <ul className="space-y-3">
              <li><Link to="/femmes/football-feminin" className="text-gray-400 hover:text-[#ff1493] transition-colors text-sm">Football féminin</Link></li>
              <li><Link to="/femmes/basket-feminin" className="text-gray-400 hover:text-[#ff1493] transition-colors text-sm">Basket</Link></li>
              <li><Link to="/femmes/tennis-feminin" className="text-gray-400 hover:text-[#ff1493] transition-colors text-sm">Tennis</Link></li>
              <li><Link to="/femmes/fitness" className="text-gray-400 hover:text-[#ff1493] transition-colors text-sm">Fitness</Link></li>
              <li><Link to="/femmes/yoga" className="text-gray-400 hover:text-[#ff1493] transition-colors text-sm">Yoga</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-[#39ff14] font-bold mb-4 neon-text-green-subtle">CONTACT</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li>📍 Genève, Suisse 🇨🇭</li>
              <li>📧 contact@forcefit.ch</li>
              <li>📞 +41 22 123 45 67</li>
            </ul>
            <Link
              to="/contact"
              className="inline-block mt-4 px-6 py-2 bg-transparent border border-[#39ff14] text-[#39ff14] rounded-full text-sm font-semibold hover:bg-[#39ff14]/20 transition-all"
            >
              Nous écrire
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#39ff14]/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2025 Force Fit. Marque suisse 🇨🇭 Tous droits réservés.
          </p>
          <div className="flex items-center gap-6 text-sm">
            <Link to="/mentions-legales" className="text-gray-500 hover:text-[#39ff14] transition-colors">
              Mentions légales
            </Link>
            <Link to="/cgv" className="text-gray-500 hover:text-[#39ff14] transition-colors">
              CGV
            </Link>
            <Link to="/confidentialite" className="text-gray-500 hover:text-[#39ff14] transition-colors">
              Confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
