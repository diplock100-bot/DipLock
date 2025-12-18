
import { TowerType, TowerConfig, Rarity, TowerRole, Point } from './types';

export const CANVAS_WIDTH = 800;
export const CANVAS_HEIGHT = 600;
export const GRID_SIZE = 40;

export const TOWERS: Record<TowerType, TowerConfig> = {
  // --- BIKINI BOTTOM (Starter Tier) ---
  [TowerType.SPONGEBOB]: { type: TowerType.SPONGEBOB, name: 'SpongeBob', rarity: Rarity.COMMON, role: TowerRole.DPS, baseCost: 100, damage: 20, range: 130, fireRate: 1.6, projectileSpeed: 7, color: '#fbbf24', description: 'Fast bubble hits.', ability: 'Bubble', evolutionShards: 5 },
  [TowerType.PATRICK]: { type: TowerType.PATRICK, name: 'Patrick', rarity: Rarity.COMMON, role: TowerRole.AOE, baseCost: 150, damage: 60, range: 110, fireRate: 0.5, projectileSpeed: 4, color: '#f472b6', description: 'Heavy area smash.', ability: 'Smash', evolutionShards: 5 },
  [TowerType.GARY]: { type: TowerType.GARY, name: 'Gary', rarity: Rarity.COMMON, role: TowerRole.SUPPORT, baseCost: 120, damage: 15, range: 140, fireRate: 0.8, projectileSpeed: 4, color: '#93c5fd', description: 'Slime slows enemies.', ability: 'Slime', evolutionShards: 5 },
  [TowerType.MRS_PUFF]: { type: TowerType.MRS_PUFF, name: 'Mrs. Puff', rarity: Rarity.COMMON, role: TowerRole.DPS, baseCost: 180, damage: 35, range: 120, fireRate: 1.1, projectileSpeed: 6, color: '#fef08a', description: 'Defensive puffer.', ability: 'Puff', evolutionShards: 5 },
  
  [TowerType.SQUIDWARD]: { type: TowerType.SQUIDWARD, name: 'Squidward', rarity: Rarity.RARE, role: TowerRole.SNIPER, baseCost: 250, damage: 50, range: 200, fireRate: 0.9, projectileSpeed: 9, color: '#2dd4bf', description: 'Long distance clarinet.', ability: 'Clarinet', evolutionShards: 10 },
  [TowerType.SANDY]: { type: TowerType.SANDY, name: 'Sandy', rarity: Rarity.RARE, role: TowerRole.SPEED, baseCost: 300, damage: 45, range: 150, fireRate: 2.2, projectileSpeed: 12, color: '#a855f7', description: 'Fast karate strikes.', ability: 'Karate', evolutionShards: 10 },
  [TowerType.MR_KRABS]: { type: TowerType.MR_KRABS, name: 'Mr. Krabs', rarity: Rarity.RARE, role: TowerRole.DPS, baseCost: 400, damage: 105, range: 130, fireRate: 1.0, projectileSpeed: 6, color: '#dc2626', description: 'Hard claw pinches.', ability: 'Money', evolutionShards: 10 },
  [TowerType.PLANKTON]: { type: TowerType.PLANKTON, name: 'Plankton', rarity: Rarity.RARE, role: TowerRole.SNIPER, baseCost: 350, damage: 60, range: 220, fireRate: 0.8, projectileSpeed: 14, color: '#166534', description: 'Precision lasers.', ability: 'Plan Z', evolutionShards: 10 },
  [TowerType.LARRY]: { type: TowerType.LARRY, name: 'Larry', rarity: Rarity.RARE, role: TowerRole.AOE, baseCost: 450, damage: 120, range: 130, fireRate: 0.6, projectileSpeed: 5, color: '#ef4444', description: 'Lifts and drops weight.', ability: 'Larry Lift', evolutionShards: 10 },
  [TowerType.PEARL]: { type: TowerType.PEARL, name: 'Pearl', rarity: Rarity.RARE, role: TowerRole.DPS, baseCost: 500, damage: 140, range: 190, fireRate: 0.4, projectileSpeed: 6, color: '#cbd5e1', description: 'Massive whale landing.', ability: 'Whale Jump', evolutionShards: 10 },
  [TowerType.BUBBLE_BASS]: { type: TowerType.BUBBLE_BASS, name: 'Bubble Bass', rarity: Rarity.RARE, role: TowerRole.AOE, baseCost: 420, damage: 95, range: 140, fireRate: 0.7, projectileSpeed: 5, color: '#451a03', description: 'Sit on enemies.', ability: 'No Pickles', evolutionShards: 10 },

  [TowerType.MERMAID_MAN]: { type: TowerType.MERMAID_MAN, name: 'Mermaid Man', rarity: Rarity.EPIC, role: TowerRole.SNIPER, baseCost: 750, damage: 180, range: 260, fireRate: 0.9, projectileSpeed: 16, color: '#f97316', description: 'Water ball distance.', ability: 'Water Ball', evolutionShards: 15 },
  [TowerType.BARNACLE_BOY]: { type: TowerType.BARNACLE_BOY, name: 'Barnacle Boy', rarity: Rarity.EPIC, role: TowerRole.SPEED, baseCost: 700, damage: 100, range: 240, fireRate: 1.8, projectileSpeed: 18, color: '#3b82f6', description: 'Sulfur vision beams.', ability: 'Sulfur', evolutionShards: 15 },
  [TowerType.DOODLEBOB]: { type: TowerType.DOODLEBOB, name: 'DoodleBob', rarity: Rarity.EPIC, role: TowerRole.DPS, baseCost: 850, damage: 240, range: 170, fireRate: 1.1, projectileSpeed: 10, color: '#f8fafc', description: 'Erases from existence.', ability: 'Doodle', evolutionShards: 15 },
  [TowerType.MAN_RAY]: { type: TowerType.MAN_RAY, name: 'Man Ray', rarity: Rarity.EPIC, role: TowerRole.SUPPORT, baseCost: 780, damage: 155, range: 210, fireRate: 1.2, projectileSpeed: 14, color: '#7c3aed', description: 'Tickle belt stun chance.', ability: 'Tickle', evolutionShards: 15 },
  [TowerType.DIRTY_BUBBLE]: { type: TowerType.DIRTY_BUBBLE, name: 'Dirty Bubble', rarity: Rarity.EPIC, role: TowerRole.AOE, baseCost: 820, damage: 200, range: 185, fireRate: 0.9, projectileSpeed: 8, color: '#4b5563', description: 'Explosive grime.', ability: 'Dirty Pop', evolutionShards: 15 },

  [TowerType.HANDSOME_SQUIDWARD]: { type: TowerType.HANDSOME_SQUIDWARD, name: 'Handsome Sq.', rarity: Rarity.LEGENDARY, role: TowerRole.SUPPORT, baseCost: 1500, damage: 450, range: 230, fireRate: 1.2, projectileSpeed: 15, color: '#2dd4bf', description: 'Blinds with beauty.', ability: 'Glow', evolutionShards: 25 },
  [TowerType.FLYING_DUTCHMAN]: { type: TowerType.FLYING_DUTCHMAN, name: 'The Dutchman', rarity: Rarity.LEGENDARY, role: TowerRole.DPS, baseCost: 1800, damage: 700, range: 290, fireRate: 0.5, projectileSpeed: 11, color: '#166534', description: 'Ghostly fire storm.', ability: 'Soul Collector', evolutionShards: 25 },
  [TowerType.KING_NEPTUNE]: { type: TowerType.KING_NEPTUNE, name: 'King Neptune', rarity: Rarity.MYTHIC, role: TowerRole.AOE, baseCost: 3500, damage: 1350, range: 360, fireRate: 0.6, projectileSpeed: 20, color: '#fbbf24', description: 'Trident lightning.', ability: 'Neptune Wrath', evolutionShards: 50 },

  // --- STRAW HATS (Grand Line Tier) ---
  [TowerType.LUFFY]: { type: TowerType.LUFFY, name: 'Luffy', rarity: Rarity.EPIC, role: TowerRole.DPS, baseCost: 600, damage: 95, range: 140, fireRate: 1.4, projectileSpeed: 12, color: '#ef4444', description: 'Gears unlock as he levels.', ability: 'Haki Gear', evolutionShards: 15 },
  [TowerType.ZORO]: { type: TowerType.ZORO, name: 'Zoro', rarity: Rarity.EPIC, role: TowerRole.SPEED, baseCost: 650, damage: 42, range: 160, fireRate: 4.5, projectileSpeed: 16, color: '#22c55e', description: 'High speed sword slashes.', ability: 'Oni Giri', evolutionShards: 15 },
  [TowerType.NAMI]: { type: TowerType.NAMI, name: 'Nami', rarity: Rarity.RARE, role: TowerRole.SUPPORT, baseCost: 380, damage: 75, range: 250, fireRate: 0.7, projectileSpeed: 20, color: '#3b82f6', description: 'AoE Thunderbolt.', ability: 'Thunder', evolutionShards: 10 },
  [TowerType.SANJI]: { type: TowerType.SANJI, name: 'Sanji', rarity: Rarity.RARE, role: TowerRole.DPS, baseCost: 420, damage: 100, range: 130, fireRate: 1.8, projectileSpeed: 14, color: '#fef08a', description: 'Fire kicks (Burn damage).', ability: 'Diable Jambe', evolutionShards: 10 },
  [TowerType.CHOPPER]: { type: TowerType.CHOPPER, name: 'Chopper', rarity: Rarity.RARE, role: TowerRole.SUPPORT, baseCost: 280, damage: 25, range: 140, fireRate: 2.2, projectileSpeed: 8, color: '#fca5a5', description: 'Analysis slows armor.', ability: 'Brain Point', evolutionShards: 10 },
  [TowerType.ROBIN]: { type: TowerType.ROBIN, name: 'Robin', rarity: Rarity.EPIC, role: TowerRole.AOE, baseCost: 750, damage: 125, range: 200, fireRate: 1.1, projectileSpeed: 15, color: '#a855f7', description: 'Clutch multiple targets.', ability: 'Hana Hana', evolutionShards: 15 },
  [TowerType.FRANKY]: { type: TowerType.FRANKY, name: 'Franky', rarity: Rarity.EPIC, role: TowerRole.AOE, baseCost: 900, damage: 260, range: 230, fireRate: 0.5, projectileSpeed: 10, color: '#0ea5e9', description: 'Strong Right beams.', ability: 'SUUPER', evolutionShards: 15 },
  [TowerType.BROOK]: { type: TowerType.BROOK, name: 'Brook', rarity: Rarity.RARE, role: TowerRole.SUPPORT, baseCost: 350, damage: 50, range: 180, fireRate: 2.5, projectileSpeed: 15, color: '#f1f5f9', description: 'Freezes with soul music.', ability: 'Soul Solid', evolutionShards: 10 },
  [TowerType.JINBE]: { type: TowerType.JINBE, name: 'Jinbe', rarity: Rarity.EPIC, role: TowerRole.DPS, baseCost: 820, damage: 200, range: 170, fireRate: 1.0, projectileSpeed: 14, color: '#1d4ed8', description: 'Fishman Karate shock.', ability: 'Buraikan', evolutionShards: 15 },
  [TowerType.VIVI]: { type: TowerType.VIVI, name: 'Vivi', rarity: Rarity.RARE, role: TowerRole.DPS, baseCost: 320, damage: 60, range: 170, fireRate: 1.3, projectileSpeed: 9, color: '#93c5fd', description: 'Quick peacock cuts.', ability: 'Slasher', evolutionShards: 10 },

  // --- ADMIRALS & YONKO (Endgame Tier) ---
  [TowerType.AKAINU]: { type: TowerType.AKAINU, name: 'Akainu', rarity: Rarity.LEGENDARY, role: TowerRole.DPS, baseCost: 2000, damage: 800, range: 260, fireRate: 0.6, projectileSpeed: 12, color: '#991b1b', description: 'Absolute Justice (Melts Armor).', ability: 'Melt', evolutionShards: 25 },
  [TowerType.AOKIJI]: { type: TowerType.AOKIJI, name: 'Aokiji', rarity: Rarity.LEGENDARY, role: TowerRole.SUPPORT, baseCost: 1950, damage: 450, range: 280, fireRate: 0.8, projectileSpeed: 16, color: '#60a5fa', description: 'Perma-frost slowing.', ability: 'Freeze', evolutionShards: 25 },
  [TowerType.KIZARU]: { type: TowerType.KIZARU, name: 'Kizaru', rarity: Rarity.LEGENDARY, role: TowerRole.SNIPER, baseCost: 1900, damage: 220, range: 470, fireRate: 4.0, projectileSpeed: 60, color: '#facc15', description: 'Light speed beams.', ability: 'Light', evolutionShards: 25 },
  [TowerType.FUJITORA]: { type: TowerType.FUJITORA, name: 'Fujitora', rarity: Rarity.LEGENDARY, role: TowerRole.AOE, baseCost: 2200, damage: 750, range: 330, fireRate: 0.4, projectileSpeed: 20, color: '#7c3aed', description: 'Gravity meteor crash.', ability: 'Gravity', evolutionShards: 25 },
  [TowerType.GARP]: { type: TowerType.GARP, name: 'Garp', rarity: Rarity.MYTHIC, role: TowerRole.DPS, baseCost: 3200, damage: 1000, range: 210, fireRate: 1.2, projectileSpeed: 20, color: '#6b7280', description: 'Legendary fist of love.', ability: 'Galaxy Impact', evolutionShards: 50 },
  [TowerType.SENGOKU]: { type: TowerType.SENGOKU, name: 'Sengoku', rarity: Rarity.MYTHIC, role: TowerRole.AOE, baseCost: 3300, damage: 900, range: 270, fireRate: 1.0, projectileSpeed: 18, color: '#fbbf24', description: 'Golden Buddha shockwaves.', ability: 'Shockwave', evolutionShards: 50 },
  [TowerType.SMOKER]: { type: TowerType.SMOKER, name: 'Smoker', rarity: Rarity.RARE, role: TowerRole.SUPPORT, baseCost: 450, damage: 85, range: 170, fireRate: 1.3, projectileSpeed: 12, color: '#94a3b8', description: 'Smoke slows vision.', ability: 'Smoke', evolutionShards: 10 },
  
  [TowerType.WHITEBEARD]: { type: TowerType.WHITEBEARD, name: 'Whitebeard', rarity: Rarity.MYTHIC, role: TowerRole.AOE, baseCost: 5000, damage: 2700, range: 460, fireRate: 0.3, projectileSpeed: 30, color: '#f8fafc', description: 'The Strongest Man.', ability: 'Quake', evolutionShards: 50 },
  [TowerType.SHANKS]: { type: TowerType.SHANKS, name: 'Shanks', rarity: Rarity.MYTHIC, role: TowerRole.DPS, baseCost: 4500, damage: 2000, range: 360, fireRate: 0.9, projectileSpeed: 40, color: '#b91c1c', description: 'Supreme Haki King.', ability: 'Haki Strike', evolutionShards: 50 },
  [TowerType.KAIDO_TOWER]: { type: TowerType.KAIDO_TOWER, name: 'Kaido', rarity: Rarity.MYTHIC, role: TowerRole.DPS, baseCost: 5500, damage: 3400, range: 290, fireRate: 0.4, projectileSpeed: 18, color: '#4c1d95', description: 'Strongest Creature.', ability: 'Boro Breath', evolutionShards: 50 },
  [TowerType.BIG_MOM_TOWER]: { type: TowerType.BIG_MOM_TOWER, name: 'Big Mom', rarity: Rarity.MYTHIC, role: TowerRole.AOE, baseCost: 4800, damage: 1600, range: 310, fireRate: 0.6, projectileSpeed: 15, color: '#f472b6', description: 'Soul Pocus and Prometheus.', ability: 'Napoleon', evolutionShards: 50 },
  [TowerType.BLACKBEARD]: { type: TowerType.BLACKBEARD, name: 'Blackbeard', rarity: Rarity.MYTHIC, role: TowerRole.SUPPORT, baseCost: 4700, damage: 1200, range: 250, fireRate: 1.2, projectileSpeed: 20, color: '#000', description: 'Yami Yami vortex.', ability: 'Darkness', evolutionShards: 50 },
  [TowerType.ROGER]: { type: TowerType.ROGER, name: 'Roger', rarity: Rarity.MYTHIC, role: TowerRole.DPS, baseCost: 8000, damage: 5500, range: 510, fireRate: 0.5, projectileSpeed: 50, color: '#7f1d1d', description: 'The King of Pirates.', ability: 'World Quake', evolutionShards: 50 },
  [TowerType.RAYLEIGH]: { type: TowerType.RAYLEIGH, name: 'Rayleigh', rarity: Rarity.MYTHIC, role: TowerRole.DPS, baseCost: 4200, damage: 1700, range: 320, fireRate: 1.3, projectileSpeed: 30, color: '#cbd5e1', description: 'Silvers Rayleigh.', ability: 'Dark King', evolutionShards: 50 },
  [TowerType.DRAGON]: { type: TowerType.DRAGON, name: 'Dragon', rarity: Rarity.MYTHIC, role: TowerRole.AOE, baseCost: 5200, damage: 2300, range: 460, fireRate: 0.4, projectileSpeed: 25, color: '#166534', description: 'Revolutionary windstorm.', ability: 'Storm', evolutionShards: 50 },

  [TowerType.MIHAWK]: { type: TowerType.MIHAWK, name: 'Mihawk', rarity: Rarity.LEGENDARY, role: TowerRole.SNIPER, baseCost: 2500, damage: 2400, range: 560, fireRate: 0.2, projectileSpeed: 55, color: '#0f172a', description: 'Worlds Strongest Blade.', ability: 'Slash', evolutionShards: 25 },
  [TowerType.HANCOCK]: { type: TowerType.HANCOCK, name: 'Hancock', rarity: Rarity.LEGENDARY, role: TowerRole.SUPPORT, baseCost: 1850, damage: 350, range: 230, fireRate: 1.2, projectileSpeed: 18, color: '#ec4899', description: 'Petrification Mellow.', ability: 'Petrify', evolutionShards: 25 },
  [TowerType.LAW]: { type: TowerType.LAW, name: 'Law', rarity: Rarity.LEGENDARY, role: TowerRole.SUPPORT, baseCost: 1700, damage: 310, range: 270, fireRate: 1.1, projectileSpeed: 22, color: '#000', description: 'Room! Shambles!', ability: 'Room', evolutionShards: 25 },
  [TowerType.KID]: { type: TowerType.KID, name: 'Kid', rarity: Rarity.LEGENDARY, role: TowerRole.DPS, baseCost: 1600, damage: 380, range: 180, fireRate: 0.8, projectileSpeed: 11, color: '#b91c1c', description: 'Metal junk attraction.', ability: 'Railgun', evolutionShards: 25 },
  [TowerType.SABO]: { type: TowerType.SABO, name: 'Sabo', rarity: Rarity.LEGENDARY, role: TowerRole.AOE, baseCost: 1750, damage: 450, range: 200, fireRate: 1.1, projectileSpeed: 16, color: '#ea580c', description: 'Revolutionary Fire.', ability: 'Flame Emperor', evolutionShards: 25 },
  [TowerType.ACE]: { type: TowerType.ACE, name: 'Ace', rarity: Rarity.LEGENDARY, role: TowerRole.DPS, baseCost: 1650, damage: 410, range: 210, fireRate: 1.2, projectileSpeed: 18, color: '#f97316', description: 'Portgas D. Ace.', ability: 'Hiken', evolutionShards: 25 },
  [TowerType.DOFLAMINGO]: { type: TowerType.DOFLAMINGO, name: 'Doflamingo', rarity: Rarity.EPIC, role: TowerRole.SUPPORT, baseCost: 1100, damage: 200, range: 310, fireRate: 1.2, projectileSpeed: 22, color: '#f472b6', description: 'Puppet strings control.', ability: 'Parasite', evolutionShards: 15 },
  [TowerType.CROCODILE]: { type: TowerType.CROCODILE, name: 'Crocodile', rarity: Rarity.EPIC, role: TowerRole.AOE, baseCost: 1000, damage: 180, range: 220, fireRate: 1.4, projectileSpeed: 14, color: '#78350f', description: 'Sandstorm desert.', ability: 'Sables', evolutionShards: 15 },
  [TowerType.KUMA]: { type: TowerType.KUMA, name: 'Kuma', rarity: Rarity.LEGENDARY, role: TowerRole.AOE, baseCost: 2100, damage: 900, range: 270, fireRate: 0.5, projectileSpeed: 25, color: '#1f2937', description: 'Ursus shock impact.', ability: 'Repel', evolutionShards: 25 },
  [TowerType.BUGGY]: { type: TowerType.BUGGY, name: 'Buggy', rarity: Rarity.RARE, role: TowerRole.DPS, baseCost: 250, damage: 50, range: 150, fireRate: 1.5, projectileSpeed: 12, color: '#ef4444', description: 'Chop chop luck.', ability: 'Muggy Ball', evolutionShards: 10 },
  [TowerType.ENEL]: { type: TowerType.ENEL, name: 'Enel', rarity: Rarity.LEGENDARY, role: TowerRole.AOE, baseCost: 1950, damage: 600, range: 330, fireRate: 1.0, projectileSpeed: 35, color: '#eab308', description: 'Lightning God El Thor.', ability: 'Lightning', evolutionShards: 25 },
  [TowerType.LUCCI]: { type: TowerType.LUCCI, name: 'Lucci', rarity: Rarity.EPIC, role: TowerRole.SPEED, baseCost: 1150, damage: 170, range: 160, fireRate: 3.2, projectileSpeed: 24, color: '#000', description: 'Master of Rokushiki.', ability: 'Six King Gun', evolutionShards: 15 },
  [TowerType.KATAKURI]: { type: TowerType.KATAKURI, name: 'Katakuri', rarity: Rarity.LEGENDARY, role: TowerRole.DPS, baseCost: 2400, damage: 780, range: 210, fireRate: 1.6, projectileSpeed: 22, color: '#701a75', description: 'Mochi Mochi and Haki.', ability: 'Buzz Cut', evolutionShards: 25 },
  [TowerType.YAMATO]: { type: TowerType.YAMATO, name: 'Yamato', rarity: Rarity.LEGENDARY, role: TowerRole.DPS, baseCost: 1900, damage: 660, range: 200, fireRate: 1.3, projectileSpeed: 16, color: '#ecfdf5', description: 'Child of Kaido Ice.', ability: 'Bagua', evolutionShards: 25 },
};

export const PATH: Point[] = [
  { x: 0, y: 120 }, { x: 200, y: 120 }, { x: 200, y: 400 },
  { x: 500, y: 400 }, { x: 500, y: 200 }, { x: 700, y: 200 },
  { x: 700, y: 550 }, { x: 800, y: 550 }
];

export const INITIAL_MONEY = 600;
export const INITIAL_LIVES = 30;
export const GACHA_COST = 300;

export const RARITY_COLORS: Record<Rarity, string> = {
  [Rarity.COMMON]: '#9ca3af', [Rarity.RARE]: '#3b82f6',
  [Rarity.EPIC]: '#a855f7', [Rarity.LEGENDARY]: '#fbbf24',
  [Rarity.MYTHIC]: '#ff4d4d'
};

// Significantly boosted multipliers for "Stronger" progression
export const STAT_UPGRADE_MULTIPLIER = 0.60; 
export const FIRE_RATE_UPGRADE_MULTIPLIER = 0.25;
export const MAX_LEVEL = 50;

export const BOSSES = [
  { name: 'Plankton', title: 'Evil Genius', quote: 'I will have that formula!', color: '#166534' },
  { name: 'Buggy', title: 'The Star Clown', quote: 'Flashy death awaits you!', color: '#ef4444' },
  { name: 'Arlong', title: 'Saw-Tooth', quote: 'Fishmen are the superior race!', color: '#3b82f6' },
  { name: 'Crocodile', title: 'Desert King', quote: 'Dogs who bark don\'t bite.', color: '#78350f' },
  { name: 'Enel', title: 'God of Skypiea', quote: 'I am God.', color: '#eab308' },
  { name: 'Lucci', title: 'Massacre Weapon', quote: 'Dark Justice.', color: '#000000' },
  { name: 'Doflamingo', title: 'Heavenly Demon', quote: 'Justice will prevail? Only the winner is just!', color: '#f472b6' },
  { name: 'Katakuri', title: 'Sweet Commander', quote: 'I can see the future.', color: '#701a75' },
  { name: 'Big Mom', title: 'Charlotte Linlin', quote: 'Life or Treat?!', color: '#ec4899' },
  { name: 'Kaido', title: 'Strongest Creature', quote: 'This world is boring...', color: '#4c1d95' },
  { name: 'Akainu', title: 'Fleet Admiral', quote: 'Evil must be eradicated.', color: '#991b1b' },
  { name: 'Imu', title: 'The Void Throne', quote: 'Empty Throne.', color: '#ffffff' }
];
