import React, { useState } from 'react';
import { Trophy, BarChart3, Users, Video, Newspaper } from 'lucide-react';

const ArticleCard = ({ article }) => {
  const [activeTab, setActiveTab] = useState('match');

  const tabs = [
    { id: 'match', icon: Trophy, label: 'Match' },
    { id: 'stats', icon: BarChart3, label: 'Stats' },
    { id: 'players', icon: Users, label: 'Joueurs' },
    { id: 'videos', icon: Video, label: 'Vidéos' },
    { id: 'reactions', icon: Newspaper, label: 'Réactions' }
  ];

  const genderColor = article.gender === 'femmes' ? '#ff1493' : '#00bfff';

  return (
    <div className="bg-[#1a1a1a] rounded-xl overflow-hidden border border-[#39ff14]/10 hover:border-[#39ff14]/30 transition-all">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
        <span
          className="absolute top-3 left-3 px-3 py-1 text-xs font-bold rounded-full"
          style={{ backgroundColor: genderColor, color: 'white' }}
        >
          {article.category.toUpperCase()}
        </span>
        <span className="absolute top-3 right-3 text-white/70 text-xs">
          {new Date(article.date).toLocaleDateString('fr-FR')}
        </span>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-white font-bold text-lg mb-2 line-clamp-2">
          {article.title}
        </h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {article.excerpt}
        </p>

        {/* Internal Menu Tabs */}
        <div className="flex items-center gap-1 mb-4 overflow-x-auto pb-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1 px-3 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'text-black'
                    : 'text-gray-400 hover:text-white bg-[#2a2a2a]'
                }`}
                style={{
                  backgroundColor: activeTab === tab.id ? genderColor : undefined
                }}
              >
                <Icon size={14} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="min-h-[80px] p-3 bg-[#0a0a0a] rounded-lg">
          {activeTab === 'match' && (
            <div className="text-center">
              <span className="text-3xl font-black" style={{ color: genderColor }}>
                {article.stats.score}
              </span>
              <p className="text-gray-400 text-sm mt-1">🏟️ Résultat final</p>
            </div>
          )}
          {activeTab === 'stats' && (
            <div className="grid grid-cols-2 gap-2 text-center">
              {Object.entries(article.stats).map(([key, value]) => (
                <div key={key} className="bg-[#1a1a1a] p-2 rounded">
                  <span className="block text-lg font-bold" style={{ color: genderColor }}>
                    {value}
                  </span>
                  <span className="text-gray-500 text-xs capitalize">{key}</span>
                </div>
              ))}
            </div>
          )}
          {activeTab === 'players' && (
            <div className="flex flex-wrap gap-2">
              {article.players.map((player) => (
                <span
                  key={player}
                  className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{ backgroundColor: `${genderColor}20`, color: genderColor }}
                >
                  👤 {player}
                </span>
              ))}
            </div>
          )}
          {activeTab === 'videos' && (
            <div className="text-center text-gray-400">
              <Video size={32} className="mx-auto mb-2" style={{ color: genderColor }} />
              <p className="text-sm">🎬 Vidéos disponibles bientôt</p>
            </div>
          )}
          {activeTab === 'reactions' && (
            <div className="text-center text-gray-400">
              <Newspaper size={32} className="mx-auto mb-2" style={{ color: genderColor }} />
              <p className="text-sm">📰 Réactions de la presse</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;
