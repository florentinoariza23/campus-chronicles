import { ACHIEVEMENTS } from '../data/achievements';
import { BUILDINGS } from '../data/buildings';
import { DISTRICTS } from '../data/colleges';
import { QUESTS } from '../data/quests';
import {
  Achievement,
  CampusSecret,
  Player,
  PlayerAchievement,
  PlayerBuildingProgress,
  PlayerQuestProgress,
} from '../types';

export interface AchievementEvalContext {
  player: Player;
  buildingProgress: Record<string, PlayerBuildingProgress>;
  questProgress: Record<string, PlayerQuestProgress>;
  secrets: CampusSecret[];
  existingAchievements: PlayerAchievement[];
}

export function checkAchievements(ctx: AchievementEvalContext): Achievement[] {
  const unlockedIds = new Set(ctx.existingAchievements.map((a) => a.achievementId));
  const newlyUnlocked: Achievement[] = [];

  const progressList = Object.values(ctx.buildingProgress);
  const discoveredCount = progressList.filter((b) => b.isDiscovered).length;
  const discoverPercent = Math.round((discoveredCount / BUILDINGS.length) * 100);
  const stage3Count = progressList.filter((b) => b.currentStage === 3).length;

  // Districts covered
  const discoveredDistricts = new Set<string>();
  for (const b of BUILDINGS) {
    if (ctx.buildingProgress[b.id]?.isDiscovered) {
      discoveredDistricts.add(b.districtId);
    }
  }

  // Completed quests stats
  let studyCount = 0;
  let foodCount = 0;
  let sportsCount = 0;
  let socialCount = 0;
  let communityCount = 0;
  let secretQuestCount = 0;
  let totalCompletedQuests = 0;

  for (const q of QUESTS) {
    const qp = ctx.questProgress[q.id];
    if (!qp || qp.completedCount <= 0) continue;
    totalCompletedQuests += qp.completedCount;

    if (q.experienceType === 'study') studyCount += qp.completedCount;
    if (q.experienceType === 'dining' || q.id === 'q-comm-tavern') foodCount += qp.completedCount;
    if (q.experienceType === 'sports') sportsCount += qp.completedCount;
    if (q.category === 'social') socialCount += qp.completedCount;
    if (q.category === 'community') communityCount += qp.completedCount;
    if (q.category === 'secret') secretQuestCount += qp.completedCount;
  }

  const userSubmittedSecrets = ctx.secrets.filter((s) => s.isUserSubmitted).length;
  const totalSecretsFound = secretQuestCount + userSubmittedSecrets;
  const totalCommunityCount = communityCount + userSubmittedSecrets;

  const sunsetSecretDone =
    (ctx.questProgress['q-sec-sunset']?.completedCount || 0) > 0 ||
    (ctx.questProgress['q-sec-avenue']?.completedCount || 0) > 0;

  const mainQuests = QUESTS.filter((q) => q.category === 'main');
  const allMainCompleted =
    mainQuests.length > 0 &&
    mainQuests.every((mq) => (ctx.questProgress[mq.id]?.completedCount || 0) > 0);

  for (const ach of ACHIEVEMENTS) {
    if (unlockedIds.has(ach.id)) continue;

    const { type, target } = ach.unlockCondition;
    let met = false;

    switch (type) {
      case 'discover_count':
        met = discoveredCount >= target;
        break;
      case 'discover_percent':
        met = discoverPercent >= target;
        break;
      case 'secret_count':
        met = totalSecretsFound >= target;
        break;
      case 'all_districts':
        met = discoveredDistricts.size >= DISTRICTS.length;
        break;
      case 'study_count':
        met = studyCount >= target;
        break;
      case 'food_count':
        met = foodCount >= target;
        break;
      case 'sports_count':
        met = sportsCount >= target;
        break;
      case 'streak_days':
        met = ctx.player.streakDays >= target;
        break;
      case 'sunset_secret':
        met = sunsetSecretDone;
        break;
      case 'social_count':
        met = socialCount >= target;
        break;
      case 'community_count':
        met = totalCommunityCount >= target;
        break;
      case 'stage3_count':
        met = stage3Count >= target;
        break;
      case 'main_quests_all':
        met = allMainCompleted;
        break;
      case 'total_quests':
        met = totalCompletedQuests >= target;
        break;
    }

    if (met) {
      newlyUnlocked.push(ach);
    }
  }

  return newlyUnlocked;
}
