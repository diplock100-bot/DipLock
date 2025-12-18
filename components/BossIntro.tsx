import React, { useEffect, useState } from 'react';
import { Skull, AlertTriangle, Zap, Sparkles } from 'lucide-react';
import { playBossEvolutionSound } from '../utils/sounds';

interface BossIntroProps {
  boss: { name: string; title: string; quote: string; color: string };
  onComplete: () => void;
}

export const BossIntro: React.FC<BossIntroProps> = ({ boss, onComplete }) => {
  const [phase, setPhase] = useState<'alert' | 'name' | 'out'>('alert');
  const [showImpact, setShowImpact] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => {
      setPhase('name');
      setShowImpact(true);
      playBossEvolutionSound();
    }, 1500);
    const t2 = setTimeout(() => setPhase('out'), 4500);
    const t3 = setTimeout(onComplete, 5000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <div className={`absolute inset-0 z-[110] flex items-center justify-center transition-opacity duration-500 ${phase === 'out' ? 'opacity-0' : 'opacity-100'} ${showImpact ? 'boss-screen-shake' : ''}`}>
      <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" />
      
      {/* Background Energy Ring */}
      {phase === 'name' && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[600px] h-[600px] rounded-full border-[20px] border-white/5 energy-pulse" />
          <div className="absolute w-[400px] h-[400px] rounded-full border-[10px] border-white/10 energy-pulse" style={{ animationDirection: 'reverse', animationDuration: '2s' }} />
        </div>
      )}

      {/* Impact Flash Overlay */}
      {showImpact && (
        <div className="absolute inset-0 z-20 bg-white boss-impact-overlay pointer-events-none" />
      )}
      
      {phase === 'alert' && (
        <div className="relative z-10 flex flex-col items-center animate-in zoom-in duration-300">
          <div className="flex gap-4 mb-4">
            <AlertTriangle size={64} className="text-red-500 animate-pulse" />
            <AlertTriangle size={64} className="text-red-500 animate-pulse delay-75" />
            <AlertTriangle size={64} className="text-red-500 animate-pulse delay-150" />
          </div>
          <h2 className="text-6xl font-game text-red-500 tracking-tighter italic drop-shadow-[0_0_25px_rgba(239,68,68,1)]">
            DANGER
          </h2>
          <p className="text-2xl font-bold text-white uppercase tracking-[0.6em] mt-2 opacity-80">BOSS EVOLUTION</p>
        </div>
      )}

      {phase === 'name' && (
        <div className="relative z-10 w-full max-w-5xl px-8 flex flex-col items-center">
          <div 
            className="w-full py-12 border-y-[6px] border-white/30 flex flex-col items-center animate-in slide-in-from-left duration-500 shadow-[0_0_100px_rgba(0,0,0,1)]"
            style={{ 
              backgroundColor: `${boss.color}99`,
              boxShadow: `0 0 120px ${boss.color}44 inset, 0 0 60px ${boss.color}66`
            }}
          >
            <div className="flex items-center gap-6 mb-4">
              <Zap className="text-yellow-400 animate-bounce" size={40} />
              <div className="flex flex-col items-center">
                <span className="text-white font-bold uppercase tracking-[0.8em] text-lg mb-1">{boss.title}</span>
                <div className="h-1 w-32 bg-white/40 rounded-full" />
              </div>
              <Zap className="text-yellow-400 animate-bounce" size={40} />
            </div>

            <h2 className="text-8xl md:text-[10rem] font-game text-white drop-shadow-[0_8px_0_rgba(0,0,0,0.8)] italic tracking-tighter leading-none mb-4">
              {boss.name}
            </h2>

            <div className="flex items-center gap-2 text-white/50 font-bold uppercase tracking-widest text-sm">
              <Skull size={18} />
              FINAL FORM AWAKENED
              <Skull size={18} />
            </div>
          </div>
          
          <div className="mt-16 animate-in slide-in-from-bottom duration-700 delay-500 flex flex-col items-center">
            <div className="flex items-center gap-3 mb-4 text-yellow-400">
               <Sparkles size={24} className="animate-pulse" />
               <span className="font-game text-xl italic">ENTERING THE ARENA</span>
               <Sparkles size={24} className="animate-pulse" />
            </div>
            <p className="text-3xl md:text-5xl text-white font-game italic text-center max-w-2xl leading-tight drop-shadow-md">
              "{boss.quote}"
            </p>
          </div>
        </div>
      )}
    </div>
  );
};