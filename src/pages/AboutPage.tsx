import React from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Compass,
  ExternalLink,
  Globe2,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { CompetitionAttribution } from '../components/common/CompetitionAttribution';
import { useGame } from '../context/GameContext';

export const AboutPage: React.FC = () => {
  const { lang, setActivePage } = useGame();

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto pb-10 space-y-6"
    >
      {/* 1. Mandatory Unified Competition Attribution Header */}
      <CompetitionAttribution variant="banner" />

      {/* 2. Hero Bilingual Title & Quick Links */}
      <div className="parchment-panel ornate-border rounded-2xl p-6 sm:p-8 space-y-5 text-[#2C2017]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b-2 border-[#9A7B4F]/45 pb-5">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-[#8C3333] mb-1">
              ABOUT CAMPUS CHRONICLES · 关于《尼龙纪事》
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold">
              Campus Chronicles｜尼龙纪事
            </h1>
            <p className="font-display italic text-sm text-[#7A5E38] mt-1">
              “Every Place Has a Story. Every Explorer Leaves a Mark.” · 每个地点都有故事，每位探索者皆留印记
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <a
              href="./readme.html"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#8C3333] to-[#6B2222] hover:brightness-110 text-[#FFF8E7] font-bold text-xs flex items-center gap-1.5 shadow-md transition"
            >
              <BookOpen className="w-4 h-4 text-[#E9B85D]" />
              <span>打开独立双语 README 网页</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>
            <button
              type="button"
              onClick={() => setActivePage('map')}
              className="px-4 py-2.5 rounded-xl bg-[#493729] hover:bg-[#33251A] text-[#F3E6C8] font-bold text-xs flex items-center gap-1.5 shadow-md transition"
            >
              <Compass className="w-4 h-4 text-[#E9B85D]" />
              <span>{lang === 'zh' ? '返回奇幻地图' : 'Back to World Map'}</span>
            </button>
          </div>
        </div>

        {/* Bilingual Vision & Intercultural Communication Value */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-4 rounded-xl bg-[#EFE1C2] border border-[#B99B6B] space-y-2">
            <div className="flex items-center gap-2 font-bold text-sm text-[#8C3333]">
              <Globe2 className="w-4 h-4" />
              <span>跨文化连接与校园探索愿景</span>
            </div>
            <p className="text-xs sm:text-sm text-[#493729] leading-relaxed">
              对于刚步入香港中文大学（深圳）的新生与国际学生而言，上园、中园与下园之间仍藏着许多尚未被真正认识的角落与故事。《尼龙纪事》将真实校园空间转译为一张中世纪奇幻羊皮纸地图，以<strong>中英双语无障碍交互</strong>、<strong>八大书院全人社区</strong>与<strong>跨文化社交/攻略共建任务</strong>为桥梁，帮助不同语言、专业与文化背景的同学在探索中融入校园、连接彼此。
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#EFE1C2] border border-[#B99B6B] space-y-2">
            <div className="flex items-center gap-2 font-bold text-sm text-[#526B4D]">
              <Users className="w-4 h-4" />
              <span>Intercultural Connection & Vision</span>
            </div>
            <p className="text-xs sm:text-sm text-[#493729] leading-relaxed">
              For freshmen and international students arriving at CUHK-Shenzhen, many corners across Upper, Middle, and Lower Campus remain undiscovered. <em>Campus Chronicles</em> reimagines our real university grounds as a storybook medieval parchment realm — bridging local and international peers through seamless <strong>Bilingual ZH/EN switching</strong>, <strong>Eight Residential Colleges</strong>, and collaborative campus-guide sharing.
            </p>
          </div>
        </div>

        {/* Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
          <div className="p-4 rounded-xl bg-[#FAF3E3] border border-[#C49A50]/60 space-y-1.5">
            <div className="font-display font-bold text-sm text-[#2C2017] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#C49A50]" />
              <span>11 座真实地标 · 四阶演化</span>
            </div>
            <p className="text-xs text-[#6E5A49] leading-relaxed">
              涵盖下园大图、百万大道、TA-TD 连廊、潘多拉/逸夫，中园神仙湖、音乐学院新园区（含第八书院），上园六书院群（含永平书院）与山脊观景台。每座建筑独立经历 Stage 0 迷雾至 Stage 3 繁荣盛景。
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF3E3] border border-[#C49A50]/60 space-y-1.5">
            <div className="font-display font-bold text-sm text-[#2C2017] flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-[#526B4D]" />
              <span>Explore · Experience · Contribute</span>
            </div>
            <p className="text-xs text-[#6E5A49] leading-relaxed">
              包含迷雾识别问答、个人专注计时沙漏（支持比赛路演一键快进）、校园隐藏秘闻解谜、跨文化社交与本地社区攻略共建，联动 16 枚金属徽章与可打印毕业纪念报告卡。
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF3E3] border border-[#C49A50]/60 space-y-1.5">
            <div className="font-display font-bold text-sm text-[#2C2017] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#8C3333]" />
              <span>Zero-API 纯前端本地架构</span>
            </div>
            <p className="text-xs text-[#6E5A49] leading-relaxed">
              基于 React + TypeScript + Tailwind + Framer Motion 打造，无需账号注册、无需外部 API Key 或后端数据库。支持离线运行、三档路演预设存档切换及 JSON 存档导入导出。
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
