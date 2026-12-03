import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const zoo = 'https://animals.sandiegozoo.org/animals/leopard-gecko';
const account = 'https://animaldiversity.org/accounts/Eublepharis_macularius/';
const taxonomy = 'https://reptile-database.reptarium.cz/Eublepharis/macularius';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2021-3.RLTS.T164745A1072324.en';

const diagram = './images/learning/leopard-gecko/movable-eyelids.webp';
const tail = './images/species/leopard-gecko/02-observation.webp';
const rock = './images/species/leopard-gecko/03-observation.webp';
const dusk = './images/species/leopard-gecko/04-observation.webp';
const juvenile = './images/species/leopard-gecko/06-observation.webp';

export const learningSources = [
  { title: 'IUCN Red List — Eublepharis macularius', url: assessment, kind: 'conservation', accessedAt: '2026-12-03' },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '成年豹纹守宫的背上常点着深色斑，眼睛还有能闭合的眼睑。幼体的条纹看起来不太一样。',
  illustrations: [
    {
      image: diagram,
      title: '眼睛边缘的上下眼睑',
      alt: 'AI 绘制的豹纹守宫头部侧面，淡黄色皮肤有深色小斑，眼睛周围可见上、下眼睑的边缘。',
      caption: '眼睛上方和下方都能找到眼睑。豹纹守宫可以合拢眼睑闭上眼睛。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['豹纹守宫是一种住在干燥地区的蜥蜴，名字来自许多成体身上小而不规则的深色斑点。'],
      sources: [zoo, taxonomy],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: ['豹纹守宫的上下眼睑能闭合，尾巴通常较粗，趾端长着小爪。它在地面和岩石间活动时，会用脚趾抓住能抓牢的地方。'],
      bodyParts: [
        { name: '眼睑', explanation: '可以活动，合起来时把眼睛遮住。' },
        { name: '趾尖', explanation: '每个趾尖有小爪，能帮助它抓住粗糙的地面。' },
      ],
      images: [diagram],
      sources: [zoo],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['在亚洲西南部到南亚西北部的部分地区，它原生生活在干旱和半干旱地带，常见于多石的地面和有缝隙的岩块附近。'],
      images: [rock],
      sources: [assessment, zoo],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['豹纹守宫能捕捉蟋蟀、蝗虫和一些小昆虫的幼虫。它常在光线较暗的清晨或黄昏出来找食物。'],
      images: [dusk],
      sources: [zoo, account],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['白天气温高的时候，豹纹守宫可以躲进岩缝、洞穴或荫凉处歇息。等外面凉快一些，它会重新出来活动。'],
      sources: [zoo, account],
    },
    {
      key: 'growth',
      title: '豹纹守宫怎样长大',
      paragraphs: ['雌守宫会将卵藏在较松软的地面。刚孵出来的幼体常有明显的深浅相间的宽带，随着成长，许多个体的宽带会逐渐变成斑点。'],
      images: [juvenile],
      sources: [zoo, account],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['干燥地面上的昆虫给它提供食物。蛇和狐狸等动物也会捕捉它，浅褐色的皮肤与地面的颜色接近时，可以让它较难被发现。'],
      sources: [zoo],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['世界自然保护联盟在 2019 年评估豹纹守宫，2021 年发布的名录把它列为全球无危。石缝和隐蔽的地面给野生个体提供了休息和避暑的位置。'],
      sources: [assessment, zoo],
    },
  ],
  observation: {
    images: [tail, juvenile],
    prompt: '比较第一幅的成体和第二幅的幼体。看背和尾巴上的深色区域，是小斑点还是一条条宽带？',
    note: '两幅都是 AI 生成的示意图。图里的条带和斑点用于比较成长阶段，具体花纹会随个体而变。',
    questions: [
      { question: '第一幅图的成年守宫主要有什么花纹？', answer: '浅黄到浅褐色身体上带着许多深色小斑点。' },
      { question: '第二幅幼体背上的深色花纹更像什么？', answer: '更像横越背部的一条条宽带。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
