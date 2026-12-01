import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Flag,
  Info,
  Shield,
  Sparkles,
  Users,
  ArrowRight,
} from 'lucide-react';
import { COLLEGES } from '../data/colleges';
import { useGame } from '../context/GameContext';

export const GuildHall: React.FC = () => {
  const { player, guildQuests, lang, setActivePage } = useGame();
  const myCollege = COLLEGES.find((c) => c.id === player?.collegeId) || COLLEGES[0];
  const [viewingCollegeId, setViewingCollegeId] = useState<string>(myCollege.id);

  const inspectedCollege =
    COLLEGES.find((c) => c.id === viewingCollegeId) || myCollege;
  const isMyGuild = inspectedCollege.id === myCollege.id;

  // Simulated recent fellowship activity feed for immersive collegiate atmosphere
  const simulatedLogs = [
    {
      who: 'Year 1 · Ethan',
      zh: '刚刚完成了「初识万卷圣塔」发现问答，为书院贡献 +1 荣耀点',
      en: 'Completed "Unveil the Grand Library" (+1 Guild Point)',
      ago: '6m ago',
    },
    {
      who: 'Year 3 ·林学姐',
      zh: '在大图完成了 45 分钟沉浸自习，为书院贡献 +2 荣耀点',
      en: 'Logged a 45-min Library focus session (+2 Guild Points)',
      ago: '18m ago',
    },
    {
      who: 'Intl · Mateo',
      zh: '参与了礼文堂文化之夜社交委托，为书院贡献 +2 荣耀点',
      en: 'Completed "Cultural Odyssey Night" (+2 Guild Points)',
      ago: '42m ago',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto pb-10 space-y-5">
      {/* PRD 5.4 Mandatory Explicit Demo / Simulated Community Banner */}
      <div className="px-4 py-2.5 rounded-xl bg-[#3A2E21] border border-[#C49A50]/60 text-[#F3E6C8] text-xs flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-[#E9B85D] shrink-0" />
          <span>
            <strong>Demo / Simulated Community：</strong>
            {lang === 'zh'
              ? '当前为单机演示模式，书院总人数与其他成员动态为本地预设模拟数据；你在本地完成的每项任务都会真实推进集体进度条！'
              : 'Single-player Demo Mode: Peer counts are simulated locally, while your personal quests genuinely advance the guild progress bar!'}
          </span>
        </div>
      </div>

      {/* Guild Castle Hero Banner */}
      <div className="relative rounded-2xl overflow-hidden border-2 border-[#9A7B4F] shadow-2xl min-h-[260px] flex items-end">
        <img
          src="./assets/backgrounds/guild-hall-banner.jpg"
          alt="Collegiate Guild Castle Hall"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1610] via-[#1C1610]/55 to-transparent" />

        {/* Floating Heraldic Banner Ribbon */}
        <div
          style={{ backgroundColor: inspectedCollege.bannerColor }}
          className="absolute top-0 right-6 px-4 pt-4 pb-6 rounded-b-xl border-x-2 border-b-2 border-[#E9B85D] text-center text-[#FFF8E7] shadow-lg"
        >
          <Shield className="w-7 h-7 mx-auto mb-1 text-[#E9B85D]" />
          <div className="text-[11px] font-bold tracking-wider">
            {inspectedCollege.nameZh}
          </div>
        </div>

        <div className="relative z-10 p-6 sm:p-8 text-[#FFF8E7] max-w-3xl space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              style={{ backgroundColor: inspectedCollege.bannerColor }}
              className="px-3 py-0.5 rounded-full border border-[#E9B85D] text-xs font-bold"
            >
              {isMyGuild
                ? lang === 'zh'
                  ? '🚩 我的所属书院 · My Collegiate Guild'
                  : '🚩 My Collegiate Guild'
                : lang === 'zh'
                ? '友邻书院盟邦 · Allied College'
                : 'Allied College'}
            </span>
            <span className="text-xs text-[#E9B85D] font-semibold flex items-center gap-1">
              <Users className="w-3.5 h-3.5" />
              {inspectedCollege.baseSimulatedMembers + (isMyGuild ? 1 : 0)}{' '}
              {lang === 'zh' ? '名模拟在册探索者' : 'Simulated Explorers'}
            </span>
          </div>

          <h1 className="font-display text-2xl sm:text-4xl font-bold">
            {inspectedCollege.nameZh} · {inspectedCollege.name}
          </h1>
          <p className="text-sm font-semibold text-[#E9B85D]">
            「{lang === 'zh' ? inspectedCollege.guildTitle.zh : inspectedCollege.guildTitle.en}」 —{' '}
            {lang === 'zh' ? inspectedCollege.motto.zh : inspectedCollege.motto.en}
          </p>
          <p className="text-xs sm:text-sm text-[#E9D9B7]/90 leading-relaxed">
            {lang === 'zh'
              ? inspectedCollege.description.zh
              : inspectedCollege.description.en}
          </p>
        </div>
      </div>

      {/* Seven Colleges Switcher Strip */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {COLLEGES.map((col) => {
          const active = col.id === inspectedCollege.id;
          const mine = col.id === myCollege.id;
          return (
            <button
              key={col.id}
              type="button"
              onClick={() => setViewingCollegeId(col.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold border shrink-0 transition flex items-center gap-1.5 ${
                active
                  ? 'bg-[#E9D9B7] text-[#2C2017] border-[#E9B85D] shadow-md'
                  : 'bg-[#33281E] text-[#E9D9B7]/80 border-[#7C5C38] hover:bg-[#493729]'
              }`}
            >
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: col.bannerColor }}
              />
              <span>{lang === 'zh' ? col.nameZh : col.name}</span>
              {mine && (
                <span className="text-[10px] px-1.5 rounded bg-[#8C3333] text-white">
                  {lang === 'zh' ? '本院' : 'Mine'}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Collective Guild Quests & Live Fellowship Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 space-y-4">
          <h2 className="font-display text-lg font-bold text-[#F3E6C8] flex items-center gap-2">
            <Flag className="w-5 h-5 text-[#E9B85D]" />
            {lang === 'zh' ? '书院集体使命（个人任务实时推动）' : 'Collective Guild Quests'}
          </h2>

          {guildQuests.map((gq) => {
            const pct = Math.min(100, Math.round((gq.currentCount / gq.targetCount) * 100));
            const completed = gq.status === 'completed';

            return (
              <motion.div
                key={gq.id}
                layout
                className="parchment-panel ornate-border rounded-xl p-5 space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#2C2017]">
                      {lang === 'zh' ? gq.title : gq.titleEn}
                    </h3>
                    <p className="text-xs text-[#6E5A49] mt-1 leading-relaxed">
                      {lang === 'zh' ? gq.description : gq.descriptionEn}
                    </p>
                  </div>
                  {completed ? (
                    <span className="px-3 py-1 rounded-full bg-[#526B4D] text-[#FFF8E7] text-xs font-bold flex items-center gap-1 shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                      {lang === 'zh' ? '集体荣誉已解锁！' : 'Reward Unlocked!'}
                    </span>
                  ) : (
                    <span className="px-3 py-1 rounded-full bg-[#C49A50]/25 border border-[#96712F] text-[#5C3D0E] text-xs font-bold shrink-0">
                      {gq.currentCount} / {gq.targetCount}
                    </span>
                  )}
                </div>

                {/* Progress Bar */}
                <div className="space-y-1.5">
                  <div className="w-full h-3.5 rounded-full bg-[#CDB78E] border border-[#9A7B4F] overflow-hidden">
                    <div
                      className={`h-full transition-all duration-700 ${
                        completed
                          ? 'bg-gradient-to-r from-[#526B4D] via-[#C49A50] to-[#E9B85D]'
                          : 'bg-gradient-to-r from-[#8C3333] to-[#C49A50]'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-[#6E5A49]">
                    <span>
                      {lang === 'zh'
                        ? `模拟参与同侪：${gq.participantCount} 人 · 你的个人贡献：+${gq.playerContribution} 点`
                        : `Simulated peers: ${gq.participantCount} · Your contribution: +${gq.playerContribution} pts`}
                    </span>
                    <span className="font-bold text-[#493729]">{pct}%</span>
                  </div>
                </div>

                {/* Reward Banner */}
                <div className="pt-2 border-t border-[#9A7B4F]/35 flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-bold text-[#7A5413] flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#C49A50]" />
                    {lang === 'zh'
                      ? `解锁奖励：${gq.rewardDecoration}`
                      : `Reward: ${gq.rewardDecorationEn}`}
                  </div>
                  {!completed && (
                    <button
                      type="button"
                      onClick={() => setActivePage('quests')}
                      className="px-3 py-1.5 rounded-lg bg-[#493729] hover:bg-[#33251A] text-[#FFF8E7] text-xs font-bold flex items-center gap-1"
                    >
                      <span>{lang === 'zh' ? '去完成个人任务助力' : 'Do Quests to Contribute'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Right Column: Unlocked Guild Decorations & Simulated Member Contributions */}
        <div className="lg:col-span-4 space-y-4">
          <div className="parchment-panel rounded-xl p-5 space-y-3">
            <h3 className="font-display font-bold text-base text-[#2C2017]">
              🏰 {lang === 'zh' ? '书院圣殿宝库' : 'Guild Treasury'}
            </h3>
            <div className="space-y-2">
              {guildQuests.map((gq) => (
                <div
                  key={`treasury-${gq.id}`}
                  className={`p-3 rounded-lg border text-xs flex items-center justify-between ${
                    gq.status === 'completed'
                      ? 'bg-[#C49A50]/20 border-[#96712F] text-[#2C2017] font-bold'
                      : 'bg-[#E5D4B3]/60 border-[#B99B6B] text-[#6E5A49]'
                  }`}
                >
                  <span>
                    {gq.status === 'completed' ? '✨ ' : '🔒 '}
                    {lang === 'zh' ? gq.rewardDecoration : gq.rewardDecorationEn}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="parchment-panel rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-base text-[#2C2017]">
                📜 {lang === 'zh' ? '舍堂伙伴动态（模拟）' : 'Simulated Guild Feed'}
              </h3>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#493729]/15 text-[#6E5A49]">
                Simulated
              </span>
            </div>
            <div className="space-y-2.5">
              {simulatedLogs.map((log, i) => (
                <div
                  key={i}
                  className="p-2.5 rounded-lg bg-[#EFE1C2] border border-[#B99B6B] text-xs"
                >
                  <div className="flex items-center justify-between font-bold text-[#493729]">
                    <span>{log.who}</span>
                    <span className="text-[10px] text-[#7A5E38]">{log.ago}</span>
                  </div>
                  <p className="text-[#6E5A49] mt-0.5 leading-snug">
                    {lang === 'zh' ? log.zh : log.en}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
