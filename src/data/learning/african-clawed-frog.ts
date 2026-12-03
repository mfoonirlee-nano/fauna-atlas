import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const zoo = 'https://nationalzoo.si.edu/animals/african-clawed-frog';
const taxonomy = 'https://amphibiansoftheworld.amnh.org/Amphibia/Anura/Pipidae/Dactylethrinae/Xenopus/Xenopus-laevis';
const ecology = 'https://animaldiversity.org/accounts/Xenopus_laevis/';
const status = 'https://animaldiversity.org/accounts/Xenopus_laevis/#conservation_status';

const anatomy = './images/learning/african-clawed-frog/flattened-head-and-eyes.webp';
const webbing = './images/species/african-clawed-frog/02-observation.webp';
const surface = './images/species/african-clawed-frog/04-observation.webp';
const habitat = './images/species/african-clawed-frog/05-observation.webp';
const head = './images/species/african-clawed-frog/06-observation.webp';

export const learningSources = [
  {
    title: 'Smithsonian’s National Zoo — African Clawed Frog',
    url: zoo,
    kind: 'general',
    accessedAt: '2026-12-03',
  },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '非洲爪蟾是一种多半待在水里的蛙。它的后脚像宽桨，头扁扁的，小眼睛靠近头顶。',
  illustrations: [
    {
      image: anatomy,
      title: '扁扁的头和位置靠上的眼睛',
      alt: 'AI 绘制的灰褐色非洲爪蟾头部与身体前段，宽扁的头上方可见左右两只小眼睛。',
      caption: '从斜上方看，眼睛长在扁头的上部。爪蟾留在水里或靠近水底时，小眼睛可以朝上看。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['非洲爪蟾是两栖动物，身体扁宽，头较小。背上的斑纹常是灰褐色或灰绿色。它名字里的“爪”指后脚内侧三趾的硬尖。'],
      sources: [zoo, ecology],
    },
    {
      key: 'body',
      title: '看看它的身体',
      lead: '在头部近景中先找小眼睛，再看宽而扁的头。',
      paragraphs: ['两只小眼睛靠近头顶。爪蟾蜷在池底时，体色常接近周围的泥石。它还有一双宽大的后脚，展开时能推水。'],
      bodyParts: [
        { name: '头上的小眼睛', explanation: '靠近头顶，可以朝上看水中和水面的动静。' },
        { name: '带蹼的后脚', explanation: '有蹼的脚趾张开时像一对小桨。' },
        { name: '较小的前脚', explanation: '指间没有蹼，能把靠近嘴边的食物推入口中。' },
      ],
      images: [anatomy],
      sources: [zoo, ecology],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['非洲爪蟾原生于非洲南部，多在池塘、积水洼地或慢流的河沟里生活。在原生地以外，有些水域也出现了由人带去后留下的种群。'],
      images: [habitat],
      sources: [taxonomy, zoo, ecology],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['成蛙会吃水生昆虫、蠕虫和小甲壳动物等。它能感到水里的细微变化，用吸入的水流把小食物带到嘴里，也可以伸出前脚把食物推近。'],
      sources: [zoo, ecology],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['它大部分时间在水里，会停在池底，也能用后腿蹬水游开。它有肺，要到水面换气。图中的一只爪蟾正把头抬向水面。'],
      images: [surface],
      sources: [zoo, ecology],
    },
    {
      key: 'growth',
      title: '小非洲爪蟾怎样长大',
      paragraphs: ['雌蛙会在水里产卵。卵外的胶质可以让它附在水下的植物或石头上。蝌蚪孵出后，在水中滤取细小的食物。它们逐渐长腿，尾巴缩短，变成体形扁宽的小蛙。'],
      sources: [zoo, ecology],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['水里的小动物给爪蟾提供食物，涉水觅食的鸟也可能捕捉它。在它原本不生活的地方，引入的爪蟾有时会吃当地的小鱼、蝌蚪和无脊椎动物。'],
      sources: [zoo, ecology, taxonomy],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['目前资料列出的全球保护等级是无危。原生地的池塘和淡水环境仍需要保护。在原生范围之外，也应把饲养的爪蟾留在照料它的地方，避免让它进入河流和池塘。'],
      sources: [status, zoo, taxonomy],
    },
  ],
  observation: {
    images: [head, webbing],
    prompt: '先在近景图里找眼睛，再在另一幅图上比较张开了蹼的后脚和较小的前脚。',
    note: '两幅图是 AI 生成的场景示意，展示头部与脚的不同形状。脚趾重叠时，图里不容易数清小爪。',
    questions: [
      { question: '小眼睛长在嘴边还是靠近头顶？', answer: '它们靠近头顶，可以从池底朝上方看。' },
      { question: '哪一对脚像张开的小桨？', answer: '后脚宽大，脚趾之间连着蹼，蹬开时能推水。' },
      { question: '它为什么还要游到水面？', answer: '它需要用肺呼吸，可以到水面吸空气。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
