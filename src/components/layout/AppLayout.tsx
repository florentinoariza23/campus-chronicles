import React, { useState } from 'react';
import {
  Award,
  Clapperboard,
  Compass,
  Flag,
  Info,
  Languages,
  Map,
  Scroll,
  ScrollText,
} from 'lucide-react';
import { COLLEGES } from '../../data/colleges';
import { ActivePage, useGame } from '../../context/GameContext';
import { calculateExpToNextLevel } from '../../services/levelService';
import { CompetitionAttribution } from '../common/CompetitionAttribution';
import { DirectorModal } from './DirectorModal';

export const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    player,
    lang,
    activePage,
    selectedBuildingId,
    setActivePage,
    openBuildingDetail,
    setLanguage,
  } = useGame();

  const [showDirector, setShowDirector] = useState(false);

  const college = COLLEGES.find((c) => c.id === player?.collegeId) || COLLEGES[0];
  const expStats = calculateExpToNextLevel(player?.totalExp || 0);

  const navItems: {
    id: ActivePage;
    zh: string;
    en: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'map', zh: '校园地图', en: 'World Map', icon: Map },
    { id: 'quests', zh: '悬赏公告', en: 'Quest Board', icon: Scroll },
    { id: 'achievements', zh: '成就圣殿', en: 'Achievements', icon: Award },
    { id: 'guild', zh: '书院大厅', en: 'Guild Hall', icon: Flag },
    { id: 'chronicle', zh: '我的编年史', en: 'My Chronicle', icon: ScrollText },
    { id: 'about', zh: '关于', en: 'About', icon: Info },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#282B29] text-[#E9D9B7]">
      {/* TOP RPG STATUS BAR */}
      <header className="no-print sticky top-0 z-40 bg-gradient-to-r from-[#221A13] via-[#312419] to-[#221A13] border-b-2 border-[#8B6B43] shadow-lg">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Product Logo */}
          <button
            type="button"
            onClick={() => {
              openBuildingDetail(null);
              setActivePage('map');
            }}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#C49A50] to-[#7D5920] border border-[#FCE08B] flex items-center justify-center shadow-md">
              <Compass className="w-5 h-5 text-[#221A13]" />
            </div>
            <div>
              <div className="font-display font-bold text-sm sm:text-base text-[#FFF8E7] leading-tight tracking-wide">
                尼龙纪事 <span className="hidden sm:inline text-[#E9B85D]">· Campus Chronicles</span>
              </div>
              <div className="text-[10px] text-[#CBB793] hidden sm:block">
                CUHK-Shenzhen Fantasy Exploration
              </div>
            </div>
          </button>

          {/* Center Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-black/25 p-1 rounded-xl border border-[#7C5C38]/60 shrink-0">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id && !selectedBuildingId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    openBuildingDetail(null);
                    setActivePage(item.id);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 flex items-center gap-1.5 transition ${
                    isActive
                      ? 'bg-gradient-to-r from-[#C49A50] to-[#A67B32] text-[#221A13] shadow'
                      : 'text-[#E9D9B7]/85 hover:bg-white/10 hover:text-[#FFF8E7]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{lang === 'zh' ? item.zh : item.en}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Explorer Status + Director Console + Lang */}
          <div className="flex items-center gap-2 sm:gap-3">
            {player && (
              <button
                type="button"
                onClick={() => {
                  openBuildingDetail(null);
                  setActivePage('chronicle');
                }}
                className="flex items-center gap-2.5 px-2.5 py-1 rounded-xl bg-black/30 border border-[#8B6B43]/70 hover:border-[#E9B85D] transition"
              >
                <span className="text-lg">{player.avatar}</span>
                <div className="text-left">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#FFF8E7]">
                    <span className="max-w-[90px] truncate">{player.nickname}</span>
                    <span className="text-[10px] px-1.5 rounded bg-[#C49A50] text-[#221A13]">
                      Lv.{player.level}
                    </span>
                  </div>
                  {/* Mini EXP Bar */}
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <div className="w-16 sm:w-24 h-1.5 rounded-full bg-[#493729] overflow-hidden">
                      <div
                        className="h-full bg-[#E9B85D] transition-all duration-500"
                        style={{ width: `${expStats.progressPercent}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-[#E9B85D] font-mono">
                      {player.totalExp} XP
                    </span>
                  </div>
                </div>
                <span
                  style={{ backgroundColor: college.bannerColor }}
                  className="hidden sm:inline-block whitespace-nowrap shrink-0 px-2 py-0.5 rounded text-[10px] font-bold text-[#FFF8E7] border border-[#E9B85D]/50"
                >
                  {college.nameZh}
                </span>
              </button>
            )}

            {/* Director / Demo Switcher Button */}
            <button
              type="button"
              onClick={() => setShowDirector(true)}
              title={lang === 'zh' ? '路演导演台 & 存档' : 'Demo Director & Save'}
              className="px-2.5 py-2 rounded-lg bg-[#8C3333] hover:brightness-110 text-[#FFF8E7] border border-[#E9B85D]/70 text-xs font-bold whitespace-nowrap shrink-0 flex items-center gap-1 shadow"
            >
              <Clapperboard className="w-3.5 h-3.5 text-[#E9B85D] shrink-0" />
              <span className="hidden md:inline">
                {lang === 'zh' ? '路演台' : 'Demo'}
              </span>
            </button>

            {/* Bilingual Toggle */}
            <button
              type="button"
              onClick={() => setLanguage(lang === 'zh' ? 'en' : 'zh')}
              title="切换语言 / Switch Language"
              className="px-2.5 py-2 rounded-lg bg-[#3D2E21] hover:bg-[#4E3B2B] border border-[#8B6B43] text-xs font-bold whitespace-nowrap shrink-0 text-[#E9D9B7] flex items-center gap-1"
            >
              <Languages className="w-3.5 h-3.5 text-[#E9B85D] shrink-0" />
              <span>{lang === 'zh' ? 'EN' : '中'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* MAIN VIEWPORT */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-3 pb-16 lg:pb-3">
        {children}
      </main>

      {/* UNIFIED COMPETITION ATTRIBUTION FOOTER */}
      <footer className="no-print pb-12 lg:pb-0">
        <CompetitionAttribution variant="compact" />
      </footer>

      {/* MOBILE / TABLET BOTTOM NAVIGATION */}
      <nav className="no-print lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#221A13] border-t-2 border-[#8B6B43] px-2 py-1.5 flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id && !selectedBuildingId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                openBuildingDetail(null);
                setActivePage(item.id);
              }}
              className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                isActive ? 'text-[#E9B85D]' : 'text-[#CBB793]/75'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{lang === 'zh' ? item.zh : item.en}</span>
            </button>
          );
        })}
      </nav>

      {showDirector && <DirectorModal onClose={() => setShowDirector(false)} />}
    </div>
  );
};
