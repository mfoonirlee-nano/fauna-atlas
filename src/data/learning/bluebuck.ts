import type { SpeciesLearningProfile } from '../../types/species.js';

const museum = "https://www.nhm.ac.uk/discover/news/2023/september/horns-in-museum-collection-from-extinct-bluebuck-antelope.html";
const paper = "https://link.springer.com/article/10.1007/s42991-023-00373-4";

const diagram = './images/learning/bluebuck/swept-ringed-horns.webp';
const side = './images/species/bluebuck/02-observation.webp';
const head = './images/species/bluebuck/03-observation.webp';
const habitat = './images/species/bluebuck/05-observation.webp';
const views = './images/species/bluebuck/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: "蓝马羚的双角向后弯，角上有一道道横纹。科学家还从一对旧馆藏角里提取了古 DNA，重新认出了它。",
  sections: [
    {
      key: 'identity',
      title: "认识蓝马羚",
      paragraphs: ["蓝马羚是一种曾在非洲南部生活过的牛科动物。已知遗存很少。它的角向后弯，毛色在旧资料里常被描述为带灰蓝调。"],
      images: [side],
      sources: [museum, paper],
    },
    {
      key: 'body',
      title: "看看角的环纹和弧度",
      paragraphs: ["两只角分别从头顶向上长，向身体后方弯曲。靠近角基可以看见横向环纹。博物馆研究用 DNA 确认过一对蓝马羚角。"],
      images: [diagram],
      sources: [museum, paper],
    },
    {
      key: 'habitat',
      title: "它曾在哪些地方生活",
      paragraphs: ["欧洲殖民时期的记载主要来自今天南非南部的开普地区。更早的化石提示分布曾较广，要把不同时代的记录分开看。"],
      images: [habitat],
      sources: [museum, paper],
    },
    {
      key: 'foraging',
      title: "它可能吃哪些植物",
      paragraphs: ["蓝马羚生活在开阔草地。化石与近缘羚类的比较支持它主要取食草本植物。想知道它是否偏爱某种草，还需要更多直接资料。"],
      images: [head],
      sources: [paper, museum],
    },
    {
      key: 'dailyLife',
      title: "它会沿着什么路线移动吗",
      paragraphs: ["开阔草地为蓝马羚提供活动空间，研究者曾依据环境和化石讨论它可能的季节移动。可靠的活体连续观察很少，具体路线仍不清楚。"],
      sources: [paper],
    },
    {
      key: 'growth',
      title: "小羚羊和成年个体有何差别",
      paragraphs: ["蓝马羚是哺乳动物，幼体出生后需要喝奶。馆藏材料很少，还很难通过它们排列不同年龄的外形和长角过程。"],
      images: [views],
      sources: [museum, paper],
    },
    {
      key: 'ecology',
      title: "怎样从草地线索认识它",
      paragraphs: ["草本是它可能的重要食物。研究者把岩层里的植物环境和羚羊遗骨放在一起读，用它们重建过去的食物和草地范围。"],
      sources: [paper, museum],
    },
    {
      key: 'survival',
      title: "它什么时候消失",
      paragraphs: ["蓝马羚大约在 1799 至 1800 年前后灭绝。土地利用变化和捕猎都可能施加压力。后来重新认出的博物馆角来自旧馆藏。"],
      sources: [museum, paper],
    },
  ],
  observation: {
    images: [side, head],
    prompt: "用全身图认清头和身体的方向，再从较近的一张找角的弧线和角基。",
    note: "两幅是 AI 生成的科学复原示意。角有馆藏证据，灰蓝毛色受保存、观察光线和复原选择影响。",
    questions: [
      { question: "角尖沿着弧线弯向前方还是后方？", answer: "朝身体后方。" },
      { question: "骨角表面哪里较容易找到一圈圈横纹？", answer: "靠近角基部可以找环纹。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "蓝马羚后弯的环纹角",
      alt: "AI 科学复原示意。蓝马羚两只长角各从头顶升起，沿同一个方向弯向身体后方，角基有环纹。",
      caption: "从角基向上看横向环纹，再顺着角尖看往哪边弯。头部毛色和斑纹是依据有限材料的复原。",
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
} as const satisfies SpeciesLearningProfile;
