import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Heart,
  Lock,
  PlusCircle,
  ScrollText,
  Sparkles,
  Star,
  ThumbsUp,
} from 'lucide-react';
import { BUILDINGS } from '../data/buildings';
import { COLLEGES, DISTRICTS } from '../data/colleges';
import { useGame } from '../context/GameContext';
import { BuildingStage, CampusSecret } from '../types';
import { checkQuestAvailability, getBuildingQuests } from '../services/questService';
import { BuildingArtwork } from '../components/map/BuildingArtwork';
import { QuestModal } from '../components/quest/QuestModal';

export const LocationDetail: React.FC = () => {
  const {
    player,
    selectedBuildingId,
    buildingProgress,
    questProgress,
    secrets,
    chronicle,
    lang,
    openBuildingDetail,
    toggleFavoriteBuilding,
    toggleSecretLike,
    toggleSecretBookmark,
    submitCampusSecret,
  } = useGame();

  const [activeTab, setActiveTab] = useState<'quests' | 'secrets' | 'chronicle'>('quests');
  const [previewStage, setPreviewStage] = useState<BuildingStage | null>(null);
  const [activeQuestId, setActiveQuestId] = useState<string | null>(null);
  const [showContributeForm, setShowContributeForm] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newClue, setNewClue] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCat, setNewCat] = useState<CampusSecret['category']>('study');

  const building = BUILDINGS.find((b) => b.id === selectedBuildingId);
  if (!building) return null;

  const bp = buildingProgress[building.id];
  const currentStage: BuildingStage = bp?.currentStage ?? 0;
  const shownStage: BuildingStage =
    previewStage !== null && previewStage <= currentStage ? previewStage : currentStage;

  const district = DISTRICTS.find((d) => d.id === building.districtId);
  const playerCollege = COLLEGES.find((c) => c.id === player?.collegeId) || COLLEGES[0];
  const isFavorite = player?.favoriteBuildingIds.includes(building.id) ?? false;

  const buildingQuests = getBuildingQuests(building.id);
  const buildingSecrets = secrets.filter((s) => s.buildingId === building.id);
  const buildingChronicle = chronicle.filter((c) => c.buildingId === building.id);

  const handleDirectSecretSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDesc.trim()) return;
    submitCampusSecret({
      buildingId: building.id,
      title: newTitle.trim(),
      clue: newClue.trim(),
      description: newDesc.trim(),
      category: newCat,
    });
    setNewTitle('');
    setNewClue('');
    setNewDesc('');
    setShowContributeForm(false);
  };

  const STAGE_NAMES = [
    { zh: 'Stage 0 · 迷雾沉睡', en: 'Stage 0 · Lost in Fog' },
    { zh: 'Stage 1 · 初醒石殿', en: 'Stage 1 · Discovered' },
    { zh: 'Stage 2 · 灯火苏醒', en: 'Stage 2 · Inhabited' },
    { zh: 'Stage 3 · 繁荣盛景', en: 'Stage 3 · Flourishing' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto pb-10 space-y-5"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => openBuildingDetail(null)}
          className="px-3.5 py-2 rounded-lg bg-[#E9D9B7] hover:bg-[#DEC596] text-[#493729] font-bold text-xs flex items-center gap-1.5 border border-[#9A7B4F] shadow-sm transition"
        >
          <ArrowLeft className="w-4 h-4" />
          {lang === 'zh' ? '返回校园地图 · Back to Map' : 'Back to World Map'}
        </button>

        <button
          type="button"
          onClick={() => toggleFavoriteBuilding(building.id)}
          className={`px-3.5 py-2 rounded-lg font-bold text-xs flex items-center gap-1.5 border transition ${
            isFavorite
              ? 'bg-[#8C3333] text-[#FFF8E7] border-[#E9B85D]'
              : 'bg-[#E9D9B7] text-[#493729] border-[#9A7B4F] hover:bg-[#DEC596]'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
          {isFavorite
            ? lang === 'zh'
              ? '已收藏至编年史'
              : 'Favorited'
            : lang === 'zh'
            ? '收藏此地标'
            : 'Favorite Landmark'}
        </button>
      </div>

      {/* Hero Building Showcase Card */}
      <div className="parchment-panel ornate-border rounded-2xl p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Left 2.5D Stage Viewer */}
        <div className="md:col-span-5 flex flex-col items-center justify-center p-5 rounded-xl bg-gradient-to-b from-[#282B29] to-[#3A352E] border-2 border-[#9A7B4F] relative overflow-hidden">
          <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-[#C49A50]/25 border border-[#C49A50]/60 text-[#FCE8B2] text-[11px] font-bold">
            {lang === 'zh' ? STAGE_NAMES[shownStage].zh : STAGE_NAMES[shownStage].en}
          </div>

          {bp?.isDiscovered && (
            <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-[#8C3333] border border-[#E9B85D] text-[#FFF8E7] text-[10px] font-bold shadow">
              💮 {lang === 'zh' ? building.stampLabel.zh : building.stampLabel.en}
            </div>
          )}

          <div className="my-4">
            <BuildingArtwork
              archetype={building.archetype}
              stage={shownStage}
              size={175}
              bannerColor={playerCollege.bannerColor}
            />
          </div>

          <p className="text-xs text-[#E9D9B7]/90 text-center mb-3">
            {
              building.stageDescriptions[`stage${shownStage}` as const][
                lang === 'zh' ? 'zh' : 'en'
              ]
            }
          </p>

          {/* Stage Evolution Switcher (Unlocked stages inspectable) */}
          <div className="flex items-center gap-1.5 bg-black/30 p-1 rounded-lg border border-white/10">
            {([0, 1, 2, 3] as BuildingStage[]).map((st) => {
              const unlocked = st <= currentStage;
              return (
                <button
                  key={st}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => setPreviewStage(st)}
                  className={`px-2.5 py-1 rounded text-[11px] font-bold transition flex items-center gap-1 ${
                    shownStage === st
                      ? 'bg-[#C49A50] text-[#282B29]'
                      : unlocked
                      ? 'text-[#E9D9B7] hover:bg-white/10'
                      : 'text-white/30 cursor-not-allowed'
                  }`}
                >
                  {!unlocked && <Lock className="w-2.5 h-2.5" />}
                  S{st}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Building Info & Evolution Progress */}
        <div className="md:col-span-7 space-y-3 text-[#493729]">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-2.5 py-0.5 rounded bg-[#526B4D] text-[#FFF8E7] font-bold">
              {district ? (lang === 'zh' ? district.nameZh : district.name) : ''}
            </span>
            <span className="text-[#6E5A49] font-semibold">
              📍 {lang === 'zh' ? building.campusRealName.zh : building.campusRealName.en}
            </span>
          </div>

          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2C2017]">
              {building.nameZh}
            </h1>
            <p className="font-display text-sm italic text-[#7A5E38]">{building.name}</p>
          </div>

          <p className="text-sm leading-relaxed">
            {currentStage === 0
              ? lang === 'zh'
                ? '此地仍被古老迷雾掩映。在下方「任务 Quests」中完成首次发现问答，即可解锁完整建筑介绍与奇幻校史传说。'
                : 'Still veiled in ancient fog. Complete the Discover Quest below to unlock its full description and campus lore.'
              : lang === 'zh'
              ? building.description
              : building.descriptionEn}
          </p>

          {currentStage >= 1 && (
            <div className="p-3 rounded-lg bg-[#EFE1C2] border-l-4 border-[#C49A50] text-xs italic text-[#5C442C]">
              “{lang === 'zh' ? building.lore.zh : building.lore.en}”
            </div>
          )}

          {/* Building Evolution Checklist */}
          <div className="p-3.5 rounded-xl bg-[#E2CFA6]/80 border border-[#9A7B4F]/60 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span>🏰 {lang === 'zh' ? '建筑成长法则（独立计算）' : 'Landmark Evolution Rules'}</span>
              {currentStage === 3 ? (
                <span className="text-[#8C5A16] flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  {lang === 'zh'
                    ? `已解锁尊号：${building.rewardTitle.zh}`
                    : `Unlocked Title: ${building.rewardTitle.en}`}
                </span>
              ) : (
                <span className="text-[#6E5A49]">
                  {lang === 'zh'
                    ? `满阶奖励称号：${building.rewardTitle.zh}`
                    : `Stage 3 Title: ${building.rewardTitle.en}`}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <div
                className={`p-2 rounded border ${
                  bp?.isDiscovered
                    ? 'bg-[#526B4D]/15 border-[#526B4D] text-[#2F442B]'
                    : 'bg-[#F5EAD2] border-[#B99B6B]'
                }`}
              >
                <div className="font-bold">Stage 1 · 初醒</div>
                <div className="text-[11px] opacity-85">
                  {bp?.isDiscovered ? '✓ 已完成发现问答' : '完成 Discover 任务'}
                </div>
              </div>
              <div
                className={`p-2 rounded border ${
                  currentStage >= 2
                    ? 'bg-[#526B4D]/15 border-[#526B4D] text-[#2F442B]'
                    : 'bg-[#F5EAD2] border-[#B99B6B]'
                }`}
              >
                <div className="font-bold">Stage 2 · 苏醒</div>
                <div className="text-[11px] opacity-85">
                  {lang === 'zh' ? '体验任务' : 'Experience'}: {bp?.completedExperienceCount || 0}/1
                </div>
              </div>
              <div
                className={`p-2 rounded border ${
                  currentStage === 3
                    ? 'bg-[#C49A50]/25 border-[#96712F] text-[#5C3D0E]'
                    : 'bg-[#F5EAD2] border-[#B99B6B]'
                }`}
              >
                <div className="font-bold">Stage 3 · 繁荣</div>
                <div className="text-[11px] opacity-85">
                  体验 {bp?.completedExperienceCount || 0}/{building.growthRequirements.experienceRequired} · 秘闻/共建{' '}
                  {(bp?.completedSecretCount || 0) + (bp?.completedCommunityCount || 0)}/
                  {building.growthRequirements.secretRequired}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3 Tabs Navigation: Quests | Secrets | Chronicle */}
      <div className="flex border-b-2 border-[#9A7B4F] gap-2">
        {(
          [
            { id: 'quests', zh: `专属任务 Quests (${buildingQuests.length})`, en: `Quests (${buildingQuests.length})` },
            { id: 'secrets', zh: `隐藏秘密与攻略 Secrets (${buildingSecrets.length})`, en: `Secrets & Guides (${buildingSecrets.length})` },
            { id: 'chronicle', zh: `探索足迹 Chronicle (${buildingChronicle.length})`, en: `Chronicle (${buildingChronicle.length})` },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-2.5 rounded-t-lg font-bold text-xs sm:text-sm transition ${
              activeTab === tab.id
                ? 'bg-[#E9D9B7] text-[#2C2017] border-2 border-b-0 border-[#9A7B4F]'
                : 'bg-[#282B29]/70 text-[#E9D9B7]/75 hover:text-[#E9D9B7]'
            }`}
          >
            {lang === 'zh' ? tab.zh : tab.en}
          </button>
        ))}
      </div>

      {/* TAB 1: QUESTS */}
      {activeTab === 'quests' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {buildingQuests.map((q) => {
            const avail = checkQuestAvailability(q, questProgress, buildingProgress);
            const isLocked = avail.status === 'locked';
            const isDone = avail.status === 'completed';

            return (
              <div
                key={q.id}
                className={`parchment-panel rounded-xl p-4 flex flex-col justify-between gap-3 ${
                  isLocked ? 'opacity-75' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="px-2 py-0.5 rounded bg-[#493729] text-[#F3E6C8] text-[10px] font-bold uppercase">
                      {q.category}
                    </span>
                    <span className="text-xs font-bold text-[#8C5A16]">+{q.expReward} EXP</span>
                  </div>
                  <h3 className="font-bold text-base text-[#2C2017]">
                    {q.isHidden && !bp?.isDiscovered
                      ? lang === 'zh'
                        ? '？？？未知的隐藏秘闻'
                        : '??? Veiled Campus Secret'
                      : lang === 'zh'
                      ? q.title
                      : q.titleEn}
                  </h3>
                  <p className="text-xs text-[#6E5A49] mt-1 leading-relaxed">
                    {q.isHidden && isLocked
                      ? lang === 'zh'
                        ? '先完成该建筑的首次发现任务，方可感应此处的隐藏线索。'
                        : 'Discover this landmark first to sense its hidden clue.'
                      : lang === 'zh'
                      ? q.description
                      : q.descriptionEn}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#9A7B4F]/30 flex items-center justify-between">
                  {isDone ? (
                    <span className="text-xs font-bold text-[#526B4D] flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" />
                      {lang === 'zh' ? '已完成' : 'Completed'}
                    </span>
                  ) : isLocked ? (
                    <span className="text-[11px] text-[#8C3333] flex items-center gap-1">
                      <Lock className="w-3.5 h-3.5" />
                      {lang === 'zh' ? avail.lockReasonZh : avail.lockReasonEn}
                    </span>
                  ) : (
                    <span className="text-[11px] text-[#526B4D] font-semibold">
                      {q.isRepeatable
                        ? lang === 'zh'
                          ? '可重复体验'
                          : 'Repeatable'
                        : lang === 'zh'
                        ? '可立即接取'
                        : 'Available'}
                    </span>
                  )}

                  <button
                    type="button"
                    disabled={isLocked}
                    onClick={() => setActiveQuestId(q.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                      isDone
                        ? 'bg-[#D8C299] text-[#493729]'
                        : isLocked
                        ? 'bg-[#C4B79E] text-[#7D7465] cursor-not-allowed'
                        : 'bg-[#8C3333] hover:brightness-110 text-[#FFF8E7] shadow'
                    }`}
                  >
                    {isDone
                      ? lang === 'zh'
                        ? '查看记录'
                        : 'View'
                      : lang === 'zh'
                      ? '开启任务'
                      : 'Start Quest'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 2: SECRETS & COMMUNITY GUIDES */}
      {activeTab === 'secrets' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between parchment-panel rounded-xl p-4">
            <div>
              <h3 className="font-bold text-sm text-[#2C2017]">
                🕯️ {lang === 'zh' ? '校园秘密与前辈攻略卷宗' : 'Campus Secrets & Explorer Guides'}
              </h3>
              <p className="text-xs text-[#6E5A49]">
                {lang === 'zh'
                  ? '完成隐藏解谜或分享你的私藏攻略，让这座建筑焕发 Stage 3 繁荣生机！'
                  : 'Solve secret quests or contribute your own guide to help this landmark flourish!'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowContributeForm((v) => !v)}
              className="px-3.5 py-2 rounded-lg bg-[#526B4D] hover:brightness-110 text-[#FFF8E7] font-bold text-xs flex items-center gap-1.5 shrink-0"
            >
              <PlusCircle className="w-4 h-4" />
              {lang === 'zh' ? '投稿新秘密/攻略' : 'Share Secret/Tip'}
            </button>
          </div>

          {showContributeForm && (
            <form
              onSubmit={handleDirectSecretSubmit}
              className="parchment-panel rounded-xl p-5 space-y-3 border-2 border-[#526B4D]"
            >
              <div className="text-sm font-bold text-[#2C2017]">
                ✍️ {lang === 'zh' ? `为「${building.nameZh}」贡献校园攻略 (+40 EXP)` : `Contribute a Tip for ${building.name} (+40 EXP)`}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder={lang === 'zh' ? '攻略或秘密标题 *' : 'Secret / Guide Title *'}
                  className="sm:col-span-2 rounded-lg p-2 text-xs bg-[#FAF3E3] border border-[#B99B6B]"
                />
                <select
                  value={newCat}
                  onChange={(e) => setNewCat(e.target.value as CampusSecret['category'])}
                  className="rounded-lg p-2 text-xs bg-[#FAF3E3] border border-[#B99B6B]"
                >
                  <option value="study">{lang === 'zh' ? '自习攻略' : 'Study'}</option>
                  <option value="food">{lang === 'zh' ? '餐饮美食' : 'Food'}</option>
                  <option value="facility">{lang === 'zh' ? '设施指南' : 'Facility'}</option>
                  <option value="scenery">{lang === 'zh' ? '风景机位' : 'Scenery'}</option>
                  <option value="history">{lang === 'zh' ? '校园故事' : 'Campus Lore'}</option>
                </select>
              </div>
              <input
                type="text"
                value={newClue}
                onChange={(e) => setNewClue(e.target.value)}
                placeholder={lang === 'zh' ? '寻路小线索（选填）' : 'Short location clue (optional)'}
                className="w-full rounded-lg p-2 text-xs bg-[#FAF3E3] border border-[#B99B6B]"
              />
              <textarea
                rows={2}
                required
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder={lang === 'zh' ? '详细攻略内容（不含个人隐私）*' : 'Detailed tip for fellow students *'}
                className="w-full rounded-lg p-2 text-xs bg-[#FAF3E3] border border-[#B99B6B]"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowContributeForm(false)}
                  className="px-3 py-1.5 rounded bg-[#D8C299] text-xs font-bold"
                >
                  {lang === 'zh' ? '取消' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded bg-[#8C3333] text-[#FFF8E7] text-xs font-bold"
                >
                  {lang === 'zh' ? '立即发布 (+40 EXP)' : 'Publish (+40 EXP)'}
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {buildingSecrets.map((sec) => {
              const revealed =
                bp?.isDiscovered &&
                (sec.isUnlockedByPlayer ||
                  sec.isUserSubmitted ||
                  (bp?.completedSecretCount || 0) > 0);

              return (
                <div key={sec.id} className="parchment-panel rounded-xl p-4 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded bg-[#C49A50]/25 text-[#6E4912] text-[10px] font-bold uppercase">
                      {sec.category}
                    </span>
                    <span className="text-[11px] text-[#6E5A49]">by {sec.submittedBy}</span>
                  </div>

                  <h4 className="font-bold text-sm text-[#2C2017]">
                    {revealed
                      ? lang === 'zh'
                        ? sec.title
                        : sec.titleEn
                      : lang === 'zh'
                      ? '🔒 尚未破译的校园秘闻'
                      : '🔒 Unrevealed Campus Secret'}
                  </h4>

                  <p className="text-xs italic text-[#7A5E38] bg-[#EFE1C2] p-2.5 rounded border border-[#B99B6B]">
                    🧭 {lang === 'zh' ? `线索：${sec.clue}` : `Clue: ${sec.clueEn}`}
                  </p>

                  {revealed ? (
                    <p className="text-xs text-[#493729] leading-relaxed">
                      {lang === 'zh' ? sec.description : sec.descriptionEn}
                    </p>
                  ) : (
                    <p className="text-[11px] text-[#8C3333]">
                      {lang === 'zh'
                        ? '提示：在「专属任务」标签页完成该建筑的隐藏任务即可揭晓完整攻略详情！'
                        : 'Complete this building’s Secret Quest to reveal the full guide!'}
                    </p>
                  )}

                  <div className="pt-2 border-t border-[#9A7B4F]/30 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => toggleSecretLike(sec.id)}
                      className="text-xs text-[#6E5A49] hover:text-[#8C3333] flex items-center gap-1 font-semibold"
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>{sec.likes}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleSecretBookmark(sec.id)}
                      className={`text-xs flex items-center gap-1 font-semibold ${
                        sec.isBookmarked ? 'text-[#8C5A16]' : 'text-[#6E5A49] hover:text-[#493729]'
                      }`}
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${sec.isBookmarked ? 'fill-current' : ''}`} />
                      <span>{sec.isBookmarked ? (lang === 'zh' ? '已收藏' : 'Saved') : lang === 'zh' ? '收藏攻略' : 'Save'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: CHRONICLE AT THIS LOCATION */}
      {activeTab === 'chronicle' && (
        <div className="parchment-panel rounded-xl p-5">
          {buildingChronicle.length === 0 ? (
            <div className="text-center py-8 text-sm text-[#6E5A49]">
              <ScrollText className="w-8 h-8 mx-auto mb-2 opacity-50" />
              {lang === 'zh'
                ? '你尚未在此处留下探索记录，快去完成第一个任务吧！'
                : 'No chronicle entries recorded at this location yet.'}
            </div>
          ) : (
            <div className="space-y-3">
              {buildingChronicle.map((entry) => (
                <div
                  key={entry.id}
                  className="p-3 rounded-lg bg-[#EFE1C2] border-l-4 border-[#8C3333] flex items-start justify-between gap-3"
                >
                  <div>
                    <div className="font-bold text-xs sm:text-sm text-[#2C2017] flex items-center gap-1.5">
                      <Star className="w-3.5 h-3.5 text-[#C49A50] fill-current" />
                      {lang === 'zh' ? entry.title : entry.titleEn}
                    </div>
                    <p className="text-xs text-[#6E5A49] mt-0.5">
                      {lang === 'zh' ? entry.description : entry.descriptionEn}
                    </p>
                  </div>
                  <span className="text-[11px] text-[#7A5E38] shrink-0">
                    {new Date(entry.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeQuestId && (
        <QuestModal questId={activeQuestId} onClose={() => setActiveQuestId(null)} />
      )}
    </motion.div>
  );
};
