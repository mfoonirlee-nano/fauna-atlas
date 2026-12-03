import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '大西洋蓝鳍金枪鱼是开阔海里的游泳好手。沿它宽厚的身体往后看，尾鳍前还有两排小鳍。',
  illustrations: [
    {
      image: './images/learning/atlantic-bluefin-tuna/finlets-and-tail.webp',
      title: '尾前有两排小鳍',
      alt: '大西洋蓝鳍金枪鱼的完整侧面，中央粗壮，两端渐细。尾柄的上下两侧各排着一行小鳍，后面是一枚新月形尾鳍。',
      caption: '尾柄是鱼身和尾鳍之间较细的一段。看看它上方和下方的小鳍，再找末端新月形的大尾鳍。小鳍的数目有个体差异。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['大西洋蓝鳍金枪鱼的学名是 Thunnus thynnus。它背上偏深蓝，腹部浅而发银光，身体中段较厚、两头收细。太平洋蓝鳍金枪鱼和南方蓝鳍金枪鱼是不同的物种。'],
      sources: ['https://www.fao.org/4/y4162e/y4162e53.pdf', 'https://www.marinespecies.org/aphia.php?p=taxdetails&id=127029'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '两头收细的身体', explanation: '这种流线形的轮廓，游动时更容易穿过海水。' },
        { name: '尾前的小鳍', explanation: '在尾巴前方，身体的上边和下边各有一排小鳍。' },
        { name: '新月形尾鳍', explanation: '尾柄很细，连接向上和向下伸展的两片尾叶。尾鳍左右摆动，把鱼向前推。' },
      ],
      images: ['./images/learning/atlantic-bluefin-tuna/finlets-and-tail.webp'],
      sources: ['https://www.fao.org/4/y4162e/y4162e53.pdf', 'https://www.fisheries.noaa.gov/species/western-atlantic-bluefin-tuna'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['它生活在大西洋和地中海的开阔水域，能在浅水层巡游，也会潜到深水。成年鱼可以到较冷的海域找食物，繁殖时常用较暖的水。'],
      sources: ['https://www.fao.org/4/y4162e/y4162e53.pdf', 'https://www.iccat.int/Documents/SCRS/ExecSum/BFT_E_ENG.pdf', 'https://www.fisheries.noaa.gov/species/western-atlantic-bluefin-tuna'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['它会追赶鲱鱼、鲭鱼等结群的小鱼。在有些水域它也会吃鱿鱼或甲壳动物。研究人员看到的食谱随海域、季节和鱼的大小变化。'],
      images: ['./images/species/atlantic-bluefin-tuna/04-prey-school-foraging.webp'],
      sources: ['https://www.fao.org/4/y4162e/y4162e53.pdf', 'https://www.fisheries.noaa.gov/species/western-atlantic-bluefin-tuna'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['金枪鱼会结群游动。研究者用电子标记记录过一些个体游到大西洋另一侧，鱼群的活动可以越过渔业管理线。不同个体走的路线也有差别。'],
      images: ['./images/species/atlantic-bluefin-tuna/03-pelagic-schooling-cruise.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/western-atlantic-bluefin-tuna', 'https://www.iccat.int/Documents/SCRS/ExecSum/BFT_E_ENG.pdf'],
    },
    {
      key: 'growth',
      title: '小鱼怎样长大',
      paragraphs: ['地中海和西大西洋都有繁殖海域。鱼卵在海水中受精，孵出的小鱼先在水里漂游，后来才长成能主动追赶猎物的大鱼。'],
      images: ['./images/species/atlantic-bluefin-tuna/05-spawning-aggregation.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/western-atlantic-bluefin-tuna', 'https://www.iccat.int/Documents/SCRS/ExecSum/BFT_E_ENG.pdf'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['大鱼会追赶体型较小的鱼，金枪鱼也可能被鲨鱼或虎鲸捕食。幼鱼和成鱼的猎物、遇见的捕食者都会变化。'],
      sources: ['https://www.fisheries.noaa.gov/species/western-atlantic-bluefin-tuna'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: [
        '世界自然保护联盟（IUCN）2021 年把大西洋蓝鳍金枪鱼的全球灭绝风险评为“无危”（LC），当时的全球数量趋势仍列为未知。',
        '鱼群会穿过许多海域，管理捕捞需要各地合作。国际渔业机构会统计捕获量，分区限制捕捞，并用标记研究鱼群在哪些海域活动。',
      ],
      sources: ['https://doi.org/10.2305/IUCN.UK.2021-2.RLTS.T21860A46913402.en', 'https://www.iccat.int/Documents/SCRS/ExecSum/BFT_E_ENG.pdf'],
    },
  ],
  observation: {
    prompt: '在侧身图里沿背部走到尾巴，找找小鳍和大尾鳍。再看鱼群图，找前景鱼的尾巴，看看哪些小鳍还能分辨。',
    images: ['./images/species/atlantic-bluefin-tuna/02-streamlined-body-and-finlets.webp', './images/species/atlantic-bluefin-tuna/03-pelagic-schooling-cruise.webp'],
    note: '两张都是 AI 生成示意。个体的鳍在不同角度下会被遮住，鱼群大小、游速和移动路线都要靠实测。',
    questions: [
      { question: '尾前的小鳍长在哪里？', answer: '它们长在大尾鳍前方，上下一边各有一排。' },
      { question: '分区管理能让每条鱼只在一边游吗？', answer: '鱼可以越过管理线。测量到的跨洋移动说明研究和捕捞管理需要两侧合作。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
