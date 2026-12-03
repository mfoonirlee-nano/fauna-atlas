import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const account = 'https://animaldiversity.org/accounts/Python_regius/';
const taxonomy = 'https://reptile-database.reptarium.cz/Python/regius';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2022-2.RLTS.T177562A220378972.en';

const diagram = './images/learning/ball-python/head-tucked-in-a-coil.webp';
const coil = './images/species/ball-python/02-observation.webp';
const walking = './images/species/ball-python/03-observation.webp';
const pits = './images/species/ball-python/04-observation.webp';
const hole = './images/species/ball-python/05-observation.webp';
const dusk = './images/species/ball-python/06-observation.webp';

export const learningSources = [
  { title: 'IUCN Red List — Python regius', url: assessment, kind: 'conservation', accessedAt: '2026-12-03' },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '球蟒遇到危险时，可以把身体盘成一团。它的头藏在盘起的身体里面。',
  illustrations: [
    {
      image: diagram,
      title: '藏起头的盘身姿势',
      alt: 'AI 绘制的成年球蟒用连续弯曲的身体盘成一团，露出的褐底与浅色斑块跟随身体弯曲，头藏在中间。',
      caption: '遇到危险时，球蟒可以把身体收成一团，把头留在环绕的身体内部。留意画面中央只有盘起的身体露在外面。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['球蟒是一种原生于非洲西部和中部的蟒。它的中文名字来自遇到危险时盘成一团、藏起头的姿势。'],
      sources: [account, taxonomy],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: ['球蟒能够用粗壮的身体盘成几圈，把头藏在里面。嘴边还有小凹窝，能够感知温度差。'],
      bodyParts: [
        { name: '躯干', explanation: '粗长而灵活，能弯成相互靠着的几圈。' },
        { name: '嘴边的凹窝', explanation: '这些小窝能感知温度差，帮助球蟒发现附近的小动物。' },
      ],
      images: [diagram],
      sources: [account],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['它生活在西非和中非的部分草地、疏林和灌丛附近。树根间的空隙和地洞可以为它挡住阳光，提供隐藏的位置。'],
      images: [hole],
      sources: [assessment, account],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['球蟒会伏在一个地方等小动物靠近。嘴边的小凹窝能帮它感到小动物与环境的温度差，鼠类等小型动物是常见的食物。'],
      images: [pits],
      sources: [account],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['球蟒白天常在洞穴等隐蔽处停留。傍晚或天黑以后，它可以在地面活动和找食物。'],
      images: [dusk],
      sources: [account],
    },
    {
      key: 'growth',
      title: '球蟒怎样长大',
      paragraphs: ['雌球蟒产卵后可以把身体盘在卵团周围。小球蟒在卵里发育并破壳，孵出来后能自己找食物。'],
      sources: [account],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['球蟒能捕食一些鼠类和其他小动物。灌丛、树根和其他动物留下的洞也能给球蟒提供躲藏的位置。'],
      sources: [account, assessment],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['世界自然保护联盟在 2020 年评估球蟒，2022 年发布的修订名录把它列为全球近危。一些地区的捕捉和贸易会影响野生种群。'],
      sources: [assessment],
    },
  ],
  observation: {
    images: [coil, walking],
    prompt: '先找第一幅图身体的圈，再把它和第二幅伸展开的姿势比较。',
    note: '两幅都是 AI 生成的场景示意，供比较盘身和伸展时的外形。画面中个体的身体长度仅供示意。',
    questions: [
      { question: '第一幅图中，蛇把头藏在哪里？', answer: '藏在几圈身体围住的里面。' },
      { question: '哪一幅的身体更伸展？', answer: '第二幅。它的身体贴着地面向前展开。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
