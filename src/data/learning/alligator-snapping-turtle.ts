import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const wildlife = 'https://www.fws.gov/species/alligator-snapping-turtle-macrochelys-temminckii';
const checklist = 'https://iucn-tftsg.org/wp-content/uploads/crm.10.checklist.atlas_.v10.2025.pdf';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2025-1.RLTS.T232775771A507158.en';

const diagram = './images/learning/alligator-snapping-turtle/three-carapace-ridges.webp';
const shell = './images/species/alligator-snapping-turtle/02-observation.webp';
const openMouth = './images/species/alligator-snapping-turtle/03-observation.webp';
const log = './images/species/alligator-snapping-turtle/04-observation.webp';
const young = './images/species/alligator-snapping-turtle/06-observation.webp';

export const learningSources = [
  { title: 'IUCN Red List — Macrochelys temminckii', url: assessment, kind: 'conservation', accessedAt: '2026-12-03' },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '大鳄龟的背甲上，两侧和中间各有一道凸起的棱。它常静静待在水底。',
  illustrations: [
    {
      image: diagram,
      title: '背甲上的三道棱',
      alt: 'AI 绘制的大鳄龟俯视图，褐色背甲上方有从靠近头部朝尾端延伸的三列隆起。',
      caption: '沿背甲从头朝尾巴看，中间有一列凸起，两边各有一列。三列一起形成三道棱。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['大鳄龟是北美的一种大型淡水龟。它有大脑袋、粗糙的背甲，眼睛附近还长着一些小小的皮肤突起。'],
      sources: [wildlife, checklist],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: ['大鳄龟的背甲上有三道从前向后延伸的凸棱。这些棱由背甲上一片片隆起的甲片排成。它还有一条长尾巴，从背甲后缘下方伸出。'],
      bodyParts: [
        { name: '背甲凸棱', explanation: '宽背甲上的三道隆起，分别在中央和左右两侧。' },
        { name: '脚蹼', explanation: '脚趾之间有相连的薄皮，叫作蹼。' },
      ],
      images: [diagram],
      sources: [wildlife],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['大鳄龟生活在美国中部和东南部的一些淡水水系。河流、河湾和相连的湿地都能给它提供生活空间，水下的沉木也可以让它藏身。'],
      images: [log],
      sources: [wildlife, assessment],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['大鳄龟有时会停在水底张开嘴，摆动舌面上像小虫的一小块突起。鱼游过来看时，大鳄龟可以趁机捉住它。它也会吃螯虾等水里的动物。'],
      images: [openMouth],
      sources: [wildlife],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['大鳄龟的大部分时间在水中度过。它可以静静伏在水底，深色的背甲在浑水和沉木旁不容易被看见。'],
      sources: [wildlife, assessment],
    },
    {
      key: 'growth',
      title: '幼龟怎样长大',
      paragraphs: ['雌龟会到岸上产卵。小龟早期可以在有遮挡的浅水里活动，背甲上也能看到凸棱。大鳄龟要长很多年才能繁殖。'],
      images: [young],
      sources: [wildlife, assessment],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['鱼、螯虾和贝类都能给大鳄龟提供食物。在岸上，龟卵和刚出壳的小龟可能会被浣熊等动物吃掉。'],
      sources: [wildlife],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['世界自然保护联盟在 2023 年评估大鳄龟，2025 年发布的名录把它列为全球濒危。捕捉、误伤于渔具和水域环境变化，都给它带来压力。'],
      sources: [assessment, wildlife],
    },
  ],
  observation: {
    images: [shell, young],
    prompt: '在两幅图里找到头，再沿着背甲朝尾巴看。找一找中央的一道棱和两侧的棱。',
    note: '两幅都是 AI 生成的科学场景示意，用来比较成年龟和幼龟的背甲。画面里的大小没有共同的比例尺。',
    questions: [
      { question: '背甲凸棱从哪一端朝哪一端排列？', answer: '从靠近头的前端朝尾巴方向延伸。' },
      { question: '第一幅图里的凸棱有几道？', answer: '有三道，中央一道，两侧各一道。' },
      { question: '第二幅小大鳄龟的背甲是不是也能看到凸起？', answer: '能看到，小龟的背甲也有凸起。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
