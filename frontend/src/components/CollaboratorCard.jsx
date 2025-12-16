import React from 'react';

const CollaboratorCard = ({ collaborator }) => {
  return (
    <div className="group relative bg-[#1a1a1a] rounded-xl overflow-hidden border border-[#39ff14]/10 hover:border-[#39ff14]/40 transition-all duration-300">
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={collaborator.image}
          alt={collaborator.name}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
        
        {/* Country Badge */}
        <div className="absolute top-3 right-3 px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full">
          <span className="text-lg">{collaborator.flag}</span>
          <span className="text-white text-xs ml-1">{collaborator.country}</span>
        </div>

        {/* Specialty Emojis */}
        <div className="absolute top-3 left-3 text-2xl">
          {collaborator.emojis}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-[#39ff14] font-bold text-lg neon-text-green-subtle">
          {collaborator.name}
        </h3>
        <p className="text-gray-400 text-sm mt-1">
          {collaborator.specialty}
        </p>
        <p className="text-gray-500 text-xs mt-2 line-clamp-2">
          {collaborator.bio}
        </p>
      </div>
    </div>
  );
};

export default CollaboratorCard;
