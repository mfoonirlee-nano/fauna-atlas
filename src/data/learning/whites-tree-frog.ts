import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const museum = 'https://australian.museum/learn/animals/frogs/green-tree-frog/';
const zoo = 'https://perthzoo.wa.gov.au/animal/green-tree-frog';
const taxonomy = 'https://amphibiansoftheworld.amnh.org/Amphibia/Anura/Pelodryadidae/Pelodryas/Pelodryas-caerulea';
const monitoring = 'https://australian.museum/blog/amri-news/aussie-green-tree-frog-disappearing-act/';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2022-2.RLTS.T41082A78448102.en';

const diagram = './images/learning/whites-tree-frog/fold-above-the-ear.webp';
const toes = './images/species/whites-tree-frog/02-observation.webp';
const hollow = './images/species/whites-tree-frog/03-observation.webp';
const moth = './images/species/whites-tree-frog/04-observation.webp';
const call = './images/species/whites-tree-frog/05-observation.webp';

export const learningSources = [
  { title: 'IUCN Red List — Pelodryas caerulea', url: assessment, kind: 'conservation', accessedAt: '2026-12-03' },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '白氏树蛙喜欢把圆圆的趾垫贴在树枝上。看看它的眼睛后方，有一道弯曲的皮褶。',
  illustrations: [
    {
      image: diagram,
      title: '头侧耳部上方的皮褶',
      alt: 'AI 绘制的白氏树蛙侧面坐在树枝上，蓝绿色的头侧能看见一块圆耳区，上方有一道向肩部弯去的皮褶。',
      caption: '从眼睛往后找一个小圆形区域，再看它上方那道弯曲的皮褶。脚趾末端的小圆垫帮助树蛙贴住枝条。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['白氏树蛙的身体较圆，背部可以是绿色，也可以偏蓝或偏褐。它在澳大利亚也常被称为绿树蛙。'],
      sources: [museum, taxonomy],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: ['眼后耳区上方有一道显眼的皮褶。趾尖的圆垫能贴住不同表面，让它在枝叶间移动时站得更稳。'],
      bodyParts: [
        { name: '头侧皮褶', explanation: '在眼睛后的耳区上方，顺着头侧向后弯曲。' },
        { name: '趾垫', explanation: '脚趾末端的小圆垫，能贴住枝条和叶面。' },
      ],
      images: [diagram],
      sources: [museum, zoo],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['它原生生活在澳大利亚和新几内亚的部分地区。它可以住在有树洞、积水和潮湿藏身处的地方，在一些有水和遮挡的居民区也能见到。'],
      images: [hollow],
      sources: [taxonomy, zoo],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['白氏树蛙多在光线较暗时捕捉苍蝇、飞蛾等小动物。它可以在枝头等靠近的昆虫，再把昆虫捉进嘴里。'],
      images: [moth],
      sources: [zoo],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['白天，它常藏在树洞或有遮挡的地方。遇到适合的天气，雄蛙会在水边鸣叫，招引同类。'],
      images: [call],
      sources: [zoo, museum],
    },
    {
      key: 'growth',
      title: '白氏树蛙怎样长大',
      paragraphs: ['白氏树蛙把卵产在水中，卵团能浮在水面。蝌蚪孵出来后在水里游动，长出腿并逐渐失去尾巴，变成小蛙。'],
      sources: [museum, zoo],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['白氏树蛙吃昆虫和其他小动物，也是一些蛇和鸟的食物。它需要能攀爬藏身的树，也需要蝌蚪可以生活的积水。'],
      sources: [zoo, museum],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['世界自然保护联盟在 2021 年评估白氏树蛙，2022 年发布的名录把它列为全球无危。澳大利亚博物馆用公民科学记录调查了澳大利亚部分地区的减少情况。'],
      sources: [assessment, monitoring],
    },
  ],
  observation: {
    images: [toes, hollow],
    prompt: '在第一幅图找贴在树枝上的大趾垫，再看第二幅图里白氏树蛙躲在什么地方。',
    note: '两幅都是 AI 生成的场景示意，用来观察脚趾与物体接触的位置以及一个休息地点。',
    questions: [
      { question: '让第一只树蛙贴住枝条的是哪个部位？', answer: '脚趾末端的圆形趾垫。' },
      { question: '第二只树蛙待在树枝外侧还是树洞里？', answer: '待在树洞里。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
