import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const account = 'https://animaldiversity.org/accounts/Chamaeleo_calyptratus/';
const university = 'https://ask.ifas.ufl.edu/publication/UW501';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2012.RLTS.T176306A1437838.en';

const diagram = './images/learning/veiled-chameleon/adult-head-casque.webp';
const body = './images/species/veiled-chameleon/02-body.webp';
const head = './images/species/veiled-chameleon/03-detail.webp';
const tongue = './images/species/veiled-chameleon/04-behavior.webp';
const young = './images/species/veiled-chameleon/05-life.webp';
const valley = './images/species/veiled-chameleon/06-habitat.webp';

export const learningSources = [
  { title: 'University of Florida IFAS — Florida’s Introduced Reptiles: Veiled, Oustalet’s and Panther Chameleons', url: university, kind: 'general', accessedAt: '2026-12-03' },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '高冠变色龙头上有个尖尖的冠，像戴了一顶帽子。它会抓稳树枝，等到昆虫靠近时伸出舌头。',
  illustrations: [
    {
      image: diagram,
      title: '长在头顶的高冠',
      alt: 'AI 绘制的成年雄性高冠变色龙侧面，头顶向上突出成三角形，眼睛外侧隆起，尾巴在枝条上方卷成一圈。',
      caption: '高冠从眼睛上方向后、向上凸起。图中是一只成年雄性，高冠通常比成年雌性更高。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['高冠变色龙是原产于阿拉伯半岛的一种蜥蜴。头上突出的冠给了它中文名字。它的体色会变，同一种变色龙也会有深浅不同的绿色和花纹。'],
      sources: [account, assessment],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: ['高冠变色龙的冠是头部向上突起的部分，通常成年雄性的冠更高。脚趾分成相对的两组，可以从两边握住枝条。'],
      bodyParts: [
        { name: '高冠', explanation: '头顶向上凸起的部位，幼体较低，会随身体长大。' },
        { name: '脚趾', explanation: '相对的趾从两侧抓住枝条，让它在细枝上站得稳。' },
      ],
      images: [diagram],
      sources: [account, university],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['在也门和沙特阿拉伯西南部的原生分布区，高冠变色龙可以生活在有树木和灌丛的山地或谷地。枝条给它提供攀爬的路线，枝叶也让它可以躲起来。'],
      images: [valley],
      sources: [account, assessment],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['高冠变色龙主要吃昆虫。它会停在树枝上等机会，在昆虫进入舌头够得着的范围时，迅速伸舌，把黏在舌端的昆虫带回嘴里。'],
      images: [tongue],
      sources: [account],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['高冠变色龙经常独自活动。它在枝条间移动时可以用脚抓住树枝，也能用能卷曲的尾巴帮助支撑身体。'],
      images: [body],
      sources: [account, university],
    },
    {
      key: 'growth',
      title: '小高冠变色龙怎样长大',
      paragraphs: ['雌性在土里挖洞产卵，再把卵盖起来。小变色龙出壳后可以自己找食物。幼体头上也有冠，随着它长大，冠会变得更明显。'],
      images: [young],
      sources: [account],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['树木和灌丛给高冠变色龙提供藏身处，生活在枝叶间的昆虫给它提供食物。它也可能吃植物的一些部分。'],
      sources: [account],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['世界自然保护联盟在 2012 年公布的全球评估里，将高冠变色龙列为无危。评估也提到，在一些地方，新修的道路可能占用它生活的地方，高冠变色龙过马路时也可能被车撞到。'],
      sources: [assessment],
    },
  ],
  observation: {
    images: [head, young],
    prompt: '从两幅图的眼睛向上看，比较头顶高冠的轮廓。哪一幅的冠更明显？',
    note: '两幅都是 AI 生成的示意图。它们展示高冠形状的差别，个体年龄和性别需要结合其他特征判断。',
    questions: [
      { question: '高冠在身体的哪个部位？', answer: '在头顶。' },
      { question: '两幅图中，哪幅的冠向上凸起得更明显？', answer: '第一幅的大近景里，冠向上凸起得更明显。' },
      { question: '它会用哪个部位迅速捉住靠近的昆虫？', answer: '它会迅速伸出舌头。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
