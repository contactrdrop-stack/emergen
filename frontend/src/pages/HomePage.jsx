import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Trophy, Star, Sparkles } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import ArticleCard from '../components/ArticleCard';
import CollaboratorCard from '../components/CollaboratorCard';
import { products, articles, collaborators, blogPosts, categories } from '../data/mock';

const HomePage = () => {
  const newProducts = products.filter((p) => p.isNew).slice(0, 8);
  const promoProducts = products.filter((p) => p.isPromo).slice(0, 4);

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1591311630200-ffa9120a540f?w=1920"
            alt="Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent" />
          <div className="absolute inset-0 bg-[#0a0a0a]/40" />
        </div>

        {/* Neon Grid Effect */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(to right, #39ff1410 1px, transparent 1px),
              linear-gradient(to bottom, #39ff1410 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }} />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-6">
              <Zap className="text-[#39ff14] animate-pulse" size={24} />
              <span className="text-[#39ff14] font-semibold tracking-wider uppercase text-sm">
                Performance Élite
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-none">
              <span className="text-[#39ff14] neon-text-green animate-pulse-slow">FORCE</span>
              <br />
              <span className="text-white">FIT</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-xl">
              Le numéro 1 des accessoires de sport <span className="text-[#39ff14]">haut de gamme</span>. 
              Équipez-vous comme les pros.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/hommes/football"
                className="group px-8 py-4 bg-[#39ff14] text-black rounded-full font-bold text-lg hover:bg-[#39ff14]/80 transition-all transform hover:scale-105 flex items-center gap-2"
              >
                Découvrir
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/about/histoire"
                className="px-8 py-4 border-2 border-[#39ff14] text-[#39ff14] rounded-full font-bold text-lg hover:bg-[#39ff14]/10 transition-all"
              >
                Notre histoire
              </Link>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-[#39ff14]/20">
              <div>
                <span className="block text-3xl font-black text-[#39ff14]">50K+</span>
                <span className="text-gray-400 text-sm">Clients satisfaits</span>
              </div>
              <div>
                <span className="block text-3xl font-black text-[#39ff14]">500+</span>
                <span className="text-gray-400 text-sm">Produits premium</span>
              </div>
              <div>
                <span className="block text-3xl font-black text-[#39ff14]">24h</span>
                <span className="text-gray-400 text-sm">Livraison express</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-[#39ff14] rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-[#39ff14] rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Nouveautés Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="text-[#39ff14]" size={20} />
                <span className="text-[#39ff14] text-sm font-semibold uppercase tracking-wider">
                  Nouveautés
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-white">
                Nouveautés <span className="text-[#39ff14] neon-text-green">accessoires</span>
              </h2>
            </div>
            <Link
              to="/nouveautes"
              className="hidden md:flex items-center gap-2 text-[#39ff14] font-semibold hover:underline"
            >
              Voir tout <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Articles Sportifs Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#111]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Trophy className="text-[#39ff14]" size={20} />
                <span className="text-[#39ff14] text-sm font-semibold uppercase tracking-wider">
                  Actualités
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-white">
                Articles sportifs <span className="text-[#39ff14] neon-text-green">récents</span>
              </h2>
            </div>
            <Link
              to="/blog/actualites"
              className="hidden md:flex items-center gap-2 text-[#39ff14] font-semibold hover:underline"
            >
              Tous les articles <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* Promotions Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Neon Border Effect */}
        <div className="absolute inset-0 border-y-2 border-[#39ff14]/30" />
        
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#39ff14]/10 rounded-full mb-4">
              <span className="text-2xl">🔥</span>
              <span className="text-[#39ff14] font-bold">PROMOTIONS EXCLUSIVES</span>
              <span className="text-2xl">⚡</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white">
              Offres <span className="text-[#39ff14] neon-text-green">limitées</span>
            </h2>
            <p className="text-gray-400 mt-2">Profitez de nos réductions exceptionnelles</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {promoProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Collaborateurs Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#111]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Star className="text-[#39ff14]" size={20} />
                <span className="text-[#39ff14] text-sm font-semibold uppercase tracking-wider">
                  Notre Équipe
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-white">
                Nos <span className="text-[#39ff14] neon-text-green">collaborateurs</span>
              </h2>
            </div>
            <Link
              to="/about/equipe"
              className="hidden md:flex items-center gap-2 text-[#39ff14] font-semibold hover:underline"
            >
              Toute l'équipe <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {collaborators.slice(0, 6).map((collab) => (
              <CollaboratorCard key={collab.id} collaborator={collab} />
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-white">
                Notre <span className="text-[#39ff14] neon-text-green">Blog</span>
              </h2>
            </div>
            <Link
              to="/blog/tous"
              className="hidden md:flex items-center gap-2 text-[#39ff14] font-semibold hover:underline"
            >
              Tous les articles <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {blogPosts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.category}`}
                className="group bg-[#1a1a1a] rounded-xl overflow-hidden border border-[#39ff14]/10 hover:border-[#39ff14]/40 transition-all"
              >
                <div className="h-40 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[#39ff14]/60 text-xs uppercase">
                    {post.category}
                  </span>
                  <h3 className="text-white font-semibold mt-1 line-clamp-2 group-hover:text-[#39ff14] transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-500 text-sm mt-2">
                    {new Date(post.date).toLocaleDateString('fr-FR')}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#111] relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#39ff14] rounded-full filter blur-[150px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#00bfff] rounded-full filter blur-[150px]" />
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Prêt à <span className="text-[#39ff14] neon-text-green">performer</span> ?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Rejoignez la communauté Force Fit et accédez aux meilleurs équipements sportifs.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-10 py-5 bg-[#39ff14] text-black rounded-full font-bold text-xl hover:bg-[#39ff14]/80 transition-all transform hover:scale-105"
          >
            Nous contacter
            <ArrowRight size={24} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
