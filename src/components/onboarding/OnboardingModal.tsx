import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, Sparkles, Wand2 } from 'lucide-react';
import { AVATAR_OPTIONS, COLLEGES } from '../../data/colleges';
import { useGame } from '../../context/GameContext';
import { CompetitionAttribution } from '../common/CompetitionAttribution';

export const OnboardingModal: React.FC = () => {
  const { createPlayer, applyDemoPreset, lang, setLanguage } = useGame();

  const [step, setStep] = useState<1 | 2>(1);
  const [nickname, setNickname] = useState('');
  const [avatar, setAvatar] = useState(AVATAR_OPTIONS[0].emoji);
  const [collegeId, setCollegeId] = useState(COLLEGES[0].id);

  const selectedCollege = COLLEGES.find((c) => c.id === collegeId) || COLLEGES[0];

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    createPlayer(
      nickname.trim() || (lang === 'zh' ? '尼龙探索者' : 'Nylon Explorer'),
      avatar,
      collegeId
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1E1C] overflow-y-auto">
      {/* Atmospheric Background */}
      <img
        src="./assets/backgrounds/guild-hall-banner.jpg"
        alt="Campus Chronicles Fantasy Realm"
        className="fixed inset-0 w-full h-full object-cover opacity-35 pointer-events-none"
      />
      <div className="fixed inset-0 bg-gradient-to-b from-[#1C1E1C]/80 via-[#1C1E1C]/65 to-[#1C1E1C]/90 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="relative z-10 w-full max-w-2xl parchment-panel ornate-border rounded-2xl p-6 sm:p-8 text-[#2C2017] my-8"
      >
        {/* Top Language Switch */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold tracking-widest uppercase text-[#8C3333] flex items-center gap-1.5">
            <Compass className="w-4 h-4" />
            CUHK-SHENZHEN · V1.0 ADVENTURE
          </span>
          <button
            type="button"
            onClick={() => setLanguage(lang === 'zh' ? 'en' : 'zh')}
            className="px-2.5 py-1 rounded border border-[#9A7B4F] bg-[#EFE1C2] text-xs font-bold"
          >
            {lang === 'zh' ? 'English / 中文' : '中文 / English'}
          </button>
        </div>

        {step === 1 ? (
          <div className="space-y-5 text-center py-2">
            <div className="space-y-1.5">
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#2C2017]">
                Campus Chronicles｜尼龙纪事
              </h1>
              <p className="font-display italic text-sm sm:text-base text-[#7A5E38]">
                “Every Place Has a Story. Every Explorer Leaves a Mark.”
              </p>
            </div>

            <CompetitionAttribution variant="banner" />

            <div className="p-4 rounded-xl bg-[#EFE1C2] border border-[#B99B6B] text-left space-y-2.5 text-xs sm:text-sm leading-relaxed text-[#493729]">
              <p>
                {lang === 'zh'
                  ? '欢迎来到《尼龙纪事》。在这里，香港中文大学（深圳）不再只是匆匆赶课的空间，而是一张等待被唤醒的中世纪奇幻羊皮卷世界地图。'
                  : 'Welcome to Campus Chronicles. Here, CUHK-Shenzhen transforms into a hand-painted medieval fantasy map waiting to be awakened.'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                <div className="p-2.5 rounded-lg bg-[#FAF3E3] border border-[#C49A50]/50">
                  <div className="font-bold text-[#8C3333]">🧭 Explore · 探索</div>
                  <div className="text-xs text-[#6E5A49] mt-0.5">
                    {lang === 'zh' ? '回答地标谜题，驱散校园迷雾' : 'Solve riddles & dispel the mist'}
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-[#FAF3E3] border border-[#C49A50]/50">
                  <div className="font-bold text-[#526B4D]">🕯️ Experience · 体验</div>
                  <div className="text-xs text-[#6E5A49] mt-0.5">
                    {lang === 'zh' ? '自习、干饭、运动，点亮建筑灯火' : 'Study & dine to light up windows'}
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-[#FAF3E3] border border-[#C49A50]/50">
                  <div className="font-bold text-[#8C5A16]">🏰 Contribute · 共建</div>
                  <div className="text-xs text-[#6E5A49] mt-0.5">
                    {lang === 'zh' ? '解开隐藏秘闻，共筑书院荣光' : 'Share tips & build guild glory'}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="flex-1 py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#8C3333] to-[#6B2222] hover:brightness-110 text-[#FFF8E7] font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition"
              >
                <Sparkles className="w-4 h-4 text-[#E9B85D]" />
                {lang === 'zh' ? '创建探索者角色 · Begin Journey' : 'Create Explorer & Begin'}
              </button>

              <button
                type="button"
                onClick={() => applyDemoPreset('midgame')}
                className="py-3.5 px-5 rounded-xl bg-[#493729] hover:bg-[#33251A] text-[#F3E6C8] font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition"
              >
                <Wand2 className="w-4 h-4 text-[#E9B85D]" />
                {lang === 'zh' ? '评委速览：载入路演中期存档' : 'Judge Quick-Start: Demo Seed'}
              </button>
            </div>
            <p className="text-[11px] text-[#6E5A49]">
              🔒 {lang === 'zh' ? '零注册 · 零外部 API · 所有探索数据安全保存在本地浏览器' : 'Zero Login · Zero External API · Saved 100% in LocalStorage'}
            </p>
          </div>
        ) : (
          <form onSubmit={handleStart} className="space-y-4">
            <h2 className="font-display text-2xl font-bold">
              {lang === 'zh' ? '登记你的尼龙探索者名录' : 'Inscribe Your Explorer Identity'}
            </h2>

            {/* Nickname */}
            <div>
              <label className="block text-xs font-bold mb-1 text-[#493729]">
                {lang === 'zh' ? '1. 探索者昵称（无需账号密码）' : '1. Explorer Nickname'}
              </label>
              <input
                type="text"
                maxLength={24}
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder={lang === 'zh' ? '例如：神仙湖夜行侠 / Aria' : 'e.g., Aria of Fairy Lake'}
                className="w-full rounded-lg p-2.5 text-sm bg-[#FAF3E3] border border-[#9A7B4F] focus:outline-none focus:border-[#493729]"
              />
            </div>

            {/* Avatar Picker */}
            <div>
              <label className="block text-xs font-bold mb-1.5 text-[#493729]">
                {lang === 'zh' ? '2. 选择冒险者纹章头像' : '2. Choose Explorer Crest'}
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {AVATAR_OPTIONS.map((av) => (
                  <button
                    key={av.id}
                    type="button"
                    onClick={() => setAvatar(av.emoji)}
                    className={`p-2 rounded-xl border text-center transition ${
                      avatar === av.emoji
                        ? 'bg-[#493729] text-[#FFF8E7] border-[#E9B85D] shadow-md'
                        : 'bg-[#EFE1C2] text-[#493729] border-[#B99B6B] hover:bg-[#E3CE9E]'
                    }`}
                  >
                    <div className="text-2xl">{av.emoji}</div>
                    <div className="text-[10px] font-bold mt-0.5 truncate">
                      {lang === 'zh' ? av.label.zh : av.label.en}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Seven Colleges Selector */}
            <div>
              <label className="block text-xs font-bold mb-1.5 text-[#493729]">
                {lang === 'zh' ? '3. 选择所属港中深书院（八大书院）' : '3. Pledge to Your CUHK-SZ College (8 Colleges)'}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {COLLEGES.map((col) => {
                  const selected = collegeId === col.id;
                  return (
                    <button
                      key={col.id}
                      type="button"
                      onClick={() => setCollegeId(col.id)}
                      style={selected ? { backgroundColor: col.bannerColor } : undefined}
                      className={`p-2.5 rounded-xl border text-left transition ${
                        selected
                          ? 'text-[#FFF8E7] border-[#E9B85D] shadow-md'
                          : 'bg-[#EFE1C2] text-[#493729] border-[#B99B6B] hover:bg-[#E3CE9E]'
                      }`}
                    >
                      <div className="text-xs font-bold">{col.nameZh}</div>
                      <div className="text-[10px] opacity-80 truncate">{col.name}</div>
                    </button>
                  );
                })}
              </div>
              <div className="mt-2 p-2.5 rounded-lg bg-[#EFE1C2] border border-[#B99B6B] text-xs text-[#5C442C]">
                <strong>{selectedCollege.nameZh}：</strong>
                {lang === 'zh' ? selectedCollege.motto.zh : selectedCollege.motto.en}
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-2.5 rounded-xl bg-[#D8C299] text-xs font-bold"
              >
                {lang === 'zh' ? '← 返回简介' : '← Back'}
              </button>
              <button
                type="submit"
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#526B4D] to-[#3B5237] hover:brightness-110 text-[#FFF8E7] font-bold text-sm shadow-lg flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-[#E9B85D]" />
                {lang === 'zh' ? '展开羊皮地图，踏入尼龙世界！' : 'Enter the Campus World!'}
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
};
