import type { SpeciesLearningProfile } from '../../types/species.js';

const nps = "https://www.nps.gov/subjects/bears/brown-bears.htm";
const adw = "https://animaldiversity.org/accounts/Ursus_arctos/";
const redList = "https://doi.org/10.2305/IUCN.UK.2017-3.RLTS.T41688A121229971.en";
const plate = "./images/learning/brown-bear/shoulder-hump-and-foreclaws.webp";
const side = "./images/species/brown-bear/02-observation.webp";
const dig = "./images/species/brown-bear/03-observation.webp";
const berries = "./images/species/brown-bear/04-observation.webp";
const stream = "./images/species/brown-bear/05-observation.webp";
const family = "./images/species/brown-bear/06-observation.webp";

export const learningProfile = {
  version: 1,
  introduction: "棕熊的肩背会隆起，前掌上有长长的爪。它能扒开地上的土，也会到灌丛里找浆果。",
  sections: [
    {
      key: "identity", title: "认识它",
      paragraphs: ["棕熊是熊科的大型哺乳动物，生活在欧亚大陆和北美洲的部分地区。有些棕熊毛色很深，有些比较浅，辨认时可以同时看看肩背和前爪。"],
      sources: [nps, adw],
    },
    {
      key: "body", title: "看看它的身体",
      paragraphs: ["从侧面看，棕熊的肩背常隆起，后半身较低。它的耳朵短圆，前爪伸出指尖较远。"],
      bodyParts: [
        { name: "隆起的肩背", explanation: "强壮的肩部肌肉能带动前腿，帮它挖开土。" },
        { name: "长前爪", explanation: "爪尖伸在掌前，可以刨开草地里的土和植物根部。" },
      ],
      images: [plate],
      sources: [nps],
    },
    {
      key: "habitat", title: "它的家在哪里",
      paragraphs: ["棕熊可以生活在森林、草甸和高山等不同环境。在北美洲的一些沿海地区，棕熊会沿河活动，等洄游的鲑鱼经过。"],
      images: [stream],
      sources: [adw, nps],
    },
    {
      key: "foraging", title: "它怎样找到和吃下食物",
      paragraphs: ["棕熊会吃植物的根、浆果和昆虫，也会吃鱼等动物性食物。能找到什么随季节和地方变化。夏末草丛里有成熟果实时，它可以低头去够枝上的果子。"],
      images: [berries, dig],
      sources: [nps, adw],
    },
    {
      key: "dailyLife", title: "它怎样生活",
      paragraphs: ["棕熊常独自走动。在冷季，许多棕熊会进洞或进入其他遮蔽处，经过一段活动很少的时间。在鲑鱼很多的地方，也能看到好几只熊在同一条河边找食物。"],
      sources: [nps, adw],
    },
    {
      key: "growth", title: "幼兽怎样长大",
      paragraphs: ["小棕熊通常在冬季的窝里出生，靠母乳长大。离开窝时，它们可以跟在妈妈身后，在她身边逐渐学会找食物。"],
      images: [family],
      sources: [nps, adw],
    },
    {
      key: "ecology", title: "它和周围的生命有什么关系",
      paragraphs: ["棕熊挖掘时会把土翻到地面。它也会吃浆果，吞下的一些种子能随粪便落到别处。种子到了合适的地方，有机会长出新植物。"],
      sources: [adw, nps],
    },
    {
      key: "survival", title: "它现在过得怎么样",
      paragraphs: ["世界自然保护联盟（IUCN）在 2016 年完成、2017 年发布的全球评估修订版中，将棕熊列为“无危”（LC）。有些地方的熊群空间较小，林地和山地之间的连通能帮助它们走到别处。"],
      sources: [redList, adw],
    },
  ],
  observation: {
    images: [side, dig],
    prompt: "先从侧面找棕熊背部的最高处，再在挖土图里看看它把前爪放在哪里。",
    note: "两张都是 AI 场景示意，能对比站立和刨土时的姿势。真实棕熊的毛色和轮廓会随个体和角度变化。",
    questions: [
      { question: "肩背隆起靠近前腿还是后腿？", answer: "靠近前腿。前腿上方的背线抬得更高。" },
      { question: "哪张图里前爪伸到了翻开的土上？", answer: "第二张。它低着头，一只前爪伸向松土。" },
    ],
  },
  illustrations: [
    {
      image: plate, title: "隆起的肩背和长前爪",
      alt: "AI 水彩示意中，一只棕熊侧身站在石子地上，肩背比后半身高，近侧前掌露出长爪。",
      caption: "棕熊的肩背隆起，长爪从前掌伸出。前腿和肩部肌肉一起帮它刨土。",
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
