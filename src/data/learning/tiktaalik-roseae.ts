import type { SpeciesLearningProfile } from '../../types/species.js';

const chicago = "https://biologicalsciences.uchicago.edu/news/how-change-hips-led-evolution-walking";
const holotype = "https://doi.org/10.1038/nature04637";
const pelvis = "https://pmc.ncbi.nlm.nih.gov/articles/PMC3903263/";

const diagram = './images/learning/tiktaalik-roseae/flat-head-and-ray-bearing-fin.webp';
const side = './images/species/tiktaalik-roseae/02-observation.webp';
const head = './images/species/tiktaalik-roseae/03-observation.webp';
const habitat = './images/species/tiktaalik-roseae/05-observation.webp';
const views = './images/species/tiktaalik-roseae/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: "麦氏提塔利克鱼的头特别扁。它的胸鳍柔软，里面却有粗壮的骨头，鳍的边缘还能看到细鳍条。",
  sections: [
    {
      key: 'identity',
      title: "认识麦氏提塔利克鱼",
      paragraphs: ["麦氏提塔利克鱼是一种晚泥盆世的已灭绝鱼类，有扁平的头、能活动的颈部和粗壮的成对鳍。它帮助我们比较一些鱼类和早期四足动物的身体。"],
      images: [side],
      sources: [holotype, chicago],
    },
    {
      key: 'body',
      title: "肉质胸鳍里有什么",
      paragraphs: ["胸鳍里面有粗壮的骨头，外边仍是带细鳍条的一整片鳍。两只眼睛靠近扁头的上方，从略高处很容易找到。"],
      images: [diagram],
      sources: [holotype, chicago],
    },
    {
      key: 'habitat',
      title: "它以前住在哪里",
      paragraphs: ["它的化石发现于加拿大埃尔斯米尔岛。大约 3.75 亿年前沉积下来的岩石，记录了当时的浅水环境。古地理和今天的北极景色差别很大。"],
      images: [habitat],
      sources: [holotype, chicago],
    },
    {
      key: 'foraging',
      title: "怎样判断它吃动物",
      paragraphs: ["牙齿和头骨提示它可能捕食水中的小动物。化石留下嘴与牙的结构，具体吃过哪些物种仍要靠更直接的食物线索。"],
      images: [head],
      sources: [holotype, chicago],
    },
    {
      key: 'dailyLife',
      title: "它怎样在浅水中支撑身体",
      paragraphs: ["胸鳍里面的骨头比较结实。扫描研究还发现肋骨可能与骨盆相连，给身体支撑提供线索。到底怎样用鳍转身或抵住水底，研究者还在比较。"],
      images: [views],
      sources: [chicago, pelvis],
    },
    {
      key: 'growth',
      title: "不同年龄的鳍有什么差别",
      paragraphs: ["已发现的头骨和鳍骨主要让人看到结构。要查清幼鱼的鳍怎样一点点长大，需要能辨认成长阶段的更多化石。"],
      sources: [holotype, pelvis],
    },
    {
      key: 'ecology',
      title: "为什么它常与其他水生动物一起研究",
      paragraphs: ["在浅水地层找到它，可以了解早期脊椎动物曾使用什么环境。将它的鳍骨与别的鱼和早期四足动物比较，可以追问支撑结构何时出现。"],
      sources: [holotype, chicago, pelvis],
    },
    {
      key: 'survival',
      title: "它生活在什么年代",
      paragraphs: ["已知代表化石来自晚泥盆世，这种鱼已经灭绝。岩石能告诉研究人员它在什么时期出现过，不能标出最后个体死亡的具体日子。"],
      sources: [holotype, chicago],
    },
  ],
  observation: {
    images: [side, head],
    prompt: "先从全身图找胸鳍，再去头部图看眼睛偏向头顶还是偏向下方。",
    note: "图集是 AI 生成的科学复原示意。眼睛和鳍附近有骨骼线索，水底姿势、鳞片和颜色含复原选择。",
    questions: [
      { question: "眼睛靠近扁头哪一侧？", answer: "靠近头的上方。" },
      { question: "胸鳍在尾巴旁边还是靠近头后？", answer: "靠近头后、躯干前面的两侧。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "提塔利克鱼扁平的头和带鳍条的胸鳍",
      alt: "AI 科学复原示意。扁头上方有一对眼睛，身体前段的肉质胸鳍末端展开成带细鳍条的连续鳍边。",
      caption: "在靠近头后的位置找肉质胸鳍，再看扇形外缘的鳍条。图只供观察外部形状，内部骨骼可另查化石研究。",
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
} as const satisfies SpeciesLearningProfile;
