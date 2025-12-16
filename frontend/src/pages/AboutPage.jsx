import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { menuItems, collaborators } from '../data/mock';
import CollaboratorCard from '../components/CollaboratorCard';
import { Target, Heart, Users, Handshake, Award, Rocket } from 'lucide-react';

const AboutPage = () => {
  const { section } = useParams();

  const renderContent = () => {
    switch (section) {
      case 'histoire':
        return (
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-black text-white mb-8">
              Notre <span className="text-[#39ff14] neon-text-green">Histoire</span>
            </h1>
            <div className="prose prose-invert max-w-none">
              <div className="bg-[#1a1a1a] rounded-2xl p-8 border border-[#39ff14]/20 mb-8">
                <img
                  src="https://images.unsplash.com/photo-1591311630200-ffa9120a540f?w=800"
                  alt="Force Fit Story"
                  className="w-full h-64 object-cover rounded-xl mb-6"
                />
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  Fondée en 2020, <span className="text-[#39ff14] font-bold">Force Fit</span> est née d'une passion commune pour le sport 
                  et l'excellence. Notre mission : rendre accessible à tous les athlètes, amateurs comme professionnels, 
                  les meilleurs équipements du marché.
                </p>
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  Ce qui a commencé comme un petit projet entre amis passionnés est rapidement devenu 
                  la référence en matière d'accessoires sportifs haut de gamme en France et en Europe.
                </p>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Aujourd'hui, avec plus de <span className="text-[#39ff14] font-bold">50 000 clients satisfaits</span> et 
                  une équipe de collaborateurs internationaux, nous continuons d'innover pour vous 
                  offrir le meilleur du sport.
                </p>
              </div>

              {/* Timeline */}
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-white mb-6">Notre parcours</h2>
                {[
                  { year: '2020', title: 'Création', desc: 'Lancement de Force Fit à Paris' },
                  { year: '2021', title: 'Expansion', desc: 'Ouverture à l\'international' },
                  { year: '2023', title: 'Partenariats', desc: 'Collaboration avec des athlètes pros' },
                  { year: '2025', title: 'Leader', desc: 'N°1 des accessoires sport premium' }
                ].map((item, index) => (
                  <div key={index} className="flex gap-6">
                    <div className="w-20 text-[#39ff14] font-black text-xl">{item.year}</div>
                    <div className="flex-1 bg-[#1a1a1a] rounded-xl p-4 border-l-4 border-[#39ff14]">
                      <h3 className="text-white font-bold">{item.title}</h3>
                      <p className="text-gray-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'equipe':
        return (
          <div>
            <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
              Notre <span className="text-[#39ff14] neon-text-green">Équipe</span>
            </h1>
            <p className="text-gray-400 text-lg mb-12 max-w-2xl">
              Une équipe internationale de passionnés du sport, unis par la même vision d'excellence.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {collaborators.map((collab) => (
                <CollaboratorCard key={collab.id} collaborator={collab} />
              ))}
            </div>
          </div>
        );

      case 'valeurs':
        return (
          <div className="max-w-5xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-black text-white mb-4 text-center">
              Nos <span className="text-[#39ff14] neon-text-green">Valeurs</span>
            </h1>
            <p className="text-gray-400 text-lg mb-12 text-center max-w-2xl mx-auto">
              Les principes qui guident chacune de nos actions
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: Target, title: 'Performance', desc: 'Nous sélectionnons uniquement les produits qui répondent aux standards les plus élevés.' },
                { icon: Heart, title: 'Passion', desc: 'Le sport est notre vie. Nous partageons cette flamme avec notre communauté.' },
                { icon: Users, title: 'Inclusivité', desc: 'Le sport est pour tous. Nous accompagnons chaque athlète dans son parcours.' },
                { icon: Rocket, title: 'Innovation', desc: 'Toujours à la pointe des nouvelles technologies sportives.' },
                { icon: Award, title: 'Excellence', desc: 'La qualité n\'est pas une option, c\'est notre engagement.' },
                { icon: Handshake, title: 'Confiance', desc: 'Relation durable avec nos clients et partenaires.' }
              ].map((value, index) => {
                const Icon = value.icon;
                return (
                  <div
                    key={index}
                    className="bg-[#1a1a1a] rounded-2xl p-6 border border-[#39ff14]/20 hover:border-[#39ff14]/40 transition-all"
                  >
                    <div className="w-14 h-14 rounded-xl bg-[#39ff14]/20 flex items-center justify-center mb-4">
                      <Icon className="text-[#39ff14]" size={28} />
                    </div>
                    <h3 className="text-white font-bold text-xl mb-2">{value.title}</h3>
                    <p className="text-gray-400">{value.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        );

      case 'partenaires':
        return (
          <div className="max-w-5xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-black text-white mb-4 text-center">
              Nos <span className="text-[#39ff14] neon-text-green">Partenaires</span>
            </h1>
            <p className="text-gray-400 text-lg mb-12 text-center max-w-2xl mx-auto">
              Ils nous font confiance et partagent notre vision
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {['Nike', 'Adidas', 'Puma', 'Under Armour', 'Reebok', 'New Balance', 'Asics', 'Wilson'].map((partner, index) => (
                <div
                  key={index}
                  className="bg-[#1a1a1a] rounded-xl p-8 border border-[#39ff14]/20 hover:border-[#39ff14]/40 transition-all flex items-center justify-center"
                >
                  <span className="text-white font-bold text-xl">{partner}</span>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {menuItems.about.map((item) => (
            <Link
              key={item.slug}
              to={`/about/${item.slug}`}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                section === item.slug
                  ? 'bg-[#39ff14] text-black'
                  : 'bg-[#1a1a1a] text-gray-400 hover:text-[#39ff14] border border-[#39ff14]/20'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {renderContent()}
      </div>
    </div>
  );
};

export default AboutPage;
