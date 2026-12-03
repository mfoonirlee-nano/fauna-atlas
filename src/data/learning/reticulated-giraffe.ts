import type { SpeciesLearningProfile } from '../../types/species.js';

const gcf = 'https://giraffeconservation.org/giraffe-species/reticulated-giraffe/';
const taxonomy = 'https://iucn.org/press-release/202508/four-giraffe-species-officially-recognised-major-conservation-reclassification';
const tongue = 'https://giraffeconservation.org/facts-about-giraffe/how-long-is-a-giraffes-tongue-what-color-is-it/';
const assessment = 'https://www.iucnredlist.org/species/88420717/88420720';
const zoo = 'https://denverzoo.org/animals/reticulated-giraffe/';
const diagram = './images/learning/reticulated-giraffe/angular-coat-patches.webp';
const coat = './images/species/reticulated-giraffe/04-pattern.webp';
const feeding = './images/species/reticulated-giraffe/03-tongue.webp';

export const learningProfile = {
  version: 1,
  introduction: '一根根浅色细线，把网纹长颈鹿身上的深色斑块隔开。它站在地上就能够到树梢的嫩叶。',
  sections: [
    { key: 'identity', title: '认识网纹长颈鹿', paragraphs: [
      '它是生活在非洲东部的长颈鹿，学名是 Giraffa reticulata。“网纹”说的是深色斑块间的浅色线条。IUCN 的长颈鹿专家组在 2025 年认可四种长颈鹿，网纹长颈鹿是其中一种。',
    ], sources: [gcf, taxonomy] },
    { key: 'body', title: '浅色线条把斑块分开', paragraphs: [
      '顺着颈部的浅线看，能找到大小和形状各异的红褐色斑块。斑块常带角，到了脸颊附近会变小。头顶还伸出两根包着皮毛的短突起。',
    ], images: [diagram], sources: [gcf, zoo] },
    { key: 'habitat', title: '哪些地方有树叶可吃', paragraphs: [
      '它主要分布在肯尼亚北部，也见于埃塞俄比亚南部和索马里部分地区。稀树草原和干一些的疏林都有它能吃的树叶。地面上常有大片草地，树和灌木之间留着空隙。',
    ], images: ['./images/species/reticulated-giraffe/06-habitat.webp'], sources: [gcf, assessment] },
    { key: 'foraging', title: '长舌怎样够到嫩叶', paragraphs: [
      '它把吻部伸到枝条旁，舌头能绕过小枝，卷住叶子再拉向嘴里。脖子让它够到高处，舌头帮它从枝条间挑叶。它也吃一些嫩枝和果实。',
    ], images: [feeding], sources: [tongue, zoo] },
    { key: 'dailyLife', title: '同行的伙伴会变化', paragraphs: [
      '几只长颈鹿有时会一道走动或进食。它们可以从一群走进另一群，伙伴和群的大小会变。进食时，各自选择不同的树枝，有时也会相隔一段距离。',
    ], sources: [zoo] },
    { key: 'growth', title: '小长颈鹿出生后的第一件事', paragraphs: [
      '母鹿一胎通常生一只幼仔。小鹿出生后不久会试着撑起身体、站起来，接着到母亲身旁喝奶。再长大一些，它会开始尝试树叶。',
    ], sources: [zoo] },
    { key: 'ecology', title: '同一棵树有好几层食物', paragraphs: [
      '长颈鹿常从较高的枝条取食。矮小的食草动物能吃到低枝或地面的植物。同一处有高树、矮灌木和草地，就能给许多动物提供食物。',
    ], sources: [zoo, gcf] },
    { key: 'survival', title: '给它们留出走动的地方', paragraphs: [
      '2018 年发布的红色名录评估使用当时的亚种范围，等级为濒危。2025 年认可独立物种属于分类变化。保持草原、疏林和不同栖息地之间的通道，有助于长颈鹿找到食物和水。',
    ], sources: [assessment, taxonomy, gcf] },
  ],
  observation: {
    images: [coat, feeding],
    prompt: '先沿皮毛近景中的浅色线绕一个斑块，再到取食图里找卷向树叶的舌头。',
    note: '两幅都是 AI 生成示意，供观察斑纹和卷叶动作。图中斑块和枝条没有测量比例。',
    questions: [
      { question: '两块深色斑纹中间是什么颜色？', answer: '有一条浅白色的细线。' },
      { question: '第二幅图里，嘴边伸出哪一部分卷住树叶？', answer: '长长的舌头卷到枝叶旁。' },
    ],
  },
  illustrations: [{
    image: diagram,
    title: '长颈上的浅色网纹',
    alt: '成年网纹长颈鹿的头和颈部。浅色细线将深红褐色、有棱角的斑块分开。',
    caption: '沿着浅色细线绕一圈，看看颈部斑块的大小和形状怎样变化。',
    credit: 'Fauna Atlas · AI 生成解说示意图',
  }],
} as const satisfies SpeciesLearningProfile;
