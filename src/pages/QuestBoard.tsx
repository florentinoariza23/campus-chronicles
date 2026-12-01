import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Lock, MapPin, Scroll, Sparkles, Clock } from 'lucide-react';
import { BUILDINGS } from '../data/buildings';
import { QUESTS } from '../data/quests';
import { useGame } from '../context/GameContext';
import { QuestCategory, QuestDifficulty } from '../types';
import { checkQuestAvailability } from '../services/questService';
import { QuestModal } from '../components/quest/QuestModal';

const CATEGORY_FILTERS: { id: 'all' | QuestCategory; zh: string; en: string }[] = [
  { id: 'all', zh: '全部悬赏 All', en: 'All Bounties' },
  { id: 'main', zh: '主线史诗 Main', en: 'Main Quest' },
  { id: 'daily', zh: '每日修行 Daily', en: 'Daily Quest' },
  { id: 'discover', zh: '迷雾发现 Discover', en: 'Discover' },
  { id: 'experience', zh: '校园体验 Experience', en: 'Experience' },
  { id: 'secret', zh: '隐藏秘闻 Secret', en: 'Secret' },
  { id: 'social', zh: '同侪社交 Social', en: 'Social' },
  { id: 'community', zh: '攻略共建 Community', en: 'Community' },
];

const DIFFICULTY_BADGES: Record<
  QuestDifficulty,
  { zh: string; en: string; cls: string }
> = {
  easy: { zh: '见习 · Easy', en: 'Easy', cls: 'bg-[#526B4D]/20 text-[#364A32] border-[#526B4D]/40' },
  normal: { zh: '常规 · Normal', en: 'Normal', cls: 'bg-[#C49A50]/25 text-[#6E4912] border-[#C49A50]/50' },
  hard: { zh: '精锐 · Hard', en: 'Hard', cls: 'bg-[#8C3333]/20 text-[#7A2020] border-[#8C3333]/40' },
  legendary: { zh: '传奇 · Legendary', en: 'Legendary', cls: 'bg-[#6B3FA0]/20 text-[#512785] border-[#6B3FA0]/50' },
};

export const QuestBoard: React.FC = () => {
  const { questProgress, buildingProgress, lang, openBuildingDetail, setActivePage } = useGame();
  const [filter, setFilter] = useState<'all' | QuestCategory>('all');
  const [selectedQuestId, setSelectedQuestId] = useState<string | null>(null);

  const filteredQuests = QUESTS.filter((q) => filter === 'all' || q.category === filter);

  const completedTotal = QUESTS.filter(
    (q) => (questProgress[q.id]?.completedCount || 0) > 0
  ).length;

  return (
    <div className="max-w-6xl mx-auto pb-10 space-y-5">
      {/* Wooden Noticeboard Header */}
      <div className="wood-board rounded-2xl p-6 text-[#F3E6C8] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-widest text-[#E9B85D] font-bold flex items-center gap-1.5 mb-1">
            <Scroll className="w-4 h-4" />
            ROYAL EXPLORER BOUNTY BOARD
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#FFF8E7]">
            {lang === 'zh' ? '木质任务悬赏公告栏' : 'Campus Quest Noticeboard'}
          </h1>
          <p className="text-xs sm:text-sm text-[#E9D9B7]/80 mt-1">
            {lang === 'zh'
              ? '揭下羊皮悬赏令，用一次自习、一餐美食或一场日落唤醒整座港中深校园。'
              : 'Claim a parchment notice — every study session, meal, or sunset walk awakens the realm.'}
          </p>
        </div>

        <div className="px-4 py-3 rounded-xl bg-black/30 border border-[#C49A50]/40 text-right shrink-0">
          <div className="text-xs text-[#E9D9B7]/75">
            {lang === 'zh' ? '已达成委托进度' : 'Quests Completed'}
          </div>
          <div className="font-display text-2xl font-bold text-[#E9B85D]">
            {completedTotal} <span className="text-sm text-[#E9D9B7]/70">/ {QUESTS.length}</span>
          </div>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {CATEGORY_FILTERS.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setFilter(cat.id)}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold border transition ${
              filter === cat.id
                ? 'bg-[#C49A50] text-[#282B29] border-[#FCE08B] shadow-md'
                : 'bg-[#36291E] text-[#E9D9B7] border-[#7C5C38] hover:bg-[#493729]'
            }`}
          >
            {lang === 'zh' ? cat.zh : cat.en}
          </button>
        ))}
      </div>

      {/* Wooden Board Grid of Pinned Parchment Notices */}
      <div className="wood-board rounded-2xl p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredQuests.map((q, idx) => {
          const avail = checkQuestAvailability(q, questProgress, buildingProgress);
          const building = q.buildingId
            ? BUILDINGS.find((b) => b.id === q.buildingId)
            : undefined;
          const diff = DIFFICULTY_BADGES[q.difficulty];
          const isLocked = avail.status === 'locked';
          const isCompleted = avail.status === 'completed';

          const maskHidden = q.isHidden && isLocked;

          return (
            <motion.div
              key={q.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(idx * 0.025, 0.25) }}
              onClick={() => setSelectedQuestId(q.id)}
              className={`parchment-panel rounded-xl p-5 pt-6 relative cursor-pointer transition-transform hover:-translate-y-1 flex flex-col justify-between gap-4 ${
                isLocked ? 'opacity-80 grayscale-[0.25]' : ''
              }`}
            >
              {/* Brass Nail & Red Wax Tack at Top Center */}
              <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-gradient-to-br from-[#B53A2D] to-[#731C14] border border-[#E9B85D] shadow-seal flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[#E9B85D]" />
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${diff.cls}`}>
                    {lang === 'zh' ? diff.zh : diff.en}
                  </span>
                  <span className="text-xs font-bold text-[#8C5A16] flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-[#C49A50]" />+{q.expReward} EXP
                  </span>
                </div>

                <h3 className="font-display font-bold text-base text-[#2C2017] leading-snug">
                  {maskHidden
                    ? lang === 'zh'
                      ? '🕯️ 迷雾掩盖的校园秘闻'
                      : '🕯️ Veiled Campus Secret'
                    : lang === 'zh'
                    ? q.title
                    : q.titleEn}
                </h3>

                <p className="text-xs text-[#6E5A49] mt-1.5 leading-relaxed line-clamp-3">
                  {maskHidden
                    ? lang === 'zh'
                      ? '此项隐藏任务暂不展示具体目标。请先前往对应地标完成「首次发现 Discover」驱散迷雾！'
                      : 'Hidden objective veiled. Discover the landmark on the map first to reveal its clue!'
                    : lang === 'zh'
                    ? q.description
                    : q.descriptionEn}
                </p>
              </div>

              <div className="pt-3 border-t border-[#9A7B4F]/35 space-y-2">
                {building && (
                  <div className="flex items-center justify-between text-[11px] text-[#5C442C]">
                    <span className="flex items-center gap-1 truncate">
                      <MapPin className="w-3 h-3 text-[#8C3333] shrink-0" />
                      {lang === 'zh' ? building.nameZh : building.name}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActivePage('map');
                        openBuildingDetail(building.id);
                      }}
                      className="text-[#8C3333] hover:underline shrink-0 font-semibold"
                    >
                      {lang === 'zh' ? '前往地标' : 'Visit'}
                    </button>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  {isCompleted ? (
                    <span className="text-xs font-bold text-[#526B4D] flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" />
                      {lang === 'zh' ? '已完成盖章' : 'Completed'}
                    </span>
                  ) : isLocked ? (
                    <span className="text-[11px] text-[#8C3333] flex items-center gap-1">
                      <Lock className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">
                        {lang === 'zh' ? avail.lockReasonZh : avail.lockReasonEn}
                      </span>
                    </span>
                  ) : avail.status === 'in_progress' ? (
                    <span className="text-xs font-bold text-[#96712F] flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {lang === 'zh' ? '进行中…' : 'In Progress'}
                    </span>
                  ) : (
                    <span className="text-xs font-bold text-[#493729]">
                      {lang === 'zh' ? '点击揭榜 →' : 'Open Notice →'}
                    </span>
                  )}

                  {q.isRepeatable && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#D8C299] text-[#5C442C]">
                      {lang === 'zh' ? '可重复' : 'Repeatable'}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {selectedQuestId && (
        <QuestModal
          questId={selectedQuestId}
          onClose={() => setSelectedQuestId(null)}
        />
      )}
    </div>
  );
};
