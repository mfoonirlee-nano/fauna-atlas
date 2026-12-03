import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const zoo = 'https://nationalzoo.si.edu/animals/phantastic-leaf-tailed-gecko';
const taxonomy = 'https://reptile-database.reptarium.cz/Uroplatus/phantasticus';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2020-3.RLTS.T172906A177285160.en';

const diagram = './images/learning/satanic-leaf-tailed-gecko/dried-leaf-tail.webp';
const tail = './images/species/satanic-leaf-tailed-gecko/02-observation.webp';
const branch = './images/species/satanic-leaf-tailed-gecko/04-observation.webp';
const hidden = './images/species/satanic-leaf-tailed-gecko/05-observation.webp';
const night = './images/species/satanic-leaf-tailed-gecko/06-observation.webp';

export const learningSources = [
  { title: 'IUCN Red List — Uroplatus phantasticus', url: assessment, kind: 'conservation', accessedAt: '2026-12-03' },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '叶尾守宫的尾巴像一片枯叶。它停在林下的枝条上时，褐色花纹也容易藏进背景里。',
  illustrations: [
    {
      image: diagram,
      title: '像枯叶的扁尾',
      alt: 'AI 绘制的叶尾守宫抓住一根细枝，棕褐色的扁尾向一端展开并有不规则边缘，和枯叶的轮廓相似。',
      caption: '从身体后方找扁尾，尾巴会向外变宽，末端又变尖，有些个体的尾缘带缺口。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['这页的叶尾守宫是马达加斯加的一种小蜥蜴，脸颊和头部可见尖鳞，尾巴扁平得像一片枯叶。'],
      sources: [zoo, taxonomy],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: ['大眼睛上方常有小尖鳞。扁尾有褐灰色的斑驳花纹，有些个体的边缘带着像枯叶一样的缺口。'],
      bodyParts: [
        { name: '扁尾', explanation: '尾巴又薄又宽，边缘有时像枯叶一样不整齐。' },
        { name: '眼睛上方的鳞', explanation: '眼睛上方可见小小的尖鳞。' },
      ],
      images: [diagram],
      sources: [zoo],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['叶尾守宫原生生活在马达加斯加东部雨林，会在靠近林地表面的树和灌木枝条之间活动。'],
      images: [branch],
      sources: [zoo, assessment],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['野外具体食谱的记录有限。史密森尼国家动物园记载，人工照护中的叶尾守宫会吃蟋蟀、蛾等小型无脊椎动物。'],
      sources: [zoo],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['叶尾守宫白天休息，晚上活动较多。大眼睛能在它伏在枝上时露在外面，使它可以观察附近。'],
      images: [night],
      sources: [zoo],
    },
    {
      key: 'growth',
      title: '叶尾守宫怎样长大',
      paragraphs: ['雌守宫会在林地的落叶间产下圆卵。它们在卵里发育，长成小守宫后破壳出来。'],
      sources: [zoo],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['枯叶、褐色树皮和细枝给它提供不显眼的背景。一些鸟和蛇可能捕食叶尾守宫，尾巴与身体的颜色能帮助它混在周围。'],
      images: [hidden],
      sources: [zoo],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['世界自然保护联盟在 2011 年评估叶尾守宫，2020 年发布的修订条目把它列为全球无危。雨林的减少仍会让它的藏身处和活动位置变少。'],
      sources: [assessment, zoo],
    },
  ],
  observation: {
    images: [tail, hidden],
    prompt: '第一幅从身体后面找到扁尾。再看第二幅，把尾缘与附近的枯叶轮廓比一比。',
    note: '两幅都是 AI 生成的场景示意，画的是扁尾和枯叶相似的一种外观。尾巴的斑块、颜色和缺口会随个体而变。',
    questions: [
      { question: '尾巴的外形像什么？', answer: '像一片扁扁的枯叶。' },
      { question: '第二幅里，哪些颜色让守宫和枯叶接近？', answer: '身体和尾巴上的深浅褐色与附近的枯叶接近。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
