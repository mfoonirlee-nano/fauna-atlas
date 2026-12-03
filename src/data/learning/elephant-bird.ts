import type { SpeciesLearningProfile } from '../../types/species.js';

const csiro = "https://www.csiro.au/en/news/all/articles/2023/march/elephant-birds";
const paper = "https://www.nature.com/articles/s41467-023-36405-3";

const diagram = './images/learning/elephant-bird/stocky-bird-and-eggshell.webp';
const side = './images/species/elephant-bird/02-observation.webp';
const head = './images/species/elephant-bird/03-observation.webp';
const habitat = './images/species/elephant-bird/05-observation.webp';
const views = './images/species/elephant-bird/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: "大象鸟靠两条粗壮的腿在马达加斯加活动。研究这种大鸟时，有时一块蛋壳也能带来新线索。",
  sections: [
    {
      key: 'identity',
      title: "认识大象鸟",
      paragraphs: ["大象鸟是曾生活在马达加斯加的大型鸟。它的身躯厚重，腿骨粗壮，不能飞。档案中的种名是 Aepyornis maximus。"],
      images: [side],
      sources: [csiro, paper],
    },
    {
      key: 'body',
      title: "两条粗腿怎样支撑身体",
      paragraphs: ["化石骨骼里可以找到大而结实的腿骨。粗腿支撑沉重的身子。羽毛、眼睛和皮肤较难完整保存，完整外形需要比较复原。"],
      images: [head],
      sources: [csiro, paper],
    },
    {
      key: 'habitat',
      title: "它以前住在哪里",
      paragraphs: ["大象鸟的已知遗存包括马达加斯加南部材料。不同象鸟类群留下过相似蛋壳，研究者也会比较产地、年代和遗传线索。"],
      images: [habitat],
      sources: [paper, csiro],
    },
    {
      key: 'foraging',
      title: "它大概吃什么",
      paragraphs: ["蛋壳里保留的化学信息，可以提示成年鸟吃的是哪些类型的植物。研究者会按遗传类群和地点分别分析，不能用一种象鸟的食物说明全部。"],
      sources: [paper, csiro],
    },
    {
      key: 'dailyLife',
      title: "它怎样活动",
      paragraphs: ["强壮的双腿使这种不会飞的鸟能在地面支撑身体。从腿骨可以推测它大致如何站立，何时取食、会不会结群的直接记录仍少。"],
      images: [views],
      sources: [csiro, paper],
    },
    {
      key: 'growth',
      title: "为什么小小的蛋壳也值得研究",
      paragraphs: ["骨骼可能碎掉或难以留下 DNA，蛋壳有时保存了肉眼看不见的遗传信息。研究人员测读这些片段，发现马达加斯加不同地区的象鸟材料并不全属于同一种。"],
      images: [diagram],
      sources: [csiro, paper],
    },
    {
      key: 'ecology',
      title: "象鸟和岛上植物有什么关系",
      paragraphs: ["它们依靠当地植物取得食物。不同产地与年代的蛋壳，可以拿来比较开放环境与较密植被的食物线索。具体植物组合仍须逐地研究。"],
      sources: [paper, csiro],
    },
    {
      key: 'survival',
      title: "它消失的日期能从蛋壳量出吗",
      paragraphs: ["大象鸟在全新世晚期已经灭绝。蛋壳的年代说明当时还有象鸟在那个地区繁殖，单件蛋壳不能给出最后一只成鸟死亡的日期。"],
      sources: [paper, csiro],
    },
  ],
  observation: {
    images: [side, views],
    prompt: "对照两幅复原图，找腿、躯干和颈部。比较哪一段要支撑最厚重的身体。",
    note: "原图是 AI 生成的科学复原示意。腿和躯干比例参考遗骨；正文的蛋壳另作解释性示意。",
    questions: [
      { question: "大象鸟靠哪一对肢体撑起身体？", answer: "靠下面两条粗壮的腿。" },
      { question: "短而小的头怎样和身体相连？", answer: "通过从躯干上方伸出的长颈。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "大象鸟和蛋壳的外形线索",
      alt: "AI 科学复原示意。左侧是一只粗腿的大象鸟。右侧另画一只象鸟类蛋的轮廓及浅色弯曲的蛋壳碎片。",
      caption: "大象鸟的敦实身体参考骨骼。右边单独示意象鸟类蛋壳，和鸟的绘图比例不同，不能据此把某枚蛋认定为本种。",
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
} as const satisfies SpeciesLearningProfile;
