
import React from 'react';
import { Sparkles, Zap, Flame, Shield, Sword, Anchor, Skull, Sun, Moon, Wand2 } from 'lucide-react';
import { TowerType } from '../types';
import { TOWERS } from '../constants';

interface CharacterSpriteProps {
  type: TowerType;
  size?: 'sm' | 'md' | 'lg';
  evolved?: boolean;
  level?: number;
}

export const CharacterSprite: React.FC<CharacterSpriteProps> = ({ type, size = 'md', evolved, level = 1 }) => {
  const tower = TOWERS[type];
  const sizePx = size === 'sm' ? '32px' : size === 'md' ? '48px' : '64px';

  const renderFeatures = () => {
    // Unique Logic for Luffy Gears
    if (type === TowerType.LUFFY) {
      if (level >= 40) { // Gear 5
        return (
          <div className="relative w-full h-full bg-white rounded-full shadow-[0_0_20px_#fff] border-2 border-indigo-100 flex items-center justify-center animate-pulse">
            <Zap className="text-indigo-400" size={24} />
            <div className="absolute -top-2 w-10 h-6 bg-white rounded-full blur-md opacity-70" />
          </div>
        );
      }
      if (level >= 30) { // Gear 4
        return (
          <div className="relative w-full h-full bg-red-900 rounded-2xl border-4 border-black shadow-[0_0_15px_red] flex items-center justify-center">
            <div className="absolute inset-0 bg-red-600 opacity-20 animate-ping" />
            <Skull className="text-black" size={20} />
          </div>
        );
      }
      if (level >= 20) { // Gear 3
        return (
          <div className="relative w-full h-full bg-[#ef4444] rounded-lg border-2 border-black">
             <div className="absolute -right-4 -top-4 w-12 h-12 bg-red-800 rounded-full border-2 border-black" />
             <div className="absolute top-0 w-full h-1/3 bg-[#fde047] border-b border-red-600" />
          </div>
        );
      }
      if (level >= 10) { // Gear 2
        return (
          <div className="relative w-full h-full bg-pink-400 rounded-lg border-2 border-red-600 shadow-[0_0_10px_pink] animate-pulse">
             <div className="absolute top-0 w-full h-1/3 bg-[#fde047] border-b border-red-600" />
             <div className="absolute inset-x-0 bottom-0 h-1 bg-white opacity-40" />
          </div>
        );
      }
    }

    // Default character features
    switch (type) {
      case TowerType.SPONGEBOB:
        return (
          <div className={`relative w-full h-full ${evolved ? 'bg-cyan-200' : 'bg-[#fbbf24]'} rounded-sm overflow-hidden border-2 border-black/20 transition-colors`}>
            {evolved && <div className="absolute -top-1 w-full h-1/2 bg-indigo-600 rounded-t-full flex items-center justify-center"><Wand2 size={12} className="text-white" /></div>}
            <div className="absolute top-1 left-1 w-2 h-2 bg-yellow-600/30 rounded-full" />
            <div className="absolute bottom-0 left-0 w-full h-1/4 bg-[#5c4033]" />
          </div>
        );
      case TowerType.PATRICK:
        return (
          <div className={`relative w-full h-full ${evolved ? 'bg-purple-400' : 'bg-[#f472b6]'} rounded-t-full rounded-b-lg border-2 border-black/10`}>
             {evolved && <div className="absolute -top-2 left-1/2 -translate-x-1/2 text-yellow-400 animate-bounce"><Sparkles size={16} /></div>}
             <div className="absolute bottom-0 w-full h-1/3 bg-[#bef264] rounded-b-lg" />
          </div>
        );
      case TowerType.AKAINU:
        return (
          <div className="relative w-full h-full bg-red-950 rounded-lg border-2 border-red-600 overflow-hidden">
            <div className="absolute inset-0 bg-orange-600 opacity-40 animate-pulse" />
            <Flame className="text-orange-400 absolute inset-0 m-auto" size={24} />
          </div>
        );
      case TowerType.WHITEBEARD:
        return (
          <div className="relative w-full h-full bg-slate-50 rounded-t-full rounded-b-lg border-4 border-slate-300 shadow-[0_0_15px_white]">
            <div className="absolute top-1/2 w-full h-2 bg-slate-400" />
            <div className="absolute top-1 left-1/2 -translate-x-1/2"><Skull size={20} className="text-slate-500" /></div>
          </div>
        );
      case TowerType.ZORO:
        return (
          <div className={`relative w-full h-full ${level >= 30 ? 'bg-purple-900 shadow-[0_0_10px_purple]' : 'bg-[#166534]'} rounded-lg border-2 border-black/10`}>
             <div className="absolute top-0 w-full h-1/3 bg-[#22c55e] rounded-t-lg" />
             <div className="absolute bottom-2 right-2"><Sword size={16} className="text-white rotate-45" /></div>
             {level >= 30 && <div className="absolute inset-0 bg-purple-500/20 animate-pulse" />}
          </div>
        );
      case TowerType.KAIDO_TOWER:
        return (
          <div className="relative w-full h-full bg-[#4c1d95] rounded-xl border-4 border-purple-400 shadow-[0_0_20px_purple]">
            <div className="absolute -top-3 left-0 w-5 h-8 bg-slate-300 -rotate-12 rounded-t-full" />
            <div className="absolute -top-3 right-0 w-5 h-8 bg-slate-300 rotate-12 rounded-t-full" />
            <Zap className="text-yellow-400 absolute inset-0 m-auto animate-pulse" size={24} />
          </div>
        );
      default:
        return (
          <div className="relative w-full h-full rounded-lg border-2 border-black/10 flex items-center justify-center shadow-md overflow-hidden" style={{ backgroundColor: tower.color }}>
             <div className="absolute -inset-1 bg-white/10 skew-x-12" />
             <span className="relative z-10 text-white font-game text-xs drop-shadow-sm">{tower.name[0]}</span>
          </div>
        );
    }
  };

  return (
    <div 
      className={`relative flex items-center justify-center transition-all ${evolved ? 'animate-upgrade-glow scale-110' : 'hover:scale-105'}`}
      style={{ width: sizePx, height: sizePx }}
    >
      {renderFeatures()}
      {evolved && (
        <div className="absolute -top-2 -right-2 text-yellow-400 drop-shadow-md z-20">
          <Sparkles size={20} className="animate-pulse" />
        </div>
      )}
    </div>
  );
};
