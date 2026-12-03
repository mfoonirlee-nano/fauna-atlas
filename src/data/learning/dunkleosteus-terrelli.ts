import type { SpeciesLearningProfile } from '../../types/species.js';

const size = "https://pmc.ncbi.nlm.nih.gov/articles/PMC10100833/";
const jaw = "https://pmc.ncbi.nlm.nih.gov/articles/PMC13549283/";
const fossils = "https://paleobiodb.org/classic/checkTaxonInfo?taxon_no=421176";

const diagram = './images/learning/dunkleosteus-terrelli/head-armor-and-jaw-plates.webp';
const side = './images/species/dunkleosteus-terrelli/02-observation.webp';
const head = './images/species/dunkleosteus-terrelli/03-observation.webp';
const habitat = './images/species/dunkleosteus-terrelli/05-observation.webp';
const views = './images/species/dunkleosteus-terrelli/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: "泰瑞尔邓氏鱼的头和胸前包着硬骨甲，嘴边有锋利的颌板。保存得较好的前半身给了研究者许多线索。",
  sections: [
    {
      key: 'identity',
      title: "认识泰瑞尔邓氏鱼",
      paragraphs: ["泰瑞尔邓氏鱼是泥盆纪已灭绝的鱼。头部又大又钝，头和胸前外侧的硬骨甲保存得比较好，能和后半身的软组织线索区分开。"],
      images: [side],
      sources: [size, jaw],
    },
    {
      key: 'body',
      title: "硬骨甲和颌板分别在哪",
      paragraphs: ["头胸部的骨甲分成彼此相接的大片。嘴缘上方和下方还有坚硬的颌板，边缘能切开食物。图中的锋利口缘应看作骨板的一部分。"],
      images: [diagram],
      sources: [size, jaw],
    },
    {
      key: 'habitat',
      title: "它以前住在哪里",
      paragraphs: ["今天美国俄亥俄州克利夫兰一带的页岩里发现许多化石。那些岩石当时是在晚泥盆世海洋里形成的，能告诉人这里曾经有海。"],
      images: [habitat],
      sources: [fossils, size],
    },
    {
      key: 'foraging',
      title: "颌板怎样帮助进食",
      paragraphs: ["上下方的硬颌板相对运动，可以切开动物性食物。研究者从保存下来的关节位置与骨板形状来模拟开口和闭口。具体每次咬了什么还难以查清。"],
      images: [head],
      sources: [jaw],
    },
    {
      key: 'dailyLife',
      title: "研究者怎样看它游动",
      paragraphs: ["只从头甲可以知道头胸的轮廓。身体后段的材料更少，研究人员要与其他鱼类比较，复原尾部轮廓和大致的游动方式。"],
      images: [views],
      sources: [size],
    },
    {
      key: 'growth',
      title: "为什么小个体也值得研究",
      paragraphs: ["研究人员比较过从较小个体到大型成体的颌板。不同大小的标本帮助寻找随成长改变的结构，也提醒我们一块颌板不能代表所有个体。"],
      sources: [jaw],
    },
    {
      key: 'ecology',
      title: "它在海里的食物网中做什么",
      paragraphs: ["硬颌板和颌关节说明它能处理动物性食物。它很可能是当地海洋的大型捕食者之一。要从水下遗存缩小具体猎物范围，需要另外的食物证据。"],
      sources: [jaw, size],
    },
    {
      key: 'survival',
      title: "它生活在什么年代",
      paragraphs: ["泰瑞尔邓氏鱼的代表化石属于晚泥盆世，今天已灭绝。不同研究可以结合头胸比例推测体长与生活方式，化石年代和身体长度都要按证据理解。"],
      sources: [fossils, size],
    },
  ],
  observation: {
    images: [head, side],
    prompt: "先在头部图找到口缘硬板，再在侧图看骨甲集中在哪一段。",
    note: "两幅是 AI 生成的科学复原示意。骨甲轮廓有化石依据，身体后段和体长比例仍需比较研究。",
    questions: [
      { question: "骨甲在图里偏身体前面还是尾端？", answer: "集中在头和胸部的前段。" },
      { question: "嘴前面锋利的部分和硬骨甲长在同一处吗？", answer: "颌板在嘴缘，骨甲大部分覆在头胸外面。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "罩住头胸的骨甲和颌板",
      alt: "AI 科学复原示意。泰瑞尔邓氏鱼的头胸前段覆着骨甲，张开的嘴缘可见成片的骨质颌板。",
      caption: "骨甲贴合在头胸部，颌板形成能够切食物的硬边。画面集中在化石线索更多的前半身。",
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
} as const satisfies SpeciesLearningProfile;
