import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const taxonomy = 'https://amphibiansoftheworld.amnh.org/Amphibia/Anura/Centrolenidae/Hyalinobatrachinae/Hyalinobatrachium/Hyalinobatrachium-fleischmanni';
const revision = 'https://www.joetownsendlab.org/uploads/2/0/1/8/20180767/2020_mendozaetal_fleischmanni-revision_final.pdf';
const diet = 'https://animaldiversity.org/accounts/Hyalinobatrachium_fleischmanni/';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2020-1.RLTS.T55014A3021859.en';

const diagram = './images/learning/fleischmanns-glass-frog/translucent-belly-edges.webp';
const belly = './images/species/fleischmanns-glass-frog/02-observation.webp';
const toes = './images/species/fleischmanns-glass-frog/04-observation.webp';
const eggs = './images/species/fleischmanns-glass-frog/05-observation.webp';
const stream = './images/species/fleischmanns-glass-frog/06-observation.webp';

export const learningSources = [
  { title: 'IUCN Red List — Hyalinobatrachium fleischmanni', url: assessment, kind: 'conservation', accessedAt: '2026-12-03' },
  { title: 'Animal Diversity Web — Hyalinobatrachium fleischmanni, feeding evidence', url: diet, kind: 'general', accessedAt: '2026-12-03' },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '弗氏玻璃蛙喜欢待在溪流边的叶子上。从下面观察，浅浅的肚皮边缘能透过一些光。',
  illustrations: [
    {
      image: diagram,
      title: '淡色、半透明的腹面',
      alt: 'AI 绘制的弗氏玻璃蛙趴在叶片边缘下方，露出淡绿半透明的肚皮边缘和浅白色腹面中央，细长的脚趾贴着叶子。',
      caption: '这幅从下面看。腹面的皮肤可以透光，有些组织覆着浅白色的层，所以中央仍显浅白色。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['弗氏玻璃蛙是一种中美洲的小蛙，背部常是淡绿带浅黄小点，腹面肤色较浅。'],
      sources: [taxonomy, revision],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: ['弗氏玻璃蛙的腹面皮肤有透明的部分，体内一些组织的表面看起来偏白。从下面看，可以同时辨认较透光的边缘和较白的区域。'],
      bodyParts: [
        { name: '腹面皮肤', explanation: '能透光，有些内部组织的表面显浅白色。' },
        { name: '趾垫', explanation: '脚趾末端的小圆垫能帮它贴着叶面。' },
      ],
      images: [diagram],
      sources: [revision],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['按目前的分类资料，弗氏玻璃蛙分布在从洪都拉斯东部和尼加拉瓜到哥斯达黎加的部分地区，常在有叶丛覆盖的溪流边生活。'],
      images: [stream],
      sources: [taxonomy, revision],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['野外专门观察这种蛙日常吃什么的资料较少。相关小蛙会吃昆虫、蜘蛛等小动物，这给科学家继续观察弗氏玻璃蛙的食物提供了线索。'],
      sources: [diet],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['黄昏到夜间，雄蛙可以在小溪上方的叶片底面鸣叫。它的趾端能贴住叶子，身体可以停在叶子下面。'],
      images: [toes],
      sources: [revision],
    },
    {
      key: 'growth',
      title: '弗氏玻璃蛙怎样长大',
      paragraphs: ['雌蛙会把卵产在溪流上方的叶片底面。蝌蚪孵出后会落到下方的水里继续长大。'],
      images: [eggs],
      sources: [revision],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['溪流上方的枝叶给成蛙提供停留和产卵的位置，下面的水则给蝌蚪提供生活空间。小溪两旁留下叶丛，这两个环境就能连在一起。'],
      sources: [revision],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['世界自然保护联盟在 2019 年评估，2020 年发布的名录把当时较宽范围的弗氏玻璃蛙列为全球无危。后来的研究把部分旧记录分到了其他物种，目前所说的弗氏玻璃蛙分布范围更小。'],
      sources: [assessment, revision, taxonomy],
    },
  ],
  observation: {
    images: [belly, eggs],
    prompt: '看第一幅叶片下的小蛙，再找第二幅叶片底面的卵团和下方的水。',
    note: '两幅都是 AI 生成的场景示意。腹面的透明程度、卵团的大小和卵的数量只代表示意画面。',
    questions: [
      { question: '第一幅图是从蛙的背面还是腹面看？', answer: '从腹面看，能见到浅色肚皮。' },
      { question: '第二幅图里卵在哪儿，蝌蚪孵出后可以落到哪里？', answer: '卵在水面上方的叶片底面，蝌蚪可以落入下面的溪水。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
