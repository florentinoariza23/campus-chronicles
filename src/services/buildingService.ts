import { BUILDINGS } from '../data/buildings';
import { Building, BuildingStage, PlayerBuildingProgress } from '../types';

export function createInitialBuildingProgressMap(
  playerId: string
): Record<string, PlayerBuildingProgress> {
  const map: Record<string, PlayerBuildingProgress> = {};
  for (const b of BUILDINGS) {
    map[b.id] = {
      playerId,
      buildingId: b.id,
      isDiscovered: false,
      completedExperienceCount: 0,
      completedSecretCount: 0,
      completedCommunityCount: 0,
      currentStage: 0,
    };
  }
  return map;
}

/**
 * PRD 2.2 & 14.1:
 * - Stage 0: Not discovered
 * - Stage 1: Discover completed
 * - Stage 2: Discover + at least 1 Experience
 * - Stage 3: Discover + required Experience count + at least required Secret OR Community count
 * Player total EXP NEVER upgrades buildings directly.
 */
export function calculateBuildingStage(
  building: Building,
  progress: PlayerBuildingProgress | undefined
): BuildingStage {
  if (!progress || !progress.isDiscovered) {
    return 0;
  }

  const expReq = building.growthRequirements.experienceRequired;
  const secReq = building.growthRequirements.secretRequired;
  const deepCount = progress.completedSecretCount + progress.completedCommunityCount;

  if (progress.completedExperienceCount >= expReq && deepCount >= secReq) {
    return 3;
  }

  if (progress.completedExperienceCount >= 1) {
    return 2;
  }

  return 1;
}

export function getBuildingProgress(
  buildingId: string,
  progressMap: Record<string, PlayerBuildingProgress>,
  playerId = 'local-player'
): PlayerBuildingProgress {
  return (
    progressMap[buildingId] || {
      playerId,
      buildingId,
      isDiscovered: false,
      completedExperienceCount: 0,
      completedSecretCount: 0,
      completedCommunityCount: 0,
      currentStage: 0,
    }
  );
}

export function updateBuildingProgressForQuest(
  building: Building,
  current: PlayerBuildingProgress,
  questCategory: 'discover' | 'experience' | 'social' | 'secret' | 'community'
): { updated: PlayerBuildingProgress; stageUpgraded: boolean; previousStage: BuildingStage } {
  const now = new Date().toISOString();
  const previousStage = calculateBuildingStage(building, current);

  const next: PlayerBuildingProgress = {
    ...current,
    lastVisitedAt: now,
  };

  if (questCategory === 'discover') {
    next.isDiscovered = true;
    next.discoveredAt = next.discoveredAt || now;
  } else if (questCategory === 'experience' || questCategory === 'social') {
    next.completedExperienceCount += 1;
  } else if (questCategory === 'secret') {
    next.completedSecretCount += 1;
  } else if (questCategory === 'community') {
    next.completedCommunityCount += 1;
  }

  const newStage = calculateBuildingStage(building, next);
  next.currentStage = newStage;

  return {
    updated: next,
    stageUpgraded: newStage > previousStage,
    previousStage,
  };
}
