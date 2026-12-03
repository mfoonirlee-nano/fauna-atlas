import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const zoo = 'https://nationalzoo.si.edu/animals/aldabra-tortoise';
const taxonomy = 'https://reptile-database.reptarium.cz/Aldabrachelys/gigantea';
const assessment = 'https://doi.org/10.2305/IUCN.UK.1996.RLTS.T9010A12949962.en';

const diagram = './images/learning/aldabra-giant-tortoise/domed-shell-and-stout-legs.webp';
const shell = './images/species/aldabra-giant-tortoise/03-observation.webp';
const grass = './images/species/aldabra-giant-tortoise/04-observation.webp';
const walking = './images/species/aldabra-giant-tortoise/05-observation.webp';
const shade = './images/species/aldabra-giant-tortoise/06-observation.webp';

export const learningSources = [
  { title: 'IUCN Red List — Aldabrachelys gigantea', url: assessment, kind: 'conservation', accessedAt: '2026-12-03' },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '亚达伯拉象龟的背甲高高拱起。它可以伸长脖子，在岛上慢慢找草和叶子吃。',
  illustrations: [
    {
      image: diagram,
      title: '高高的背甲和支撑身体的腿',
      alt: 'AI 绘制的成年亚达伯拉象龟的侧面，深灰褐色背甲向上拱起，粗壮的前腿和后腿撑在地上。',
      caption: '背甲很高，像一个圆拱。看看前脚怎样撑在地上，再找找从壳前面伸出来的长脖子。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['亚达伯拉象龟是现生体形最大的陆龟之一。它原生于印度洋塞舌尔的亚达伯拉环礁。'],
      sources: [zoo, taxonomy],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: ['高拱的背甲覆盖身体，四条粗壮的腿撑住身体和龟壳。它还能把长脖子伸出背甲前方，去够地上的草或低处的枝叶。'],
      bodyParts: [
        { name: '背甲', explanation: '从上方盖住身体，侧面看像圆拱。' },
        { name: '腿脚', explanation: '粗壮的腿和宽大的脚撑住沉重的身体。' },
      ],
      images: [diagram],
      sources: [zoo],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['亚达伯拉环礁是由珊瑚礁形成的岛群。象龟能在岛上的草地、灌丛和海边沙丘活动，大片草地给许多个体提供食物。'],
      images: [walking],
      sources: [zoo, assessment],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['亚达伯拉象龟主要吃草、叶子和嫩枝。它可以低头啃食草地上的植物，也能抬高脖子去够灌木上的叶子。'],
      images: [grass],
      sources: [zoo],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['凉快时，它会走动和取食。天热时，它常在树阴下歇息，有时也会到浅泥水里。'],
      images: [shade],
      sources: [zoo],
    },
    {
      key: 'growth',
      title: '亚达伯拉象龟怎样长大',
      paragraphs: ['雌龟把卵埋在地里。小龟从卵中孵出后，能自己爬动寻找食物。大型陆龟也要从小小的幼体开始生长。'],
      sources: [zoo],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['象龟在草地上取食，也能吃到灌木叶。它会把一些植物的种子吞下，种子随着排泄物落到其他地方。'],
      sources: [zoo],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['世界自然保护联盟在 1996 年发布的全球评估中将亚达伯拉象龟列为易危。红色名录已标记这份评估需要更新，它的主要野生分布区集中在岛屿上。'],
      sources: [assessment, zoo],
    },
  ],
  observation: {
    images: [shell, grass],
    prompt: '在第一幅图找高高的龟壳和粗壮的腿，再看看第二幅图里龟嘴朝向什么。',
    note: '两幅都是 AI 生成的场景示意，可以比较壳的轮廓和取食时的姿势。画面没有可用来量体形的比例尺。',
    questions: [
      { question: '第一幅图里面，龟壳的最高处在哪里？', answer: '在背面的上方，弧形壳面在那里拱得最高。' },
      { question: '第二幅图的龟靠什么部位够到低矮的草？', answer: '它伸长脖子，把头低到离草很近的位置。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
