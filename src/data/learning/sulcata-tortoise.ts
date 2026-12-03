import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const zoo = 'https://animals.sandiegozoo.org/animals/african-spurred-tortoise';
const taxonomy = 'https://reptile-database.reptarium.cz/Centrochelys/sulcata';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2021-1.RLTS.T163423A1006958.en';

const diagram = './images/learning/sulcata-tortoise/armored-forelegs.webp';
const dig = './images/species/sulcata-tortoise/02-observation.webp';
const grass = './images/species/sulcata-tortoise/03-observation.webp';
const cave = './images/species/sulcata-tortoise/04-observation.webp';
const legs = './images/species/sulcata-tortoise/05-observation.webp';
const young = './images/species/sulcata-tortoise/06-observation.webp';

export const learningSources = [
  { title: 'IUCN Red List — Centrochelys sulcata', url: assessment, kind: 'conservation', accessedAt: '2026-12-03' },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '苏卡达陆龟有粗壮的前腿，外侧像盖着一层大鳞片。它可以用前腿和脚爪拨动泥土。',
  illustrations: [
    {
      image: diagram,
      title: '前腿上一片片叠着的大鳞',
      alt: 'AI 绘制的成年苏卡达陆龟从斜前方看，灰褐色背甲向上拱起，两条粗前腿上覆盖着较大的浅棕色鳞片。',
      caption: '看看龟壳前方的两条腿。大鳞覆盖前腿的外侧，粗前腿和脚爪能帮它拨开松土。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['苏卡达陆龟是生活在非洲干旱地区的大型陆龟。它有沙褐色的壳、粗壮的四肢和短尾。'],
      sources: [zoo, taxonomy],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: ['粗大的前腿上覆盖着许多鳞片。前腿和脚爪可以扒松泥土，让它挖出能藏身的洞。'],
      bodyParts: [
        { name: '前腿', explanation: '粗壮的前腿可以拨动泥土，外侧有硬而大的鳞片。' },
        { name: '脚爪', explanation: '趴在地面时，脚趾前端的爪可以抓地和挖土。' },
      ],
      images: [diagram],
      sources: [zoo],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['它原生生活在撒哈拉沙漠南侧的一些干旱地带，那里有草丛、灌木和可挖掘的地面。'],
      images: [cave],
      sources: [assessment, zoo],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['苏卡达陆龟主要吃草和其他地上的植物。它会把头伸出龟壳，低头用嘴咬下够得着的草叶。'],
      images: [grass],
      sources: [zoo],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['太阳很热的时候，它可以躲在地洞里。清晨和傍晚凉快一些时，有些陆龟会到地面走动和找食物。'],
      images: [dig],
      sources: [zoo],
    },
    {
      key: 'growth',
      title: '苏卡达陆龟怎样长大',
      paragraphs: ['雌龟会在地上挖出产卵的窝，把卵放进去再盖住。小陆龟出壳时已经有龟壳和四条腿，可以在地面爬。'],
      images: [young],
      sources: [zoo],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['地上的矮草为陆龟提供食物，较好挖的土层能让它留在凉一点的地洞中。雨季植物多起来时，它也更常出来活动。'],
      sources: [zoo],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['世界自然保护联盟在 2020 年评估苏卡达陆龟，2021 年发布的名录把它列为全球濒危。野外捕捉和干旱草地的变化会影响它。'],
      sources: [assessment],
    },
  ],
  observation: {
    images: [legs, dig],
    prompt: '第一幅找靠近头的粗前腿，第二幅看看前腿和泥土的位置。',
    note: '两幅都是 AI 生成的场景示意，帮助观察前腿外形和挖土时的位置。这些画面不代表一处具体的野外洞穴。',
    questions: [
      { question: '第一幅两条前腿的外侧有什么？', answer: '有一片片比较大的鳞。' },
      { question: '挖洞时它用哪个部位拨动松土？', answer: '用前腿和前脚的爪。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
