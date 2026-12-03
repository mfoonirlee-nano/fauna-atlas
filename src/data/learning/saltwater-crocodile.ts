import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const museum = 'https://australian.museum/learn/animals/reptiles/estuarine-crocodile/';
const account = 'https://animaldiversity.org/accounts/Crocodylus_porosus/';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2021-2.RLTS.T5668A268788998.en';

const diagram = './images/learning/saltwater-crocodile/ridges-along-the-snout.webp';
const tail = './images/species/saltwater-crocodile/02-observation.webp';
const eyes = './images/species/saltwater-crocodile/03-observation.webp';
const bank = './images/species/saltwater-crocodile/04-observation.webp';
const juvenile = './images/species/saltwater-crocodile/06-observation.webp';

export const learningSources = [
  { title: 'IUCN Red List — Crocodylus porosus', url: assessment, kind: 'conservation', accessedAt: '2026-12-03' },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '湾鳄能在河口和淡水中生活。从头顶往下看，眼睛附近各有一道向吻端延伸的凸棱。',
  illustrations: [
    {
      image: diagram,
      title: '沿着吻部向前伸的两道棱',
      alt: 'AI 绘制的湾鳄头部俯视图，两只眼睛之间的吻部向前延伸，眼睛内侧各有一道向前延伸的低棱。',
      caption: '从眼睛附近向鼻尖方向看，吻上方有一对向前走的凸棱。前端则是用来呼吸的鼻孔。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['湾鳄是体形很大的爬行动物。它有宽大的头、短腿和粗长的尾巴，能在淡水与咸水环境中活动。'],
      sources: [museum, account],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: ['湾鳄的眼睛在头部高处。沿眼睛内侧向前看，吻上方左右各有一道不高的凸棱。吻端上方还有一对鼻孔。'],
      bodyParts: [
        { name: '吻部', explanation: '从眼睛附近向前伸出的大块头部，有一对向前延伸的棱。' },
        { name: '尾巴', explanation: '粗长的尾巴左右摆动，能推动身体向前游。' },
      ],
      images: [diagram],
      sources: [museum, account],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['湾鳄原生分布在南亚、东南亚和澳大利亚北部等地。它能住在河流、河口、红树林和附近的湿地，也能穿过一段海域。'],
      images: [bank],
      sources: [museum, assessment],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['小湾鳄可以吃昆虫和小甲壳动物，长大的湾鳄能捕捉鱼或其他体形较大的动物。它在眼睛露出水面时就能观察附近。'],
      images: [eyes],
      sources: [museum, account],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['湾鳄游动时主要靠尾巴左右摆动。气温较低时，它有时在岸边晒太阳；天气炎热时，可以在有遮阴的地方休息。'],
      images: [tail],
      sources: [museum, account],
    },
    {
      key: 'growth',
      title: '湾鳄怎样长大',
      paragraphs: ['母鳄把植物材料堆成巢，在里面产卵，并在巢附近守护。幼鳄身上常有醒目的深色条纹，许多个体的条纹长大后会浅一些。'],
      images: [juvenile],
      sources: [museum],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['湾鳄把河口、河道和岸地连成自己的生活空间，会捕食水中和岸边的动物。它的卵也可能被巨蜥或野猪取食。'],
      sources: [museum, assessment],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['世界自然保护联盟在 2019 年评估湾鳄，2021 年发布的名录把它列为全球无危，2025 年刊出勘误版。各地种群的状况有差别。'],
      sources: [assessment],
    },
  ],
  observation: {
    images: [tail, juvenile],
    prompt: '先看水里的湾鳄用哪一端的身体游动，再找找第二幅图小湾鳄尾上的深色条纹。',
    note: '两幅都是 AI 生成的场景示意。第一幅帮助辨认尾的位置，第二幅展示幼鳄可见的一种条纹。',
    questions: [
      { question: '能推动湾鳄游动的是哪个部位？', answer: '是身体后方的长尾巴。' },
      { question: '第二幅图的深色条纹在身体哪些地方能找到？', answer: '背上的一些部位和尾巴上都能找到。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
