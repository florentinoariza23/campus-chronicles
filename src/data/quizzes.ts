import { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: Record<string, QuizQuestion> = {
  'quiz-library': {
    id: 'quiz-library',
    prompt: {
      zh: '在下园大学图书馆（大图）中，随着楼层逐渐升高，空间氛围通常遵循怎样的规律？',
      en: 'In the CUHK-SZ University Library, how does the study atmosphere generally change as you go to higher floors?',
    },
    options: [
      {
        id: 'a',
        text: {
          zh: '越往高楼层越安静，更适合深度独立自习与静思',
          en: 'Higher floors become progressively quieter for deep solo study',
        },
        isCorrect: true,
      },
      {
        id: 'b',
        text: {
          zh: '顶楼是热闹的烧烤与夜宵集市',
          en: 'The top floor is a bustling midnight barbecue market',
        },
        isCorrect: false,
      },
      {
        id: 'c',
        text: {
          zh: '只有一楼大厅允许翻阅书籍',
          en: 'Reading books is only permitted in the ground lobby',
        },
        isCorrect: false,
      },
    ],
    explanation: {
      zh: '答对了！大图低楼层设有更多协作与公共讨论区，越往高处越静谧，是沉浸式自习的圣地。',
      en: 'Correct! Lower levels welcome quiet collaboration, while upper tiers preserve serene silence for deep focus.',
    },
  },
  'quiz-music': {
    id: 'quiz-music',
    prompt: {
      zh: '位于中园的港中深音乐学院新园区（演艺楼、赏乐楼、美音楼、练琴楼）以“声情山水·叠奏鹏城”为理念，关于它的真实配置哪项正确？',
      en: 'Which statement is true about the Middle Campus School of Music complex ("Resonance of Hills & Waters")?',
    },
    options: [
      {
        id: 'a',
        text: {
          zh: '内设歌剧厅与音乐厅（含 60 音栓管风琴）、400 余间琴房，并入驻第八书院与育人楼音乐食堂',
          en: 'Features Opera & Concert Halls with a 60-stop pipe organ, 400+ practice rooms, 8th College & Yuren Dining Hall',
        },
        isCorrect: true,
      },
      {
        id: 'b',
        text: {
          zh: '全园区只有一架露天木琴，没有任何室内排练厅',
          en: 'Contains only a single outdoor xylophone with no indoor halls',
        },
        isCorrect: false,
      },
      {
        id: 'c',
        text: {
          zh: '与主校园完全隔绝，没有任何校园穿梭巴士停靠',
          en: 'Has zero campus shuttle bus connections to Upper or Lower Campus',
        },
        isCorrect: false,
      },
    ],
    explanation: {
      zh: '完全正确！中园音乐学院不仅拥有国际水准的歌剧厅、音乐厅与管风琴，还可通过校园穿梭校巴与上园、下园无缝联通！',
      en: 'Spot on! The Middle Campus Conservatory boasts world-class concert halls, Eighth College, and shuttle links across campus.',
    },
  },
  'quiz-avenue': {
    id: 'quiz-avenue',
    prompt: {
      zh: '下园贯通教学区、行政楼与图书馆，经常举办百团招新与重大庆典的标志性中轴广场被称为？',
      en: 'What is the iconic central plaza axis in Lower Campus connecting teaching halls, the library, and major campus festivals?',
    },
    options: [
      {
        id: 'a',
        text: { zh: '百万大道（中央大道广场）', en: 'Million Avenue (Central Avenue Plaza)' },
        isCorrect: true,
      },
      {
        id: 'b',
        text: { zh: '星辰峡谷', en: 'Starfall Canyon' },
        isCorrect: false,
      },
      {
        id: 'c',
        text: { zh: '绕城护城河', en: 'The Outer Moat' },
        isCorrect: false,
      },
    ],
    explanation: {
      zh: '没错！百万大道承载了迎新、社团嘉年华与毕业季最难忘的集体记忆。',
      en: 'Spot on! Million Avenue is the ceremonial heart of campus life and celebrations.',
    },
  },
  'quiz-cloister': {
    id: 'quiz-cloister',
    prompt: {
      zh: '当深圳突降暴雨时，探索者在下园 TA 至 TD 教学楼群之间穿行最实用的建筑设计是什么？',
      en: 'During sudden Shenzhen downpours, what architectural feature lets students move effortlessly between TA–TD buildings?',
    },
    options: [
      {
        id: 'a',
        text: { zh: '多层空中风雨连廊互通系统', en: 'Interconnected elevated covered skybridges' },
        isCorrect: true,
      },
      {
        id: 'b',
        text: { zh: '地下蒸汽小火车', en: 'Underground steam train' },
        isCorrect: false,
      },
      {
        id: 'c',
        text: { zh: '屋顶滑翔翼索道', en: 'Rooftop glider zip-lines' },
        isCorrect: false,
      },
    ],
    explanation: {
      zh: '完全正确！熟悉二楼及连廊动线后，雨天不撑伞也能丝滑赶课。',
      en: 'Exactly! Mastering the skybridge network keeps you dry all across the Academic Cloisters.',
    },
  },
  'quiz-tavern': {
    id: 'quiz-tavern',
    prompt: {
      zh: '关于港中深下园生活圈与书院空间分布，以下哪项是真实的校园冷知识？',
      en: 'Which of the following is an authentic fact about Lower Campus dining and residential colleges?',
    },
    options: [
      {
        id: 'a',
        text: {
          zh: '下园既有学生中心潘多拉美食广场，也有全校唯一位于下园的「逸夫书院」及其食堂',
          en: 'Lower Campus hosts both Pandora Dining Court and Shaw College — the only residential college in Lower Campus',
        },
        isCorrect: true,
      },
      {
        id: 'b',
        text: {
          zh: '所有八所书院全部挤在下园同一栋楼里',
          en: 'All eight residential colleges are stacked inside one Lower Campus building',
        },
        isCorrect: false,
      },
      {
        id: 'c',
        text: {
          zh: '潘多拉是一座只卖教科书的书店',
          en: 'Pandora is a textbook-only bookstore with zero food stalls',
        },
        isCorrect: false,
      },
    ],
    explanation: {
      zh: '答对了！逸夫书院是唯一坐落在下园的书院，与潘多拉美食广场共同构成了下园便利的美食生活圈！',
      en: 'Correct! Shaw College is uniquely situated in Lower Campus right alongside the bustling Pandora Dining Court.',
    },
  },
  'quiz-lake': {
    id: 'quiz-lake',
    prompt: {
      zh: '坐落于中园生态绿化带、连通上园与下园并毗邻大运自然公园的标志性校园湖泊叫什么？',
      en: 'What is the name of the scenic lake in Middle Campus linking Upper and Lower grounds beside Dayun Nature Park?',
    },
    options: [
      {
        id: 'a',
        text: { zh: '神仙湖（Fairy Lake）', en: 'Fairy Lake (Shenxian Lake)' },
        isCorrect: true,
      },
      {
        id: 'b',
        text: { zh: '镜月潭', en: 'Mirror Moon Pool' },
        isCorrect: false,
      },
      {
        id: 'c',
        text: { zh: '翡翠海湾', en: 'Emerald Cove' },
        isCorrect: false,
      },
    ],
    explanation: {
      zh: '正确！中园神仙湖与湖畔栈道串联起上中下三园山水画卷。',
      en: 'Right! Fairy Lake in Middle Campus is the natural jewel connecting Upper and Lower Campus.',
    },
  },
  'quiz-castle': {
    id: 'quiz-castle',
    prompt: {
      zh: '2025 年 6 月，港中深原有的“第七书院”正式冠名为什么书院（亦是学校首个以研究生为核心的书院）？',
      en: 'In June 2025, CUHK-SZ’s former "Seventh College" (its first graduate-centered college) was officially named what?',
    },
    options: [
      {
        id: 'a',
        text: {
          zh: '永平书院（Duan Family College，院训：敬天爱人、自识求真）',
          en: 'Duan Family College / 永平书院 (Motto: Revere Nature, Love People, Seek Truth)',
        },
        isCorrect: true,
      },
      {
        id: 'b',
        text: {
          zh: '星辰书院（Starlight College）',
          en: 'Starlight College',
        },
        isCorrect: false,
      },
      {
        id: 'c',
        text: {
          zh: '霍格沃茨书院',
          en: 'Hogwarts College',
        },
        isCorrect: false,
      },
    ],
    explanation: {
      zh: '太精准了！上园汇聚了学勤、思廷、祥波、道扬、厚含与永平书院（Duan Family College），加上下园逸夫与中园第八书院，共同构成八大书院体系！',
      en: 'Spot on! Named Duan Family College (永平书院) in 2025, it stands in Upper Campus alongside Diligentia, Muse, Harmonia, Ling, and Minerva!',
    },
  },
  'quiz-hall': {
    id: 'quiz-hall',
    prompt: {
      zh: '在礼文堂等场地参加书院传统活动“高桌晚宴（High Table Dinner）”时，最具代表性的礼仪是？',
      en: 'What is a signature tradition when attending a collegiate High Table Dinner at venues like Liwen Hall?',
    },
    options: [
      {
        id: 'a',
        text: { zh: '身着正装出席，在庄重仪式中聆听嘉宾分享并与师友交流', en: 'Dressing in formal attire for an inspiring keynote address and shared banquet' },
        isCorrect: true,
      },
      {
        id: 'b',
        text: { zh: '站在高高的桌子上比赛跳远', en: 'Competing in standing long-jumps atop tables' },
        isCorrect: false,
      },
      {
        id: 'c',
        text: { zh: '全程禁止任何眼神交流', en: 'Maintaining strict silence with blindfolds' },
        isCorrect: false,
      },
    ],
    explanation: {
      zh: '答对了！高桌晚宴将仪式感、学者风范与同侪情谊融为一体。',
      en: 'Correct! High Table Dinners blend scholarly ceremony, dialogue, and community pride.',
    },
  },
  'quiz-arena': {
    id: 'quiz-arena',
    prompt: {
      zh: '前往校园综合体育馆进行羽毛球、健身或游泳锻炼前，最推荐的做法是？',
      en: 'Before heading to the campus Sports Complex for badminton, gym workouts, or swimming, what is best practice?',
    },
    options: [
      {
        id: 'a',
        text: { zh: '提前查看场馆开放与预约指引，穿戴合规运动鞋服入场', en: 'Check venue booking hours in advance and wear proper athletic gear' },
        isCorrect: true,
      },
      {
        id: 'b',
        text: { zh: '穿硬底皮鞋直接踏入羽毛球塑胶场地', en: 'Wear hard leather boots directly onto court surfaces' },
        isCorrect: false,
      },
      {
        id: 'c',
        text: { zh: '携带火锅食材在球场边烹饪', en: 'Set up a hotpot stove beside the bleachers' },
        isCorrect: false,
      },
    ],
    explanation: {
      zh: '没错！提前预约场地、穿戴运动装备既保护设施也能获得最佳运动体验。',
      en: 'Indeed! Proper booking and athletic footwear keep the arena flourishing for everyone.',
    },
  },
  'quiz-spire': {
    id: 'quiz-spire',
    prompt: {
      zh: '除了诚道楼与涂辉龙楼外，港中深二期校园科研楼群尽端最具辨识度的集会地标广场叫什么？',
      en: 'Alongside Chengdao and Tu Huilong Buildings, what iconic plaza anchors the Phase-II research complex?',
    },
    options: [
      {
        id: 'a',
        text: { zh: '钟塔广场与现代科研院落群', en: 'The Bell Tower Plaza & Phase-II Research Courts' },
        isCorrect: true,
      },
      {
        id: 'b',
        text: { zh: '风车牧场', en: 'Windmill Pasture' },
        isCorrect: false,
      },
      {
        id: 'c',
        text: { zh: '沙漠金字塔', en: 'Desert Pyramid' },
        isCorrect: false,
      },
    ],
    explanation: {
      zh: '正确！二期校园延续“山、林、院”理念，钟塔广场与科研楼群共同构筑了学术求索新地标。',
      en: 'Spot on! The Bell Tower Plaza and Phase-II research complex extend CUHK-SZ’s "Mountain, Woods, Courtyard" architecture.',
    },
  },
  'quiz-sunset': {
    id: 'quiz-sunset',
    prompt: {
      zh: '在港中深跨越上园、中园（含音乐学院/神仙湖）与下园之间，除了徒步山林绿道外，最便捷的校园交通方式是？',
      en: 'Besides hiking the scenic hillside greenways, what seamlessly links Upper, Middle (Conservatory/Lake), and Lower Campus?',
    },
    options: [
      {
        id: 'a',
        text: { zh: '免费的多线路校园穿梭巴士（Shuttle Bus）与山坡步道结合', en: 'Free multi-route Campus Shuttle Buses paired with scenic hillside trails' },
        isCorrect: true,
      },
      {
        id: 'b',
        text: { zh: '乘坐跨湖摩天轮直达山顶', en: 'Riding a giant Ferris wheel across the lake' },
        isCorrect: false,
      },
      {
        id: 'c',
        text: { zh: '穿过海底玻璃隧道', en: 'Walking through a submarine glass tunnel' },
        isCorrect: false,
      },
    ],
    explanation: {
      zh: '答对了！多条免费校巴线路串联上中下三园，而傍晚徒步山脊坡道则能邂逅绝美晚霞。',
      en: 'Correct! Free campus shuttle routes connect all three zones, while dusk walks reward you with golden panoramas.',
    },
  },
};
