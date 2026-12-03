import type { SpeciesLearningProfile } from '../../types/species.js';

const taxonomy = 'https://amphibiansoftheworld.amnh.org/Amphibia/Gymnophiona/Siphonopidae/Siphonops/Siphonops-annulatus';
const plantations = 'https://doi.org/10.21757/0103-3816.2015v27n3p233-238';
const underground = 'https://doi.org/10.1038/s41598-018-22005-5';
const lifeHistory = 'https://doi.org/10.1111/azo.12254';
const skinFeeding = 'https://doi.org/10.1098/rsbl.2008.0217';
const youngFeeding = 'https://doi.org/10.1126/science.adi5379';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2014-1.RLTS.T59593A43784684.en';

const diagram = './images/learning/ringed-caecilian/pale-annuli-and-blunt-head.webp';
const rings = './images/species/ringed-caecilian/02-annuli-and-blunt-head-profile.webp';
const tunnel = './images/species/ringed-caecilian/03-shallow-smooth-walled-tunnel.webp';
const eggs = './images/species/ringed-caecilian/04-root-chamber-egg-attendance.webp';

export const learningProfile = {
  version: 1,
  introduction: '环纹蚓螈没有腿，蓝灰色身体上有一圈圈浅色环沟。这种两栖动物会在潮湿的土里钻行。',
  illustrations: [
    {
      image: diagram,
      title: '浅色环沟和钝圆的头',
      alt: 'AI 绘制的环纹蚓螈盘在潮湿泥土上，蓝灰色圆柱身体有许多浅色环沟，没有腿，头部轮廓钝圆。',
      caption: '浅色环沟围着圆柱状的身体，好像一圈圈细线。头很钝，眼睛小，适合在泥土里钻行。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['环纹蚓螈是一种两栖动物，与蛙和蝾螈同属两栖纲。它没有四肢，身形适合在潮湿的土里钻行。'],
      sources: [taxonomy, underground],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: ['环纹蚓螈身体近圆柱形，许多浅色沟纹绕着蓝灰色皮肤。它的头部钝圆，眼睛很小。'],
      bodyParts: [
        { name: '环沟', explanation: '皮肤上的浅色沟纹，一圈圈围住身体。' },
        { name: '头', explanation: '近于钝圆，头的两侧有很小的眼睛。' },
      ],
      images: [diagram],
      sources: [taxonomy, underground],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['它原生于南美洲安第斯山脉以东的一些地区。森林、荫蔽的可可种植地和树根边的湿土，都有发现它的记录。'],
      images: [tunnel],
      sources: [taxonomy, plantations],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['在人工观察中，成体会吃蚯蚓。它大部分时间在地下，科学家还缺少足够的观察来比较它在野外吃哪些小动物。刚出壳的幼体可以从母体那里获得食物。'],
      sources: [lifeHistory, skinFeeding],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['它会钻进软湿的土层。研究人员在巴西的一处可可产区观察到，它能利用土里的浅通道和树根附近的空隙。'],
      images: [rings],
      sources: [plantations, underground],
    },
    {
      key: 'growth',
      title: '环纹蚓螈怎样长大',
      paragraphs: ['雌体把卵产在土里的小空间，会盘在卵旁。小蚓螈出壳后会留在附近，能取食母体皮肤最外层的营养和母体供给的营养液。'],
      images: [eggs],
      sources: [lifeHistory, skinFeeding, youngFeeding],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['在一些有树荫的可可种植地，落叶、枯木和树根能留住湿润、松软的土，有环纹蚓螈藏身和育幼的记录。'],
      sources: [plantations, underground],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['世界自然保护联盟在 2013 年评估环纹蚓螈，2014 年发布的名录把它列为全球无危。名录已标记这份评估需要更新，全球数量和种群趋势仍不清楚。'],
      sources: [assessment],
    },
  ],
  observation: {
    images: [rings, eggs],
    prompt: '第一幅里沿着身体找浅色环沟，第二幅里看看成体盘在什么旁边。',
    note: '两幅都是 AI 生成的场景示意。图里的环沟、卵和身体姿态用来观察形状与位置，卵的数量仅供示意。',
    questions: [
      { question: '浅色环沟是顺着身体长轴排成一条线，还是绕着身体一圈圈排列？', answer: '它们是一圈圈围着身体的沟纹。' },
      { question: '第二幅成体盘在什么近旁？', answer: '盘在土里的卵团旁。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
