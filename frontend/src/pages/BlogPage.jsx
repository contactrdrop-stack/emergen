import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogPosts, menuItems } from '../data/mock';
import { Calendar, ArrowRight } from 'lucide-react';

const categoryTitles = {
  tous: 'Tous les articles',
  actualites: 'Actualités sportives',
  conseils: 'Conseils & entraînements',
  interviews: 'Interviews / Collaborateurs',
  promotions: 'Promotions & nouveautés'
};

const BlogPage = () => {
  const { category } = useParams();
  
  const filteredPosts = category === 'tous' 
    ? blogPosts 
    : blogPosts.filter(p => p.category === category);

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
            Notre <span className="text-[#39ff14] neon-text-green">Blog</span>
          </h1>
          <p className="text-gray-400 text-lg">
            Actualités, conseils et tendances du monde sportif
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {menuItems.blog.map((item) => (
            <Link
              key={item.slug}
              to={`/blog/${item.slug}`}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                category === item.slug
                  ? 'bg-[#39ff14] text-black'
                  : 'bg-[#1a1a1a] text-gray-400 hover:text-[#39ff14] border border-[#39ff14]/20'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Category Title */}
        <h2 className="text-2xl font-bold text-white mb-8">
          {categoryTitles[category] || 'Articles'}
        </h2>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="group bg-[#1a1a1a] rounded-2xl overflow-hidden border border-[#39ff14]/10 hover:border-[#39ff14]/40 transition-all"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 bg-[#39ff14]/20 text-[#39ff14] text-xs font-medium rounded-full uppercase">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1 text-gray-500 text-xs">
                    <Calendar size={12} />
                    {new Date(post.date).toLocaleDateString('fr-FR')}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#39ff14] transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {post.excerpt}
                </p>
                <button className="flex items-center gap-2 text-[#39ff14] font-semibold text-sm hover:underline">
                  Lire la suite <ArrowRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Empty State */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">Aucun article dans cette catégorie.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogPage;
