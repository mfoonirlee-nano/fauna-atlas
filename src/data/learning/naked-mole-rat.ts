import type { SpeciesLearningProfile } from '../../types/species.js';

const speciesAccount = "https://doi.org/10.1644/0.706.1";
const mdd = "https://www.mammaldiversity.org/taxon/1001280/";
const taxonomyStudy = "https://doi.org/10.1038/s42003-025-09338-4";
const community = "https://doi.org/10.1126/science.7209555";
const litter = "https://doi.org/10.2307/1383241";
const redList = "https://doi.org/10.2305/IUCN.UK.2016-3.RLTS.T9987A22184136.en";
const plate = "./images/learning/naked-mole-rat/incisors-in-front-of-lips.webp";
const profile = "./images/species/naked-mole-rat/02-full-body-diagnostic-profile.webp";
const dig = "./images/species/naked-mole-rat/03-cooperative-digging-chain.webp";
const food = "./images/species/naked-mole-rat/04-partial-geophyte-feeding.webp";
const newborn = "./images/species/naked-mole-rat/05-breeding-female-with-pups.webp";
const nest = "./images/species/naked-mole-rat/06-nest-chamber-huddle.webp";

export const learningProfile = {
  version: 1,
  introduction: "裸鼹鼠在地下洞里用伸到嘴外的门齿咬松土。土松了，后面的同伴可以把土推开。",
  sections: [
    {
      key: "identity", title: "认识它",
      paragraphs: ["裸鼹鼠是东非的一种啮齿动物，体表的毛很稀，皮肤有细皱，眼睛小。它常和许多同伴住在同一套地洞里。"],
      sources: [mdd, speciesAccount],
    },
    {
      key: "body", title: "看看它的身体",
      paragraphs: ["裸鼹鼠的大门齿可以伸在嘴外。挖土时，牙后方的嘴唇和褶皱可以合起来，减少土进到嘴里。"],
      bodyParts: [
        { name: "露在外面的门齿", explanation: "门齿前端可以像小铲的边一样咬松土。" },
        { name: "短而有力的腿", explanation: "牙咬松土后，裸鼹鼠可以用脚刨开和推开土。" },
      ],
      images: [plate],
      sources: [speciesAccount],
    },
    {
      key: "habitat", title: "它的家在哪里",
      paragraphs: ["裸鼹鼠生活在东非部分比较干旱的地方。草地和灌木下面，洞道可以连到休息区和找到地下植物的地方。土经雨水浸湿后更容易挖。"],
      images: [dig],
      sources: [speciesAccount, taxonomyStudy],
    },
    {
      key: "foraging", title: "它怎样找到和吃下食物",
      paragraphs: ["它会吃植物长在地下的块根等部位，也从这些食物中获得水分。它在挖洞时找到地下植物，露出一部分后用门齿取食。"],
      images: [food],
      sources: [speciesAccount],
    },
    {
      key: "dailyLife", title: "它怎样生活",
      paragraphs: ["洞里的裸鼹鼠可以一起挖土、照顾幼崽。有的动物在前面把土咬松，后面的动物可以把松土向后扫。休息时，同伴常挨在一起。"],
      images: [nest],
      sources: [community, speciesAccount],
    },
    {
      key: "growth", title: "幼兽怎样长大",
      paragraphs: ["一个群体多由一只雌性生幼崽。小裸鼹鼠出生后靠母乳长大，同伴也会参与照顾。长大后，它们可以加入挖洞、找食物等活动。"],
      images: [newborn],
      sources: [litter, community],
    },
    {
      key: "ecology", title: "它和周围的生命有什么关系",
      paragraphs: ["裸鼹鼠挖长洞时会把部分土排到地面，留下土堆。在一些野外观察中，一大块地下植物只被咬走一部分，剩下的还会留在原处。"],
      sources: [speciesAccount],
    },
    {
      key: "survival", title: "它现在过得怎么样",
      paragraphs: ["世界自然保护联盟（IUCN）2016 年把当时所划定的裸鼹鼠列为全球“无危”（LC）。后来研究把原先归在这里的一部分动物分为另一个种，更新评估时需要按新的范围调查。"],
      sources: [redList, taxonomyStudy],
    },
  ],
  observation: {
    images: [profile, dig, food],
    prompt: "在全身近景先找伸出来的门齿，再看看成队挖土和找到块根的两张图中，裸鼹鼠头的位置。",
    note: "这些都是 AI 场景示意。可以辨认门齿和图里的动作位置，无法用静止图片确定每只动物实际承担哪些任务。",
    questions: [
      { question: "裸鼹鼠口边哪一部分最容易看清？", answer: "前方露在嘴外的浅色门齿。" },
      { question: "哪张图画出了裸鼹鼠的头靠近地下植物？", answer: "第三张。它的鼻口靠近右侧露出土的块根。" },
    ],
  },
  illustrations: [
    {
      image: plate, title: "门齿伸在嘴唇前方",
      alt: "AI 水彩近景中，一只裸鼹鼠靠近土壁，皱皮清楚，浅色门齿突出在嘴唇前。",
      caption: "裸鼹鼠可用伸到嘴唇外面的门齿啃松土壤。",
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
