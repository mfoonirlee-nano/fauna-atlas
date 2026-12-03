import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '欧氏尖吻鲨的头前伸出一段长而扁的吻，嘴在它下方。游动时，下方的颌通常收在原位。',
  illustrations: [
    {
      image: './images/learning/goblin-shark/long-rostrum-retracted-jaw.webp',
      title: '突出的长吻与下方的嘴',
      alt: '欧氏尖吻鲨侧身，宽扁的长吻在眼睛前方伸出去，收起的嘴位于长吻下方。',
      caption: '先从小眼睛沿头部找到长吻，再往下找嘴。这里画的是颌收回时的形态。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['欧氏尖吻鲨的学名是 Mitsukurina owstoni，是生活在深水里的软骨鱼。头前的刀片状长吻、小眼睛和细长的身体是能从侧面找到的外形线索。'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/goblin-shark/', 'https://www.nature.com/articles/srep27786'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '长而扁的吻', explanation: '从眼睛前方伸出，位于嘴上面。' },
        { name: '能移动的颌', explanation: '嘴的上下两部分可以快速向前伸出，也可以收回到长吻下方。' },
        { name: '细长尾鳍', explanation: '尾鳍的上叶比下叶长，跟身体后方相连。' },
      ],
      images: ['./images/learning/goblin-shark/long-rostrum-retracted-jaw.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/goblin-shark/', 'https://www.nature.com/articles/srep27786'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['它在多个大洋的深水中有记录，常在大陆坡、海底峡谷附近遇到。大陆坡是海底从较浅处向深海下降的斜坡。'],
      images: ['./images/species/goblin-shark/05-observation.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/goblin-shark/', 'https://doi.org/10.2305/IUCN.UK.2018-2.RLTS.T44565A2994832.en'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['它吃小鱼、虾和鱿鱼等小动物。研究者拍到它接近食物时把嘴向前伸出，之后颌会回到长吻下方。'],
      images: ['./images/species/goblin-shark/04-observation.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/goblin-shark/', 'https://www.nature.com/articles/srep27786'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['欧氏尖吻鲨通常在深水中游，常沿海底坡面附近活动。游动时嘴大多收起，一张捕食姿态的图只表现嘴发生变化的一个时刻。'],
      images: ['./images/species/goblin-shark/02-observation.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/goblin-shark/', 'https://www.nature.com/articles/srep27786'],
    },
    {
      key: 'growth',
      title: '小鲨鱼怎样长大',
      paragraphs: ['研究人员见过幼鲨，能够描述它们的外形。什么时候繁殖、幼鲨出生前怎样发育，目前还缺少直接观察。'],
      images: ['./images/species/goblin-shark/06-observation.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/goblin-shark/', 'https://doi.org/10.2305/IUCN.UK.2018-2.RLTS.T44565A2994832.en'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['胃里的食物残留显示，它会吃深水里的鱼和一些甲壳动物。这些动物也给别的深海捕食者提供食物。'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/goblin-shark/', 'https://www.nature.com/articles/srep27786'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）于 2017 年完成全球评估，将欧氏尖吻鲨列为“无危”（LC），评估于 2018 年发布。深水渔具会偶尔误捕这种鲨鱼，野外种群资料仍较少。'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2018-2.RLTS.T44565A2994832.en', 'https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/goblin-shark/'],
    },
  ],
  observation: {
    prompt: '先看长吻近景，再比较收颌和伸颌时的图。哪一个部分在两张图里都从眼睛的前方伸出去？',
    images: ['./images/species/goblin-shark/03-observation.webp', './images/species/goblin-shark/04-observation.webp'],
    note: '两张都是 AI 生成示意。用于比较长吻和嘴的位置。两幅静图不能测量嘴部伸出的速度。',
    questions: [
      { question: '画面里最靠上、伸得细长的是嘴吗？', answer: '那是长吻。嘴在长吻下方，收回和向前伸出时的位置不同。' },
      { question: '在嘴前伸的图里，尖长的吻移到了哪里？', answer: '仍在头部前上方，变化最大的是它下方的颌。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
