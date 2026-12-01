export type Language = 'zh' | 'en';

export type BuildingStage = 0 | 1 | 2 | 3;

export type BuildingArchetype =
  | 'library'
  | 'plaza'
  | 'cloister'
  | 'tavern'
  | 'lake'
  | 'castle'
  | 'hall'
  | 'arena'
  | 'tower'
  | 'observatory'
  | 'conservatory';

export interface LocalizedText {
  zh: string;
  en: string;
}

export interface District {
  id: string;
  name: string;
  nameZh: string;
  subtitle: LocalizedText;
  color: string;
  labelPosition: { x: number; y: number };
}

export interface QuizQuestion {
  id: string;
  prompt: LocalizedText;
  options: {
    id: string;
    text: LocalizedText;
    isCorrect: boolean;
  }[];
  explanation: LocalizedText;
}

export interface Building {
  id: string;
  name: string;
  nameZh: string;
  campusRealName: LocalizedText;
  description: string;
  descriptionEn: string;
  lore: LocalizedText;
  districtId: string;
  archetype: BuildingArchetype;
  mapPosition: {
    x: number; // percentage 0-100
    y: number; // percentage 0-100
  };
  stage: BuildingStage;
  stageImages: {
    stage0: string;
    stage1: string;
    stage2: string;
    stage3: string;
  };
  stageDescriptions: {
    stage0: LocalizedText;
    stage1: LocalizedText;
    stage2: LocalizedText;
    stage3: LocalizedText;
  };
  rewardTitle: LocalizedText;
  stampLabel: LocalizedText;
  questIds: string[];
  secretIds: string[];
  growthRequirements: {
    experienceRequired: number;
    secretRequired: number;
  };
}

export type QuestCategory =
  | 'main'
  | 'daily'
  | 'discover'
  | 'experience'
  | 'secret'
  | 'social'
  | 'community';

export type QuestDifficulty = 'easy' | 'normal' | 'hard' | 'legendary';

export type QuestCompletionType =
  | 'quiz'
  | 'timer'
  | 'manual'
  | 'submission'
  | 'group';

export type ExperienceSubType =
  | 'study'
  | 'dining'
  | 'recreation'
  | 'sports'
  | 'social'
  | 'exploration';

export interface Quest {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  category: QuestCategory;
  experienceType?: ExperienceSubType;
  buildingId?: string;
  difficulty: QuestDifficulty;
  expReward: number;
  completionType: QuestCompletionType;
  requirements?: {
    durationMinutes?: number;
    questionId?: string;
    requiredCount?: number;
    secretClue?: LocalizedText;
    acceptedKeywords?: string[];
    secretChoices?: { id: string; text: LocalizedText; isCorrect: boolean }[];
  };
  isHidden: boolean;
  isRepeatable: boolean;
  unlockConditions?: string[]; // quest IDs or building discovery requirements
  guildContribution?: number;
}

export interface College {
  id: string;
  name: string;
  nameZh: string;
  guildTitle: LocalizedText;
  motto: LocalizedText;
  description: LocalizedText;
  bannerColor: string;
  accentColor: string;
  emblemIcon: string;
  baseSimulatedMembers: number;
}

export interface Player {
  id: string;
  nickname: string;
  avatar: string;
  collegeId: string;
  totalExp: number;
  level: number;
  title: string;
  activeTitleKey?: string;
  createdAt: string;
  selectedBadges: string[];
  favoriteBuildingIds: string[];
  streakDays: number;
}

export interface PlayerBuildingProgress {
  playerId: string;
  buildingId: string;
  isDiscovered: boolean;
  completedExperienceCount: number;
  completedSecretCount: number;
  completedCommunityCount: number;
  currentStage: BuildingStage;
  discoveredAt?: string;
  lastVisitedAt?: string;
}

export type QuestStatus = 'locked' | 'available' | 'in_progress' | 'completed';

export interface PlayerQuestProgress {
  questId: string;
  status: QuestStatus;
  startedAt?: string;
  completedAt?: string;
  completedCount: number;
  lastCompletedDate?: string; // YYYY-MM-DD for daily limit check
  rewardClaimed: boolean;
  userNote?: string;
}

export type AchievementCategory =
  | 'exploration'
  | 'campus_life'
  | 'social'
  | 'legendary';

export type AchievementRarity = 'common' | 'rare' | 'epic' | 'legendary';

export interface Achievement {
  id: string;
  name: string;
  nameZh: string;
  description: string;
  descriptionEn: string;
  category: AchievementCategory;
  rarity: AchievementRarity;
  icon: string;
  isSecretAchievement?: boolean;
  unlockCondition: {
    type:
      | 'discover_count'
      | 'discover_percent'
      | 'secret_count'
      | 'all_districts'
      | 'study_count'
      | 'food_count'
      | 'sports_count'
      | 'streak_days'
      | 'sunset_secret'
      | 'social_count'
      | 'community_count'
      | 'stage3_count'
      | 'main_quests_all'
      | 'total_quests';
    target: number;
  };
  rewardExp: number;
  rewardTitle?: LocalizedText;
  rewardDecoration?: string;
}

export interface PlayerAchievement {
  achievementId: string;
  unlockedAt: string;
  isDisplayed: boolean;
}

export interface CampusSecret {
  id: string;
  buildingId: string;
  title: string;
  titleEn: string;
  clue: string;
  clueEn: string;
  answer?: string;
  description: string;
  descriptionEn: string;
  submittedBy: string;
  category: 'study' | 'food' | 'facility' | 'history' | 'scenery';
  likes: number;
  isBookmarked?: boolean;
  isUnlockedByPlayer?: boolean;
  isUserSubmitted?: boolean;
  isVerified: boolean;
  createdAt?: string;
}

export interface GuildQuest {
  id: string;
  collegeId: string; // 'all' applies to player's chosen college dynamically
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  targetCount: number;
  currentCount: number;
  playerContribution: number;
  participantCount: number;
  rewardDecoration: string;
  rewardDecorationEn: string;
  status: 'active' | 'completed';
}

export interface ChronicleEntry {
  id: string;
  type:
    | 'discovery'
    | 'quest'
    | 'achievement'
    | 'building_upgrade'
    | 'secret'
    | 'guild';
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  buildingId?: string;
  questId?: string;
  createdAt: string;
}

export interface AppSettings {
  language: Language;
  soundEffects: boolean;
  showFog: boolean;
  hasSeenTutorial: boolean;
}

export interface SaveBundle {
  schemaVersion: number;
  exportedAt: string;
  player: Player | null;
  buildingProgress: Record<string, PlayerBuildingProgress>;
  questProgress: Record<string, PlayerQuestProgress>;
  achievements: PlayerAchievement[];
  secrets: CampusSecret[];
  guildQuests: GuildQuest[];
  chronicle: ChronicleEntry[];
  settings: AppSettings;
}

export interface GameNotification {
  id: string;
  type: 'exp' | 'stage_up' | 'achievement' | 'level_up' | 'guild' | 'secret';
  title: LocalizedText;
  subtitle: LocalizedText;
  expGain?: number;
  rarity?: AchievementRarity;
}
