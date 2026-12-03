import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const zoo = 'https://nationalzoo.si.edu/animals/news/new-zoo-red-eyed-tree-frogs';
const taxonomy = 'https://amphibiansoftheworld.amnh.org/Amphibia/Anura/Phyllomedusidae/Agalychnis/Agalychnis-callidryas';
const sibling = 'https://amphibiansoftheworld.amnh.org/Amphibia/Anura/Phyllomedusidae/Agalychnis/Agalychnis-taylori';
const colorStudy = 'https://doi.org/10.1111/mec.16350';
const hatching = 'https://doi.org/10.1073/pnas.92.8.3507';
const vibration = 'https://doi.org/10.1242/jeb.02150';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2020-1.RLTS.T55290A3028059.en';

const diagram = './images/learning/red-eyed-tree-frog/red-eye-and-toe-pads.webp';
const head = './images/species/red-eyed-tree-frog/02-red-eye-flank-bars-toe-pads.webp';
const pond = './images/species/red-eyed-tree-frog/03-lowland-wet-forest-pond-habitat.webp';
const moth = './images/species/red-eyed-tree-frog/04-nocturnal-moth-encounter.webp';
const eggs = './images/species/red-eyed-tree-frog/05-leaf-egg-clutch-above-pond.webp';

export const learningSources = [
  { title: "Smithsonian's National Zoo — New at the Zoo: Red-Eyed Tree Frogs", url: zoo, kind: 'general', accessedAt: '2026-12-03' },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '红眼树蛙有醒目的红眼睛。它会用趾尖的小圆垫攀住叶子，还会把卵产在池水上方的叶子上。',
  illustrations: [
    {
      image: diagram,
      title: '红眼睛和趾尖的小圆垫',
      alt: 'AI 绘制的成年红眼树蛙侧面，绿背、红眼，身体侧面有蓝黄条纹，橙色趾尖的小圆垫贴在绿叶的边缘。',
      caption: '找找趾尖变宽的小圆垫。趾垫帮助红眼树蛙贴住叶子和枝条，画中的蓝黄条纹是一种体色示例。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['红眼树蛙是常在叶子和枝条上活动的两栖动物。成蛙多有绿色的背、红眼睛和有条纹的体侧。不同地方的红眼树蛙，条纹和脚的颜色会有差别。'],
      sources: [zoo, colorStudy],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: ['红眼树蛙的趾尖比趾中间宽，形成圆圆的趾垫。趾垫贴在叶面或枝条上时，能帮助它在植物间攀爬。'],
      bodyParts: [
        { name: '趾垫', explanation: '趾尖的小圆垫能帮助它贴稳叶子。' },
        { name: '眼睛', explanation: '成蛙睁开眼睛时，可以看见鲜明的红色和中间深色的瞳孔。' },
      ],
      images: [diagram],
      sources: [zoo],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['红眼树蛙生活在中美洲的一些地方和南美洲西北部。湿润的树林为它提供叶子和枝条。到了产卵时，它会到有枝叶伸出水面的地方。'],
      images: [pond],
      sources: [taxonomy, zoo, hatching],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['成年红眼树蛙多在夜间找昆虫吃。它能在枝条上等飞蛾等昆虫靠近，遇到够得着的小猎物时把它捉入口中。'],
      images: [moth],
      sources: [zoo],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['白天，红眼树蛙经常在叶子上休息。它会把四肢收进身体下方，露在外面的部分多是绿色。入夜后，它会在枝叶间活动。'],
      sources: [zoo],
    },
    {
      key: 'growth',
      title: '小红眼树蛙怎样长大',
      paragraphs: ['卵成团黏在水面上方的叶子上。蝌蚪孵出来后会落入下方的水中，在水里发育，慢慢长出腿，再变成小蛙。'],
      images: [eggs],
      sources: [zoo, hatching],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['有些蛇会来吃叶子上的蛙卵。研究人员发现，卵里的蝌蚪长到一定阶段后，如果感受到蛇袭击带来的振动，有时会提早孵出来，落入水里。'],
      sources: [hatching, vibration],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['世界自然保护联盟在 2020 年发表的评估里，把当时所界定的红眼树蛙列为全球无危。那份评估包括后来被分列的泰勒树蛙。树林变少，也会让树蛙失去用来休息和产卵的枝叶。'],
      sources: [assessment, taxonomy, sibling],
    },
  ],
  observation: {
    images: [head, eggs],
    prompt: '在第一幅找趾尖的小圆垫，再看第二幅的卵在水面上方还是下面。',
    note: '两幅都是 AI 生成的示意图。卵的位置用于理解蝌蚪会落到哪里，卵团大小和数量只作画面示例。',
    questions: [
      { question: '第一幅的蛙用身体的哪个部位贴住树枝？', answer: '它用趾尖的趾垫贴住树枝。' },
      { question: '第二幅的蛙卵黏在哪里？', answer: '卵成团黏在水面上方的叶子上。' },
      { question: '蝌蚪孵出来后会落到哪里？', answer: '它们会落进下面的水里。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
