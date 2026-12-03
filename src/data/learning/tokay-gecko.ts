import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const zoo = 'https://nationalzoo.si.edu/animals/tokay-gecko';
const taxonomy = 'https://reptile-database.reptarium.cz/Gekko/gecko';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2019-1.RLTS.T195309A2378260.en';

const diagram = './images/learning/tokay-gecko/broad-toe-pads.webp';
const foot = './images/species/tokay-gecko/02-observation.webp';
const tree = './images/species/tokay-gecko/03-observation.webp';
const head = './images/species/tokay-gecko/04-observation.webp';
const dusk = './images/species/tokay-gecko/05-observation.webp';
const crevice = './images/species/tokay-gecko/06-observation.webp';

export const learningSources = [
  { title: 'IUCN Red List — Gekko gecko', url: assessment, kind: 'conservation', accessedAt: '2026-12-03' },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '蛤蚧能沿着树干爬。看看它张开的脚趾，每个宽宽的趾垫都能帮它贴住表面。',
  illustrations: [
    {
      image: diagram,
      title: '贴着树皮的宽趾垫',
      alt: 'AI 绘制的红斑型蛤蚧背面，蓝灰色身体布有橙红斑，脚趾张开，趾端宽扁，贴在一段树皮上。',
      caption: '从上方能看见张开的脚趾和宽趾垫。帮助它抓牢表面的细小结构长在趾垫底面。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['蛤蚧也叫大壁虎，是一种体形较大的壁虎。它常有蓝灰色的皮肤，上面带橙红斑。在一些旧资料里，与它相似的另一种壁虎也曾被归在这个名字下。'],
      sources: [zoo, taxonomy],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: ['蛤蚧的趾端展开，形成宽宽的趾垫。趾垫底面有许多很小的毛状结构，可以帮助脚贴住物体，使它能够沿着树干或墙面攀爬。'],
      bodyParts: [
        { name: '趾垫', explanation: '形成在宽宽的趾端，下面有肉眼难以分辨的细小结构。' },
        { name: '眼睛', explanation: '眼睛较大，光线强时瞳孔会缩窄，像一条竖线。' },
      ],
      images: [diagram],
      sources: [zoo],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['蛤蚧生活在亚洲的热带和亚热带地区。在一些地方，它会在树林里的树干、树洞和岩石缝隙活动，也能出现在建筑物附近。'],
      images: [tree],
      sources: [zoo, assessment],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['蛤蚧多在夜间找食物。它会停在一个地方，等昆虫等小动物靠近，就冲过去捉住。'],
      images: [dusk],
      sources: [zoo],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['白天，蛤蚧常躲在有遮挡的缝隙。天黑后，它会出来活动，有时能听到雄性响亮的叫声。'],
      images: [crevice],
      sources: [zoo],
    },
    {
      key: 'growth',
      title: '小蛤蚧怎样长大',
      paragraphs: ['蛤蚧产下的卵有硬壳，常常黏在坚硬的表面上。小壁虎在卵里发育，长成后破壳出来。'],
      sources: [zoo],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['昆虫和其他小动物给蛤蚧提供食物。树木也给它提供住处，例如凹凸的树皮适合攀爬，树洞可以用来躲藏。'],
      sources: [zoo, assessment],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['世界自然保护联盟在 2017 年作出评估，2019 年发布的名录把蛤蚧列为全球无危。一些地方的个体仍会受到捕捉和贸易的影响。'],
      sources: [assessment],
    },
  ],
  observation: {
    images: [foot, head],
    prompt: '在第一幅里找张开的脚趾，在第二幅沿着眼睛周围找橙红色的斑点。',
    note: '两幅都是 AI 生成的示意图。可以用它们观察趾尖和斑点的样子，姿势、斑点数量及分布会因个体而异。',
    questions: [
      { question: '第一幅图中，贴着树皮的趾尖是什么形状？', answer: '趾尖向两边展开，形成宽宽的趾垫。' },
      { question: '第二幅头部近景里，橙红斑点周围是什么底色？', answer: '是蓝灰色。' },
      { question: '脚贴在树皮上时，趾垫哪一面接触树皮？', answer: '趾垫的底面。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
