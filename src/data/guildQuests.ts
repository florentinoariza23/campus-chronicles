import { GuildQuest } from '../types';

export const INITIAL_GUILD_QUESTS: GuildQuest[] = [
  {
    id: 'gq-awaken-hall',
    collegeId: 'all',
    title: '集体使命：唤醒书院荣光圣殿',
    titleEn: 'Guild Pact: Awaken the Collegiate Hall',
    description:
      '与同书院伙伴共同完成校园探索与体验行动！你每完成一项个人任务，都会为所属书院累积荣耀点数，满额即解锁书院庆典华旗与专属城堡特效。',
    descriptionEn:
      'Unite with fellow college members! Every personal quest you complete adds contribution points toward awakening the Guild Hall’s grand festival banners.',
    targetCount: 50,
    currentCount: 44, // Pre-seeded simulated progress so 2-3 personal actions in a live demo can trigger celebration!
    playerContribution: 0,
    participantCount: 142,
    rewardDecoration: '书院庆典金纹战旗 & 庭院星火喷泉',
    rewardDecorationEn: 'Golden Heraldic Festival Banner & Starlight Fountain',
    status: 'active',
  },
  {
    id: 'gq-campus-guides',
    collegeId: 'all',
    title: '共建契约：编纂新生引路秘卷',
    titleEn: 'Scribe Pact: Compile the Newcomer Tome',
    description:
      '集结全院学长学姐与新生的探索智慧，共同收集校园实用攻略、隐藏角落与自习心得。',
    descriptionEn:
      'Pool campus guides, hidden study corners, and dining wisdom from explorers across your college.',
    targetCount: 30,
    currentCount: 25,
    playerContribution: 0,
    participantCount: 89,
    rewardDecoration: '书院守护神铜铸徽章',
    rewardDecorationEn: 'Patron Guardian Bronze Crest',
    status: 'active',
  },
];
