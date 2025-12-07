import React from 'react';
import { Star, Heart } from 'lucide-react';

const PetProfile = ({ pet, isSelected, onClick }) => {
  return (
    <div 
      className={`relative bg-white/60 backdrop-blur-md rounded-2xl p-6 border transition-all duration-300 cursor-pointer hover:shadow-lg hover:scale-105 ${
        isSelected 
          ? 'border-purple-300 shadow-lg ring-2 ring-purple-200' 
          : 'border-white/20 hover:border-purple-200'
      }`}
      onClick={onClick}
    >
      {/* Selected Indicator */}
      {isSelected && (
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center">
          <Star className="w-4 h-4 text-white fill-white" />
        </div>
      )}

      {/* Pet Avatar */}
      <div className={`w-16 h-16 ${pet.color} rounded-full flex items-center justify-center text-3xl mb-4 mx-auto`}>
        {pet.avatar}
      </div>

      {/* Pet Info */}
      <div className="text-center">
        <h3 className="text-lg font-bold text-gray-800 mb-1">{pet.name}</h3>
        <p className="text-sm text-gray-600 mb-2">{pet.breed}</p>
        <div className="flex items-center justify-center space-x-4 text-xs text-gray-500">
          <span>{pet.species}</span>
          <span>•</span>
          <span>{pet.age} years old</span>
        </div>
      </div>

      {/* Favorite Indicator */}
      <div className="flex justify-center mt-4">
        <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center">
          <Heart className="w-4 h-4 text-red-500 fill-red-500" />
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-white/20">
        <div className="text-center">
          <div className="text-sm font-semibold text-green-600">Healthy</div>
          <div className="text-xs text-gray-500">Status</div>
        </div>
        <div className="text-center">
          <div className="text-sm font-semibold text-blue-600">Active</div>
          <div className="text-xs text-gray-500">Mood</div>
        </div>
      </div>
    </div>
  );
};

export default PetProfile;