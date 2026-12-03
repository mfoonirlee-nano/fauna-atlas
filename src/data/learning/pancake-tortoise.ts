import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const zoo = 'https://nationalzoo.si.edu/animals/african-pancake-tortoise';
const belfast = 'https://www.belfastcity.gov.uk/zoo/our-animals/reptiles/pancake-tortoise';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2019-1.RLTS.T12696A508210.en';

const diagram = './images/learning/pancake-tortoise/flat-shell-and-rock-crevice.webp';
const shell = './images/species/pancake-tortoise/02-observation.webp';
const crevice = './images/species/pancake-tortoise/03-observation.webp';
const food = './images/species/pancake-tortoise/04-observation.webp';
const rock = './images/species/pancake-tortoise/06-observation.webp';

export const learningSources = [
  { title: 'IUCN Red List — Malacochersus tornieri', url: assessment, kind: 'conservation', accessedAt: '2026-12-03' },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '饼干龟的背甲很扁，侧面看像一块厚饼干。这样的壳让它能利用低矮的岩缝。',
  illustrations: [
    {
      image: diagram,
      title: '扁背甲和矮岩缝',
      alt: 'AI 绘制的饼干龟的侧面，棕褐色背甲低而扁，龟头朝向两层岩石间一条黑色的水平窄缝。',
      caption: '背甲贴近地面，岩石间只留一条低低的缝。扁背甲能帮助饼干龟利用这样的岩缝。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['饼干龟是一种住在非洲岩地的小型陆龟，最容易辨认的特征是低低的背甲。它的壳有深浅不一的褐色花纹。'],
      sources: [zoo, belfast],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: ['从侧面看，饼干龟的背甲很扁，也比许多其他陆龟的背甲更薄。这样的形状能让它钻进两块岩石间的矮缝。'],
      bodyParts: [
        { name: '背甲', explanation: '很扁，表面有深浅不同的褐色纹路。' },
        { name: '脚', explanation: '脚趾有爪，攀上岩面时可以勾住粗糙的地方。' },
      ],
      images: [diagram],
      sources: [zoo, belfast],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['饼干龟生活在非洲东部的干燥岩丘和稀树草原。岩块之间的缝隙给它提供能避开阳光和危险的住处。'],
      images: [crevice],
      sources: [assessment, zoo],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['它主要吃地上的野草、叶子和其他低矮植物。饼干龟也能通过吃植物获得一部分需要的水。'],
      images: [food],
      sources: [zoo, belfast],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['饼干龟可以在岩缝附近活动。遇到危险时，它会尽快爬进窄缝，等外面安静下来再出来。'],
      images: [rock],
      sources: [zoo, belfast],
    },
    {
      key: 'growth',
      title: '饼干龟怎样长大',
      paragraphs: ['雌龟可以把卵产在松软的土里，也可能利用岩缝，一次通常产一枚卵。幼龟在卵里发育几个月后出壳。'],
      sources: [zoo],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['岩石间的草和植物给饼干龟提供食物，岩缝给它提供住处。壳上的褐色纹路在岩地间也比较不显眼。'],
      sources: [zoo],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['世界自然保护联盟在 2018 年评估饼干龟，2019 年发布的名录把它列为全球极危。野外捕捉和岩地附近的栖息地变化都会影响它。'],
      sources: [assessment],
    },
  ],
  observation: {
    images: [shell, crevice],
    prompt: '在第一幅图沿着壳的侧边找最高处，再看第二幅岩石之间的细窄开口。',
    note: '两幅都是 AI 生成的场景示意，画面用来比较背甲和岩缝的轮廓，大小和缝隙宽度仅供示意。',
    questions: [
      { question: '背甲从侧面看很高还是较扁？', answer: '它的背甲较扁。' },
      { question: '第二幅图中，什么地方能给这样的龟藏身？', answer: '两块大岩石之间低低的开口。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
