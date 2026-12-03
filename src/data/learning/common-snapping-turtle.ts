import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const account = 'https://animaldiversity.org/accounts/Chelydra_serpentina/';
const checklist = 'https://iucn-tftsg.org/wp-content/uploads/crm.10.checklist.atlas_.v10.2025.pdf';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2025-1.RLTS.T163424A251347989.en';

const diagram = './images/learning/common-snapping-turtle/serrated-tail.webp';
const tail = './images/species/common-snapping-turtle/02-observation.webp';
const bottom = './images/species/common-snapping-turtle/03-observation.webp';
const waterline = './images/species/common-snapping-turtle/04-observation.webp';
const shore = './images/species/common-snapping-turtle/06-observation.webp';

export const learningSources = [
  { title: 'IUCN Red List — Chelydra serpentina', url: assessment, kind: 'conservation', accessedAt: '2026-12-03' },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '从鳄龟的壳往后看，会见到一条长尾巴。尾巴上方的一排突起像锯齿。',
  illustrations: [
    {
      image: diagram,
      title: '尾巴上的一排锯齿形突起',
      alt: 'AI 绘制的成年鳄龟斜侧面，宽褐色背甲后伸出一条长而弯曲的尾巴，尾巴上方有连续的低矮突起。',
      caption: '从背甲后缘往尾尖看，尾巴上方的一排尖鳞像一串小锯齿。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['鳄龟原产于北美洲，是大部分时间在水里活动的龟。它有宽背甲、小腹甲、粗长的脖子和显眼的尾巴。'],
      sources: [account, checklist],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: ['鳄龟的尾巴可以接近背甲那么长，上方有一排像锯齿的突起。腹甲是腹面硬硬的壳，相对较小，不能把四肢全部遮住。'],
      bodyParts: [
        { name: '背甲', explanation: '覆盖背部的大块硬壳。' },
        { name: '尾巴', explanation: '从背甲后方伸出。上方的一排突起在尾巴靠近身体的部分较容易看见。' },
      ],
      images: [diagram],
      sources: [account],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['鳄龟原生分布在加拿大和美国的部分地区。池塘、湖泊、河流和沼泽都可以是它的家。它常出现在有软泥和水生植物的水域。'],
      images: [bottom],
      sources: [account, checklist],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['它会在水底找可吃的东西，也会把自己藏在泥里，等小动物靠近。鱼、蛙、许多水生小动物和水草都在它的食物范围内。'],
      sources: [account],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['鳄龟在水里可以游动，也能用脚撑着水底走。它用肺呼吸，有时只需伸长脖子，让鼻孔露出水面换气。'],
      images: [waterline],
      sources: [account, assessment],
    },
    {
      key: 'growth',
      title: '小鳄龟怎样长大',
      paragraphs: ['雌鳄龟会到陆地上找松软的地方，挖坑产卵，然后回到水里。小鳄龟出壳后要自己活动和找食物。'],
      images: [shore],
      sources: [account],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['鳄龟会吃水里的植物和动物，也会吃已经死亡的动物。浣熊等动物可以找到它在陆地上的巢，并吃掉龟卵。'],
      sources: [account],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['世界自然保护联盟在 2023 年评估鳄龟，2025 年发布的名录把它列为全球无危。去找新水域或陆地产卵地的鳄龟，有时会遇到车来车往的道路。'],
      sources: [assessment, account],
    },
  ],
  observation: {
    images: [tail, waterline],
    prompt: '在第一幅图从壳的后面找到尾尖，再在第二幅图找伸到水面上的鼻子。',
    note: '两幅都是 AI 生成的科学场景示意。图里的姿势用来观察身体部位的位置。',
    questions: [
      { question: '第一幅图里，小锯齿长在尾巴的哪一侧？', answer: '在尾巴的上方。' },
      { question: '第二幅图里，鳄龟的大部分身体在哪里？', answer: '大部分身体在水里。' },
      { question: '它把鼻孔露出水面可以做什么？', answer: '它可以吸进空气来换气。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
