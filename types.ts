
export type Point = { x: number; y: number };

export enum Rarity {
  COMMON = 'COMMON',
  RARE = 'RARE',
  EPIC = 'EPIC',
  LEGENDARY = 'LEGENDARY',
  MYTHIC = 'MYTHIC'
}

export enum TowerRole {
  DPS = 'DPS',
  SNIPER = 'SNIPER',
  SPEED = 'SPEED',
  SUPPORT = 'SUPPORT',
  AOE = 'AOE'
}

export enum TowerType {
  SPONGEBOB = 'SPONGEBOB', PATRICK = 'PATRICK', SQUIDWARD = 'SQUIDWARD', SANDY = 'SANDY',
  MR_KRABS = 'MR_KRABS', GARY = 'GARY', PLANKTON = 'PLANKTON', LARRY = 'LARRY',
  PEARL = 'PEARL', MRS_PUFF = 'MRS_PUFF', MERMAID_MAN = 'MERMAID_MAN', BARNACLE_BOY = 'BARNACLE_BOY',
  DOODLEBOB = 'DOODLEBOB', HANDSOME_SQUIDWARD = 'HANDSOME_SQUIDWARD', FLYING_DUTCHMAN = 'FLYING_DUTCHMAN',
  KING_NEPTUNE = 'KING_NEPTUNE', MAN_RAY = 'MAN_RAY', DIRTY_BUBBLE = 'DIRTY_BUBBLE', BUBBLE_BASS = 'BUBBLE_BASS',
  LUFFY = 'LUFFY', ZORO = 'ZORO', NAMI = 'NAMI', SANJI = 'SANJI', CHOPPER = 'CHOPPER',
  ROBIN = 'ROBIN', FRANKY = 'FRANKY', BROOK = 'BROOK', JINBE = 'JINBE', VIVI = 'VIVI',
  AKAINU = 'AKAINU', AOKIJI = 'AOKIJI', KIZARU = 'KIZARU', FUJITORA = 'FUJITORA',
  GARP = 'GARP', SENGOKU = 'SENGOKU', SMOKER = 'SMOKER', WHITEBEARD = 'WHITEBEARD',
  SHANKS = 'SHANKS', KAIDO_TOWER = 'KAIDO_TOWER', BIG_MOM_TOWER = 'BIG_MOM_TOWER',
  BLACKBEARD = 'BLACKBEARD', ROGER = 'ROGER', RAYLEIGH = 'RAYLEIGH', DRAGON = 'DRAGON',
  MIHAWK = 'MIHAWK', HANCOCK = 'HANCOCK', LAW = 'LAW', KID = 'KID', SABO = 'SABO',
  ACE = 'ACE', DOFLAMINGO = 'DOFLAMINGO', CROCODILE = 'CROCODILE', KUMA = 'KUMA',
  BUGGY = 'BUGGY', ENEL = 'ENEL', LUCCI = 'LUCCI', KATAKURI = 'KATAKURI', YAMATO = 'YAMATO'
}

export interface TowerConfig {
  type: TowerType;
  name: string;
  rarity: Rarity;
  role: TowerRole;
  baseCost: number;
  damage: number;
  range: number;
  fireRate: number;
  projectileSpeed: number;
  color: string;
  description: string;
  ability: string;
  evolutionShards: number;
}

export interface TowerInstance {
  id: string;
  type: TowerType;
  x: number;
  y: number;
  level: number;
  evolution: number;
  lastFired: number;
  lastFiredFrame: number;
  targetId: string | null;
  lastUpgradeTime?: number;
}

export interface TowerCollection {
  type: TowerType;
  unlocked: boolean;
  shards: number;
  evolutionAvailable: boolean;
}

export type EnemyType = 
  | 'minion' | 'tank' | 'speedster' | 'boss' | 'ghost' | 'armored'
  | 'jellyfish_pink' | 'jellyfish_blue' | 'jellyfish_king' 
  | 'marine_recruit' | 'marine_captain' | 'marine_admiral'
  | 'pirate_fodder' | 'pirate_elite' | 'pirate_giant'
  | 'robot_basic' | 'robot_gold' | 'robot_heavy' | 'zombie' | 'shadow'
  | 'sea_beast' | 'ghost_pirate';

export interface Enemy {
  id: string;
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  speed: number;
  reward: number;
  gems: number;
  pathIndex: number;
  type: EnemyType;
  color: string;
  lastHitFrame?: number;
  isRaging?: boolean;
}

export interface Projectile {
  id: string;
  x: number;
  y: number;
  startX: number;
  startY: number;
  targetId: string;
  damage: number;
  speed: number;
  type: TowerType;
  level: number;
  isEvolved?: boolean;
}

export type GamePhase = 'menu' | 'playing' | 'gameOver' | 'victory' | 'gacha' | 'inventory';
export type Difficulty = 'easy' | 'normal' | 'hard' | 'infinite';

export interface GameState {
  money: number;
  gems: number;
  lives: number;
  wave: number;
  isPaused: boolean;
  gameSpeed: number;
  gameOver: boolean;
  victory: boolean;
  phase: GamePhase;
  difficulty: Difficulty;
  equippedTowers: TowerType[];
}
