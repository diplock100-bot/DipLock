
import React, { useState } from 'react';
import { Box, Sparkles, X, Coins, Gem, ScrollText } from 'lucide-react';
import { TowerType, Rarity, TowerCollection } from '../types';
import { TOWERS, RARITY_COLORS, GACHA_COST } from '../constants';

interface GachaProps {
  gems: number;
  collection: Record<TowerType, TowerCollection>;
  setCollection: React.Dispatch<React.SetStateAction<Record<TowerType, TowerCollection>>>;
  onUpdateGems: (n: number) => void;
  onClose: () => void;
}

export const GachaSystem: React.FC<GachaProps> = ({ gems, collection, setCollection, onUpdateGems, onClose }) => {
  const [isOpening, setIsOpening] = useState(false);
  const [result, setResult] = useState<{ tower: any, isNew: boolean, isShard: boolean } | null>(null);

  const pull = () => {
    if (gems < GACHA_COST) return;
    onUpdateGems(-GACHA_COST);
    setIsOpening(true);
    setResult(null);

    setTimeout(() => {
      const allTypes = Object.keys(TOWERS) as TowerType[];
      const randomType = allTypes[Math.floor(Math.random() * allTypes.length)];
      const tower = TOWERS[randomType];
      
      const isNew = !collection[randomType].unlocked;
      const isShard = !isNew;

      setCollection(prev => ({
        ...prev,
        [randomType]: {
          ...prev[randomType],
          unlocked: true,
          shards: prev[randomType].shards + (isShard ? 1 : 0)
        }
      }));

      setResult({ tower, isNew, isShard });
      setIsOpening(false);
    }, 1500);
  };

  return (
    <div className="absolute inset-0 z-[200] bg-slate-950/95 backdrop-blur-xl flex items-center justify-center p-4">
      <button onClick={onClose} className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors">
        <X size={40} />
      </button>

      <div className="w-full max-w-4xl flex flex-col items-center">
        {!result && !isOpening && (
          <div className="text-center animate-in fade-in zoom-in duration-500">
             <div className="relative mb-12">
               <Box size={160} className="text-indigo-500 animate-bounce" />
               <Sparkles className="absolute -top-4 -right-4 text-yellow-400 animate-pulse" size={48} />
             </div>
             <h2 className="text-5xl font-game text-white mb-4 italic">GRAND SUMMON</h2>
             <p className="text-slate-400 mb-8 max-w-md mx-auto">Get new characters or shards to evolve your current heroes into their Awakened forms!</p>
             
             <button 
               onClick={pull}
               disabled={gems < GACHA_COST}
               className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:grayscale px-12 py-5 rounded-full font-game text-2xl flex items-center gap-4 border-b-8 border-indigo-900 active:border-b-0 active:translate-y-2 transition-all"
             >
               OPEN BOX <span className="flex items-center gap-1 text-yellow-400"><Gem size={24}/> {GACHA_COST}</span>
             </button>
          </div>
        )}

        {isOpening && (
          <div className="flex flex-col items-center animate-pulse">
            <Box size={200} className="text-yellow-400 animate-spin duration-[3000ms]" />
            <p className="mt-8 font-game text-2xl text-yellow-400 tracking-widest italic">OPENING...</p>
          </div>
        )}

        {result && (
          <div className="flex flex-col items-center animate-in zoom-in duration-500 text-center">
             <div className="w-48 h-48 rounded-[3rem] flex items-center justify-center shadow-[0_0_50px_rgba(255,255,255,0.2)] mb-8" 
                  style={{ backgroundColor: result.tower.color, boxShadow: `0 0 80px ${RARITY_COLORS[result.tower.rarity]}44` }}>
                <span className="text-8xl font-game text-slate-900">{result.tower.name[0]}</span>
             </div>
             
             <div className="uppercase tracking-[0.4em] font-bold text-sm mb-2" style={{ color: RARITY_COLORS[result.tower.rarity] }}>
               {result.tower.rarity}
             </div>
             <h3 className="text-6xl font-game text-white mb-4 italic">{result.tower.name}</h3>
             
             {result.isNew ? (
               <div className="bg-green-500 text-white px-6 py-2 rounded-full font-bold animate-bounce flex items-center gap-2">
                 <Sparkles size={20} /> NEW UNLOCKED!
               </div>
             ) : (
               <div className="bg-blue-500 text-white px-6 py-2 rounded-full font-bold flex items-center gap-2">
                 <ScrollText size={20} /> OBTAINED 1 SHARD
               </div>
             )}

             <button onClick={() => setResult(null)} className="mt-12 text-white/50 hover:text-white underline font-bold tracking-widest">CONTINUE</button>
          </div>
        )}
      </div>
    </div>
  );
};
