import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '抹香鲸一眼就能看见大大的方头。它会潜到深水找食物，也要回到海面呼吸。',
  illustrations: [
    {
      image: './images/learning/sperm-whale/block-head-and-lower-jaw.webp',
      title: '大方头下的窄下颌',
      alt: '抹香鲸在斜侧面游动，头部高而宽，下方的下颌细窄，后背有低矮隆起。',
      caption: '从头顶向头前看，大头的前面接近方形。再看头的下面，可以找到细窄的下颌。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['抹香鲸的学名是 Physeter macrocephalus，是一种体形很大的齿鲸。高高的方头、小胸鳍和后背低隆起，是从侧面能看见的外形线索。'],
      sources: ['https://www.fisheries.noaa.gov/species/sperm-whale', 'https://www.gbif.org/species/8123917'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '大方头和窄下颌', explanation: '高大的头在身体前端，细窄的下颌位于头部下面。' },
        { name: '靠左的呼吸孔', explanation: '呼吸孔在头前方偏左，换气时会喷出向前偏斜的气雾。' },
        { name: '宽尾叶', explanation: '尾巴向两侧展开，摆动时把身体向前推。' },
      ],
      images: ['./images/learning/sperm-whale/block-head-and-lower-jaw.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/sperm-whale'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['抹香鲸生活在多片大洋的开阔深水区。成年雄鲸能到较冷的高纬海域活动，雌鲸和幼鲸群主要生活在较暖的海域。'],
      sources: ['https://www.fisheries.noaa.gov/species/sperm-whale', 'https://doi.org/10.2305/IUCN.UK.2025-2.RLTS.T41755A50382216.en'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['抹香鲸会潜入深水吃鱿鱼和鱼。它发出短促的声响，再听返回的回声来找猎物。在光线很弱的水里，这种办法叫回声定位。'],
      images: ['./images/species/sperm-whale/04-observation.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/sperm-whale', 'https://animaldiversity.org/accounts/Physeter_catodon/'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['抹香鲸在海面换气后会再次下潜。下潜前有时会把尾叶举出水面。雌鲸、幼鲸常群居，成年雄鲸有时会独自活动。'],
      images: ['./images/species/sperm-whale/03-observation.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/sperm-whale'],
    },
    {
      key: 'growth',
      title: '小鲸怎样长大',
      paragraphs: ['小抹香鲸在水里出生，和成年雌鲸一同活动。它能喝几年的母乳，也会逐渐开始吃其他食物。'],
      images: ['./images/species/sperm-whale/06-observation.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/sperm-whale'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['深水里的鱿鱼和鱼是抹香鲸的食物。鱿鱼会在不同水层活动，抹香鲸也会潜到不同深度觅食。'],
      sources: ['https://www.fisheries.noaa.gov/species/sperm-whale', 'https://doi.org/10.2305/IUCN.UK.2025-2.RLTS.T41755A50382216.en'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）于 2025 年完成并发布抹香鲸全球评估，仍列为“易危”（VU）。过去的大规模捕鲸让数量锐减，现今还会遇到船撞和渔具缠绕等威胁。'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2025-2.RLTS.T41755A50382216.en', 'https://www.fisheries.noaa.gov/species/sperm-whale'],
    },
  ],
  observation: {
    prompt: '比较大头侧身图和换气图。找一找窄下颌，又看看气雾出现在头的上方还是嘴的下方。',
    images: ['./images/species/sperm-whale/02-observation.webp', './images/species/sperm-whale/03-observation.webp'],
    note: '两张都是 AI 生成示意。它们能帮助辨认大头、下颌和换气的大致位置，气雾图无法给出呼吸孔的精确偏向。',
    questions: [
      { question: '窄下颌在大方头的哪一边？', answer: '在方头的下方，从侧面看又长又窄。' },
      { question: '雾状气柱从哪个部位出来？', answer: '抹香鲸浮出水面换气时，气从头前方的呼吸孔出来。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
