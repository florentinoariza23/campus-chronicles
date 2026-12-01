import { QUESTS } from '../data/quests';
import {
  PlayerBuildingProgress,
  PlayerQuestProgress,
  Quest,
  QuestStatus,
} from '../types';

export function getTodayDateStr(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

export function checkQuestAvailability(
  quest: Quest,
  questProgress: Record<string, PlayerQuestProgress>,
  buildingProgress: Record<string, PlayerBuildingProgress>
): { status: QuestStatus; lockReasonZh?: string; lockReasonEn?: string } {
  const existing = questProgress[quest.id];
  const today = getTodayDateStr();

  // Check if non-repeatable quest is already completed
  if (existing && existing.completedCount > 0 && !quest.isRepeatable) {
    return { status: 'completed' };
  }

  // Daily quest daily limit check (PRD 3.4)
  if (
    quest.category === 'daily' &&
    existing &&
    existing.lastCompletedDate === today
  ) {
    return {
      status: 'completed',
      lockReasonZh: '今日已完成，明日刷新',
      lockReasonEn: 'Completed today; refreshes tomorrow',
    };
  }

  // Special auto-check for Main Quests
  if (quest.id === 'q-main-awakening') {
    const discoveredCount = Object.values(buildingProgress).filter((b) => b.isDiscovered).length;
    if (discoveredCount < (quest.requirements?.requiredCount || 3)) {
      return {
        status: 'locked',
        lockReasonZh: `需先发现 3 座校园地标（当前 ${discoveredCount}/3）`,
        lockReasonEn: `Discover 3 landmarks first (${discoveredCount}/3)`,
      };
    }
  }

  if (quest.id === 'q-main-flourish') {
    const stage3Count = Object.values(buildingProgress).filter((b) => b.currentStage === 3).length;
    if (stage3Count < (quest.requirements?.requiredCount || 1)) {
      return {
        status: 'locked',
        lockReasonZh: `需先让任意 1 座建筑达到 Stage 3 繁荣状态（当前 ${stage3Count}/1）`,
        lockReasonEn: `Reach Stage 3 on 1 landmark first (${stage3Count}/1)`,
      };
    }
  }

  // Check prerequisite quest conditions
  if (quest.unlockConditions && quest.unlockConditions.length > 0) {
    for (const condId of quest.unlockConditions) {
      const condProgress = questProgress[condId];
      if (!condProgress || condProgress.completedCount <= 0) {
        return {
          status: 'locked',
          lockReasonZh: '需先完成该建筑的「首次发现 Discover」任务',
          lockReasonEn: 'Complete this landmark’s Discover quest first',
        };
      }
    }
  }

  if (existing?.status === 'in_progress') {
    return { status: 'in_progress' };
  }

  return { status: 'available' };
}

export function getBuildingQuests(buildingId: string): Quest[] {
  return QUESTS.filter((q) => q.buildingId === buildingId);
}
