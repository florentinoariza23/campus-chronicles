import React from 'react';
import {
  BookOpen,
  Castle,
  Compass,
  Crown,
  Dumbbell,
  Feather,
  Flag,
  Flame,
  Footprints,
  Globe,
  KeyRound,
  Map,
  ScrollText,
  Shield,
  Sparkles,
  Sun,
  Sunset,
  TreePine,
  Users,
  Utensils,
  HelpCircle,
} from 'lucide-react';
import { AchievementRarity } from '../../types';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Footprints,
  Compass,
  Map,
  KeyRound,
  Globe,
  BookOpen,
  Utensils,
  Dumbbell,
  Sunset,
  Castle,
  Users,
  Feather,
  Flag,
  Sparkles,
  ScrollText,
  Crown,
  Shield,
  Sun,
  TreePine,
  Flame,
};

interface BadgeIconProps {
  iconName: string;
  rarity: AchievementRarity;
  unlocked?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const RARITY_STYLES: Record<
  AchievementRarity,
  {
    ring: string;
    bg: string;
    iconText: string;
    labelZh: string;
    labelEn: string;
    tagBg: string;
  }
> = {
  common: {
    ring: 'border-[#A46B43] shadow-[0_0_12px_rgba(164,107,67,0.35)]',
    bg: 'bg-gradient-to-br from-[#D59B72] via-[#A96E46] to-[#744627]',
    iconText: 'text-[#FFF4E4]',
    labelZh: '铜铸 · Common',
    labelEn: 'Bronze · Common',
    tagBg: 'bg-[#8E5833]/15 text-[#744627] border-[#A46B43]/40',
  },
  rare: {
    ring: 'border-[#8B9BB0] shadow-[0_0_14px_rgba(148,163,184,0.45)]',
    bg: 'bg-gradient-to-br from-[#E2E8F0] via-[#94A3B8] to-[#526071]',
    iconText: 'text-[#1E293B]',
    labelZh: '秘银 · Rare',
    labelEn: 'Silver · Rare',
    tagBg: 'bg-[#64748B]/15 text-[#334155] border-[#64748B]/40',
  },
  epic: {
    ring: 'border-[#D4A238] shadow-[0_0_18px_rgba(233,184,93,0.6)]',
    bg: 'bg-gradient-to-br from-[#FCE29A] via-[#D4A238] to-[#8C6218]',
    iconText: 'text-[#3A2507]',
    labelZh: '鎏金 · Epic',
    labelEn: 'Gold · Epic',
    tagBg: 'bg-[#C49A50]/20 text-[#7A5413] border-[#C49A50]/50',
  },
  legendary: {
    ring: 'border-[#E9B85D] shadow-[0_0_22px_rgba(168,85,247,0.65)]',
    bg: 'bg-gradient-to-br from-[#9D5CE5] via-[#6B3FA0] to-[#3B1D66]',
    iconText: 'text-[#FDE68A]',
    labelZh: '紫金传奇 · Legendary',
    labelEn: 'Mythic · Legendary',
    tagBg: 'bg-[#6B3FA0]/20 text-[#582C8A] border-[#9D5CE5]/50',
  },
};

export const BadgeIcon: React.FC<BadgeIconProps> = ({
  iconName,
  rarity,
  unlocked = true,
  size = 'md',
}) => {
  const IconComp = unlocked ? ICON_MAP[iconName] || Sparkles : HelpCircle;
  const style = RARITY_STYLES[rarity];

  const sizeCls =
    size === 'sm'
      ? 'w-9 h-9 border-2'
      : size === 'lg'
      ? 'w-16 h-16 border-[3px]'
      : 'w-12 h-12 border-2';

  const iconSizeCls =
    size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-8 h-8' : 'w-6 h-6';

  if (!unlocked) {
    return (
      <div
        className={`${sizeCls} rounded-full flex items-center justify-center bg-[#5A5449]/40 border-[#817C70]/60 text-[#493729]/50 shadow-inner`}
      >
        <HelpCircle className={iconSizeCls} />
      </div>
    );
  }

  return (
    <div
      className={`${sizeCls} rounded-full flex items-center justify-center relative ${style.bg} ${style.ring} transition-transform duration-300`}
    >
      <div className="absolute inset-[2px] rounded-full border border-white/30 pointer-events-none" />
      <IconComp className={`${iconSizeCls} ${style.iconText} drop-shadow-sm`} />
    </div>
  );
};
