import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Check, Crown, Pin, Sparkles, X } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/achievements';
import { BUILDINGS } from '../data/buildings';
import { useGame } from '../context/GameContext';
import { Achievement, AchievementCategory } from '../types';
import { getPlayerTitle } from '../services/levelService';
import { BadgeIcon, RARITY_STYLES } from '../components/common/BadgeIcon';

const CAT_TABS: { id: 'all' | AchievementCategory; zh: string; en: string }[] = [
  { id: 'all', zh: '全部勋章 All', en: 'All Badges' },
  { id: 'exploration', zh: '疆域探索 Exploration', en: 'Exploration' },
  { id: 'campus_life', zh: '校园生活 Campus Life', en: 'Campus Life' },
  { id: 'social', zh: '同侪共建 Social', en: 'Social & Guild' },
  { id: 'legendary', zh: '紫金传奇 Legendary', en: 'Legendary' },
];

export const AchievementHall: React.FC = () => {
  const {
    player,
    achievements,
    buildingProgress,
    lang,
    equipTitle,
    toggleDisplayedBadge,
  } = useGame();

  const [category, setCategory] = useState<'all' | AchievementCategory>('all');
  const [inspectAch, setInspectAch] = useState<Achievement | null>(null);

  const unlockedMap = new Map(achievements.map((a) => [a.achievementId, a]));

  // Collect all unlocked titles (level default + Stage 3 building titles + achievement titles)
  const availableTitles: string[] = [];
  if (player) {
    availableTitles.push(getPlayerTitle(player.level, lang));
    for (const b of BUILDINGS) {
      if (buildingProgress[b.id]?.currentStage === 3) {
        availableTitles.push(`${b.rewardTitle.zh} · ${b.rewardTitle.en}`);
      }
    }
    for (const a of ACHIEVEMENTS) {
      if (unlockedMap.has(a.id) && a.rewardTitle) {
        availableTitles.push(`${a.rewardTitle.zh} · ${a.rewardTitle.en}`);
      }
    }
  }

  const filtered = ACHIEVEMENTS.filter(
    (a) => category === 'all' || a.category === category
  );

  const currentEquippedTitle =
    player?.activeTitleKey || (player ? getPlayerTitle(player.level, lang) : '');

  return (
    <div className="max-w-6xl mx-auto pb-10 space-y-5">
      {/* Header Banner */}
      <div className="parchment-panel ornate-border rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div>
          <div className="text-xs font-bold uppercase tracking-widest text-[#8C3333] flex items-center gap-1.5 mb-1">
            <Award className="w-4 h-4" />
            HALL OF VALOR & HERALDRY
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2C2017]">
            {lang === 'zh' ? '荣耀成就徽章圣殿' : 'Hall of Achievements'}
          </h1>
          <p className="text-xs sm:text-sm text-[#6E5A49] mt-1">
            {lang === 'zh'
              ? '收集铜、银、金与紫金传奇 RPG 徽章，佩戴专属荣耀头衔并精选至多 4 枚徽章展示于编年史。'
              : 'Collect Bronze, Silver, Gold, and Mythic RPG badges. Equip earned titles and pin up to 4 badges.'}
          </p>
        </div>

        {/* Title Selector Box */}
        <div className="p-4 rounded-xl bg-[#EFE1C2] border border-[#9A7B4F] min-w-[280px] space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-[#493729]">
            <span className="flex items-center gap-1">
              <Crown className="w-4 h-4 text-[#C49A50]" />
              {lang === 'zh' ? '当前佩戴称号' : 'Equipped Title'}
            </span>
            <span className="text-[#526B4D]">
              {achievements.length}/{ACHIEVEMENTS.length}{' '}
              {lang === 'zh' ? '枚已点亮' : 'Unlocked'}
            </span>
          </div>
          <select
            value={currentEquippedTitle}
            onChange={(e) => equipTitle(e.target.value)}
            className="w-full rounded-lg p-2 text-xs font-bold bg-[#FAF3E3] border border-[#9A7B4F] text-[#2C2017]"
          >
            {availableTitles.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {CAT_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setCategory(tab.id)}
            className={`px-4 py-2 rounded-lg text-xs font-bold border transition ${
              category === tab.id
                ? 'bg-[#C49A50] text-[#282B29] border-[#FCE08B]'
                : 'bg-[#36291E] text-[#E9D9B7] border-[#7C5C38] hover:bg-[#493729]'
            }`}
          >
            {lang === 'zh' ? tab.zh : tab.en}
          </button>
        ))}
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filtered.map((ach, i) => {
          const unlockedEntry = unlockedMap.get(ach.id);
          const isUnlocked = Boolean(unlockedEntry);
          const isPinned = player?.selectedBadges.includes(ach.id) ?? false;
          const rarityMeta = RARITY_STYLES[ach.rarity];
          const hideSecretCond = ach.isSecretAchievement && !isUnlocked;

          return (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: Math.min(i * 0.03, 0.25) }}
              onClick={() => setInspectAch(ach)}
              className={`parchment-panel rounded-xl p-4 cursor-pointer transition hover:-translate-y-1 flex flex-col justify-between gap-3 ${
                !isUnlocked ? 'opacity-75' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <BadgeIcon
                  iconName={ach.icon}
                  rarity={ach.rarity}
                  unlocked={isUnlocked}
                  size="md"
                />
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${rarityMeta.tagBg}`}>
                  {lang === 'zh' ? rarityMeta.labelZh : rarityMeta.labelEn}
                </span>
              </div>

              <div>
                <h3 className="font-display font-bold text-base text-[#2C2017]">
                  {lang === 'zh' ? ach.nameZh : ach.name}
                </h3>
                <p className="text-[11px] italic text-[#7A5E38] mb-1">{ach.name}</p>
                <p className="text-xs text-[#6E5A49] leading-relaxed">
                  {hideSecretCond
                    ? lang === 'zh'
                      ? '？？？隐藏成就：在校园深处解开秘闻后自动显现条件'
                      : '??? Secret Achievement: Uncover campus secrets to reveal'
                    : lang === 'zh'
                    ? ach.description
                    : ach.descriptionEn}
                </p>
              </div>

              <div className="pt-2 border-t border-[#9A7B4F]/30 flex items-center justify-between text-[11px]">
                <span className="font-bold text-[#8C5A16]">+{ach.rewardExp} EXP</span>
                {isUnlocked ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleDisplayedBadge(ach.id);
                    }}
                    className={`px-2 py-1 rounded font-bold flex items-center gap-1 transition ${
                      isPinned
                        ? 'bg-[#526B4D] text-[#FFF8E7]'
                        : 'bg-[#D8C299] text-[#493729] hover:bg-[#C6AD80]'
                    }`}
                  >
                    {isPinned ? <Check className="w-3 h-3" /> : <Pin className="w-3 h-3" />}
                    {isPinned
                      ? lang === 'zh'
                        ? '已精选展示'
                        : 'Pinned'
                      : lang === 'zh'
                      ? '设为精选'
                      : 'Pin'}
                  </button>
                ) : (
                  <span className="text-[#817C70] font-semibold">
                    {lang === 'zh' ? '尚未解锁' : 'Locked'}
                  </span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Achievement Detail Modal */}
      {inspectAch && (() => {
        const unlockedEntry = unlockedMap.get(inspectAch.id);
        const isUnlocked = Boolean(unlockedEntry);
        const rarityMeta = RARITY_STYLES[inspectAch.rarity];

        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70"
            onClick={() => setInspectAch(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md parchment-panel ornate-border rounded-2xl p-6 text-center relative space-y-4"
            >
              <button
                type="button"
                onClick={() => setInspectAch(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#D8C299] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex justify-center pt-2">
                <BadgeIcon
                  iconName={inspectAch.icon}
                  rarity={inspectAch.rarity}
                  unlocked={isUnlocked}
                  size="lg"
                />
              </div>

              <div>
                <span className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded border mb-2 ${rarityMeta.tagBg}`}>
                  {lang === 'zh' ? rarityMeta.labelZh : rarityMeta.labelEn}
                </span>
                <h2 className="font-display text-2xl font-bold text-[#2C2017]">
                  {inspectAch.nameZh}
                </h2>
                <p className="text-xs italic text-[#7A5E38]">{inspectAch.name}</p>
              </div>

              <p className="text-sm text-[#493729]">
                {inspectAch.isSecretAchievement && !isUnlocked
                  ? lang === 'zh'
                    ? '这是一枚隐藏成就勋章，深入探索校园秘密即可点亮！'
                    : 'This secret badge unlocks through hidden campus discoveries!'
                  : lang === 'zh'
                  ? inspectAch.description
                  : inspectAch.descriptionEn}
              </p>

              <div className="p-3 rounded-lg bg-[#EFE1C2] border border-[#9A7B4F]/50 text-xs space-y-1">
                <div className="font-bold text-[#8C5A16] flex items-center justify-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  {lang === 'zh' ? `成就奖励：+${inspectAch.rewardExp} EXP` : `Reward: +${inspectAch.rewardExp} EXP`}
                </div>
                {inspectAch.rewardTitle && (
                  <div className="text-[#493729]">
                    👑 {lang === 'zh' ? `解锁称号：「${inspectAch.rewardTitle.zh}」` : `Unlocks Title: "${inspectAch.rewardTitle.en}"`}
                  </div>
                )}
                {inspectAch.rewardDecoration && (
                  <div className="text-[#526B4D] font-semibold">
                    ✨ {lang === 'zh' ? `专属藏品：${inspectAch.rewardDecoration}` : `Decoration: ${inspectAch.rewardDecoration}`}
                  </div>
                )}
              </div>

              {unlockedEntry && (
                <div className="text-[11px] text-[#526B4D] font-semibold">
                  ✓ {lang === 'zh' ? '解锁时间：' : 'Unlocked on: '}
                  {new Date(unlockedEntry.unlockedAt).toLocaleString()}
                </div>
              )}
            </motion.div>
          </div>
        );
      })()}
    </div>
  );
};
