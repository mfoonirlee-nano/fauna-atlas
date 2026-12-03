import type { SpeciesLearningProfile } from '../../types/species.js';

const museum = 'https://australian.museum/learn/animals/mammals/koala/';
const adw = 'https://animaldiversity.org/accounts/Phascolarctos_cinereus/';
const recovery = 'https://www.legislation.gov.au/F2022L00555/asmade/2022-04-07/text/original/epub/OEBPS/document_1/document_1.html';
const claws = './images/learning/koala/claws-on-eucalyptus.webp';
const grip = './images/species/koala/03-grip.webp';
const feeding = './images/species/koala/04-feeding.webp';
const sleep = './images/species/koala/05-resting.webp';
const joey = './images/species/koala/06-young.webp';

export const learningProfile = {
  version: 1,
  introduction: '考拉攀住树枝，圆耳朵边上长着蓬松的毛。看它的前脚，弯爪就搭在树皮上。',
  sections: [
    {
      key: 'identity', title: '认识它',
      paragraphs: ['考拉又叫树袋熊，生活在澳大利亚。它和袋熊、袋鼠一样是有袋类动物。雌性考拉腹部的育儿袋能给刚出生的幼崽提供藏身的地方。'],
      sources: [museum, adw],
    },
    {
      key: 'body', title: '看看它的身体',
      paragraphs: ['考拉身上有厚厚的灰毛，胸口的毛较浅。攀爬时，前掌的手指可以从不同方向扣住树枝，弯爪也能勾住树皮。'],
      bodyParts: [
        { name: '弯曲的爪', explanation: '爪尖向内弯，抓着树皮的时候能帮它站稳。' },
        { name: '能合拢的前脚手指', explanation: '每只前掌的手指可以分成两组，像我们的拇指合向其他手指那样扣住枝条。' },
      ],
      images: [claws],
      sources: [museum, adw],
    },
    {
      key: 'habitat', title: '它的家在哪里',
      paragraphs: ['野生考拉分布在澳大利亚东部和东南部的部分地区，常住在有桉树的森林和林地。它们需要能吃到合适树叶的地方，也需要可以遮蔽太阳和风的树。'],
      sources: [museum, recovery],
    },
    {
      key: 'foraging', title: '它怎样找到和吃下食物',
      paragraphs: ['考拉主要吃某些桉树的叶子，也会吃少量花和嫩茎。桉叶含有水分，吃叶子也能补充水分。'],
      images: [feeding],
      sources: [museum],
    },
    {
      key: 'dailyLife', title: '它怎样生活',
      paragraphs: ['考拉通常独自活动，大部分时间在树上吃叶或睡觉。要换一棵树取食或休息时，它有时会下到地面，再爬上附近的树。'],
      images: [sleep],
      sources: [museum, recovery],
    },
    {
      key: 'growth', title: '幼兽怎样长大',
      paragraphs: ['雌性通常一次生一只幼崽。小考拉出生后在育儿袋里吃奶。大约半年后，它开始离开袋子，常趴在妈妈背上，并慢慢学着吃叶子。'],
      images: [joey],
      sources: [museum, adw],
    },
    {
      key: 'ecology', title: '它和周围的生命有什么关系',
      paragraphs: ['有些树给考拉提供爱吃的叶子，有些树主要让它遮阴或休息。保护计划也指出，让这些林地相连，可以让考拉找到新的树，也能给其他林地动物留下生活空间。'],
      sources: [recovery],
    },
    {
      key: 'survival', title: '它现在过得怎么样',
      paragraphs: ['澳大利亚国家恢复计划引用的世界自然保护联盟（IUCN）全球等级是“易危”（VU）。澳大利亚联邦在 2022 年把昆士兰州、新南威尔士州和澳大利亚首都领地的合并种群列为“濒危”。林地砍伐和相连的林地被道路等隔开，都会给这些地区的考拉带来困难。'],
      sources: [museum, recovery],
    },
  ],
  observation: {
    images: [grip, sleep],
    prompt: '看看第一张图里的考拉把前爪搭在哪里，再找第二张图里托住它身体的树杈。',
    note: '这两张都是 AI 场景示意，可以比较抓树和蜷着休息的姿势。被树干挡住的脚趾看不全。',
    questions: [
      { question: '哪张图更容易看清爪子搭在树皮上的样子？', answer: '第一张。树干边露出了前爪和弯曲的爪尖。' },
      { question: '考拉睡觉时，身体靠在哪个位置？', answer: '它蜷在两根枝条分开的树杈里。' },
    ],
  },
  illustrations: [
    {
      image: claws, title: '弯爪抓住桉树枝',
      alt: 'AI 水彩示意中，一只灰色考拉攀住倾斜的桉树枝，前脚和近侧后脚的爪尖向内弯。',
      caption: '考拉攀住枝条时，用弯曲的爪勾住树皮。有些脚趾被树枝遮住了。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
