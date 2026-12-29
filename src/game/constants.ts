export const BALANCE = {
  screenWidth: 960,
  screenHeight: 540,
  tileSize: 24,
  mineWidth: 32,
  mineHeight: 18,

  baseMaxHp: 100,
  baseMoveSpeed: 160,
  baseTurretDamage: 1,
  baseTurretFireRateMs: 250,

  playerMoveSpeed: 145,
  playerDrillPower: 1,
  playerDrillCooldownMs: 190,
  playerVacuumRange: 54,
  playerCargoCapacity: 10,

  initialWaveTimerMs: 60000,
  timerDecreasePerWaveMs: 3000,
  minWaveTimerMs: 30000,
  lateReturnDamagePerSecond: 6,

  projectileSpeed: 430,
  enemyProjectileSpeed: 250,
  resourceAttractSpeed: 190,
  mineOriginX: 110,
  mineOriginY: 72,
  truckX: 142,
  truckY: 270,
  combatTruckX: 760,
  combatTruckY: 270,
} as const;

export const COLORS = {
  bg: 0x12161d,
  bg2: 0x19202a,
  text: '#e8edf2',
  mutedText: '#9aa6b2',
  warningText: '#f5c84b',
  dangerText: '#ff6464',
  wallDark: 0x242a31,
  rail: 0x4c5663,
  entrance: 0x7cc47f,
  panel: 0x202833,
  panelStroke: 0x607082,
} as const;
