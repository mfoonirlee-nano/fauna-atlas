import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

export const learningSources = [
  {
    title: "Ibrahim 等 · 埃及棘龙尾部化石与运动研究",
    url: "https://doi.org/10.1038/s41586-020-2190-3",
    kind: "general",
    accessedAt: '2026-12-03',
  },
] as const satisfies readonly SpeciesSource[];

const museum = "https://www.nhm.ac.uk/discover/dino-directory/spinosaurus.html";
const tail = learningSources[0].url;
const debate = "https://doi.org/10.7554/eLife.80092";
const density = "https://www.nhm.ac.uk/discover/news/2022/march/spinosaurus-baryonyx-may-have-hunted-fish-underwater.html";
const fossils = "https://paleobiodb.org/classic/checkTaxonInfo?taxon_no=53372";

const diagram = './images/learning/spinosaurus-aegyptiacus/dorsal-sail.webp';
const side = './images/species/spinosaurus-aegyptiacus/02-observation.webp';
const head = './images/species/spinosaurus-aegyptiacus/03-observation.webp';
const habitat = './images/species/spinosaurus-aegyptiacus/05-observation.webp';
const reeval = './images/species/spinosaurus-aegyptiacus/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: "埃及棘龙背上有一面高高的帆，尾巴也比许多恐龙的尾巴深。两处轮廓后面，都有形状特别的骨头。",
  sections: [
    {
      key: 'identity',
      title: "认识埃及棘龙",
      paragraphs: [
        "埃及棘龙是已灭绝的食肉恐龙。它头部的吻细长，躯干上方竖起高背帆，尾巴从侧面看上下方向也较宽。",
      ],
      images: [side],
      sources: [museum, tail],
    },
    {
      key: 'body',
      title: "背帆和尾巴为什么高",
      paragraphs: [
        "背部一块块椎骨向上伸出又长又窄的骨突，支撑背帆的轮廓。发掘得到的尾椎上也有长的骨突，让尾部复原时出现较深的侧面形状。",
      ],
      bodyParts: [
        { name: "高背帆", explanation: "长骨突提供形状证据。背帆的颜色、表面花纹和具体用途仍在研究。" },
        { name: "深尾", explanation: "化石支持高而较扁的尾部轮廓，皮肤边缘需要比较复原。" },
      ],
      images: [diagram],
      sources: [museum, tail],
    },
    {
      key: 'habitat',
      title: "它以前住在哪里",
      paragraphs: [
        "埃及棘龙生活在晚白垩世的北非。埃及和摩洛哥发现了相关化石。保存骨头的岩层，也为当时的河道、河岸和浅水环境留下线索。",
      ],
      images: [habitat],
      sources: [museum, tail, fossils],
    },
    {
      key: 'foraging',
      title: "细长的颌和牙能说明什么",
      paragraphs: [
        "上、下颌狭长，牙齿轮廓接近圆锥，帮助研究者推测它可以咬住滑溜的猎物。鱼类是有依据的一类食物，研究者也提出它可能捕食其他动物。",
      ],
      images: [head],
      sources: [museum, debate],
    },
    {
      key: 'dailyLife',
      title: "它怎样利用水边",
      paragraphs: [
        "有研究用尾形模型和骨密度推测埃及棘龙能在水中活动。也有研究比较浮力、重心和复原的身体，提出它更适合在浅水边找食物。是否会潜入水下追鱼还在讨论。",
      ],
      images: [reeval],
      sources: [tail, debate, density],
    },
    {
      key: 'growth',
      title: "小棘龙怎样长大",
      paragraphs: [
        "化石保留下来的是不同个体的部分骨骼。同一种动物从小到大，背帆和尾巴会怎样变化，需要能确定年龄的标本来比较。完整的成长过程还缺少证据。",
      ],
      sources: [tail, debate],
    },
    {
      key: 'ecology',
      title: "它和北非的鱼有什么联系",
      paragraphs: [
        "北非含有棘龙化石的地层也留下鱼类遗存。水域里的小动物和鱼为食物网提供了线索。颌、牙和岩层都可以帮人研究这类捕食关系。",
      ],
      sources: [museum, tail, debate],
    },
    {
      key: 'survival',
      title: "它生活在什么年代",
      paragraphs: [
        "埃及棘龙的代表性化石来自晚白垩世较早的一段。它已灭绝，现有地层年代能给出生活时期，最后一只个体消失的日期仍无证据。",
      ],
      sources: [museum, fossils, tail],
    },
  ],
  observation: {
    images: [side, head],
    prompt: "在全身复原图找背帆和尾巴，再换到头部图，从眼睛朝嘴尖看颌有多长。",
    note: "这些是 AI 生成的科学复原示意。化石给出一些骨骼形状，皮肤、帆的轮廓细节和姿势含复原选择。",
    questions: [
      { question: "支撑背帆的长骨突长在哪些骨头上？", answer: "在脊背的一些椎骨上。" },
      { question: "为什么还不能确定埃及棘龙会潜到水下追鱼？", answer: "尾椎的形状只提供一部分线索。研究者还要比较整个身体的浮力、姿势和可能的食物。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "埃及棘龙的高背帆",
      alt: "AI 科学复原示意。埃及棘龙躯干的侧面局部，高背帆从背部隆起，与身体相连。",
      caption: "局部图展示背帆在躯干上的位置。研究者依据化石中向上伸的骨突复原外形，帆的边缘和皮肤色调含推测。",
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
} as const satisfies SpeciesLearningProfile;
