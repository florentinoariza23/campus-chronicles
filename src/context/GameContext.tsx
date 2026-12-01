import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { ACHIEVEMENTS } from '../data/achievements';
import { BUILDINGS } from '../data/buildings';
import { QUESTS } from '../data/quests';
import {
  AppSettings,
  Building,
  CampusSecret,
  ChronicleEntry,
  GameNotification,
  GuildQuest,
  Language,
  Player,
  PlayerAchievement,
  PlayerBuildingProgress,
  PlayerQuestProgress,
  Quest,
} from '../types';
import { checkAchievements } from '../services/achievementService';
import {
  createInitialBuildingProgressMap,
  getBuildingProgress,
  updateBuildingProgressForQuest,
} from '../services/buildingService';
import { calculateLevel, getPlayerTitle } from '../services/levelService';
import { getTodayDateStr } from '../services/questService';
import {
  buildDemoSeed,
  exportSave,
  importSave,
  loadAllGameState,
  resetDemo,
  saveAchievements,
  saveBuildingProgress,
  saveChronicle,
  saveGuildQuests,
  savePlayer,
  saveQuestProgress,
  saveSecrets,
  saveSettings,
} from '../services/storageService';

export type ActivePage = 'map' | 'quests' | 'achievements' | 'guild' | 'chronicle' | 'about';

interface GameContextValue {
  player: Player | null;
  buildingProgress: Record<string, PlayerBuildingProgress>;
  questProgress: Record<string, PlayerQuestProgress>;
  achievements: PlayerAchievement[];
  secrets: CampusSecret[];
  guildQuests: GuildQuest[];
  chronicle: ChronicleEntry[];
  settings: AppSettings;
  lang: Language;
  activePage: ActivePage;
  selectedBuildingId: string | null;
  notifications: GameNotification[];

  // Navigation
  setActivePage: (page: ActivePage) => void;
  openBuildingDetail: (buildingId: string | null) => void;

  // Player & Settings
  createPlayer: (nickname: string, avatar: string, collegeId: string) => void;
  setLanguage: (lang: Language) => void;
  toggleFog: () => void;
  markTutorialSeen: () => void;
  equipTitle: (titleStr: string) => void;
  toggleDisplayedBadge: (achievementId: string) => void;
  toggleFavoriteBuilding: (buildingId: string) => void;

  // Core Gameplay Actions
  startQuest: (questId: string) => void;
  completeQuest: (
    questId: string,
    options?: {
      userNote?: string;
      communitySubmission?: {
        title: string;
        clue: string;
        description: string;
        category: CampusSecret['category'];
      };
    }
  ) => void;
  submitCampusSecret: (payload: {
    buildingId: string;
    title: string;
    clue: string;
    description: string;
    category: CampusSecret['category'];
  }) => void;
  toggleSecretLike: (secretId: string) => void;
  toggleSecretBookmark: (secretId: string) => void;

  // Demo & Save Management
  applyDemoPreset: (preset: 'fresh' | 'midgame' | 'legend') => void;
  handleResetDemo: () => void;
  handleExportSave: () => string;
  handleImportSave: (jsonStr: string) => { ok: boolean; error?: string };
  dismissNotification: (id: string) => void;
}

const GameContext = createContext<GameContextValue | null>(null);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initialBundle = useMemo(() => loadAllGameState(), []);

  const [player, setPlayer] = useState<Player | null>(initialBundle.player);
  const [buildingProgress, setBuildingProgress] = useState<Record<string, PlayerBuildingProgress>>(
    initialBundle.buildingProgress
  );
  const [questProgress, setQuestProgress] = useState<Record<string, PlayerQuestProgress>>(
    initialBundle.questProgress
  );
  const [achievements, setAchievements] = useState<PlayerAchievement[]>(
    initialBundle.achievements
  );
  const [secrets, setSecrets] = useState<CampusSecret[]>(initialBundle.secrets);
  const [guildQuests, setGuildQuests] = useState<GuildQuest[]>(initialBundle.guildQuests);
  const [chronicle, setChronicle] = useState<ChronicleEntry[]>(initialBundle.chronicle);
  const [settings, setSettings] = useState<AppSettings>(initialBundle.settings);

  const [activePage, setActivePage] = useState<ActivePage>('map');
  const [selectedBuildingId, setSelectedBuildingId] = useState<string | null>(null);
  const [notifications, setNotifications] = useState<GameNotification[]>([]);

  const pushNotifications = useCallback((items: GameNotification[]) => {
    if (items.length === 0) return;
    setNotifications((prev) => [...items, ...prev].slice(0, 6));
    items.forEach((item) => {
      setTimeout(() => {
        setNotifications((curr) => curr.filter((n) => n.id !== item.id));
      }, 5200);
    });
  }, []);

  const dismissNotification = useCallback((id: string) => {
    setNotifications((curr) => curr.filter((n) => n.id !== id));
  }, []);

  const createPlayer = useCallback(
    (nickname: string, avatar: string, collegeId: string) => {
      const playerId = `explorer-${Date.now()}`;
      const newPlayer: Player = {
        id: playerId,
        nickname: nickname.trim() || '尼龙行者',
        avatar,
        collegeId,
        totalExp: 0,
        level: 1,
        title: getPlayerTitle(1, settings.language),
        createdAt: new Date().toISOString(),
        selectedBadges: [],
        favoriteBuildingIds: [],
        streakDays: 1,
      };

      const initBuildings = createInitialBuildingProgressMap(playerId);
      const initEntry: ChronicleEntry = {
        id: `chr-${Date.now()}`,
        type: 'discovery',
        title: `探索者「${newPlayer.nickname}」正式启程`,
        titleEn: `Explorer "${newPlayer.nickname}" Embarked on the Journey`,
        description: '展开古老羊皮卷地图，沉睡的港中深奇幻校园正等待被唤醒。',
        descriptionEn: 'Unfurling the ancient parchment map as the misty campus awaits awakening.',
        createdAt: new Date().toISOString(),
      };

      setPlayer(newPlayer);
      setBuildingProgress(initBuildings);
      setChronicle([initEntry]);
      savePlayer(newPlayer);
      saveBuildingProgress(initBuildings);
      saveChronicle([initEntry]);
    },
    [settings.language]
  );

  const setLanguage = useCallback(
    (language: Language) => {
      const next = { ...settings, language };
      setSettings(next);
      saveSettings(next);
    },
    [settings]
  );

  const toggleFog = useCallback(() => {
    const next = { ...settings, showFog: !settings.showFog };
    setSettings(next);
    saveSettings(next);
  }, [settings]);

  const markTutorialSeen = useCallback(() => {
    const next = { ...settings, hasSeenTutorial: true };
    setSettings(next);
    saveSettings(next);
  }, [settings]);

  const equipTitle = useCallback(
    (titleStr: string) => {
      if (!player) return;
      const updated: Player = { ...player, activeTitleKey: titleStr };
      setPlayer(updated);
      savePlayer(updated);
    },
    [player]
  );

  const toggleDisplayedBadge = useCallback(
    (achievementId: string) => {
      if (!player) return;
      const exists = player.selectedBadges.includes(achievementId);
      let nextBadges: string[];
      if (exists) {
        nextBadges = player.selectedBadges.filter((id) => id !== achievementId);
      } else {
        nextBadges = [...player.selectedBadges, achievementId].slice(-4);
      }
      const updated = { ...player, selectedBadges: nextBadges };
      setPlayer(updated);
      savePlayer(updated);
    },
    [player]
  );

  const toggleFavoriteBuilding = useCallback(
    (buildingId: string) => {
      if (!player) return;
      const exists = player.favoriteBuildingIds.includes(buildingId);
      const nextFavs = exists
        ? player.favoriteBuildingIds.filter((id) => id !== buildingId)
        : [...player.favoriteBuildingIds, buildingId];
      const updated = { ...player, favoriteBuildingIds: nextFavs };
      setPlayer(updated);
      savePlayer(updated);
    },
    [player]
  );

  const startQuest = useCallback(
    (questId: string) => {
      const existing = questProgress[questId];
      const nextMap: Record<string, PlayerQuestProgress> = {
        ...questProgress,
        [questId]: {
          questId,
          status: 'in_progress',
          startedAt: new Date().toISOString(),
          completedCount: existing?.completedCount || 0,
          lastCompletedDate: existing?.lastCompletedDate,
          rewardClaimed: existing?.rewardClaimed || false,
          userNote: existing?.userNote,
        },
      };
      setQuestProgress(nextMap);
      saveQuestProgress(nextMap);
    },
    [questProgress]
  );

  const completeQuest = useCallback(
    (
      questId: string,
      options?: {
        userNote?: string;
        communitySubmission?: {
          title: string;
          clue: string;
          description: string;
          category: CampusSecret['category'];
        };
      }
    ) => {
      if (!player) return;
      const quest: Quest | undefined = QUESTS.find((q) => q.id === questId);
      if (!quest) return;

      const existingQp = questProgress[questId];
      const today = getTodayDateStr();

      // Prevent duplicate rewards for one-time quests (PRD 14.2)
      if (existingQp && existingQp.completedCount > 0 && !quest.isRepeatable) {
        return;
      }
      if (quest.category === 'daily' && existingQp?.lastCompletedDate === today) {
        return;
      }

      const nowIso = new Date().toISOString();
      const newNotifications: GameNotification[] = [];
      const newChronicleEntries: ChronicleEntry[] = [];

      // 1. Update Quest Progress
      const nextQuestProgress: Record<string, PlayerQuestProgress> = {
        ...questProgress,
        [questId]: {
          questId,
          status: 'completed',
          startedAt: existingQp?.startedAt || nowIso,
          completedAt: nowIso,
          completedCount: (existingQp?.completedCount || 0) + 1,
          lastCompletedDate: today,
          rewardClaimed: true,
          userNote: options?.userNote || existingQp?.userNote,
        },
      };

      // 2. Update Building Progress & Stage if linked to a building
      let nextBuildingProgress = { ...buildingProgress };
      let targetBuilding: Building | undefined;

      if (quest.buildingId) {
        targetBuilding = BUILDINGS.find((b) => b.id === quest.buildingId);
        if (targetBuilding) {
          const currBp = getBuildingProgress(targetBuilding.id, nextBuildingProgress, player.id);
          const mappedCat =
            quest.category === 'discover' ||
            quest.category === 'experience' ||
            quest.category === 'social' ||
            quest.category === 'secret' ||
            quest.category === 'community'
              ? quest.category
              : 'experience';

          const { updated, stageUpgraded } = updateBuildingProgressForQuest(
            targetBuilding,
            currBp,
            mappedCat
          );
          nextBuildingProgress[targetBuilding.id] = updated;

          if (stageUpgraded) {
            const stageNamesZh = ['迷雾沉睡', '初醒石殿 Stage 1', '灯火苏醒 Stage 2', '繁荣盛景 Stage 3'];
            const stageNamesEn = ['Lost in Fog', 'Stage 1: Discovered', 'Stage 2: Inhabited', 'Stage 3: Flourishing'];
            newNotifications.push({
              id: `notif-stage-${Date.now()}-${Math.random()}`,
              type: 'stage_up',
              title: {
                zh: `🏰 ${targetBuilding.nameZh} 建筑升级！`,
                en: `🏰 ${targetBuilding.name} Evolved!`,
              },
              subtitle: {
                zh: `迈入「${stageNamesZh[updated.currentStage]}」`,
                en: `Entered ${stageNamesEn[updated.currentStage]}`,
              },
            });

            newChronicleEntries.push({
              id: `chr-stage-${Date.now()}-${Math.random()}`,
              type: 'building_upgrade',
              title: `${targetBuilding.nameZh} 进化至 ${stageNamesZh[updated.currentStage]}`,
              titleEn: `${targetBuilding.name} Reached ${stageNamesEn[updated.currentStage]}`,
              description:
                updated.currentStage === 3
                  ? `解锁建筑专属尊号「${targetBuilding.rewardTitle.zh}」，奇幻景致全面盛放！`
                  : targetBuilding.stageDescriptions[`stage${updated.currentStage}` as const].zh,
              descriptionEn:
                updated.currentStage === 3
                  ? `Unlocked landmark title "${targetBuilding.rewardTitle.en}" in full bloom!`
                  : targetBuilding.stageDescriptions[`stage${updated.currentStage}` as const].en,
              buildingId: targetBuilding.id,
              questId: quest.id,
              createdAt: nowIso,
            });
          }
        }
      }

      // 3. Handle Community Submission or Secret Unlock
      let nextSecrets = [...secrets];
      if (options?.communitySubmission && quest.buildingId) {
        const sub = options.communitySubmission;
        const createdSecret: CampusSecret = {
          id: `sec-user-${Date.now()}`,
          buildingId: quest.buildingId,
          title: sub.title,
          titleEn: sub.title,
          clue: sub.clue || '来自探索者共建的实用贴士',
          clueEn: sub.clue || ' Explorer community tip',
          description: sub.description,
          descriptionEn: sub.description,
          submittedBy: player.nickname,
          category: sub.category,
          likes: 1,
          isBookmarked: true,
          isUnlockedByPlayer: true,
          isUserSubmitted: true,
          isVerified: true,
          createdAt: nowIso,
        };
        nextSecrets = [createdSecret, ...nextSecrets];
      } else if (quest.category === 'secret' && quest.buildingId) {
        nextSecrets = nextSecrets.map((s) =>
          s.buildingId === quest.buildingId ? { ...s, isUnlockedByPlayer: true } : s
        );
      }

      // 4. Chronicle Entry for Quest
      newChronicleEntries.push({
        id: `chr-quest-${Date.now()}-${Math.random()}`,
        type:
          quest.category === 'discover'
            ? 'discovery'
            : quest.category === 'secret'
            ? 'secret'
            : 'quest',
        title: `完成任务：${quest.title}`,
        titleEn: `Completed: ${quest.titleEn}`,
        description: options?.userNote
          ? `「${options.userNote}」`
          : quest.description,
        descriptionEn: options?.userNote
          ? `"${options.userNote}"`
          : quest.descriptionEn,
        buildingId: quest.buildingId,
        questId: quest.id,
        createdAt: nowIso,
      });

      newNotifications.push({
        id: `notif-exp-${Date.now()}-${Math.random()}`,
        type: 'exp',
        title: {
          zh: `✨ 任务完成：${quest.title}`,
          en: `✨ Quest Complete: ${quest.titleEn}`,
        },
        subtitle: {
          zh: `获得 +${quest.expReward} EXP`,
          en: `Earned +${quest.expReward} EXP`,
        },
        expGain: quest.expReward,
      });

      // 5. Update Guild Quests Progress
      const contrib = quest.guildContribution || 1;
      const nextGuildQuests: GuildQuest[] = guildQuests.map((gq) => {
        if (gq.status === 'completed') return gq;
        if (gq.id === 'gq-campus-guides' && quest.category !== 'community' && quest.category !== 'secret') {
          return gq;
        }
        const nextCount = Math.min(gq.targetCount, gq.currentCount + contrib);
        const justFinished = nextCount >= gq.targetCount && gq.currentCount < gq.targetCount;
        if (justFinished) {
          newNotifications.push({
            id: `notif-guild-${Date.now()}-${Math.random()}`,
            type: 'guild',
            title: {
              zh: `🚩 书院集体使命达成！`,
              en: `🚩 Guild Quest Completed!`,
            },
            subtitle: {
              zh: `已解锁「${gq.rewardDecoration}」`,
              en: `Unlocked "${gq.rewardDecorationEn}"`,
            },
          });
          newChronicleEntries.push({
            id: `chr-guild-${Date.now()}-${Math.random()}`,
            type: 'guild',
            title: `书院荣耀时刻：${gq.title}`,
            titleEn: `Guild Triumph: ${gq.titleEn}`,
            description: `你的贡献助力书院解锁专属装饰：${gq.rewardDecoration}！`,
            descriptionEn: `Your contribution helped unlock: ${gq.rewardDecorationEn}!`,
            createdAt: nowIso,
          });
        }
        return {
          ...gq,
          currentCount: nextCount,
          playerContribution: gq.playerContribution + contrib,
          status: nextCount >= gq.targetCount ? 'completed' : 'active',
        };
      });

      // 6. Check Achievements & Calculate Total EXP + Level
      let bonusAchExp = 0;
      const newlyUnlockedAchs = checkAchievements({
        player,
        buildingProgress: nextBuildingProgress,
        questProgress: nextQuestProgress,
        secrets: nextSecrets,
        existingAchievements: achievements,
      });

      const nextAchievements = [...achievements];
      for (const ach of newlyUnlockedAchs) {
        bonusAchExp += ach.rewardExp;
        nextAchievements.push({
          achievementId: ach.id,
          unlockedAt: nowIso,
          isDisplayed: nextAchievements.length < 4,
        });
        newNotifications.push({
          id: `notif-ach-${ach.id}-${Date.now()}`,
          type: 'achievement',
          title: {
            zh: `🏅 解锁成就：${ach.nameZh}`,
            en: `🏅 Achievement Unlocked: ${ach.name}`,
          },
          subtitle: {
            zh: `${ach.description} (+${ach.rewardExp} EXP)`,
            en: `${ach.descriptionEn} (+${ach.rewardExp} EXP)`,
          },
          rarity: ach.rarity,
        });
        newChronicleEntries.push({
          id: `chr-ach-${ach.id}-${Date.now()}`,
          type: 'achievement',
          title: `解锁成就徽章「${ach.nameZh} · ${ach.name}」`,
          titleEn: `Unlocked Badge "${ach.name}"`,
          description: ach.description,
          descriptionEn: ach.descriptionEn,
          createdAt: nowIso,
        });
      }

      const nextTotalExp = player.totalExp + quest.expReward + bonusAchExp;
      const nextLevel = calculateLevel(nextTotalExp);
      if (nextLevel > player.level) {
        newNotifications.push({
          id: `notif-lvl-${nextLevel}-${Date.now()}`,
          type: 'level_up',
          title: {
            zh: `🌟 等级提升至 Lv.${nextLevel}！`,
            en: `🌟 Level Up to Lv.${nextLevel}!`,
          },
          subtitle: {
            zh: `晋升头衔：${getPlayerTitle(nextLevel, 'zh')}`,
            en: `New Rank: ${getPlayerTitle(nextLevel, 'en')}`,
          },
        });
      }

      const nextSelectedBadges =
        player.selectedBadges.length < 4 && newlyUnlockedAchs.length > 0
          ? [
              ...player.selectedBadges,
              ...newlyUnlockedAchs.map((a) => a.id),
            ].slice(0, 4)
          : player.selectedBadges;

      const nextPlayer: Player = {
        ...player,
        totalExp: nextTotalExp,
        level: nextLevel,
        title: getPlayerTitle(nextLevel, settings.language),
        selectedBadges: nextSelectedBadges,
      };

      const mergedChronicle = [...newChronicleEntries, ...chronicle];

      // Persist everything atomically
      setPlayer(nextPlayer);
      setBuildingProgress(nextBuildingProgress);
      setQuestProgress(nextQuestProgress);
      setAchievements(nextAchievements);
      setSecrets(nextSecrets);
      setGuildQuests(nextGuildQuests);
      setChronicle(mergedChronicle);

      savePlayer(nextPlayer);
      saveBuildingProgress(nextBuildingProgress);
      saveQuestProgress(nextQuestProgress);
      saveAchievements(nextAchievements);
      saveSecrets(nextSecrets);
      saveGuildQuests(nextGuildQuests);
      saveChronicle(mergedChronicle);

      pushNotifications(newNotifications);
    },
    [
      player,
      questProgress,
      buildingProgress,
      secrets,
      guildQuests,
      achievements,
      chronicle,
      settings.language,
      pushNotifications,
    ]
  );

  const submitCampusSecret = useCallback(
    (payload: {
      buildingId: string;
      title: string;
      clue: string;
      description: string;
      category: CampusSecret['category'];
    }) => {
      if (!player) return;
      const nowIso = new Date().toISOString();
      const newSecret: CampusSecret = {
        id: `sec-post-${Date.now()}`,
        buildingId: payload.buildingId,
        title: payload.title,
        titleEn: payload.title,
        clue: payload.clue || '校园探索者实测分享',
        clueEn: payload.clue || 'Explorer community discovery',
        description: payload.description,
        descriptionEn: payload.description,
        submittedBy: player.nickname,
        category: payload.category,
        likes: 1,
        isBookmarked: true,
        isUnlockedByPlayer: true,
        isUserSubmitted: true,
        isVerified: true,
        createdAt: nowIso,
      };

      const nextSecrets = [newSecret, ...secrets];
      const nextBuildingProgress = { ...buildingProgress };
      const b = BUILDINGS.find((item) => item.id === payload.buildingId);
      const notifs: GameNotification[] = [];
      const newEntries: ChronicleEntry[] = [];

      if (b) {
        const currBp = getBuildingProgress(b.id, nextBuildingProgress, player.id);
        const { updated, stageUpgraded } = updateBuildingProgressForQuest(b, currBp, 'community');
        nextBuildingProgress[b.id] = updated;
        if (stageUpgraded) {
          notifs.push({
            id: `notif-b-sec-${Date.now()}`,
            type: 'stage_up',
            title: { zh: `🏰 ${b.nameZh} 因你的共建而繁荣！`, en: `🏰 ${b.name} Evolved!` },
            subtitle: { zh: `当前阶段：Stage ${updated.currentStage}`, en: `Now at Stage ${updated.currentStage}` },
          });
        }
      }

      const expGain = 40;
      const nextTotalExp = player.totalExp + expGain;
      const nextLevel = calculateLevel(nextTotalExp);
      const nextPlayer: Player = {
        ...player,
        totalExp: nextTotalExp,
        level: nextLevel,
        title: getPlayerTitle(nextLevel, settings.language),
      };

      newEntries.push({
        id: `chr-sub-${Date.now()}`,
        type: 'secret',
        title: `发布校园秘密攻略：「${payload.title}」`,
        titleEn: `Published Campus Tip: "${payload.title}"`,
        description: payload.description,
        descriptionEn: payload.description,
        buildingId: payload.buildingId,
        createdAt: nowIso,
      });

      notifs.push({
        id: `notif-sub-${Date.now()}`,
        type: 'secret',
        title: { zh: '📜 校园攻略已载入编年史！', en: '📜 Campus Guide Archived!' },
        subtitle: { zh: `感谢共建，获得 +${expGain} EXP`, en: `Contribution +${expGain} EXP` },
        expGain,
      });

      const unlocked = checkAchievements({
        player: nextPlayer,
        buildingProgress: nextBuildingProgress,
        questProgress,
        secrets: nextSecrets,
        existingAchievements: achievements,
      });
      const nextAch = [...achievements];
      for (const a of unlocked) {
        nextAch.push({ achievementId: a.id, unlockedAt: nowIso, isDisplayed: nextAch.length < 4 });
        notifs.push({
          id: `notif-ach-sub-${a.id}`,
          type: 'achievement',
          title: { zh: `🏅 解锁成就：${a.nameZh}`, en: `🏅 Unlocked: ${a.name}` },
          subtitle: { zh: a.description, en: a.descriptionEn },
          rarity: a.rarity,
        });
      }

      const mergedChronicle = [...newEntries, ...chronicle];
      setSecrets(nextSecrets);
      setBuildingProgress(nextBuildingProgress);
      setPlayer(nextPlayer);
      setAchievements(nextAch);
      setChronicle(mergedChronicle);

      saveSecrets(nextSecrets);
      saveBuildingProgress(nextBuildingProgress);
      savePlayer(nextPlayer);
      saveAchievements(nextAch);
      saveChronicle(mergedChronicle);
      pushNotifications(notifs);
    },
    [player, secrets, buildingProgress, questProgress, achievements, chronicle, settings.language, pushNotifications]
  );

  const toggleSecretLike = useCallback(
    (secretId: string) => {
      const next = secrets.map((s) =>
        s.id === secretId ? { ...s, likes: s.likes + 1 } : s
      );
      setSecrets(next);
      saveSecrets(next);
    },
    [secrets]
  );

  const toggleSecretBookmark = useCallback(
    (secretId: string) => {
      const next = secrets.map((s) =>
        s.id === secretId ? { ...s, isBookmarked: !s.isBookmarked } : s
      );
      setSecrets(next);
      saveSecrets(next);
    },
    [secrets]
  );

  const applyDemoPreset = useCallback(
    (preset: 'fresh' | 'midgame' | 'legend') => {
      const bundle = buildDemoSeed(preset, player, settings);
      setPlayer(bundle.player);
      setBuildingProgress(bundle.buildingProgress);
      setQuestProgress(bundle.questProgress);
      setAchievements(bundle.achievements);
      setSecrets(bundle.secrets);
      setGuildQuests(bundle.guildQuests);
      setChronicle(bundle.chronicle);
      setSettings(bundle.settings);
      setSelectedBuildingId(null);

      const labelMap = {
        fresh: { zh: '已切换至「迷雾初开」路演存档', en: 'Loaded "Fresh Mist" Demo Seed' },
        midgame: { zh: '已切换至「中期探索」路演存档', en: 'Loaded "Mid-Journey" Demo Seed' },
        legend: { zh: '已切换至「毕业全盛」传奇存档', en: 'Loaded "Graduation Legend" Seed' },
      };
      pushNotifications([
        {
          id: `notif-seed-${Date.now()}`,
          type: 'stage_up',
          title: labelMap[preset],
          subtitle: {
            zh: '地图建筑、任务与编年史已实时同步',
            en: 'World map, quests, and chronicle synced instantly',
          },
        },
      ]);
    },
    [player, settings, pushNotifications]
  );

  const handleResetDemo = useCallback(() => {
    const bundle = resetDemo(true);
    setPlayer(bundle.player);
    setBuildingProgress(bundle.buildingProgress);
    setQuestProgress(bundle.questProgress);
    setAchievements(bundle.achievements);
    setSecrets(bundle.secrets);
    setGuildQuests(bundle.guildQuests);
    setChronicle(bundle.chronicle);
    setSettings(bundle.settings);
    setSelectedBuildingId(null);
    setActivePage('map');
  }, []);

  const handleExportSave = useCallback(() => {
    return exportSave({
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      player,
      buildingProgress,
      questProgress,
      achievements,
      secrets,
      guildQuests,
      chronicle,
      settings,
    });
  }, [player, buildingProgress, questProgress, achievements, secrets, guildQuests, chronicle, settings]);

  const handleImportSave = useCallback(
    (jsonStr: string) => {
      const res = importSave(jsonStr);
      if (res.ok && res.bundle) {
        setPlayer(res.bundle.player);
        setBuildingProgress(res.bundle.buildingProgress);
        setQuestProgress(res.bundle.questProgress);
        setAchievements(res.bundle.achievements);
        setSecrets(res.bundle.secrets);
        setGuildQuests(res.bundle.guildQuests);
        setChronicle(res.bundle.chronicle);
        setSettings(res.bundle.settings);
        pushNotifications([
          {
            id: `notif-imp-${Date.now()}`,
            type: 'exp',
            title: { zh: '📂 存档导入成功！', en: '📂 Save File Imported!' },
            subtitle: { zh: '全部探索进度已完整恢复', en: 'All explorer progress restored' },
          },
        ]);
        return { ok: true };
      }
      return { ok: false, error: res.error };
    },
    [pushNotifications]
  );

  const openBuildingDetail = useCallback((buildingId: string | null) => {
    setSelectedBuildingId(buildingId);
  }, []);

  const value: GameContextValue = {
    player,
    buildingProgress,
    questProgress,
    achievements,
    secrets,
    guildQuests,
    chronicle,
    settings,
    lang: settings.language,
    activePage,
    selectedBuildingId,
    notifications,
    setActivePage,
    openBuildingDetail,
    createPlayer,
    setLanguage,
    toggleFog,
    markTutorialSeen,
    equipTitle,
    toggleDisplayedBadge,
    toggleFavoriteBuilding,
    startQuest,
    completeQuest,
    submitCampusSecret,
    toggleSecretLike,
    toggleSecretBookmark,
    applyDemoPreset,
    handleResetDemo,
    handleExportSave,
    handleImportSave,
    dismissNotification,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) {
    throw new Error('useGame must be used inside GameProvider');
  }
  return ctx;
}
