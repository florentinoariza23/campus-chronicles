import { ACHIEVEMENTS } from '../data/achievements';
import { BUILDINGS } from '../data/buildings';
import { INITIAL_GUILD_QUESTS } from '../data/guildQuests';
import { QUESTS } from '../data/quests';
import { INITIAL_SECRETS } from '../data/secrets';
import {
  AppSettings,
  CampusSecret,
  ChronicleEntry,
  GuildQuest,
  Player,
  PlayerAchievement,
  PlayerBuildingProgress,
  PlayerQuestProgress,
  SaveBundle,
} from '../types';
import { createInitialBuildingProgressMap } from './buildingService';
import { calculateLevel, getPlayerTitle } from './levelService';

export const SCHEMA_VERSION = 1;

export const STORAGE_KEYS = {
  SCHEMA: 'campus_chronicles_schema_version',
  PLAYER: 'campus_chronicles_player',
  BUILDINGS: 'campus_chronicles_buildings',
  QUESTS: 'campus_chronicles_quests',
  ACHIEVEMENTS: 'campus_chronicles_achievements',
  PROGRESS: 'campus_chronicles_progress',
  SECRETS: 'campus_chronicles_secrets',
  GUILD: 'campus_chronicles_guild',
  CHRONICLE: 'campus_chronicles_chronicle',
  SETTINGS: 'campus_chronicles_settings',
} as const;

// In-memory fallback if LocalStorage is blocked or quota-exceeded
const memoryFallback = new Map<string, string>();

function safeGetItem(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return memoryFallback.get(key) ?? null;
  }
}

function safeSetItem(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    memoryFallback.set(key, value);
  }
}

function safeRemoveItem(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    memoryFallback.delete(key);
  }
}

function parseJsonSafe<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const DEFAULT_SETTINGS: AppSettings = {
  language: 'zh',
  soundEffects: true,
  showFog: true,
  hasSeenTutorial: false,
};

export function loadAllGameState(): SaveBundle {
  const storedVersion = Number(safeGetItem(STORAGE_KEYS.SCHEMA) || SCHEMA_VERSION);
  if (Number.isNaN(storedVersion) || storedVersion !== SCHEMA_VERSION) {
    safeSetItem(STORAGE_KEYS.SCHEMA, String(SCHEMA_VERSION));
  }

  const rawPlayer = parseJsonSafe<Player | null>(safeGetItem(STORAGE_KEYS.PLAYER), null);
  const player =
    rawPlayer && rawPlayer.collegeId === 'seventh'
      ? { ...rawPlayer, collegeId: 'yongping' }
      : rawPlayer;
  const defaultBuildingProgress = createInitialBuildingProgressMap(
    player?.id || 'local-player'
  );
  const storedBuildingProgress = parseJsonSafe<Record<string, PlayerBuildingProgress>>(
    safeGetItem(STORAGE_KEYS.PROGRESS),
    defaultBuildingProgress
  );

  // Merge static buildings so new buildings are always initialized
  const buildingProgress: Record<string, PlayerBuildingProgress> = {
    ...defaultBuildingProgress,
    ...storedBuildingProgress,
  };

  const questProgress = parseJsonSafe<Record<string, PlayerQuestProgress>>(
    safeGetItem(STORAGE_KEYS.QUESTS),
    {}
  );

  const achievements = parseJsonSafe<PlayerAchievement[]>(
    safeGetItem(STORAGE_KEYS.ACHIEVEMENTS),
    []
  );

  const secrets = parseJsonSafe<CampusSecret[]>(
    safeGetItem(STORAGE_KEYS.SECRETS),
    INITIAL_SECRETS
  );

  const guildQuests = parseJsonSafe<GuildQuest[]>(
    safeGetItem(STORAGE_KEYS.GUILD),
    INITIAL_GUILD_QUESTS
  );

  const chronicle = parseJsonSafe<ChronicleEntry[]>(
    safeGetItem(STORAGE_KEYS.CHRONICLE),
    []
  );

  const settings = parseJsonSafe<AppSettings>(
    safeGetItem(STORAGE_KEYS.SETTINGS),
    DEFAULT_SETTINGS
  );

  // Also persist static reference snapshot for PRD 8.11 completeness
  if (!safeGetItem(STORAGE_KEYS.BUILDINGS)) {
    safeSetItem(
      STORAGE_KEYS.BUILDINGS,
      JSON.stringify(BUILDINGS.map((b) => ({ id: b.id, name: b.name, nameZh: b.nameZh })))
    );
  }

  return {
    schemaVersion: SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    player,
    buildingProgress,
    questProgress,
    achievements,
    secrets: secrets.length > 0 ? secrets : INITIAL_SECRETS,
    guildQuests: guildQuests.length > 0 ? guildQuests : INITIAL_GUILD_QUESTS,
    chronicle,
    settings,
  };
}

export function savePlayer(player: Player | null): void {
  if (player === null) {
    safeRemoveItem(STORAGE_KEYS.PLAYER);
  } else {
    safeSetItem(STORAGE_KEYS.PLAYER, JSON.stringify(player));
  }
}

export function saveBuildingProgress(
  progress: Record<string, PlayerBuildingProgress>
): void {
  safeSetItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress));
}

export function saveQuestProgress(progress: Record<string, PlayerQuestProgress>): void {
  safeSetItem(STORAGE_KEYS.QUESTS, JSON.stringify(progress));
}

export function saveAchievements(achievements: PlayerAchievement[]): void {
  safeSetItem(STORAGE_KEYS.ACHIEVEMENTS, JSON.stringify(achievements));
}

export function saveSecrets(secrets: CampusSecret[]): void {
  safeSetItem(STORAGE_KEYS.SECRETS, JSON.stringify(secrets));
}

export function saveGuildQuests(guildQuests: GuildQuest[]): void {
  safeSetItem(STORAGE_KEYS.GUILD, JSON.stringify(guildQuests));
}

export function saveChronicle(chronicle: ChronicleEntry[]): void {
  safeSetItem(STORAGE_KEYS.CHRONICLE, JSON.stringify(chronicle));
}

export function saveSettings(settings: AppSettings): void {
  safeSetItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
}

export function saveFullBundle(bundle: SaveBundle): void {
  safeSetItem(STORAGE_KEYS.SCHEMA, String(SCHEMA_VERSION));
  savePlayer(bundle.player);
  saveBuildingProgress(bundle.buildingProgress);
  saveQuestProgress(bundle.questProgress);
  saveAchievements(bundle.achievements);
  saveSecrets(bundle.secrets);
  saveGuildQuests(bundle.guildQuests);
  saveChronicle(bundle.chronicle);
  saveSettings(bundle.settings);
}

export function resetDemo(keepLanguage = true): SaveBundle {
  const currentSettings = parseJsonSafe<AppSettings>(
    safeGetItem(STORAGE_KEYS.SETTINGS),
    DEFAULT_SETTINGS
  );
  safeRemoveItem(STORAGE_KEYS.PLAYER);
  safeRemoveItem(STORAGE_KEYS.PROGRESS);
  safeRemoveItem(STORAGE_KEYS.QUESTS);
  safeRemoveItem(STORAGE_KEYS.ACHIEVEMENTS);
  safeRemoveItem(STORAGE_KEYS.SECRETS);
  safeRemoveItem(STORAGE_KEYS.GUILD);
  safeRemoveItem(STORAGE_KEYS.CHRONICLE);

  const nextSettings: AppSettings = {
    ...DEFAULT_SETTINGS,
    language: keepLanguage ? currentSettings.language : 'zh',
  };
  saveSettings(nextSettings);

  return loadAllGameState();
}

export function exportSave(bundle: SaveBundle): string {
  return JSON.stringify(
    {
      ...bundle,
      schemaVersion: SCHEMA_VERSION,
      exportedAt: new Date().toISOString(),
    },
    null,
    2
  );
}

export function importSave(rawJson: string): { ok: boolean; bundle?: SaveBundle; error?: string } {
  try {
    const parsed = JSON.parse(rawJson) as Partial<SaveBundle>;
    if (typeof parsed !== 'object' || parsed === null) {
      return { ok: false, error: 'Invalid JSON object' };
    }
    if (!parsed.buildingProgress || typeof parsed.buildingProgress !== 'object') {
      return { ok: false, error: 'Missing buildingProgress in save file' };
    }

    const restored: SaveBundle = {
      schemaVersion: SCHEMA_VERSION,
      exportedAt: new Date().toISOString(),
      player: parsed.player || null,
      buildingProgress: {
        ...createInitialBuildingProgressMap(parsed.player?.id || 'local-player'),
        ...parsed.buildingProgress,
      },
      questProgress: parsed.questProgress || {},
      achievements: Array.isArray(parsed.achievements) ? parsed.achievements : [],
      secrets: Array.isArray(parsed.secrets) && parsed.secrets.length > 0 ? parsed.secrets : INITIAL_SECRETS,
      guildQuests:
        Array.isArray(parsed.guildQuests) && parsed.guildQuests.length > 0
          ? parsed.guildQuests
          : INITIAL_GUILD_QUESTS,
      chronicle: Array.isArray(parsed.chronicle) ? parsed.chronicle : [],
      settings: parsed.settings || DEFAULT_SETTINGS,
    };

    saveFullBundle(restored);
    return { ok: true, bundle: restored };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Corrupted JSON file',
    };
  }
}

/**
 * Competition Demo Seeds (Director Mode):
 * - 'fresh': Created explorer ready at Stage 0 fogged campus (Scene 1 & 2 ready)
 * - 'midgame': 6 landmarks awakened (mix of Stage 1, 2, 3), Lv.4 Adventurer, Guild 48/50 ready to pop!
 * - 'legend': All 10 landmarks flourishing at Stage 3, Lv.8 Legendary Explorer, rich graduation chronicle!
 */
export function buildDemoSeed(
  preset: 'fresh' | 'midgame' | 'legend',
  currentPlayer?: Player | null,
  currentSettings?: AppSettings
): SaveBundle {
  const settings: AppSettings = {
    ...(currentSettings || DEFAULT_SETTINGS),
    hasSeenTutorial: true,
    showFog: true,
  };

  const baseCollege = currentPlayer?.collegeId || 'muse';
  const baseName = currentPlayer?.nickname || '尼龙探险家 · Aria';
  const baseAvatar = currentPlayer?.avatar || '🧭';
  const playerId = currentPlayer?.id || 'demo-explorer-01';

  if (preset === 'fresh') {
    const player: Player = {
      id: playerId,
      nickname: baseName,
      avatar: baseAvatar,
      collegeId: baseCollege,
      totalExp: 0,
      level: 1,
      title: getPlayerTitle(1, settings.language),
      createdAt: new Date().toISOString(),
      selectedBadges: [],
      favoriteBuildingIds: [],
      streakDays: 1,
    };
    const bundle: SaveBundle = {
      schemaVersion: SCHEMA_VERSION,
      exportedAt: new Date().toISOString(),
      player,
      buildingProgress: createInitialBuildingProgressMap(playerId),
      questProgress: {},
      achievements: [],
      secrets: INITIAL_SECRETS,
      guildQuests: INITIAL_GUILD_QUESTS,
      chronicle: [
        {
          id: 'chr-init',
          type: 'discovery',
          title: '踏入尼龙奇幻纪元',
          titleEn: 'Entered the Realm of Nylon',
          description: '执起羊皮地图与罗盘，你的港中深探索传奇正式启程。',
          descriptionEn: 'With parchment map and compass in hand, your CUHK-SZ chronicle begins.',
          createdAt: new Date().toISOString(),
        },
      ],
      settings,
    };
    saveFullBundle(bundle);
    return bundle;
  }

  if (preset === 'midgame') {
    const bp = createInitialBuildingProgressMap(playerId);
    // Library Stage 3, Fairy Lake Stage 2, Tavern Stage 2, Avenue Stage 1, Cloisters Stage 1, Castle Stage 2
    const now = Date.now();
    const iso = (minsAgo: number) => new Date(now - minsAgo * 60000).toISOString();

    bp['grand-library'] = {
      playerId,
      buildingId: 'grand-library',
      isDiscovered: true,
      completedExperienceCount: 2,
      completedSecretCount: 1,
      completedCommunityCount: 1,
      currentStage: 3,
      discoveredAt: iso(4200),
      lastVisitedAt: iso(120),
    };
    bp['fairy-lake'] = {
      playerId,
      buildingId: 'fairy-lake',
      isDiscovered: true,
      completedExperienceCount: 1,
      completedSecretCount: 0,
      completedCommunityCount: 0,
      currentStage: 2,
      discoveredAt: iso(3600),
      lastVisitedAt: iso(340),
    };
    bp['music-conservatory'] = {
      playerId,
      buildingId: 'music-conservatory',
      isDiscovered: true,
      completedExperienceCount: 1,
      completedSecretCount: 0,
      completedCommunityCount: 0,
      currentStage: 2,
      discoveredAt: iso(3200),
      lastVisitedAt: iso(280),
    };
    bp['pandora-tavern'] = {
      playerId,
      buildingId: 'pandora-tavern',
      isDiscovered: true,
      completedExperienceCount: 1,
      completedSecretCount: 0,
      completedCommunityCount: 0,
      currentStage: 2,
      discoveredAt: iso(2900),
      lastVisitedAt: iso(500),
    };
    bp['collegiate-citadel'] = {
      playerId,
      buildingId: 'collegiate-citadel',
      isDiscovered: true,
      completedExperienceCount: 1,
      completedSecretCount: 0,
      completedCommunityCount: 0,
      currentStage: 2,
      discoveredAt: iso(2200),
      lastVisitedAt: iso(600),
    };
    bp['million-avenue'] = {
      playerId,
      buildingId: 'million-avenue',
      isDiscovered: true,
      completedExperienceCount: 0,
      completedSecretCount: 0,
      completedCommunityCount: 0,
      currentStage: 1,
      discoveredAt: iso(1500),
      lastVisitedAt: iso(1500),
    };
    bp['academic-cloisters'] = {
      playerId,
      buildingId: 'academic-cloisters',
      isDiscovered: true,
      completedExperienceCount: 0,
      completedSecretCount: 0,
      completedCommunityCount: 0,
      currentStage: 1,
      discoveredAt: iso(900),
      lastVisitedAt: iso(900),
    };

    const completedQuestIds = [
      'q-disc-library',
      'q-exp-lib-study',
      'q-exp-lib-group',
      'q-sec-library',
      'q-comm-library',
      'q-disc-music',
      'q-exp-music-concert',
      'q-disc-lake',
      'q-exp-lake-walk',
      'q-disc-tavern',
      'q-exp-tavern-meal',
      'q-disc-castle',
      'q-exp-castle-tea',
      'q-disc-avenue',
      'q-disc-cloister',
      'q-main-awakening',
    ];

    const qp: Record<string, PlayerQuestProgress> = {};
    completedQuestIds.forEach((qid, idx) => {
      qp[qid] = {
        questId: qid,
        status: 'completed',
        completedAt: iso(4000 - idx * 200),
        completedCount: 1,
        rewardClaimed: true,
        userNote: '在尼龙校园留下的珍贵足迹！',
      };
    });

    const totalExp = 580;
    const level = calculateLevel(totalExp);
    const unlockedAchIds = [
      'ach-first-steps',
      'ach-pathfinder',
      'ach-community-scribe',
    ];
    const achievements: PlayerAchievement[] = unlockedAchIds.map((id, i) => ({
      achievementId: id,
      unlockedAt: iso(3800 - i * 600),
      isDisplayed: true,
    }));

    const player: Player = {
      id: playerId,
      nickname: baseName,
      avatar: baseAvatar,
      collegeId: baseCollege,
      totalExp,
      level,
      title: getPlayerTitle(level, settings.language),
      activeTitleKey: '万卷守夜人 · Keeper of the Grand Tome',
      createdAt: iso(5000),
      selectedBadges: unlockedAchIds,
      favoriteBuildingIds: ['grand-library', 'fairy-lake'],
      streakDays: 4,
    };

    const guildQuests: GuildQuest[] = [
      {
        ...INITIAL_GUILD_QUESTS[0],
        currentCount: 48, // Just 1 quest away from 50/50 Guild Celebration during live demo!
        playerContribution: 8,
        participantCount: 158,
      },
      {
        ...INITIAL_GUILD_QUESTS[1],
        currentCount: 28,
        playerContribution: 3,
        participantCount: 96,
      },
    ];

    const chronicle: ChronicleEntry[] = [
      {
        id: 'chr-m5',
        type: 'building_upgrade',
        title: '万卷藏书圣塔晋升至「繁荣 Stage 3」',
        titleEn: 'The Grand Library Evolved to Stage 3: Flourishing',
        description: '金色星盘悬浮塔顶，藏书圣塔绽放出完整的奇幻光辉！',
        descriptionEn: 'Golden astrolabe awakened atop the fully flourishing sanctuary!',
        buildingId: 'grand-library',
        createdAt: iso(120),
      },
      {
        id: 'chr-m4',
        type: 'secret',
        title: '解开隐藏秘闻：五楼北窗山色静音席',
        titleEn: 'Uncovered Secret: 5F Mountain-View Carrels',
        description: '寻获大图高楼层靠山侧的宝藏自习角落。',
        descriptionEn: 'Found the serene hillside-facing reading desks in the upper library.',
        buildingId: 'grand-library',
        createdAt: iso(260),
      },
      {
        id: 'chr-m3',
        type: 'achievement',
        title: '解锁稀有徽章：上下园寻路人',
        titleEn: 'Unlocked Rare Badge: Pathfinder',
        description: '累计点亮 5 座以上港中深校园建筑地标。',
        descriptionEn: 'Discovered more than 5 campus landmarks across Upper & Lower Campus.',
        createdAt: iso(800),
      },
      {
        id: 'chr-m2',
        type: 'quest',
        title: '完成环湖冥想与潘多拉寻味',
        titleEn: 'Completed Lakeside Walk & Pandora Feast',
        description: '神仙湖碧波荡漾，潘多拉大酒馆升起袅袅炊烟。',
        descriptionEn: 'Fairy Lake shimmers and Pandora Tavern chimneys puff warm smoke.',
        buildingId: 'fairy-lake',
        createdAt: iso(1800),
      },
      {
        id: 'chr-m1',
        type: 'discovery',
        title: '首次驱散迷雾：初识万卷圣塔',
        titleEn: 'First Mist Dispelled: The Grand Library',
        description: '回答出大图楼层静音规律，获得第一枚「藏书圣印」。',
        descriptionEn: 'Solved the library riddle and earned the first Library Seal.',
        buildingId: 'grand-library',
        createdAt: iso(4200),
      },
    ];

    const secrets = INITIAL_SECRETS.map((s) =>
      s.id === 'sec-lib-quiet' ? { ...s, isUnlockedByPlayer: true, isBookmarked: true } : s
    );

    const bundle: SaveBundle = {
      schemaVersion: SCHEMA_VERSION,
      exportedAt: new Date().toISOString(),
      player,
      buildingProgress: bp,
      questProgress: qp,
      achievements,
      secrets,
      guildQuests,
      chronicle,
      settings,
    };
    saveFullBundle(bundle);
    return bundle;
  }

  // 'legend' — Graduation Full Flourishing World (Scene 6 Finale!)
  const bp = createInitialBuildingProgressMap(playerId);
  const now = Date.now();
  const iso = (minsAgo: number) => new Date(now - minsAgo * 60000).toISOString();

  BUILDINGS.forEach((b, idx) => {
    bp[b.id] = {
      playerId,
      buildingId: b.id,
      isDiscovered: true,
      completedExperienceCount: Math.max(2, b.growthRequirements.experienceRequired),
      completedSecretCount: 1,
      completedCommunityCount: 1,
      currentStage: 3,
      discoveredAt: iso(20000 - idx * 1400),
      lastVisitedAt: iso(300 - idx * 20),
    };
  });

  const qp: Record<string, PlayerQuestProgress> = {};
  QUESTS.forEach((q, idx) => {
    qp[q.id] = {
      questId: q.id,
      status: 'completed',
      completedAt: iso(18000 - idx * 400),
      completedCount: q.isRepeatable ? 2 : 1,
      rewardClaimed: true,
      userNote: '那些曾经每天路过的角落，如今都成了闪闪发光的青春故事。',
    };
  });

  const achievements: PlayerAchievement[] = ACHIEVEMENTS.map((a, idx) => ({
    achievementId: a.id,
    unlockedAt: iso(15000 - idx * 700),
    isDisplayed: idx < 4 || a.rarity === 'legendary',
  }));

  const totalExp = 2180;
  const level = calculateLevel(totalExp);
  const player: Player = {
    id: playerId,
    nickname: baseName,
    avatar: baseAvatar,
    collegeId: baseCollege,
    totalExp,
    level,
    title: getPlayerTitle(level, settings.language),
    activeTitleKey: '尼龙永恒传奇 · Legend of Nylon Realm',
    createdAt: iso(25000),
    selectedBadges: [
      'ach-campus-legend',
      'ach-living-chronicle',
      'ach-keeper-of-secrets',
      'ach-cartographer',
    ],
    favoriteBuildingIds: ['grand-library', 'fairy-lake', 'sunset-pavilion', 'collegiate-citadel'],
    streakDays: 30,
  };

  const guildQuests: GuildQuest[] = INITIAL_GUILD_QUESTS.map((gq) => ({
    ...gq,
    currentCount: gq.targetCount,
    playerContribution: 18,
    participantCount: gq.participantCount + 34,
    status: 'completed',
  }));

  const chronicle: ChronicleEntry[] = [
    {
      id: 'chr-l6',
      type: 'achievement',
      title: '加冕紫金传奇：尼龙传奇探险王',
      titleEn: 'Crowned Campus Legend of CUHK-SZ',
      description: '全校十大奇幻地标悉数绽放 Stage 3 盛景，迷雾尽散，万灯长明！',
      descriptionEn: 'All 10 campus landmarks awakened into full Stage 3 splendor!',
      createdAt: iso(30),
    },
    {
      id: 'chr-l5',
      type: 'guild',
      title: '书院集体壮举达成：唤醒书院荣光圣殿',
      titleEn: 'Guild Triumph: Collegiate Hall Awakened',
      description: '与全院伙伴合力解锁庆典金纹战旗与星火喷泉装饰。',
      descriptionEn: 'Unlocked the Golden Heraldic Festival Banner alongside fellow guild members.',
      buildingId: 'collegiate-citadel',
      createdAt: iso(240),
    },
    {
      id: 'chr-l4',
      type: 'secret',
      title: '定格上园暮光山脊的紫金晚霞',
      titleEn: 'Captured the Molten Nylon Sunset atop Twilight Ridge',
      description: '在上下园山脊步道俯瞰神仙湖与万家灯火，留下毕业前最浪漫的一页。',
      descriptionEn: 'Watched golden dusk spill across Fairy Lake and the twinkling valley below.',
      buildingId: 'sunset-pavilion',
      createdAt: iso(900),
    },
    {
      id: 'chr-l3',
      type: 'building_upgrade',
      title: '潘多拉大酒馆与礼文堂双双晋升繁荣',
      titleEn: 'Pandora Tavern & Liwen Hall Reached Flourishing',
      description: '红金灯笼高挂食肆，高桌华灯璀璨夺目，烟火与礼乐共生。',
      descriptionEn: 'Festive lanterns and grand chandeliers illuminated campus life.',
      buildingId: 'pandora-tavern',
      createdAt: iso(3200),
    },
    {
      id: 'chr-l2',
      type: 'quest',
      title: '诚道双塔 30 分钟 Vibe Coding 突围',
      titleEn: 'Vibe Coding Breakthrough in Chengdao Twin Spires',
      description: '与小队伙伴在白板前将《尼龙纪事》构想变为现实。',
      descriptionEn: 'Brought Campus Chronicles to life alongside teammates in the seminar spire.',
      buildingId: 'chengdao-spire',
      createdAt: iso(6800),
    },
    {
      id: 'chr-l1',
      type: 'discovery',
      title: '初入港中深：推开迷雾世界的大门',
      titleEn: 'First Day at CUHK-SZ: Opening the Parchment Map',
      description: '一切故事的起点——从第一枚藏书圣印开始认识这座山湖校园。',
      descriptionEn: 'Where every legend began — earning the first seal at the Grand Library.',
      buildingId: 'grand-library',
      createdAt: iso(20000),
    },
  ];

  const secrets = INITIAL_SECRETS.map((s) => ({
    ...s,
    isUnlockedByPlayer: true,
    isBookmarked: ['sec-lib-quiet', 'sec-sunset-goldenhour', 'sec-cloister-bridge'].includes(s.id),
  }));

  const bundle: SaveBundle = {
    schemaVersion: SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    player,
    buildingProgress: bp,
    questProgress: qp,
    achievements,
    secrets,
    guildQuests,
    chronicle,
    settings,
  };
  saveFullBundle(bundle);
  return bundle;
}
