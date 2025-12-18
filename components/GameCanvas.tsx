
import React, { useRef, useEffect, useState, useCallback } from 'react';
import { 
  TowerType, TowerInstance, Enemy, Projectile, GameState, Point, TowerCollection, EnemyType, Rarity
} from '../types';
import { 
  CANVAS_WIDTH, CANVAS_HEIGHT, GRID_SIZE, PATH, TOWERS, STAT_UPGRADE_MULTIPLIER, FIRE_RATE_UPGRADE_MULTIPLIER, MAX_LEVEL, RARITY_COLORS
} from '../constants';
import { playShootSound, playHitSound, playDeathSound } from '../utils/sounds';

interface GameCanvasProps {
  gameState: GameState;
  selectedTowerType: TowerType | null;
  activeTowerId: string | null;
  collection: Record<TowerType, TowerCollection>;
  onTowerPlaced: (cost: number) => void;
  onEnemyDefeated: (reward: number, gems: number) => void;
  onLifeLost: () => void;
  onWaveComplete: () => void;
  onTowerSelected: (info: TowerInstance | null) => void;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({
  gameState, selectedTowerType, activeTowerId, collection,
  onTowerPlaced, onEnemyDefeated, onLifeLost, onWaveComplete, onTowerSelected
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<{
    towers: TowerInstance[];
    enemies: Enemy[];
    projectiles: Projectile[];
    frameCount: number;
    spawnTimer: number;
    enemiesToSpawn: number;
    currentWaveActive: boolean;
  }>({
    towers: [],
    enemies: [],
    projectiles: [],
    frameCount: 0,
    spawnTimer: 0,
    enemiesToSpawn: 0,
    currentWaveActive: false
  });

  const [mousePos, setMousePos] = useState<Point>({ x: -1000, y: -1000 });

  useEffect(() => {
    if (gameState.phase === 'menu') {
        engineRef.current = { towers: [], enemies: [], projectiles: [], frameCount: 0, spawnTimer: 0, enemiesToSpawn: 0, currentWaveActive: false };
    }
  }, [gameState.phase]);

  const getInternalCoords = (e: React.MouseEvent | MouseEvent): Point | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY
    };
  };

  const drawEnemySprite = (ctx: CanvasRenderingContext2D, enemy: Enemy, frame: number) => {
    const { x, y, type, color, hp, maxHp, isRaging } = enemy;
    const isHit = enemy.lastHitFrame && (frame - enemy.lastHitFrame < 5);
    const size = type === 'boss' ? 38 : (type.includes('giant') || type === 'sea_beast') ? 35 : 18;
    const hitShake = isHit ? Math.sin(frame * 2) * 8 : 0;
    const hover = Math.sin(frame * 0.15) * 4;

    ctx.save();
    ctx.translate(x + hitShake, y + hover);

    if (type === 'boss') {
      const auraPulse = Math.sin(frame * 0.1) * 10;
      const auraColor = isRaging ? 'rgba(239, 68, 68, 0.4)' : 'rgba(124, 58, 237, 0.3)';
      ctx.shadowBlur = 40 + auraPulse;
      ctx.shadowColor = auraColor;
      
      ctx.fillStyle = auraColor;
      ctx.beginPath();
      ctx.arc(0, 0, size * 1.5 + auraPulse, 0, Math.PI * 2);
      ctx.fill();

      const abilityProgress = (frame % 60) / 60;
      if (abilityProgress < 0.5) {
        ctx.strokeStyle = isRaging ? 'rgba(239, 68, 68, ' + (1 - abilityProgress * 2) + ')' : 'rgba(255, 255, 255, ' + (1 - abilityProgress * 2) + ')';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, size * (1 + abilityProgress * 4), 0, Math.PI * 2);
        ctx.stroke();
      }

      if (isRaging) {
        ctx.fillStyle = '#ef4444';
        for(let i=0; i<3; i++) {
          const sx = Math.sin(frame * 0.5 + i) * size * 1.2;
          const sy = Math.cos(frame * 0.5 + i) * size * 1.2;
          ctx.fillRect(sx, sy, 4, 4);
        }
      }
    }

    if (isHit) {
      ctx.shadowBlur = type === 'boss' ? 30 : 15;
      ctx.shadowColor = 'white';
    }

    switch (type) {
      case 'sea_beast':
        ctx.fillStyle = '#1e3a8a';
        ctx.beginPath();
        ctx.ellipse(0, 0, size, size * 0.6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3b82f6';
        ctx.beginPath();
        ctx.arc(-size/2, -size/4, size/3, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 'ghost_pirate':
        ctx.globalAlpha = 0.6;
        ctx.fillStyle = '#94a3b8';
        ctx.beginPath(); ctx.roundRect(-size, -size, size*2, size*2, 10); ctx.fill();
        ctx.fillStyle = 'black';
        ctx.beginPath(); ctx.arc(-size/3, -size/3, 4, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.arc(size/3, -size/3, 4, 0, Math.PI*2); ctx.fill();
        ctx.globalAlpha = 1.0;
        break;
      case 'robot_heavy':
        ctx.fillStyle = '#334155';
        ctx.fillRect(-size, -size, size*2, size*2);
        ctx.fillStyle = '#facc15';
        ctx.fillRect(-size + 4, -size + 4, 8, 8);
        ctx.fillRect(size - 12, -size + 4, 8, 8);
        break;
      case 'marine_recruit':
      case 'marine_captain':
      case 'marine_admiral':
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath(); ctx.arc(0, 0, size, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = type === 'marine_admiral' ? '#ef4444' : '#1e293b'; 
        ctx.fillRect(-size, -size/2, size*2, size/2);
        break;
      case 'pirate_fodder':
      case 'pirate_elite':
      case 'pirate_giant':
        ctx.fillStyle = color;
        ctx.beginPath(); ctx.roundRect(-size, -size, size*2, size*2, 6); ctx.fill();
        ctx.fillStyle = 'black'; 
        ctx.beginPath(); ctx.arc(0, -size/2, size/3, 0, Math.PI*2); ctx.fill();
        break;
      case 'jellyfish_pink':
      case 'jellyfish_blue':
      case 'jellyfish_king':
        ctx.fillStyle = color;
        ctx.beginPath(); ctx.arc(0, 0, size, Math.PI, 0); 
        ctx.lineTo(size, size/2); ctx.lineTo(-size, size/2); ctx.fill();
        ctx.strokeStyle = color; ctx.lineWidth = 3;
        for(let i=-1; i<=1; i++) {
          ctx.beginPath(); ctx.moveTo(i*8, size/2); 
          ctx.quadraticCurveTo(i*8 + Math.sin(frame*0.2)*6, size, i*8, size+12); ctx.stroke();
        }
        break;
      case 'boss':
        ctx.fillStyle = color;
        if (isRaging) {
            ctx.fillStyle = frame % 10 < 5 ? '#ef4444' : color;
        }
        ctx.beginPath(); ctx.roundRect(-size, -size, size*2, size*2, 15); ctx.fill();
        ctx.strokeStyle = isRaging ? 'red' : 'white'; ctx.lineWidth = 5; ctx.stroke();
        break;
      default:
        ctx.fillStyle = color;
        ctx.beginPath(); ctx.arc(0, 0, size, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  };

  const update = useCallback(() => {
    if (gameState.isPaused || gameState.gameOver || gameState.victory || gameState.phase === 'menu') return;

    const { gameSpeed } = gameState;
    const engine = engineRef.current;
    engine.frameCount += gameSpeed;

    if (engine.enemiesToSpawn > 0) {
      engine.spawnTimer -= gameSpeed;
      if (engine.spawnTimer <= 0) {
        const wave = gameState.wave;
        const scale = Math.pow(1.15, wave); 
        
        const variants: EnemyType[] = [
          'jellyfish_pink', 'jellyfish_blue', 'marine_recruit', 'pirate_fodder', 
          'robot_basic', 'zombie', 'shadow', 'minion', 'tank', 'speedster', 'armored',
          'sea_beast', 'ghost_pirate', 'robot_heavy'
        ];
        
        let type: EnemyType = variants[Math.floor(Math.random() * variants.length)];
        if ((wave + 1) % 10 === 0 && engine.enemiesToSpawn === 1) type = 'boss';
        
        const enemy: Enemy = {
          id: Math.random().toString(36).substr(2, 9),
          x: PATH[0].x - 30, y: PATH[0].y,
          hp: (type === 'boss' ? 2000 : type === 'tank' || type === 'sea_beast' ? 450 : type === 'armored' || type === 'robot_heavy' ? 350 : 80) * scale,
          maxHp: (type === 'boss' ? 2000 : type === 'tank' || type === 'sea_beast' ? 450 : type === 'armored' || type === 'robot_heavy' ? 350 : 80) * scale,
          speed: (type === 'speedster' || type === 'ghost_pirate' ? 3.2 : type === 'boss' ? 0.35 : 1.3) + (wave * 0.01),
          reward: type === 'boss' ? 500 : 35,
          gems: type === 'boss' ? 200 : 10,
          pathIndex: 0,
          type,
          color: type === 'boss' ? '#7c3aed' : type === 'tank' ? '#334155' : '#64748b',
          isRaging: false
        };
        engine.enemies.push(enemy);
        engine.enemiesToSpawn--;
        engine.spawnTimer = Math.max(8, 45 - Math.floor(wave / 2)) / gameSpeed;
      }
    } else if (engine.enemies.length === 0 && engine.currentWaveActive) {
      engine.currentWaveActive = false;
      onWaveComplete();
    }

    if (!engine.currentWaveActive) {
      engine.enemiesToSpawn = 15 + Math.floor(gameState.wave * 4);
      engine.currentWaveActive = true;
      engine.spawnTimer = 60;
    }

    engine.enemies.forEach((enemy, index) => {
      if (enemy.type === 'boss' && enemy.hp < enemy.maxHp * 0.5) {
          enemy.isRaging = true;
          if (enemy.speed < 0.8) enemy.speed += 0.005;
      }

      const target = PATH[enemy.pathIndex + 1];
      if (!target) { engine.enemies.splice(index, 1); onLifeLost(); return; }
      const dx = target.x - enemy.x;
      const dy = target.y - enemy.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 5 * gameSpeed) { enemy.pathIndex++; } else {
        enemy.x += (dx / dist) * enemy.speed * gameSpeed;
        enemy.y += (dy / dist) * enemy.speed * gameSpeed;
      }
    });

    const now = Date.now();
    engine.towers.forEach(tower => {
      const config = TOWERS[tower.type];
      const coll = collection[tower.type];
      
      const statBonus = 1 + (tower.level - 1) * STAT_UPGRADE_MULTIPLIER;
      const fireRateBonus = 1 + (tower.level - 1) * FIRE_RATE_UPGRADE_MULTIPLIER;
      
      const currentRange = config.range * (1 + (tower.level-1)*0.2); 
      const currentFireRate = config.fireRate * fireRateBonus;
      
      let target = engine.enemies.find(e => e.id === tower.targetId);
      if (!target || Math.sqrt(Math.pow(target.x - tower.x, 2) + Math.pow(target.y - tower.y, 2)) > currentRange) {
        let minDist = currentRange;
        let best = null;
        engine.enemies.forEach(e => {
          const d = Math.sqrt(Math.pow(e.x - tower.x, 2) + Math.pow(e.y - tower.y, 2));
          if (d < minDist) { minDist = d; best = e; }
        });
        tower.targetId = best ? best.id : null;
        target = best || undefined;
      }

      if (target && now - tower.lastFired > (1000 / (currentFireRate * gameSpeed))) {
        engine.projectiles.push({
          id: Math.random().toString(36).substr(2, 9),
          x: tower.x, y: tower.y,
          startX: tower.x, startY: tower.y,
          targetId: target.id,
          damage: config.damage * statBonus,
          speed: config.projectileSpeed * gameSpeed, type: tower.type,
          level: tower.level,
          isEvolved: coll?.evolutionAvailable
        });
        tower.lastFired = now;
        tower.lastFiredFrame = engine.frameCount;
        playShootSound(tower.type);
      }
    });

    engine.projectiles.forEach((proj, index) => {
      const target = engine.enemies.find(e => e.id === proj.targetId);
      if (!target) { engine.projectiles.splice(index, 1); return; }
      const dx = target.x - proj.x; const dy = target.y - proj.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < proj.speed) {
        let finalDamage = proj.damage;
        if (target.type === 'armored' || target.type === 'robot_heavy') {
            const pen = (TOWERS[proj.type].rarity === Rarity.MYTHIC ? 0.9 : TOWERS[proj.type].rarity === Rarity.LEGENDARY ? 0.6 : 0.2);
            finalDamage *= (0.3 + pen);
        }
        
        target.hp -= finalDamage;
        target.lastHitFrame = engine.frameCount;
        engine.projectiles.splice(index, 1);
        playHitSound();
        if (target.hp <= 0) {
          const eIdx = engine.enemies.findIndex(e => e.id === target.id);
          if (eIdx !== -1) { 
            onEnemyDefeated(target.reward, target.gems); 
            playDeathSound(target.type === 'boss'); 
            engine.enemies.splice(eIdx, 1); 
          }
        }
      } else { 
        proj.x += (dx / dist) * proj.speed; 
        proj.y += (dy / dist) * proj.speed; 
      }
    });
  }, [gameState, onEnemyDefeated, onLifeLost, onWaveComplete, collection]);

  const draw = useCallback(() => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const engine = engineRef.current;
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = 62; ctx.strokeStyle = '#1e293b';
    ctx.beginPath(); ctx.moveTo(PATH[0].x, PATH[0].y); PATH.slice(1).forEach(p => ctx.lineTo(p.x, p.y)); ctx.stroke();
    ctx.lineWidth = 52; ctx.strokeStyle = '#334155'; ctx.stroke();

    engine.enemies.forEach(enemy => {
      drawEnemySprite(ctx, enemy, engine.frameCount);
      const barY = enemy.y - 45;
      ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(enemy.x - 26, barY, 52, 8);
      ctx.fillStyle = enemy.hp/enemy.maxHp > 0.5 ? '#22c55e' : '#ef4444'; 
      ctx.fillRect(enemy.x - 26, barY, 52 * (enemy.hp / enemy.maxHp), 8);
    });

    engine.towers.forEach(tower => {
      const config = TOWERS[tower.type];
      const isSelected = tower.id === activeTowerId;
      const bobOffset = Math.sin(engine.frameCount * 0.1) * 4;
      const rotation = isSelected ? Math.sin(engine.frameCount * 0.2) * 0.15 : 0;
      let popScale = 1;

      if (tower.lastUpgradeTime) {
        const elapsed = Date.now() - tower.lastUpgradeTime;
        if (elapsed < 600) popScale = 1 + Math.sin((elapsed/600) * Math.PI) * 0.4;
      }

      ctx.save();
      ctx.translate(tower.x, tower.y + bobOffset);
      ctx.rotate(rotation);
      ctx.scale(popScale, popScale);

      if (isSelected) {
        ctx.shadowBlur = 20; ctx.shadowColor = '#fbbf24';
        ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.roundRect(-24, -24, 48, 48, 12); ctx.stroke();
        
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0); // Reset for range circle
        ctx.shadowBlur = 0;
        ctx.fillStyle = 'rgba(255,255,255,0.07)'; 
        const currentRange = config.range * (1 + (tower.level-1)*0.2);
        ctx.beginPath(); ctx.arc(tower.x, tower.y + bobOffset, currentRange, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.4)'; ctx.lineWidth = 1; ctx.stroke();
        ctx.restore();
      }

      ctx.fillStyle = config.color;
      ctx.beginPath(); ctx.roundRect(-22, -22, 44, 44, 10); ctx.fill();
      if (collection[tower.type]?.evolutionAvailable) {
        ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 3; ctx.stroke();
      }

      // TOWER FIRE ANIMATIONS
      const framesSinceLastFire = engine.frameCount - tower.lastFiredFrame;
      if (framesSinceLastFire < 12) {
        const animProgress = framesSinceLastFire / 12;
        ctx.save();
        switch (tower.type) {
          case TowerType.LUFFY:
            // STRETCHING ARM ANIMATION (Starting from tower)
            ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 10; ctx.lineCap = 'round';
            // Determine target angle
            const target = engine.enemies.find(e => e.id === tower.targetId);
            if (target) {
                const angleToTarget = Math.atan2(target.y - tower.y, target.x - tower.x);
                ctx.rotate(angleToTarget);
                ctx.beginPath();
                ctx.moveTo(10, 0);
                // Arm stretches out and retracts
                const stretch = Math.sin(animProgress * Math.PI) * 50;
                ctx.lineTo(20 + stretch, 0);
                ctx.stroke();
                // Draw fist at tip
                ctx.fillStyle = '#ef4444';
                ctx.beginPath();
                ctx.arc(25 + stretch, 0, 12, 0, Math.PI * 2);
                ctx.fill();
                ctx.strokeStyle = 'black'; ctx.lineWidth = 2; ctx.stroke();
            }
            break;
          case TowerType.SPONGEBOB:
            // BUBBLE SHOOTING ANIMATION
            ctx.fillStyle = 'rgba(186, 230, 253, 0.8)';
            ctx.strokeStyle = 'white'; ctx.lineWidth = 2;
            for(let i=0; i<3; i++) {
                const offset = (i - 1) * 15;
                const dist = animProgress * 40;
                ctx.beginPath();
                ctx.arc(offset + Math.sin(animProgress * 10 + i) * 5, -30 - dist, 6, 0, Math.PI * 2);
                ctx.fill(); ctx.stroke();
            }
            break;
          case TowerType.ZORO:
            // SWORD SLASH ANIMATION
            ctx.strokeStyle = '#22c55e'; ctx.lineWidth = 8; ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.arc(0, 0, 40, -Math.PI/4 - animProgress*Math.PI, -Math.PI/4 + 0.5 - animProgress*Math.PI);
            ctx.stroke();
            break;
          case TowerType.NAMI:
            // LIGHTNING SPARK ANIMATION
            ctx.strokeStyle = '#60a5fa'; ctx.lineWidth = 3;
            ctx.shadowBlur = 15; ctx.shadowColor = '#60a5fa';
            for(let i=0; i<4; i++) {
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.lineTo((Math.random() - 0.5) * 60, (Math.random() - 0.5) * 60);
                ctx.stroke();
            }
            break;
        }
        ctx.restore();
      }

      ctx.fillStyle = 'white'; ctx.font = 'bold 12px Inter'; ctx.textAlign = 'center';
      ctx.fillText(`L.${tower.level}`, 0, 40);
      ctx.restore();
    });

    engine.projectiles.forEach(p => {
      const color = p.isEvolved || p.level >= 20 ? '#fbbf24' : TOWERS[p.type].color;
      ctx.save();
      
      // REVERTED TO PREVIOUS SIMPLE PROJECTILE STATES (Circular Sprites)
      switch (p.type) {
        case TowerType.LUFFY:
          ctx.fillStyle = '#ef4444';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 9 + (p.level * 0.1), 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#000'; ctx.lineWidth = 1.5; ctx.stroke();
          break;

        case TowerType.SPONGEBOB:
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)'; ctx.lineWidth = 2;
          ctx.fillStyle = 'rgba(186, 230, 253, 0.4)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 11 + (p.level * 0.1), 0, Math.PI * 2);
          ctx.fill(); ctx.stroke();
          ctx.fillStyle = 'white'; ctx.beginPath(); ctx.arc(p.x - 4, p.y - 4, 3, 0, Math.PI * 2); ctx.fill();
          break;

        case TowerType.ZORO:
          ctx.strokeStyle = '#22c55e'; ctx.lineWidth = 4 + (p.level * 0.1); ctx.lineCap = 'round';
          const angle = Math.atan2(p.y - p.startY, p.x - p.startX);
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(angle);
          ctx.beginPath(); ctx.moveTo(-15, -5); ctx.lineTo(15, 0); ctx.lineTo(-15, 5); ctx.stroke();
          ctx.restore();
          break;

        case TowerType.SANJI:
          ctx.fillStyle = '#f97316'; ctx.shadowBlur = 15; ctx.shadowColor = '#f97316';
          ctx.beginPath(); ctx.arc(p.x, p.y, 7 + (p.level * 0.1), 0, Math.PI * 2); ctx.fill();
          break;

        default:
          ctx.shadowBlur = p.level >= 30 ? 25 : 8; ctx.shadowColor = color;
          ctx.fillStyle = color; ctx.beginPath(); 
          const projSize = 8 + (p.level * 0.15);
          ctx.arc(p.x, p.y, projSize, 0, Math.PI * 2); ctx.fill();
          if (p.level >= 25) {
              ctx.fillStyle = 'white'; ctx.beginPath();
              ctx.arc(p.x, p.y, projSize * 0.4, 0, Math.PI * 2); ctx.fill();
          }
      }
      ctx.restore();
    });

    if (selectedTowerType) {
      ctx.globalAlpha = 0.5;
      ctx.fillStyle = TOWERS[selectedTowerType].color;
      ctx.beginPath(); ctx.roundRect(mousePos.x - 22, mousePos.y - 22, 44, 44, 12); ctx.fill();
      ctx.globalAlpha = 1;
    }
  }, [mousePos, selectedTowerType, activeTowerId, collection]);

  useEffect(() => {
    let anim = requestAnimationFrame(function loop() { update(); draw(); anim = requestAnimationFrame(loop); });
    return () => cancelAnimationFrame(anim);
  }, [update, draw]);

  const handleCanvasClick = (e: React.MouseEvent) => {
    const coords = getInternalCoords(e);
    if (!coords) return;
    if (selectedTowerType) {
      const cost = TOWERS[selectedTowerType].baseCost;
      if (gameState.money >= cost) {
        engineRef.current.towers.push({ 
          id: Math.random().toString(36).substr(2, 9), 
          type: selectedTowerType, x: coords.x, y: coords.y, 
          level: 1, evolution: 0, lastFired: 0, lastFiredFrame: 0, targetId: null 
        });
        onTowerPlaced(cost);
      }
    } else {
      const t = engineRef.current.towers.find(t => Math.sqrt(Math.pow(t.x-coords.x, 2) + Math.pow(t.y-coords.y, 2)) < 35);
      onTowerSelected(t || null);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const coords = getInternalCoords(e);
    if (coords) setMousePos(coords);
  };

  return (
    <canvas 
      ref={canvasRef} 
      width={CANVAS_WIDTH} 
      height={CANVAS_HEIGHT} 
      onClick={handleCanvasClick} 
      onMouseMove={handleMouseMove} 
      className="cursor-crosshair w-full h-full object-contain" 
    />
  );
};
