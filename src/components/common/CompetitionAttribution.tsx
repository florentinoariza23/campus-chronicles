import React from 'react';
import { Award } from 'lucide-react';

interface CompetitionAttributionProps {
  variant?: 'banner' | 'compact';
}

export const CompetitionAttribution: React.FC<CompetitionAttributionProps> = ({
  variant = 'banner',
}) => {
  if (variant === 'compact') {
    return (
      <div className="w-full py-2.5 px-4 bg-[#1E1711] border-t border-[#7C5C38]/70 text-[#E9D9B7]/90 text-[11px] leading-relaxed">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 text-center md:text-left">
          <div>
            <span className="font-bold text-[#E9B85D]">2026 AI Vibe Coding 大赛</span>
            <span className="mx-1.5 opacity-50">·</span>
            <span>主办单位｜香港中文大学（深圳）人文社科学院跨文化交流学科部</span>
          </div>
          <div className="text-[#CBB793] md:text-right">
            <span className="font-semibold text-[#FCE08B]">2026 AI Vibe Coding Competition</span>
            <span className="mx-1.5 opacity-50">·</span>
            <span>
              Presented by the Division of Intercultural Communication, School of Humanities and Social Science, The Chinese University of Hong Kong, Shenzhen
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl p-4 sm:p-5 bg-gradient-to-r from-[#2A1F16] via-[#38291D] to-[#2A1F16] border-2 border-[#C49A50] text-[#FFF8E7] shadow-lg">
      <div className="flex items-center justify-center gap-2 text-[#E9B85D] text-xs font-bold uppercase tracking-widest mb-2.5">
        <Award className="w-4 h-4 shrink-0" />
        <span>OFFICIAL COMPETITION ENTRY · 官方参赛作品署名</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-center md:text-left items-center">
        {/* Chinese Attribution */}
        <div className="p-3 rounded-lg bg-black/25 border border-[#C49A50]/35 space-y-1">
          <div className="font-display font-bold text-sm sm:text-base text-[#FCE08B]">
            2026 AI Vibe Coding 大赛
          </div>
          <div className="text-xs sm:text-[13px] text-[#F3E6C8] leading-relaxed">
            主办单位｜香港中文大学（深圳）人文社科学院跨文化交流学科部
          </div>
        </div>

        {/* English Attribution */}
        <div className="p-3 rounded-lg bg-black/25 border border-[#C49A50]/35 space-y-0.5">
          <div className="font-display font-bold text-sm sm:text-base text-[#FCE08B]">
            2026 AI Vibe Coding Competition
          </div>
          <div className="text-[11px] sm:text-xs text-[#F3E6C8] leading-snug">
            Presented by the Division of Intercultural Communication
          </div>
          <div className="text-[11px] sm:text-xs text-[#E9D9B7]/90 leading-snug">
            School of Humanities and Social Science
          </div>
          <div className="text-[11px] sm:text-xs text-[#E9D9B7]/90 leading-snug">
            The Chinese University of Hong Kong, Shenzhen
          </div>
        </div>
      </div>
    </div>
  );
};
