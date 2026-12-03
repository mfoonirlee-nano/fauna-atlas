import type { SpeciesLearningProfile } from '../../types/species.js';

const rom = "https://burgess-shale.rom.on.ca/fossils/anomalocaris-canadensis/";
const model = "https://pmc.ncbi.nlm.nih.gov/articles/PMC10320336/";

const diagram = './images/learning/anomalocaris-canadensis/paired-appendages-and-swimming-flaps.webp';
const side = './images/species/anomalocaris-canadensis/02-observation.webp';
const head = './images/species/anomalocaris-canadensis/03-observation.webp';
const habitat = './images/species/anomalocaris-canadensis/05-observation.webp';
const views = './images/species/anomalocaris-canadensis/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: "加拿大奇虾头前伸出一对带刺的附肢，身子两边还排着一片片游泳用的叶片。",
  sections: [
    {
      key: 'identity',
      title: "认识加拿大奇虾",
      paragraphs: ["加拿大奇虾是寒武纪海洋中已经灭绝的动物。完整化石把过去分开认识的头前附肢、口部和身子连接在一起，科学家才逐渐看清它的外形。"],
      images: [side],
      sources: [rom, model],
    },
    {
      key: 'body',
      title: "分节附肢和身体侧叶哪里不同",
      paragraphs: ["头前一对附肢弯曲，能看到分节和较小的刺。身体两边还有一片片展开的侧叶，形状较扁。两类结构长在不同的位置。"],
      images: [diagram],
      sources: [rom, model],
    },
    {
      key: 'habitat',
      title: "它曾在什么海域生活",
      paragraphs: ["化石见于加拿大的不列颠哥伦比亚伯吉斯页岩。埋下动物的泥后来变成岩石。海水照到多深、动物经常在离海底多高处活动，仍要借模型推敲。"],
      images: [habitat],
      sources: [rom, model],
    },
    {
      key: 'foraging',
      title: "它可能怎样抓住食物",
      paragraphs: ["研究者用模型模拟弯曲的前附肢，发现这种结构适合抓取较软的小动物。测试不能支持用这些细刺压碎带硬壳的大猎物。"],
      images: [head],
      sources: [model],
    },
    {
      key: 'dailyLife',
      title: "两侧叶片怎样帮助游动",
      paragraphs: ["身体两侧排列的侧叶在水中可能起到推进作用，后部有扇形的小叶。研究人员根据化石轮廓和水流模型讨论它怎样移动，图中的游姿是复原。"],
      images: [views],
      sources: [rom, model],
    },
    {
      key: 'growth',
      title: "小奇虾是什么样子",
      paragraphs: ["有些化石只保存单独的附肢。研究成长时需要分清标本属于不同年龄还是不同种。现有材料难以展示这种奇虾从幼体到成体的各个步骤。"],
      sources: [rom, model],
    },
    {
      key: 'ecology',
      title: "它和其他寒武纪动物有什么关系",
      paragraphs: ["伯吉斯页岩还留下许多其他海生动物。研究软体猎物的模型能给古食物网提供一条线索，具体靠哪几种动物维生仍难确定。"],
      sources: [rom, model],
    },
    {
      key: 'survival',
      title: "它生活在什么年代",
      paragraphs: ["加拿大奇虾的代表性化石形成于寒武纪。它已经灭绝，化石证明它曾在那个时期出现，最后一只个体消失的日期没有保留下来。"],
      sources: [rom, model],
    },
  ],
  observation: {
    images: [side, head],
    prompt: "先在全身图找身体侧面的一排扁叶，再从头部图找前面一对弯曲的附肢。",
    note: "图集属于 AI 科学复原示意。附肢与侧叶形状来自化石，色彩、游姿和海水环境以绘画方式重建。",
    questions: [
      { question: "带刺的两条附肢在身体的哪一端？", answer: "在头前方。" },
      { question: "扁平的游泳侧叶沿着身体哪里排列？", answer: "沿左右两侧排开。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "奇虾的前附肢和游泳侧叶",
      alt: "AI 科学复原示意。加拿大奇虾头前有一对分节带刺的弯附肢，身体两边有成排扁平侧叶。",
      caption: "先找头前两条弯曲的附肢，再沿身体两侧找侧叶。颜色和水中姿态含复原选择。",
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
} as const satisfies SpeciesLearningProfile;
