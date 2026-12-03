import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '大白鲨游起来像一枚两头收细的梭子。它的背偏灰，腹部较白，头的两侧各有一排鳃裂。',
  illustrations: [
    {
      image: './images/learning/great-white-shark/gill-slits-and-silhouette.webp',
      title: '一侧的五道鳃裂',
      alt: '大白鲨的完整侧面。可见锥形吻部、灰背浅腹、三角形背鳍和新月形尾鳍，眼睛后面有五道细长鳃裂。',
      caption: '从眼睛往后、胸鳍往前找，可以看到这一侧的五道鳃裂。它们是水经过鳃以后流出的开口。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['大白鲨的学名是 Carcharodon carcharias。它是软骨鱼，骨架主要由有弹性的软骨组成。它的吻部收成锥形，背部和腹部的颜色分界较清楚。'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/white-shark/', 'https://www.fisheries.noaa.gov/species/white-shark'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '鳃裂', explanation: '眼睛后方、胸鳍前方有一排细长开口，每侧五道。水经过里面的鳃，就能把氧气带给鲨鱼。' },
        { name: '三角形背鳍', explanation: '靠前的背鳍较大，帮助身体在游动时保持稳定。' },
        { name: '新月形尾鳍', explanation: '尾巴左右摆动，把身体向前推。' },
      ],
      images: ['./images/learning/great-white-shark/gill-slits-and-silhouette.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/white-shark/', 'https://www.fisheries.noaa.gov/species/white-shark'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['大白鲨在许多温带和部分较暖的海域都有记录。小鲨较常利用近岸浅水，一些成年鲨还会游到远离海岸的外洋。'],
      images: ['./images/species/great-white-shark/06-habitat.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/white-shark', 'https://doi.org/10.2305/IUCN.UK.2022-1.RLTS.T3855A212629880.en'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['幼鲨常吃鱼、鳐或鱿鱼。较大的个体会在海豹和海狮经常活动的水域觅食，有时也取食已经死亡的鲸。带锯齿边的三角形牙齿可以咬住并切开食物。'],
      images: ['./images/species/great-white-shark/04-behavior.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/white-shark/', 'https://www.fisheries.noaa.gov/species/white-shark'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['有的大白鲨在近岸停留，有的会离岸游很远，还会在不同深度之间活动。研究者用能记录时间和深度的标记，跟踪一段旅程。不同个体的路线并不完全相同。'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/white-shark/', 'https://www.fisheries.noaa.gov/species/white-shark'],
    },
    {
      key: 'growth',
      title: '小鲨鱼怎样长大',
      paragraphs: ['小大白鲨先在母体内发育，出生时已经能自己游泳。某些较温暖的近海浅水区有较多幼鲨活动，它们需要在那里找到合适大小的猎物。'],
      images: ['./images/species/great-white-shark/05-life.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/white-shark/', 'https://www.fisheries.noaa.gov/species/white-shark'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['在有些海岸，聚在一起的海豹会吸引大白鲨前来找食物。大白鲨也吃其他鲨和鱼，有时会利用海里已有的动物尸体，和其他动物共享这种食物来源。'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/white-shark/', 'https://www.fisheries.noaa.gov/species/white-shark'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）于 2018 年完成的全球评估将大白鲨列为“易危”（VU），修订版于 2022 年发布。渔船捕捞其他鱼时也可能误捕大白鲨。研究者会分别跟踪各地的鲨鱼，因为各海域的恢复情况可能不同。'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2022-1.RLTS.T3855A212629880.en', 'https://www.fisheries.noaa.gov/species/white-shark'],
    },
  ],
  observation: {
    prompt: '找出侧身图里最高的背鳍、浅白的腹部和向上下伸的尾叶，再看看同一条轮廓出现在浅海场景里是什么样。',
    images: ['./images/species/great-white-shark/02-body.webp', './images/species/great-white-shark/05-life.webp'],
    note: '两张都是 AI 生成的场景示意，展示轮廓和所在水层。个体年龄、大小和真实游速需要另外测量。',
    questions: [
      { question: '大白鲨的鳃裂在哪里？', answer: '在眼睛后、胸鳍前。水经过鳃，再从鳃裂流出去。' },
      { question: '小鲨和大鲨吃的食物总一样吗？', answer: '幼鲨较常吃鱼、鳐和鱿鱼，较大的也会捕食海豹等动物。具体还要看当地有什么食物。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
