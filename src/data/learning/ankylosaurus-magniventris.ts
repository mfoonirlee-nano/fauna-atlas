import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

export const learningSources = [
  {
    title: "Natural History Museum · 白垩纪末非鸟恐龙灭绝",
    url: "https://www.nhm.ac.uk/discover/dinosaur-extinction.html",
    kind: "conservation",
    accessedAt: '2026-12-03',
  },
] as const satisfies readonly SpeciesSource[];

const museum = "https://www.nhm.ac.uk/discover/dino-directory/Ankylosaurus.html";
const anatomy = "https://doi.org/10.1139/facets-2017-0063";
const fossils = "https://paleobiodb.org/classic/checkTaxonInfo?taxon_no=52793";
const extinction = learningSources[0].url;

const diagram = './images/learning/ankylosaurus-magniventris/armour-and-tail-club.webp';
const side = './images/species/ankylosaurus-magniventris/02-observation.webp';
const head = './images/species/ankylosaurus-magniventris/03-observation.webp';
const habitat = './images/species/ankylosaurus-magniventris/05-observation.webp';
const rear = './images/species/ankylosaurus-magniventris/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: "巨型甲龙的身体又宽又低，背上有许多骨甲。顺着尾巴往后看，末端还连着一个扁宽的骨锤。",
  sections: [
    {
      key: 'identity',
      title: "认识巨型甲龙",
      paragraphs: [
        "巨型甲龙是以植物为食的恐龙，用四条结实的短腿支撑宽宽的身体。头部低，身体上有许多骨甲，尾巴末端的骨锤很容易认出来。",
      ],
      images: [side],
      sources: [museum, anatomy],
    },
    {
      key: 'body',
      title: "尾锤长在哪里",
      paragraphs: [
        "宽宽的背面覆盖着很多硬甲片。尾巴接近末端的一段较结实，尾端骨锤宽而钝。顺着尾柄向后看，可以从上方看见尾锤向左右两边扩宽。",
      ],
      bodyParts: [
        { name: "骨甲", explanation: "硬甲片形成在皮肤里，有些保存成了化石。" },
        { name: "尾锤", explanation: "较长的尾柄连接宽而钝的锤头。它可能用它防御，化石本身无法记录一次挥尾动作。" },
      ],
      images: [diagram],
      sources: [museum, anatomy],
    },
    {
      key: 'habitat',
      title: "它以前住在哪里",
      paragraphs: [
        "巨型甲龙的化石来自晚白垩世，地点包括今天美国和加拿大西部。沉积下来的沙泥和附近的化石，为复原那时的陆地和河流环境提供线索。",
      ],
      images: [habitat],
      sources: [museum, anatomy, fossils],
    },
    {
      key: 'foraging',
      title: "低处有什么好吃的",
      paragraphs: [
        "巨型甲龙的嘴靠近地面，颌里有小牙齿。骨骼支持它吃植物的解释，低处能够得着的蕨类等植物是可能的食物。每次吃了哪些，现有证据还不够细。",
      ],
      images: [head],
      sources: [museum, anatomy],
    },
    {
      key: 'dailyLife',
      title: "它怎样活动",
      paragraphs: [
        "四条腿支撑身体，尾锤跟在身后。身体的骨架让人能推想大致的行走姿势。尾锤可能向两侧挥动，它平时会不会成群、走得多快，还没有足够证据。",
      ],
      images: [rear],
      sources: [museum, anatomy],
    },
    {
      key: 'growth',
      title: "小甲龙也有同样大的尾锤吗",
      paragraphs: [
        "现有巨型甲龙标本多是分开的骨头、甲片和尾巴的一部分。想知道幼体的尾锤什么时候长成，需要更多能确定年龄的标本。研究其他甲龙可以提供比较线索。",
      ],
      sources: [anatomy],
    },
    {
      key: 'ecology',
      title: "它和周围的生命有什么关系",
      paragraphs: [
        "植物是巨型甲龙的食物。它身边也可能有大型捕食者，身体的骨甲和尾锤让研究者想到可能的防御方式。两种动物出现在年代相近的岩层里，并不能证明曾经相遇。",
      ],
      sources: [museum, anatomy],
    },
    {
      key: 'survival',
      title: "它什么时候消失",
      paragraphs: [
        "巨型甲龙生活在晚白垩世。大约 6600 万年前白垩纪末的灭绝事件后，非鸟恐龙从化石记录中消失。巨型甲龙最后一个个体何时死亡，还无法确定。",
      ],
      sources: [museum, fossils, extinction],
    },
  ],
  observation: {
    images: [side, rear],
    prompt: "在两幅复原图里找到尾巴从身体伸出的地方，沿着它移动视线，找到尾端变宽的位置。",
    note: "这些是 AI 生成的科学复原示意。尾锤形状有化石依据，完整体表的甲片排布和姿势仍有推测。",
    questions: [
      { question: "尾锤和背上的骨甲长在同一个位置吗？", answer: "骨甲分布在身上，尾锤连在尾巴末端。" },
      { question: "一张站着的复原图可以证明巨型甲龙当时在防御吗？", answer: "还需要另外的行为证据。图片帮助找出结构和姿态。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "巨型甲龙的骨甲和尾锤",
      alt: "AI 科学复原示意。低宽的巨型甲龙背上布满骨甲，尾巴末端连着一块扁宽的骨锤，圆框从上方放大尾锤。",
      caption: "沿着尾柄可以找到最末端的扁宽骨锤。局部放大供比较外形，全身甲片排布有复原成分。",
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
} as const satisfies SpeciesLearningProfile;
