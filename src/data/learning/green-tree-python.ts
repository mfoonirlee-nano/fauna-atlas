import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const taxonomy = 'https://reptile-database.reptarium.cz/Morelia/viridis';
const account = 'https://animaldiversity.org/accounts/Morelia_viridis/';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2018-2.RLTS.T177524A21649845.en';

const diagram = './images/learning/green-tree-python/resting-drape-over-a-branch.webp';
const loops = './images/species/green-tree-python/03-observation.webp';
const young = './images/species/green-tree-python/04-observation.webp';
const branch = './images/species/green-tree-python/05-observation.webp';
const hunt = './images/species/green-tree-python/06-observation.webp';

export const learningSources = [
  { title: 'IUCN Red List — Morelia viridis', url: assessment, kind: 'conservation', accessedAt: '2026-12-03' },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '成年绿树蟒能把身体搭在同一根树枝上。休息时，它常把头搁在盘起的身体上。',
  illustrations: [
    {
      image: diagram,
      title: '跨在树枝上的休息姿势',
      alt: 'AI 绘制的绿色成年树蟒把弯成几圈的身体搭在横枝上，身体从树枝两边下垂，头在两道明显弯圈之间。',
      caption: '枝条撑住横跨两边的身体，头留在弯圈之间。这样，能同时看到树枝、头和两侧弯曲的身体。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['绿树蟒是常在树上活动的蛇。成蟒多呈绿色，一些个体背上带一串浅色鳞。旧资料有时还把现在另认作北部绿树蟒的个体归在一起。'],
      sources: [taxonomy, account],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: ['它可以把身体几次弯过一根横枝，头放在中间的身体上。尾巴绕住枝条时也能帮助它保持位置。'],
      bodyParts: [
        { name: '躯干', explanation: '能够弯成数圈，从树枝两边垂下。' },
        { name: '尾巴', explanation: '可以绕住树枝，帮助它在枝条上保持位置。' },
      ],
      images: [diagram],
      sources: [account, taxonomy],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['这个物种现认的分布包括新几内亚南部、阿鲁群岛和澳大利亚北部的部分地区。枝叶很多的热带树林给它提供攀爬处和休息处。'],
      images: [branch],
      sources: [taxonomy],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['成蟒多在夜间伏等小动物，如小型哺乳动物。它能让一部分身体留在树枝上，伸向下方，等猎物进入能够捕捉的范围。'],
      images: [hunt],
      sources: [account],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['休息时，绿树蟒常把头收回，放到搭在横枝上的身体中间。它要去另一根枝条时，会将身上的一些弯圈逐段展开。'],
      sources: [account],
    },
    {
      key: 'growth',
      title: '绿树蟒怎样长大',
      paragraphs: ['小绿树蟒是从卵里出来的。按现用较窄的物种口径，幼体通常呈黄色，随着生长变为绿色。'],
      images: [young],
      sources: [taxonomy, account],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['绿色身体在许多叶片间不容易被发现。绿树蟒捕捉小动物，也会被猛禽等动物捕食。'],
      sources: [account, taxonomy],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['世界自然保护联盟在 2017 年作出评估，2018 年发布的表项把当时较广范围的绿树蟒列为全球无危。后来分种后，这个物种的分布范围更窄。'],
      sources: [assessment, taxonomy],
    },
  ],
  observation: {
    images: [loops, young],
    prompt: '看看第一幅图树枝两边的身体，再比较第二幅幼蟒的体色。',
    note: '两幅都是 AI 生成的场景示意，用来比较成蟒在树枝上的姿势和幼蟒的体色。图中的细纹和弯曲幅度只代表一种样子。',
    questions: [
      { question: '第一幅图的树枝只是托住蛇的头，还是也托住身体？', answer: '树枝也托住盘着的身体。' },
      { question: '第二幅幼蟒是什么颜色？', answer: '主要是黄色。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
