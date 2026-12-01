import { Language } from '../types';

export interface LevelTier {
  level: number;
  requiredExp: number;
  title: string;
  titleZh: string;
}

export const LEVEL_TABLE: LevelTier[] = [
  { level: 1, requiredExp: 0, title: 'Newcomer', titleZh: '初临学徒' },
  { level: 2, requiredExp: 100, title: 'Apprentice', titleZh: '迷雾行者' },
  { level: 3, requiredExp: 250, title: 'Explorer', titleZh: '校园探索家' },
  { level: 4, requiredExp: 450, title: 'Adventurer', titleZh: '上下园冒险者' },
  { level: 5, requiredExp: 700, title: 'Pathfinder', titleZh: '秘境寻路官' },
  { level: 6, requiredExp: 1000, title: 'Knight', titleZh: '书院荣耀骑士' },
  { level: 7, requiredExp: 1400, title: 'Master Explorer', titleZh: '尼龙大探险家' },
  { level: 8, requiredExp: 1900, title: 'Legendary Explorer', titleZh: '尼龙传奇宗师' },
];

export function calculateLevel(totalExp: number): number {
  let currentLevel = 1;
  for (const tier of LEVEL_TABLE) {
    if (totalExp >= tier.requiredExp) {
      currentLevel = tier.level;
    } else {
      break;
    }
  }
  return currentLevel;
}

export function getPlayerTitle(level: number, lang: Language = 'zh'): string {
  const tier = LEVEL_TABLE.find((t) => t.level === level) || LEVEL_TABLE[0];
  return lang === 'zh' ? `${tier.titleZh} · ${tier.title}` : tier.title;
}

export function getLevelTier(level: number): LevelTier {
  return LEVEL_TABLE.find((t) => t.level === level) || LEVEL_TABLE[0];
}

export function calculateExpToNextLevel(totalExp: number): {
  currentLevel: number;
  currentTierExp: number;
  nextTierExp: number | null;
  progressPercent: number;
  expRemaining: number;
} {
  const currentLevel = calculateLevel(totalExp);
  const currentTier = getLevelTier(currentLevel);
  const nextTier = LEVEL_TABLE.find((t) => t.level === currentLevel + 1) || null;

  if (!nextTier) {
    return {
      currentLevel,
      currentTierExp: currentTier.requiredExp,
      nextTierExp: null,
      progressPercent: 100,
      expRemaining: 0,
    };
  }

  const span = nextTier.requiredExp - currentTier.requiredExp;
  const gainedInTier = Math.max(0, totalExp - currentTier.requiredExp);
  const progressPercent = Math.min(100, Math.round((gainedInTier / span) * 100));

  return {
    currentLevel,
    currentTierExp: currentTier.requiredExp,
    nextTierExp: nextTier.requiredExp,
    progressPercent,
    expRemaining: Math.max(0, nextTier.requiredExp - totalExp),
  };
}
