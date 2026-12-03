import type { SpeciesLearningProfile } from '../../types/species.js';

const tasPark = "https://parks.tas.gov.au/discovery-and-learning/wildlife/tasmanian-devil";
const adw = "https://animaldiversity.org/accounts/Sarcophilus_harrisii/";
const redList = "https://www.iucnredlist.org/species/40540/10331066";
const plate = "./images/learning/tasmanian-devil/broad-head-and-white-chest-mark.webp";
const chest = "./images/species/tasmanian-devil/02-observation.webp";
const side = "./images/species/tasmanian-devil/03-observation.webp";
const search = "./images/species/tasmanian-devil/04-observation.webp";
const den = "./images/species/tasmanian-devil/05-observation.webp";
const young = "./images/species/tasmanian-devil/06-observation.webp";

export const learningProfile = {
  version: 1,
  introduction: "袋獾有宽宽的头和黑色粗毛。有些袋獾胸前有一块白毛，头低下来闻地面时也可能看得到。",
  sections: [
    {
      key: "identity", title: "认识它",
      paragraphs: ["袋獾是有袋类动物，野生种群主要生活在澳大利亚的塔斯马尼亚。它体型敦实、头部宽，常见黑色的毛。"],
      sources: [tasPark, adw],
    },
    {
      key: "body", title: "看看它的身体",
      paragraphs: ["袋獾有强壮的下颌，两只耳朵短而圆。很多袋獾胸前有浅色花纹，形状会随个体而变化。"],
      bodyParts: [
        { name: "宽头和强壮下颌", explanation: "下颌有力，能撕开食物，也能咬碎一些较硬的部分。" },
        { name: "黑毛上的白斑", explanation: "有些个体白斑显眼，有些的浅色花纹很少。" },
      ],
      images: [plate],
      sources: [tasPark, adw],
    },
    {
      key: "habitat", title: "它的家在哪里",
      paragraphs: ["袋獾利用塔斯马尼亚的林地、灌丛和开阔地带。倒木下面、树洞和旧洞穴等地方能给它提供藏身处。"],
      images: [den],
      sources: [tasPark, adw],
    },
    {
      key: "foraging", title: "它怎样找到和吃下食物",
      paragraphs: ["袋獾常靠嗅觉寻找食物。它会吃已经死亡的动物，也会捕食一些小动物。边走边闻时，鼻子有时离地面很近。"],
      images: [search],
      sources: [tasPark, adw],
    },
    {
      key: "dailyLife", title: "它怎样生活",
      paragraphs: ["袋獾多在黄昏和夜里外出，白天常在有遮蔽的地方休息。在同一处有较多食物时，有时也会看到几只袋獾聚在一起。"],
      sources: [tasPark, adw],
    },
    {
      key: "growth", title: "幼兽怎样长大",
      paragraphs: ["小袋獾出生后会进入妈妈的育儿袋吃奶。长大后，它们也会待在较隐蔽的窝里，之后才逐渐离开母兽自己找食物。"],
      images: [young],
      sources: [tasPark, adw],
    },
    {
      key: "ecology", title: "它和周围的生命有什么关系",
      paragraphs: ["袋獾会吃掉死去动物的一些皮肉和骨头。通过取食这些动物遗体，它也参与了林地中物质的循环。"],
      sources: [tasPark, adw],
    },
    {
      key: "survival", title: "它现在过得怎么样",
      paragraphs: ["世界自然保护联盟（IUCN）在 2008 年的全球评估中，将袋獾列为“濒危”（EN）。可在袋獾之间传播的面部肿瘤曾使许多地方的袋獾数量下降。当地还在跟踪野外群体。"],
      sources: [redList, tasPark],
    },
  ],
  observation: {
    images: [chest, side, search],
    prompt: "在正面图里找胸前浅色毛，再从另外两张找贴近地面的一只鼻子。",
    note: "这些都是 AI 场景示意。可以看出白斑的位置和闻地面的姿势，画面本身无法显示它闻到了什么。",
    questions: [
      { question: "正面看时，白斑更靠耳朵还是胸口？", answer: "靠胸口，在深色的下巴下方。" },
      { question: "哪张图的鼻子最贴近地面？", answer: "最后一张。它低下头，把鼻口伸向落叶。" },
    ],
  },
  illustrations: [
    {
      image: plate, title: "宽头和胸前的浅斑",
      alt: "AI 水彩示意中，一只黑色袋獾站在落叶旁，头部宽，胸前带一块不规则浅斑。",
      caption: "袋獾的宽头和浅色胸斑在这个角度比较清楚。不同个体的浅色花纹会有变化。",
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
