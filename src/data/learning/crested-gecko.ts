import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const taxonomy = 'https://reptile-database.reptarium.cz/Correlophus/ciliatus';
const account = 'https://animaldiversity.org/accounts/Rhacodactylus_ciliatus/';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2021-2.RLTS.T176173A123253756.en';

const diagram = './images/learning/crested-gecko/pointed-scales-above-the-eye.webp';
const crest = './images/species/crested-gecko/02-observation.webp';
const pads = './images/species/crested-gecko/03-observation.webp';
const fruit = './images/species/crested-gecko/05-observation.webp';
const leaves = './images/species/crested-gecko/06-observation.webp';

export const learningSources = [
  { title: 'IUCN Red List — Correlophus ciliatus', url: assessment, kind: 'conservation', accessedAt: '2026-12-03' },
  { title: 'Animal Diversity Web — Rhacodactylus ciliatus, natural history under the former name', url: account, kind: 'general', accessedAt: '2026-12-03' },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '睫角守宫的眼睛上方长着一排尖鳞，看上去有点像睫毛。它能用脚趾贴住树枝和叶片。',
  illustrations: [
    {
      image: diagram,
      title: '像睫毛的尖鳞',
      alt: 'AI 绘制的睫角守宫头和肩侧面，眼睛上方的小三角形鳞片排成一列，顺着头侧向背前方延伸。',
      caption: '眼球上方像睫毛的部分是一排小尖鳞。沿着头的边缘向后看，还能看见这排鳞延伸到靠近背部的地方。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['睫角守宫是新喀里多尼亚的一种蜥蜴。眼睛上方的小尖鳞和头顶上延伸的鳞列，给了它这个中文名字。'],
      sources: [taxonomy, account],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: ['一排小尖鳞从眼睛上方伸向头的后侧。脚趾底面也有特别的鳞，有助于它贴住枝条和植物表面。'],
      bodyParts: [
        { name: '睫状鳞', explanation: '眼睛上方和头侧的一排小尖鳞。' },
        { name: '趾下的垫', explanation: '藏在脚趾下面，接触枝叶和树皮时可以帮它贴稳。' },
      ],
      images: [diagram],
      sources: [taxonomy, account],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['它原生分布在新喀里多尼亚的一些林地中。林下和枝叶较密的地方能给它提供藏身处与攀爬路线。'],
      images: [leaves],
      sources: [assessment, account],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['睫角守宫会吃一些昆虫，也吃果实或舔取花蜜。它常在夜里到枝叶间找这些食物。'],
      images: [fruit],
      sources: [account],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['白天，睫角守宫常藏在遮挡多的植物间。到夜里，它会攀过树枝，脚趾下的垫在抓稳表面时能发挥作用。'],
      images: [pads],
      sources: [account, taxonomy],
    },
    {
      key: 'growth',
      title: '睫角守宫怎样长大',
      paragraphs: ['雌守宫会产卵，可以在松软的地面挖个小窝把卵藏起来。小蜥蜴在卵里发育，破壳后能自己活动。'],
      sources: [account],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['枝叶能供睫角守宫休息和隐蔽，果实、花蜜与小型无脊椎动物也能为它提供食物。森林一旦变得稀疏，能够利用的枝叶就少了。'],
      sources: [account, assessment],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['世界自然保护联盟在 2017 年评估睫角守宫，2021 年发布的名录把它列为全球易危。评估认为它的栖息地和种群还在减少。'],
      sources: [assessment],
    },
  ],
  observation: {
    images: [crest, pads],
    prompt: '先找第一幅中眼睛上边的小尖鳞，再看第二幅的脚趾贴在什么地方。',
    note: '两幅都是 AI 生成的场景示意，用来找眼周小尖鳞与脚趾贴住树皮的位置。鳞的间距和颜色仅供示意。',
    questions: [
      { question: '第一幅像睫毛的东西长在哪里？', answer: '长在眼睛上方，是一排尖鳞。' },
      { question: '第二幅是身体的哪一部分贴住表面？', answer: '脚趾的底面贴住表面。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
