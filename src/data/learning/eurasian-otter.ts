import type { SpeciesLearningProfile } from '../../types/species.js';

const osg = "https://www.otterspecialistgroup.org/otter-species/lutra-lutra/";
const speciesAccount = "https://doi.org/10.1093/mspecies/sew011";
const hair = "https://doi.org/10.4098/j.at.0001-7051.014.2009";
const food = "https://doi.org/10.17520/biods.2022586";
const underpassStudy = "https://www.otterspecialistgroup.org/mitigation-for-a-safer-otter-habitat-2007/";
const redList = "https://doi.org/10.2305/IUCN.UK.2022-2.RLTS.T12419A218069689.en";
const plate = "./images/learning/eurasian-otter/streamlined-body-and-tapered-tail.webp";
const hunt = "./images/species/eurasian-otter/02-underwater-fish-hunt.webp";
const river = "./images/species/eurasian-otter/03-riparian-river-habitat.webp";
const groom = "./images/species/eurasian-otter/04-waterproof-fur-grooming.webp";
const young = "./images/species/eurasian-otter/05-mother-and-cub.webp";
const passage = "./images/species/eurasian-otter/06-safe-road-underpass.webp";

export const learningProfile = {
  version: 1,
  introduction: "欧亚水獭游过溪流时，长长的身体在水里伸展开，尾巴从粗根部逐渐变细。它也会爬上岸整理毛发。",
  sections: [
    {
      key: "identity", title: "认识它",
      paragraphs: ["欧亚水獭是鼬科动物，生活在欧洲、亚洲和北非的一些水边。它身形细长、耳朵小，脚趾间有蹼。"],
      sources: [osg, speciesAccount],
    },
    {
      key: "body", title: "看看它的身体",
      paragraphs: ["水中的欧亚水獭身体细长，腿短。水从身体两侧流过时，它能借脚和尾巴推进、转弯。"],
      bodyParts: [
        { name: "趾间有蹼的脚", explanation: "脚趾之间相连的薄皮能在划水时推开更多的水。" },
        { name: "根部较粗的长尾", explanation: "尾从根部慢慢变细，可随着身体摆动，帮助控制游动方向。" },
      ],
      images: [plate],
      sources: [speciesAccount],
    },
    {
      key: "habitat", title: "它的家在哪里",
      paragraphs: ["欧亚水獭在河道、湖泊、湿地和部分海岸觅食。它也需要能上岸休息的地方，例如有植物遮蔽的河岸和岩缝。"],
      images: [river],
      sources: [osg, speciesAccount],
    },
    {
      key: "foraging", title: "它怎样找到和吃下食物",
      paragraphs: ["它主要吃鱼，也会捉蛙、蟹等小动物。它能潜入水中追鱼，也会到水底找食物。不同季节和河段里，它能遇到的猎物有所不同。"],
      images: [hunt],
      sources: [osg, food],
    },
    {
      key: "dailyLife", title: "它怎样生活",
      paragraphs: ["欧亚水獭多独自活动，会在石头或水边留下气味。出水后有时会用嘴和脚梳理毛，把能留住空气的厚毛理顺。"],
      images: [groom],
      sources: [speciesAccount, hair],
    },
    {
      key: "growth", title: "幼兽怎样长大",
      paragraphs: ["小水獭早期在岸边有遮蔽的窝里吃奶。长大一些才跟母兽到水边活动，在母兽身边练习游泳和寻找食物。"],
      images: [young],
      sources: [speciesAccount, osg],
    },
    {
      key: "ecology", title: "它和周围的生命有什么关系",
      paragraphs: ["欧亚水獭同时利用水道和岸带。比如找到鱼后，它能在水里吃，也会把一些猎物带到岸上。水中有食物、岸上有遮蔽的地方，通常更适合它生活。"],
      sources: [osg, speciesAccount],
    },
    {
      key: "survival", title: "它现在过得怎么样",
      paragraphs: ["世界自然保护联盟（IUCN）在 2020 年完成的全球评估中，将欧亚水獭列为“近危”（NT），2022 年发布修订版。水污染、岸带改造和车辆碰撞会影响一些地方的水獭。"],
      images: [passage],
      sources: [redList, underpassStudy],
    },
  ],
  observation: {
    images: [hunt, groom, young],
    prompt: "先看水下追鱼图，再在岸上梳毛图和母仔图里找身体和尾巴有没有弯起来。",
    note: "这些都是 AI 场景示意。不同图里的水獭姿势可以对比，毛里的小空气层和捕到鱼的过程看不出来。",
    questions: [
      { question: "游向小鱼的水獭，头和尾分别朝哪里？", answer: "头朝鱼，尾巴向身体后方伸展。" },
      { question: "哪张图里的水獭把身体弯得最明显？", answer: "第二张。岸上的水獭低头向内弯着身子。" },
    ],
  },
  illustrations: [
    {
      image: plate, title: "细长的身体和渐细的尾巴",
      alt: "AI 水彩示意中，一只欧亚水獭在清浅水中侧身游动，长尾从根部到尾尖逐渐变细。",
      caption: "欧亚水獭游动时，身体和渐细的尾巴可以伸展成一个连续的轮廓。",
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
