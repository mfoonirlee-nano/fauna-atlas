import type { SpeciesLearningProfile } from '../../types/species.js';

const zoo = "https://animals.sandiegozoo.org/animals/okapi";
const mdd = "https://www.mammaldiversity.org/taxon/1006343/";
const redList = "https://doi.org/10.2305/IUCN.UK.2015-4.RLTS.T15188A51140517.en";
const plate = "./images/learning/okapi/striped-legs-and-rump.webp";
const rump = "./images/species/okapi/02-observation.webp";
const face = "./images/species/okapi/03-observation.webp";
const eating = "./images/species/okapi/04-observation.webp";
const forest = "./images/species/okapi/05-observation.webp";
const calf = "./images/species/okapi/06-observation.webp";

export const learningProfile = {
  version: 1,
  introduction: "霍加狓的身体大部分是深褐色，腿和臀部却有浅色横纹。它会在林下伸长舌头，从枝上卷下来叶子。",
  sections: [
    {
      key: "identity", title: "认识它",
      paragraphs: ["霍加狓是长颈鹿科的动物，野生种群生活在刚果民主共和国。它颈部较长，耳朵宽大，臀部和腿上的浅纹很显眼。"],
      sources: [zoo, mdd],
    },
    {
      key: "body", title: "看看它的身体",
      paragraphs: ["浅色的横纹最集中在臀部和腿上，深褐色的背和颈部没有这些横纹。"],
      bodyParts: [
        { name: "有浅色横纹的腿", explanation: "在林子里看见带条纹的腿时，还可以找一找同一只动物深色的身体。" },
        { name: "长而灵活的舌头", explanation: "舌头伸出后能卷住枝条上的叶和嫩芽，把食物送进嘴里。" },
      ],
      images: [plate],
      sources: [zoo],
    },
    {
      key: "habitat", title: "它的家在哪里",
      paragraphs: ["霍加狓住在刚果民主共和国的热带雨林。高树下长着蕨类、灌木和较小的树，霍加狓会在这些有遮蔽的地方找叶子。"],
      images: [forest],
      sources: [zoo, mdd, redList],
    },
    {
      key: "foraging", title: "它怎样找到和吃下食物",
      paragraphs: ["它吃树叶、嫩芽和枝上的其他植物部分。需要够到叶子时，它能伸出舌头把叶子卷下来，甚至够到鼻子前上方的枝。"],
      images: [eating],
      sources: [zoo],
    },
    {
      key: "dailyLife", title: "它怎样生活",
      paragraphs: ["霍加狓常独自走动。有时它会沿较固定的小路活动，也会留下气味，其他霍加狓经过时可能闻到。"],
      sources: [zoo, redList],
    },
    {
      key: "growth", title: "幼兽怎样长大",
      paragraphs: ["母霍加狓通常一次生一只幼仔。小霍加狓出生后早期常藏在植被里休息，母兽会回来给它喂奶。之后，它才越来越常跟着母兽走。"],
      images: [calf],
      sources: [zoo],
    },
    {
      key: "ecology", title: "它和周围的生命有什么关系",
      paragraphs: ["霍加狓取食林下的枝叶，也是当地食物网的一部分。花豹有时会捕食霍加狓，茂密林下的遮蔽对幼仔也有用。"],
      sources: [zoo, redList],
    },
    {
      key: "survival", title: "它现在过得怎么样",
      paragraphs: ["世界自然保护联盟（IUCN）在 2015 年的全球评估中，将霍加狓列为“濒危”（EN）。捕猎和雨林栖息地减少是它面临的压力，保护区也会调查林中的霍加狓。"],
      sources: [redList],
    },
  ],
  observation: {
    images: [rump, face, eating],
    prompt: "先在后侧全身图里找几道浅纹，再看头部近景和吃叶的图。哪两处外形适合分别从远处和近处辨认？",
    note: "这些都是 AI 场景示意。条纹位置和耳朵形状可以用来练习观察，实际花纹因个体而异。",
    questions: [
      { question: "图里浅色的细条纹主要长在哪里？", answer: "集中在臀部和腿的上部，躯干大部分颜色较深。" },
      { question: "哪张图里的头抬得最高？", answer: "最后一张。霍加狓把鼻口伸向枝上的叶子。" },
    ],
  },
  illustrations: [
    {
      image: plate, title: "深褐身体和浅纹腿",
      alt: "AI 水彩示意中，一只霍加狓侧身站着，颈背深褐，臀部和腿有深浅相间的横纹。",
      caption: "霍加狓的浅纹多见于臀部和腿上。沿着背部再看，就能发现那里以深褐色为主。",
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
