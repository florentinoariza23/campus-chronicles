import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bookmark,
  Calendar,
  Heart,
  Printer,
  ScrollText,
  Share2,
  Sparkles,
  X,
} from 'lucide-react';
import { ACHIEVEMENTS } from '../data/achievements';
import { BUILDINGS } from '../data/buildings';
import { COLLEGES } from '../data/colleges';
import { useGame } from '../context/GameContext';
import { getPlayerTitle } from '../services/levelService';
import { BadgeIcon } from '../components/common/BadgeIcon';
import { BuildingArtwork } from '../components/map/BuildingArtwork';

export const MyChronicle: React.FC = () => {
  const {
    player,
    buildingProgress,
    questProgress,
    achievements,
    secrets,
    chronicle,
    lang,
    setActivePage,
    openBuildingDetail,
  } = useGame();

  const [showPosterModal, setShowPosterModal] = useState(false);

  if (!player) return null;

  const college = COLLEGES.find((c) => c.id === player.collegeId) || COLLEGES[0];
  const discoveredBuildings = BUILDINGS.filter(
    (b) => buildingProgress[b.id]?.isDiscovered
  );
  const stage3Buildings = BUILDINGS.filter(
    (b) => buildingProgress[b.id]?.currentStage === 3
  );
  const completedQuestsCount = Object.values(questProgress).reduce(
    (acc, q) => acc + (q.completedCount > 0 ? 1 : 0),
    0
  );
  const bookmarkedSecrets = secrets.filter((s) => s.isBookmarked);
  const favoriteBuildings = BUILDINGS.filter((b) =>
    player.favoriteBuildingIds.includes(b.id)
  );
  const pinnedAchievements = ACHIEVEMENTS.filter((a) =>
    player.selectedBadges.includes(a.id)
  );

  const activeTitle =
    player.activeTitleKey || getPlayerTitle(player.level, lang);

  return (
    <div className="max-w-6xl mx-auto pb-10 space-y-6">
      {/* Explorer Profile & Summary Card */}
      <div className="parchment-panel ornate-border rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div
            style={{ borderColor: college.bannerColor }}
            className="w-20 h-20 rounded-2xl bg-[#282B29] border-4 flex items-center justify-center text-4xl shadow-lg shrink-0"
          >
            {player.avatar}
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                style={{ backgroundColor: college.bannerColor }}
                className="px-2.5 py-0.5 rounded text-[11px] font-bold text-[#FFF8E7]"
              >
                {lang === 'zh' ? college.nameZh : college.name}
              </span>
              <span className="px-2.5 py-0.5 rounded bg-[#C49A50]/30 border border-[#96712F] text-[#493729] text-[11px] font-bold">
                Lv.{player.level} · {player.totalExp} EXP
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2C2017]">
              {player.nickname}
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-[#8C3333]">
              👑 {activeTitle}
            </p>
          </div>
        </div>

        {/* Shareable Graduation Report Trigger */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setShowPosterModal(true)}
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#8C3333] to-[#6B2222] hover:brightness-110 text-[#FFF8E7] font-bold text-xs sm:text-sm shadow-lg flex items-center gap-2 transition"
          >
            <Share2 className="w-4 h-4 text-[#E9B85D]" />
            {lang === 'zh'
              ? '生成尼龙探索纪念报告卡'
              : 'Generate Shareable Chronicle Card'}
          </button>
        </div>
      </div>

      {/* 4 Key Stats Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          {
            labelZh: '已唤醒校园地标',
            labelEn: 'Landmarks Awakened',
            val: `${discoveredBuildings.length} / ${BUILDINGS.length}`,
            subZh: `其中 ${stage3Buildings.length} 座繁荣满阶`,
            subEn: `${stage3Buildings.length} Flourishing (Stage 3)`,
          },
          {
            labelZh: '已完成冒险委托',
            labelEn: 'Quests Fulfilled',
            val: `${completedQuestsCount}`,
            subZh: '探索 · 体验 · 共建',
            subEn: 'Explore · Experience · Build',
          },
          {
            labelZh: '荣耀成就勋章',
            labelEn: 'Badges Earned',
            val: `${achievements.length} / ${ACHIEVEMENTS.length}`,
            subZh: 'RPG 金属典藏徽记',
            subEn: 'Metallic RPG Seals',
          },
          {
            labelZh: '收藏校园秘籍',
            labelEn: 'Saved Campus Tips',
            val: `${bookmarkedSecrets.length}`,
            subZh: '来自尼龙同侪的智慧',
            subEn: 'Peer Wisdom & Secrets',
          },
        ].map((stat, i) => (
          <div key={i} className="parchment-panel rounded-xl p-4 text-center space-y-1">
            <div className="text-xs text-[#6E5A49] font-semibold">
              {lang === 'zh' ? stat.labelZh : stat.labelEn}
            </div>
            <div className="font-display text-2xl sm:text-3xl font-bold text-[#2C2017]">
              {stat.val}
            </div>
            <div className="text-[11px] text-[#8C5A16]">
              {lang === 'zh' ? stat.subZh : stat.subEn}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Pinned Badges, Favorite Buildings & Saved Guides */}
        <div className="lg:col-span-5 space-y-5">
          {/* Pinned Badges */}
          <div className="parchment-panel rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-base text-[#2C2017]">
                🏅 {lang === 'zh' ? '精选展示徽章' : 'Featured Badges'}
              </h2>
              <button
                type="button"
                onClick={() => setActivePage('achievements')}
                className="text-xs text-[#8C3333] hover:underline font-semibold"
              >
                {lang === 'zh' ? '调整精选 →' : 'Edit →'}
              </button>
            </div>
            {pinnedAchievements.length === 0 ? (
              <p className="text-xs text-[#6E5A49]">
                {lang === 'zh'
                  ? '暂未解锁或精选徽章，去成就圣殿点亮你的第一枚勋章吧！'
                  : 'No badges pinned yet. Visit the Achievement Hall to pin up to 4 badges!'}
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {pinnedAchievements.map((ach) => (
                  <div
                    key={ach.id}
                    className="p-2.5 rounded-lg bg-[#EFE1C2] border border-[#B99B6B] flex items-center gap-2.5"
                  >
                    <BadgeIcon iconName={ach.icon} rarity={ach.rarity} size="sm" />
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#2C2017] truncate">
                        {lang === 'zh' ? ach.nameZh : ach.name}
                      </div>
                      <div className="text-[10px] text-[#7A5E38] uppercase">
                        {ach.rarity}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Favorite Landmarks */}
          <div className="parchment-panel rounded-xl p-5 space-y-3">
            <h2 className="font-display font-bold text-base text-[#2C2017] flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-[#8C3333] fill-current" />
              {lang === 'zh' ? '珍藏的校园角落' : 'Beloved Campus Landmarks'}
            </h2>
            {favoriteBuildings.length === 0 ? (
              <p className="text-xs text-[#6E5A49]">
                {lang === 'zh'
                  ? '在建筑详情页点击右上角「收藏此地标」，即可将最爱的自习塔或神仙湖收入此处。'
                  : 'Favorite any landmark from its Location Detail page to showcase it here.'}
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {favoriteBuildings.map((b) => {
                  const st = buildingProgress[b.id]?.currentStage ?? 0;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => {
                        setActivePage('map');
                        openBuildingDetail(b.id);
                      }}
                      className="p-3 rounded-lg bg-[#EFE1C2] hover:bg-[#E4CE9F] border border-[#B99B6B] flex flex-col items-center text-center transition"
                    >
                      <BuildingArtwork
                        archetype={b.archetype}
                        stage={st}
                        size={68}
                        bannerColor={college.bannerColor}
                      />
                      <span className="text-xs font-bold text-[#2C2017] mt-1">
                        {lang === 'zh' ? b.nameZh : b.name}
                      </span>
                      <span className="text-[10px] text-[#526B4D] font-semibold">
                        Stage {st}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Saved Guides */}
          <div className="parchment-panel rounded-xl p-5 space-y-3">
            <h2 className="font-display font-bold text-base text-[#2C2017] flex items-center gap-1.5">
              <Bookmark className="w-4 h-4 text-[#8C5A16] fill-current" />
              {lang === 'zh' ? '收藏的校园攻略' : 'Bookmarked Campus Guides'}
            </h2>
            {bookmarkedSecrets.length === 0 ? (
              <p className="text-xs text-[#6E5A49]">
                {lang === 'zh'
                  ? '尚未收藏攻略。在各建筑的「隐藏秘密与攻略」中点击收藏即可随时查阅。'
                  : 'Bookmark useful study or dining tips inside Location Details.'}
              </p>
            ) : (
              <div className="space-y-2.5">
                {bookmarkedSecrets.map((sec) => (
                  <div
                    key={sec.id}
                    className="p-3 rounded-lg bg-[#EFE1C2] border border-[#B99B6B] text-xs space-y-1"
                  >
                    <div className="font-bold text-[#2C2017]">
                      {lang === 'zh' ? sec.title : sec.titleEn}
                    </div>
                    <p className="text-[#6E5A49] leading-relaxed">
                      {lang === 'zh' ? sec.description : sec.descriptionEn}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Chronological Adventure Timeline */}
        <div className="lg:col-span-7 parchment-panel ornate-border rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[#9A7B4F]/40 pb-3">
            <h2 className="font-display text-xl font-bold text-[#2C2017] flex items-center gap-2">
              <ScrollText className="w-5 h-5 text-[#8C3333]" />
              {lang === 'zh' ? '个人冒险时间线 · Living Timeline' : 'Explorer’s Living Timeline'}
            </h2>
            <span className="text-xs text-[#6E5A49]">
              {chronicle.length} {lang === 'zh' ? '条纪事' : 'Entries'}
            </span>
          </div>

          <div className="relative pl-6 border-l-2 border-[#9A7B4F] space-y-4 max-h-[600px] overflow-y-auto pr-2">
            {chronicle.map((entry) => (
              <div key={entry.id} className="relative">
                <span className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#C49A50] border-2 border-[#493729]" />
                <div className="p-3.5 rounded-xl bg-[#EFE1C2] border border-[#B99B6B] space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-bold text-[#2C2017]">
                      {lang === 'zh' ? entry.title : entry.titleEn}
                    </span>
                    <span className="text-[11px] text-[#7A5E38] flex items-center gap-1 shrink-0">
                      <Calendar className="w-3 h-3" />
                      {new Date(entry.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-xs text-[#5C442C] leading-relaxed">
                    {lang === 'zh' ? entry.description : entry.descriptionEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= SHAREABLE GRADUATION / EXPLORER REPORT CARD MODAL ================= */}
      {showPosterModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 overflow-y-auto"
          onClick={() => setShowPosterModal(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md parchment-panel ornate-border rounded-2xl p-6 text-[#2C2017] relative space-y-4 my-8"
          >
            <button
              type="button"
              onClick={() => setShowPosterModal(false)}
              className="no-print absolute top-3 right-3 w-8 h-8 rounded-full bg-[#D8C299] flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Ornate Report Header */}
            <div className="text-center border-b-2 border-[#9A7B4F] pb-4 space-y-1">
              <div className="text-[10px] font-bold tracking-[0.25em] text-[#8C3333] uppercase">
                CAMPUS CHRONICLES · 尼龙纪事典藏卷
              </div>
              <h2 className="font-display text-2xl font-bold">
                {lang === 'zh' ? '港中深校园探索纪念书' : 'CUHK-SZ Explorer’s Scroll'}
              </h2>
              <p className="text-xs italic text-[#6E5A49]">
                “Every Place Has a Story. Every Explorer Leaves a Mark.”
              </p>
            </div>

            {/* Identity Crest */}
            <div className="flex items-center gap-4 p-3.5 rounded-xl bg-[#EFE1C2] border border-[#9A7B4F]">
              <div
                style={{ borderColor: college.bannerColor }}
                className="w-14 h-14 rounded-xl bg-[#282B29] border-2 flex items-center justify-center text-3xl"
              >
                {player.avatar}
              </div>
              <div>
                <div className="font-display text-lg font-bold">{player.nickname}</div>
                <div className="text-xs text-[#8C3333] font-bold">{activeTitle}</div>
                <div className="text-[11px] text-[#6E5A49]">
                  {college.nameZh} ({college.name}) · Lv.{player.level} ({player.totalExp} EXP)
                </div>
              </div>
            </div>

            {/* Awakened Campus Matrix */}
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2.5 rounded-lg bg-[#E4D1AA] border border-[#9A7B4F]/50">
                <div className="font-display text-xl font-bold">
                  {discoveredBuildings.length}/{BUILDINGS.length}
                </div>
                <div className="text-[10px] text-[#6E5A49]">
                  {lang === 'zh' ? '点亮地标' : 'Discovered'}
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-[#E4D1AA] border border-[#9A7B4F]/50">
                <div className="font-display text-xl font-bold text-[#8C5A16]">
                  {stage3Buildings.length}
                </div>
                <div className="text-[10px] text-[#6E5A49]">
                  {lang === 'zh' ? '繁荣圣殿' : 'Flourishing'}
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-[#E4D1AA] border border-[#9A7B4F]/50">
                <div className="font-display text-xl font-bold text-[#526B4D]">
                  {achievements.length}
                </div>
                <div className="text-[10px] text-[#6E5A49]">
                  {lang === 'zh' ? '荣誉勋章' : 'Badges'}
                </div>
              </div>
            </div>

            {/* Mini Awakened Landmarks Showcase */}
            <div className="p-3 rounded-xl bg-[#282B29] text-[#F3E6C8] space-y-2">
              <div className="text-[11px] font-bold text-[#E9B85D] flex items-center justify-between">
                <span>✨ {lang === 'zh' ? '我唤醒的尼龙坐标' : 'Awakened Landmarks'}</span>
                <span>{Math.round((discoveredBuildings.length / BUILDINGS.length) * 100)}%</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {discoveredBuildings.length === 0 ? (
                  <span className="text-xs text-[#E9D9B7]/60">
                    {lang === 'zh' ? '冒险刚刚启程…' : 'The adventure has just begun...'}
                  </span>
                ) : (
                  discoveredBuildings.map((b) => (
                    <span
                      key={b.id}
                      className="text-[11px] px-2 py-0.5 rounded bg-[#493729] border border-[#C49A50]/50"
                    >
                      {lang === 'zh' ? b.nameZh : b.name}
                    </span>
                  ))
                )}
              </div>
            </div>

            {/* Closing Quote */}
            <p className="text-xs text-center text-[#5C442C] leading-relaxed pt-1">
              {lang === 'zh'
                ? '曾经只是匆匆路过的图书馆、潘多拉与神仙湖，如今都已成为大学记忆里熠熠生辉的奇幻篇章。'
                : 'Places once merely passed by have awakened into luminous chapters of our university story.'}
            </p>

            {/* Print / Save Action */}
            <div className="no-print pt-2 flex gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="flex-1 py-2.5 rounded-lg bg-[#493729] hover:bg-[#33251A] text-[#FFF8E7] font-bold text-xs flex items-center justify-center gap-1.5"
              >
                <Printer className="w-4 h-4 text-[#E9B85D]" />
                {lang === 'zh' ? '打印 / 另存为 PDF 海报' : 'Print / Save PDF Card'}
              </button>
              <button
                type="button"
                onClick={() => setShowPosterModal(false)}
                className="px-4 py-2.5 rounded-lg bg-[#D8C299] font-bold text-xs flex items-center gap-1"
              >
                <Sparkles className="w-3.5 h-3.5" />
                {lang === 'zh' ? '完成预览' : 'Done'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};
