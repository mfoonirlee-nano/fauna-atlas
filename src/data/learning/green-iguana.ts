import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const account = 'https://animaldiversity.org/accounts/Iguana_iguana/';
const taxonomy = 'https://reptile-database.reptarium.cz/Iguana/iguana';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2022-2.RLTS.T174481A218317281.en';

const diagram = './images/learning/green-iguana/dewlap-and-cheek-scale.webp';
const head = './images/species/green-iguana/03-detail.webp';
const leaves = './images/species/green-iguana/04-behavior.webp';
const branch = './images/species/green-iguana/05-life.webp';
const river = './images/species/green-iguana/06-habitat.webp';

export const learningSources = [
  { title: 'IUCN Red List — Iguana iguana', url: assessment, kind: 'conservation', accessedAt: '2026-12-03' },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '绿鬣蜥的脖子下方垂着一片皮，背上还有一排尖尖的鳞。它会在树上晒太阳、找叶子吃，也游得很好。',
  illustrations: [
    {
      image: diagram,
      title: '喉下的皮褶和脸颊的大鳞片',
      alt: 'AI 绘制的绿鬣蜥头颈侧面，颈下有三角形的皮褶，耳孔下方有一片大的圆鳞，颈背上竖着一排尖鳞。',
      caption: '颈下垂着的皮褶叫喉扇。脸颊的大圆鳞在耳孔下方，耳孔较小，可以沿着眼睛往后找。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['绿鬣蜥是一种善于爬树的蜥蜴，长尾巴和背上的一排尖鳞很好认。幼体常显得鲜绿，长大后有些个体的颜色会偏灰或偏褐。'],
      sources: [account, taxonomy],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: ['绿鬣蜥的喉扇可以张开，用来向其他绿鬣蜥展示。成年雄性的喉扇通常较大。它的耳孔后下方有一片大圆鳞，两者可以从侧面分辨。'],
      bodyParts: [
        { name: '喉扇', explanation: '脖子下面可以张开的皮褶。' },
        { name: '颊部大鳞片', explanation: '耳孔下方的一片大而圆的鳞。' },
      ],
      images: [diagram],
      sources: [account],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['绿鬣蜥原来生活在美洲热带地区的部分地方。它常待在河边或有水的树林里，高处的枝叶给它提供食物和晒太阳的地方。'],
      images: [river],
      sources: [account, assessment],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['绿鬣蜥主要吃植物。叶子是常见的食物，它也能吃花和果实。它可以沿着枝条爬向够得着的叶子，用嘴把叶子咬下来。'],
      images: [leaves],
      sources: [account],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['绿鬣蜥白天会在树上晒太阳来暖和身体。身体太热时，它可以移动到阴凉处。遇到危险时，在河边枝条上的绿鬣蜥有时会跳入水中游走。'],
      images: [branch],
      sources: [account],
    },
    {
      key: 'growth',
      title: '小绿鬣蜥怎样长大',
      paragraphs: ['雌性会在地上挖出洞穴，把卵产在里面。卵留在洞里发育，幼蜥出壳后要自己找地方躲藏和找食物。'],
      sources: [account],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['一棵树可以给绿鬣蜥提供叶子、休息的枝条和遮阴。幼年绿鬣蜥也可能成为鹰等鸟类的食物。'],
      sources: [account],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['世界自然保护联盟在 2022 年发布的修订条目中，将绿鬣蜥列为全球无危。评估提到，部分地区仍存在人们捕捉它们作食物等压力。'],
      sources: [assessment],
    },
  ],
  observation: {
    images: [head, leaves],
    prompt: '第一幅看侧脸，第二幅看嘴边。找找哪块皮从脖子下面垂下来，哪一样东西是它的食物。',
    note: '两幅都是 AI 生成的示意图。可以用来看喉扇的位置和植物食物，画中的个体姿势只是一个例子。',
    questions: [
      { question: '喉扇在眼睛后面，还是在脖子下面？', answer: '喉扇在脖子下面。' },
      { question: '绿鬣蜥的耳孔附近还有哪一种外部特征？', answer: '耳孔下方有一片大而圆的鳞。' },
      { question: '第二幅图里，嘴边是什么？', answer: '它嘴边是一片绿叶。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
