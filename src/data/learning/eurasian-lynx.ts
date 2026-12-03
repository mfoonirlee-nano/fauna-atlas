import type { SpeciesLearningProfile } from '../../types/species.js';

const catGroup = "https://www.catsg.org/living-species-eurasianlynx";
const redList = "https://www.iucnredlist.org/species/12519/121707666";
const plate = "./images/learning/eurasian-lynx/ear-tufts-short-tail-and-wide-paws.webp";
const side = "./images/species/eurasian-lynx/02-observation.webp";
const ears = "./images/species/eurasian-lynx/03-observation.webp";
const tracks = "./images/species/eurasian-lynx/04-observation.webp";
const stalk = "./images/species/eurasian-lynx/05-observation.webp";
const cub = "./images/species/eurasian-lynx/06-observation.webp";

export const learningProfile = {
  version: 1,
  introduction: "欧亚猞猁耳尖长着深色毛簇，尾巴短，脚掌很宽。冬天脚掌的毛更密，走在雪上时就能派上用场。",
  sections: [
    {
      key: "identity", title: "认识它",
      paragraphs: ["欧亚猞猁是猫科动物，生活在欧洲和亚洲的部分地区。它的身体有的斑点很显眼，有的比较淡，短尾末端通常为深色。"],
      sources: [catGroup],
    },
    {
      key: "body", title: "看看它的身体",
      paragraphs: ["辨认猞猁时，可以沿耳朵找到耳尖的细毛簇，再看看尾巴有多短。它在冷季还会长出较密的脚毛。"],
      bodyParts: [
        { name: "耳尖的毛簇", explanation: "两只耳朵顶端有尖尖的深色毛束，轮廓比较容易辨认。" },
        { name: "宽脚掌", explanation: "宽掌和冬季较密的脚毛有助于把重量分散到雪面上。" },
      ],
      images: [plate],
      sources: [catGroup],
    },
    {
      key: "habitat", title: "它的家在哪里",
      paragraphs: ["欧亚猞猁可以利用森林、山地和一些较开阔的地方，常需要能藏身的岩石、草或灌木。不同地区有不同的积雪和植被条件。"],
      images: [tracks],
      sources: [catGroup, redList],
    },
    {
      key: "foraging", title: "它怎样找到和吃下食物",
      paragraphs: ["欧亚猞猁捕猎时会贴近地面，悄悄靠近猎物，再突然扑上去。草和岩石能挡住它的一部分身体。"],
      images: [stalk],
      sources: [catGroup],
    },
    {
      key: "dailyLife", title: "它怎样生活",
      paragraphs: ["欧亚猞猁多独自活动，黄昏、夜里或清早常出来寻找食物。它们也会在领地内留下气味，与经过的同类传递线索。"],
      sources: [catGroup],
    },
    {
      key: "growth", title: "幼兽怎样长大",
      paragraphs: ["幼崽常出生在遮蔽处，早期由母兽喂奶。大一些后，小猞猁会从藏身处出来，跟着妈妈移动和学习捕猎。"],
      images: [cub],
      sources: [catGroup],
    },
    {
      key: "ecology", title: "它和周围的生命有什么关系",
      paragraphs: ["欧亚猞猁在许多地区捕食小型有蹄类。在青藏高原等一些地方，研究者也在它的食物记录里找到野兔和鼠兔。哪些猎物多，往往与当地环境有关。"],
      sources: [catGroup],
    },
    {
      key: "survival", title: "它现在过得怎么样",
      paragraphs: ["世界自然保护联盟（IUCN）在 2014 年完成、2015 年发布的全球评估中，将欧亚猞猁列为“无危”（LC）。2017 年发布勘误版，这份全球评估已标记为需要更新。一些局地种群的栖息地被道路分隔，仍需分别调查。"],
      sources: [redList, catGroup],
    },
  ],
  observation: {
    images: [ears, side, tracks],
    prompt: "先在近景里找耳尖的毛簇，再在全身和雪地图里找短尾、较宽的脚掌。",
    note: "这些都是 AI 场景示意。可比较轮廓，脚印在软雪中的深浅还和雪质、体重、步态有关。",
    questions: [
      { question: "耳朵顶端伸出的深色细线是什么？", answer: "是耳尖的长毛簇，长在耳朵轮廓的尖端。" },
      { question: "从侧后方看，这只猞猁的尾巴长到哪里？", answer: "它很短，只在身体后面伸出一小段，尾尖较深。" },
    ],
  },
  illustrations: [
    {
      image: plate, title: "尖耳毛簇、短尾和宽掌",
      alt: "AI 水彩示意中，一只欧亚猞猁站在薄雪中，耳尖有深色毛簇，短尾末端颜色深，前掌宽。",
      caption: "可以分别找到耳尖毛簇、深色的短尾尖，以及落在雪地上的宽前掌。",
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
