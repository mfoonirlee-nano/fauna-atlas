import type { SpeciesLearningProfile } from '../../types/species.js';

const zoo = "https://nationalzoo.si.edu/animals/maned-wolf";
const redList = "https://www.iucnredlist.org/species/4819/88135664";
const plate = "./images/learning/maned-wolf/long-dark-legs-and-mane.webp";
const legs = "./images/species/maned-wolf/02-observation.webp";
const ears = "./images/species/maned-wolf/03-observation.webp";
const fruit = "./images/species/maned-wolf/04-observation.webp";
const dusk = "./images/species/maned-wolf/05-observation.webp";
const mane = "./images/species/maned-wolf/06-observation.webp";

export const learningProfile = {
  version: 1,
  introduction: "鬃狼在南美洲的草地上走动，四条深色长腿很显眼。它会捉小动物，也会低头捡果子吃。",
  sections: [
    {
      key: "identity", title: "认识它",
      paragraphs: ["鬃狼属于犬科，生活在南美洲。它身上有红褐色的毛、深色长腿和一条延伸到肩部的黑鬃。它是鬃狼属唯一的现生动物。"],
      sources: [zoo],
    },
    {
      key: "body", title: "看看它的身体",
      paragraphs: ["看鬃狼侧身站立时，腿占了肩高的很大一部分。脖子后的深色鬃毛和脑袋上的两只大耳朵也很显眼。"],
      bodyParts: [
        { name: "细长的黑腿", explanation: "在高草里走动时，长腿让它的头抬在较高的位置。" },
        { name: "竖起的大耳朵", explanation: "耳朵朝着有动静的方向转时，有助于留意四周的声音。" },
      ],
      images: [plate],
      sources: [zoo],
    },
    {
      key: "habitat", title: "它的家在哪里",
      paragraphs: ["鬃狼主要生活在南美洲中部和东部一些地方的草原、稀树草原及开阔灌丛。草木高低不同的地方都有它能利用的食物。"],
      images: [legs],
      sources: [zoo, redList],
    },
    {
      key: "foraging", title: "它怎样找到和吃下食物",
      paragraphs: ["鬃狼会搜索草里的小动物，也会吃野果。它尤其会吃一种被叫作狼果的果实。低头靠近地面，也是它找食物时常见的姿势。"],
      images: [fruit],
      sources: [zoo],
    },
    {
      key: "dailyLife", title: "它怎样生活",
      paragraphs: ["鬃狼多单独寻找食物，黄昏和夜里比较活跃。它还会用气味在活动范围内留下标记。"],
      images: [dusk],
      sources: [zoo],
    },
    {
      key: "growth", title: "幼兽怎样长大",
      paragraphs: ["小鬃狼在藏身处出生，先靠母乳长大。长大一点儿才离开藏身处活动。动物园也观察到成年鬃狼给幼崽带食物。"],
      sources: [zoo],
    },
    {
      key: "ecology", title: "它和周围的生命有什么关系",
      paragraphs: ["鬃狼吃进狼果后，一些种子能随粪便落到它走过的别处。这样，果树的种子就有机会离开原来生长的地方。"],
      sources: [zoo],
    },
    {
      key: "survival", title: "它现在过得怎么样",
      paragraphs: ["世界自然保护联盟（IUCN）在 2015 年的全球评估中，将鬃狼列为“近危”（NT）。草地被改变和公路穿过栖息地，都会给一些地方的鬃狼带来压力。"],
      sources: [redList],
    },
  ],
  observation: {
    images: [legs, ears, mane],
    prompt: "先看全身图，找深色长腿的起点和脚的位置。再在近景中找大耳朵与脖子后的黑鬃。",
    note: "这些都是 AI 场景示意。耳朵可以转向不同方向，一张图里只能看到它当时的朝向。",
    questions: [
      { question: "全身图里，草的高度大约到了鬃狼身体的哪一处？", answer: "身旁的大多数草到它的腿上，胸口和头在草尖上方。" },
      { question: "脖子背面有哪一处颜色特别深？", answer: "从耳后向肩部延伸的黑鬃。" },
    ],
  },
  illustrations: [
    {
      image: plate, title: "深色长腿和黑鬃",
      alt: "AI 水彩示意中，一只鬃狼站在浅草中，腿细长且下段深色，耳朵竖起，颈背有黑鬃。",
      caption: "鬃狼的腿长而细，站在草地上时，头和躯干露在草上方。沿着颈背可以找到深色的鬃毛。",
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
