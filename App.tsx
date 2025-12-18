
import React, { useState, useCallback, useEffect } from 'react';
import { GameCanvas } from './components/GameCanvas';
import { BossIntro } from './components/BossIntro';
import { GachaSystem } from './components/GachaSystem';
import { CharacterSprite } from './components/CharacterSprite';
import { TowerType, GameState, TowerInstance, Difficulty, TowerCollection, Rarity } from './types';
import { TOWERS, BOSSES, INITIAL_MONEY, INITIAL_LIVES, MAX_LEVEL, RARITY_COLORS } from './constants';
import { 
  Play, Pause, FastForward, 
  Coins, Gem,
  Heart, Swords,
  X, Box, Sparkles, TrendingUp,
  LayoutGrid, Sword, ShieldCheck, Save,
  Zap, Target, Crosshair
} from 'lucide-react';
import { playBossAlertSound, playEvolutionSound, playUpgradeSound } from './utils/sounds';

const SAVE_KEY = 'BBN_DEFENSE_PROG_V3';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(() => {
    const saved = localStorage.getItem(SAVE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          money: INITIAL_MONEY,
          gems: parsed.gems ?? 1500,
          lives: INITIAL_LIVES,
          wave: 0,
          isPaused: true,
          gameSpeed: 1,
          gameOver: false,
          victory: false,
          phase: 'menu',
          difficulty: 'normal',
          equippedTowers: parsed.equippedTowers ?? [TowerType.SPONGEBOB, TowerType.PATRICK, TowerType.LUFFY]
        };
      } catch (e) { console.error(e); }
    }
    return {
      money: INITIAL_MONEY,
      gems: 1500,
      lives: INITIAL_LIVES,
      wave: 0,
      isPaused: true,
      gameSpeed: 1,
      gameOver: false,
      victory: false,
      phase: 'menu',
      difficulty: 'normal',
      equippedTowers: [TowerType.SPONGEBOB, TowerType.PATRICK, TowerType.LUFFY]
    };
  });

  const [collection, setCollection] = useState<Record<TowerType, TowerCollection>>(() => {
    const saved = localStorage.getItem(SAVE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.collection) return parsed.collection;
      } catch (e) { console.error(e); }
    }
    const initial: any = {};
    (Object.keys(TOWERS) as TowerType[]).map(type => {
      initial[type] = {
        type,
        unlocked: TOWERS[type].rarity === Rarity.COMMON || TOWERS[type].type === TowerType.LUFFY,
        shards: 0,
        evolutionAvailable: false
      };
    });
    return initial;
  });

  // Save Effect
  useEffect(() => {
    const dataToSave = {
      gems: gameState.gems,
      collection,
      equippedTowers: gameState.equippedTowers
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(dataToSave));
  }, [gameState.gems, collection, gameState.equippedTowers]);

  const [selectedTowerType, setSelectedTowerType] = useState<TowerType | null>(null);
  const [activeTowerInfo, setActiveTowerInfo] = useState<TowerInstance | null>(null);
  const [currentBoss, setCurrentBoss] = useState<typeof BOSSES[0] | null>(null);

  const startGame = (difficulty: Difficulty) => {
    if (gameState.equippedTowers.length === 0) {
      alert("Please select at least one hero in the Crew menu!");
      return;
    }
    setGameState(prev => ({
      ...prev,
      money: difficulty === 'easy' ? 1500 : INITIAL_MONEY,
      lives: INITIAL_LIVES,
      wave: 0,
      isPaused: false,
      gameSpeed: 1,
      gameOver: false,
      victory: false,
      phase: 'playing',
      difficulty
    }));
  };

  const handleTowerPlaced = useCallback((cost: number) => {
    setGameState(prev => ({ ...prev, money: prev.money - cost }));
    setSelectedTowerType(null);
  }, []);

  const handleEnemyDefeated = useCallback((reward: number, gems: number) => {
    setGameState(prev => ({ ...prev, money: prev.money + reward, gems: prev.gems + gems }));
  }, []);

  const handleLifeLost = useCallback(() => {
    setGameState(prev => {
      const newLives = prev.lives - 1;
      if (newLives <= 0) return { ...prev, lives: 0, gameOver: true, isPaused: true, phase: 'gameOver' };
      return { ...prev, lives: newLives };
    });
  }, []);

  const handleWaveComplete = useCallback(() => {
    setGameState(prev => {
      const nextWave = prev.wave + 1;
      if (nextWave >= 250) return { ...prev, victory: true, isPaused: true, phase: 'victory' };
      
      if ((nextWave + 1) % 10 === 0) {
        const bossIndex = Math.min(Math.floor(nextWave / 10), BOSSES.length - 1);
        setCurrentBoss(BOSSES[bossIndex]);
        playBossAlertSound();
        return { ...prev, wave: nextWave, isPaused: true };
      }
      return { ...prev, wave: nextWave };
    });
  }, []);

  const getUpgradeCost = (type: TowerType, level: number) => {
    const base = TOWERS[type].baseCost;
    return Math.floor(base * 0.4 * Math.pow(1.35, level - 1));
  };

  const upgradeTower = () => {
    if (!activeTowerInfo) return;
    if (activeTowerInfo.level >= MAX_LEVEL) return;

    const cost = getUpgradeCost(activeTowerInfo.type, activeTowerInfo.level);
    if (gameState.money >= cost) {
      setGameState(p => ({ ...p, money: p.money - cost }));
      activeTowerInfo.level++;
      activeTowerInfo.lastUpgradeTime = Date.now();
      setActiveTowerInfo({ ...activeTowerInfo });
      playUpgradeSound();
    }
  };

  const toggleEquip = (type: TowerType) => {
    setGameState(prev => {
      const isEquipped = prev.equippedTowers.includes(type);
      if (isEquipped) {
        return { ...prev, equippedTowers: prev.equippedTowers.filter(t => t !== type) };
      } else {
        if (prev.equippedTowers.length >= 6) return prev;
        return { ...prev, equippedTowers: [...prev.equippedTowers, type] };
      }
    });
  };

  return (
    <div className="flex flex-col md:flex-row h-screen w-screen bg-slate-950 text-white overflow-hidden p-2 gap-4 relative">
      
      {gameState.phase === 'gacha' && (
        <GachaSystem 
          gems={gameState.gems} 
          onClose={() => setGameState(p => ({ ...p, phase: 'menu' }))}
          onUpdateGems={(n) => setGameState(p => ({ ...p, gems: p.gems + n }))}
          collection={collection}
          setCollection={setCollection}
        />
      )}

      {gameState.phase === 'inventory' && (
        <div className="absolute inset-0 z-[150] bg-slate-900 flex flex-col items-center p-8 overflow-y-auto">
          <div className="w-full max-w-6xl">
            <div className="flex justify-between items-center mb-10">
              <h1 className="text-6xl font-game text-indigo-400 italic">CREW QUARTERS</h1>
              <button onClick={() => setGameState(p => ({ ...p, phase: 'menu' }))} className="bg-slate-800 p-4 rounded-full hover:bg-slate-700 transition-all hover:rotate-90"><X size={32} /></button>
            </div>

            <div className="bg-slate-800/50 p-8 rounded-[3rem] border-2 border-indigo-500/30 mb-12 shadow-2xl">
              <h2 className="text-2xl font-game mb-6 flex items-center gap-3"><Sword className="text-indigo-400" /> BATTLE DECK ({gameState.equippedTowers.length}/6)</h2>
              <div className="grid grid-cols-6 gap-6">
                {[0,1,2,3,4,5].map(i => {
                  const type = gameState.equippedTowers[i];
                  return (
                    <div key={i} className={`aspect-square rounded-[2rem] border-4 flex flex-col items-center justify-center p-3 relative transition-all ${type ? 'border-indigo-500 bg-indigo-500/10 shadow-[0_0_20px_rgba(99,102,241,0.2)]' : 'border-dashed border-white/5 bg-black/40'}`}>
                      {type ? (
                        <>
                          <CharacterSprite type={type} size="lg" evolved={collection[type].evolutionAvailable} level={1} />
                          <span className="text-[10px] font-game text-center truncate w-full mt-3 text-indigo-200">{TOWERS[type].name}</span>
                          <button onClick={() => toggleEquip(type)} className="absolute inset-0 flex items-center justify-center bg-red-600/90 opacity-0 hover:opacity-100 transition-opacity font-game text-sm text-white">BENCH</button>
                        </>
                      ) : <span className="text-white/10 font-game text-5xl">?</span>}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 pb-24">
              {(Object.keys(TOWERS) as TowerType[]).map(type => {
                const tower = TOWERS[type];
                const coll = collection[type];
                if (!coll.unlocked) return null;
                const isEquipped = gameState.equippedTowers.includes(type);
                return (
                  <button 
                    key={type} 
                    onClick={() => toggleEquip(type)}
                    className={`p-6 rounded-[2.5rem] border-4 flex flex-col items-center relative transition-all duration-300 group ${isEquipped ? 'border-green-500 bg-green-500/20 scale-95' : 'border-white/5 bg-slate-800 hover:border-white/20 hover:scale-105'}`}
                  >
                    <CharacterSprite type={type} size="lg" evolved={coll.evolutionAvailable} />
                    <span className="font-game text-[10px] mt-4 mb-1 truncate w-full text-center">{tower.name}</span>
                    <span className="text-[8px] uppercase font-black opacity-60 tracking-[0.2em]" style={{ color: RARITY_COLORS[tower.rarity] }}>{tower.rarity}</span>
                    <div className="absolute inset-x-0 bottom-0 h-2 bg-white/5 overflow-hidden rounded-b-[2rem]">
                      <div className="h-full bg-indigo-500" style={{ width: `${Math.min(100, (coll.shards/tower.evolutionShards)*100)}%` }} />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {currentBoss && (
        <BossIntro boss={currentBoss} onComplete={() => { setCurrentBoss(null); setGameState(p => ({ ...p, isPaused: false })); }} />
      )}

      {gameState.phase === 'menu' && (
        <div className="absolute inset-0 z-[100] bg-slate-900 flex flex-col items-center justify-center p-4">
          <div className="text-center animate-in zoom-in duration-1000">
            <h1 className="text-8xl md:text-9xl font-game text-yellow-400 mb-2 italic drop-shadow-[0_15px_0_rgba(234,179,8,0.2)] tracking-tighter">BATTLE HEROES</h1>
            <p className="text-blue-400 font-bold tracking-[0.8em] mb-20 uppercase text-2xl">Awakened Legend • V3</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-2xl">
              <button onClick={() => startGame('normal')} className="bg-blue-600 hover:bg-blue-500 p-10 rounded-[3rem] font-game text-4xl border-b-8 border-blue-900 active:border-b-0 active:translate-y-2 transition-all shadow-2xl">
                START QUEST
              </button>
              <button onClick={() => setGameState(p => ({ ...p, phase: 'inventory' }))} className="bg-emerald-600 hover:bg-emerald-500 p-10 rounded-[3rem] font-game text-4xl border-b-8 border-emerald-900 active:border-b-0 active:translate-y-2 transition-all shadow-2xl flex items-center justify-center gap-5">
                <LayoutGrid size={40} /> CREW
              </button>
              <button onClick={() => setGameState(p => ({ ...p, phase: 'gacha' }))} className="bg-purple-600 hover:bg-purple-500 p-10 rounded-[3rem] font-game text-4xl border-b-8 border-purple-900 active:border-b-0 active:translate-y-2 transition-all col-span-full flex items-center justify-center gap-6 shadow-2xl">
                <Box size={40} /> SUMMON HEROES
              </button>
            </div>
            <div className="mt-12 flex items-center justify-center gap-3 text-slate-500 text-sm font-black uppercase tracking-widest opacity-60">
              <Save size={20} className="animate-pulse" /> Progress Auto-Saved
            </div>
          </div>
        </div>
      )}

      {/* Sidebar UI */}
      <div className="w-full md:w-96 flex flex-col gap-4 bg-slate-900/95 rounded-[3rem] p-8 border border-white/10 overflow-y-auto shadow-2xl">
        <div className="flex justify-between items-center mb-4 bg-black/40 p-4 rounded-3xl border border-white/5">
           <div className="flex items-center gap-2">
              <Coins size={26} className="text-yellow-400" />
              <span className="font-game text-2xl text-yellow-400">{gameState.money}</span>
           </div>
           <div className="flex items-center gap-2">
              <Gem size={26} className="text-purple-400" />
              <span className="font-game text-2xl text-purple-400">{gameState.gems}</span>
           </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-2">
           <div className="bg-slate-800 p-5 rounded-3xl flex flex-col items-center border border-white/5 shadow-inner">
              <Heart className="text-red-500 mb-1" size={28} />
              <span className="font-game text-3xl">{gameState.lives}</span>
           </div>
           <div className="bg-slate-800 p-5 rounded-3xl flex flex-col items-center border border-white/5 shadow-inner">
              <Swords className="text-blue-500 mb-1" size={28} />
              <span className="font-game text-sm uppercase opacity-70">WAVE {gameState.wave + 1}</span>
           </div>
        </div>

        <div className="flex gap-2">
          <button onClick={() => setGameState(p => ({ ...p, isPaused: !p.isPaused }))} className="flex-1 py-5 bg-indigo-600 rounded-3xl font-game text-xl flex items-center justify-center gap-4 hover:bg-indigo-500 shadow-lg active:scale-95 transition-all">
            {gameState.isPaused ? <Play size={28} /> : <Pause size={28} />}
            {gameState.isPaused ? 'RESUME' : 'PAUSE'}
          </button>
          <button onClick={() => setGameState(p => ({ ...p, gameSpeed: p.gameSpeed === 1 ? 2 : 1 }))} className={`px-8 rounded-3xl transition-all shadow-lg ${gameState.gameSpeed > 1 ? 'bg-orange-500 scale-105 shadow-orange-500/40' : 'bg-slate-700 hover:bg-slate-600'}`}>
            <FastForward size={28} />
          </button>
        </div>

        <div className="flex-1">
          {activeTowerInfo ? (
            <div className="bg-slate-800/95 p-6 rounded-[2.5rem] border-4 border-indigo-500 animate-in zoom-in duration-300 shadow-2xl h-full flex flex-col">
               <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-4">
                    <CharacterSprite type={activeTowerInfo.type} size="md" evolved={collection[activeTowerInfo.type].evolutionAvailable} level={activeTowerInfo.level} />
                    <div>
                      <h2 className="text-xl font-game text-white leading-none mb-1">{TOWERS[activeTowerInfo.type].name}</h2>
                      <p className="text-[8px] font-black uppercase tracking-[0.3em]" style={{ color: RARITY_COLORS[TOWERS[activeTowerInfo.type].rarity] }}>
                         {TOWERS[activeTowerInfo.type].rarity}
                      </p>
                    </div>
                  </div>
                  <button onClick={() => setActiveTowerInfo(null)} className="p-2 hover:bg-white/10 rounded-2xl transition-all"><X size={20}/></button>
               </div>

               {activeTowerInfo.type === TowerType.LUFFY && (
                  <div className="text-[10px] font-game text-yellow-400 text-center uppercase tracking-widest mb-4 bg-black/40 py-2 rounded-xl border border-yellow-400/20">
                      {activeTowerInfo.level >= 40 ? 'SUN GOD NIKA (G5)' :
                      activeTowerInfo.level >= 30 ? 'BOUNDMAN (G4)' :
                      activeTowerInfo.level >= 20 ? 'BALLOON (G3)' :
                      activeTowerInfo.level >= 10 ? 'STEAM (G2)' : 'BASE FORM'}
                  </div>
               )}

               <div className="flex-1 flex flex-col justify-center">
                  <div className="text-center mb-6">
                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">CURRENT RANK</div>
                    <div className="text-4xl font-game text-white">LEVEL {activeTowerInfo.level}</div>
                  </div>

                  {activeTowerInfo.level < MAX_LEVEL ? (
                    <button 
                      disabled={gameState.money < getUpgradeCost(activeTowerInfo.type, activeTowerInfo.level)}
                      onClick={upgradeTower}
                      className="w-full py-6 bg-yellow-400 hover:bg-yellow-300 disabled:opacity-40 rounded-[2rem] text-slate-950 font-game flex flex-col items-center justify-center transition-all shadow-lg active:scale-95"
                    >
                      <div className="flex items-center gap-2 text-2xl"><TrendingUp /> AWAKEN POWER</div>
                      <div className="flex items-center gap-1 text-sm mt-1 font-bold"><Coins size={16}/> {getUpgradeCost(activeTowerInfo.type, activeTowerInfo.level)}</div>
                    </button>
                  ) : (
                    <div className="w-full py-6 bg-indigo-900/50 rounded-[2rem] text-indigo-400 font-game text-center border border-indigo-500/30">
                       MAX AWAKENED
                    </div>
                  )}
               </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 max-h-[450px] overflow-y-auto pr-2 custom-scrollbar">
              {gameState.equippedTowers.map(type => (
                <button 
                  key={type}
                  onClick={() => { setSelectedTowerType(type); setActiveTowerInfo(null); }}
                  className={`p-5 rounded-[2.5rem] border-4 transition-all duration-300 flex flex-col items-center gap-3 group relative overflow-hidden
                    ${selectedTowerType === type ? 'border-yellow-400 bg-yellow-400/10 shadow-[0_0_20px_rgba(250,204,21,0.3)]' : 'border-white/5 bg-slate-800 hover:border-white/20 hover:scale-105'}
                  `}
                >
                  <CharacterSprite type={type} size="md" evolved={collection[type].evolutionAvailable} level={1} />
                  <span className="text-[10px] font-game truncate w-full text-center mt-1">{TOWERS[type].name}</span>
                  <div className="flex items-center gap-2 text-[10px] text-yellow-400 font-black bg-black/50 px-4 py-1.5 rounded-full border border-white/5">
                     <Coins size={12} /> {TOWERS[type].baseCost}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 relative bg-black/50 rounded-[4rem] border-[12px] border-white/5 overflow-hidden shadow-2xl">
        <GameCanvas 
          gameState={gameState}
          selectedTowerType={selectedTowerType}
          activeTowerId={activeTowerInfo?.id || null}
          collection={collection}
          onTowerPlaced={handleTowerPlaced}
          onEnemyDefeated={handleEnemyDefeated}
          onLifeLost={handleLifeLost}
          onWaveComplete={handleWaveComplete}
          onTowerSelected={(info) => { setActiveTowerInfo(info); setSelectedTowerType(null); }}
        />
      </div>
    </div>
  );
};

export default App;
