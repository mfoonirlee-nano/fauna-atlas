import type { SpeciesLearningProfile } from '../../types/species.js';

const polar = "https://npolar.no/en/species/arctic-fox/";
const adw = "https://animaldiversity.org/accounts/Vulpes_lagopus/";
const redList = "https://www.iucnredlist.org/species/899/57549321";
const plate = "./images/learning/arctic-fox/rounded-ears-and-dense-winter-coat.webp";
const white = "./images/species/arctic-fox/02-observation.webp";
const summer = "./images/species/arctic-fox/03-observation.webp";
const curl = "./images/species/arctic-fox/04-observation.webp";
const shore = "./images/species/arctic-fox/05-observation.webp";
const young = "./images/species/arctic-fox/06-observation.webp";

export const learningProfile = {
  version: 1,
  introduction: "北极狐有短圆耳朵和密密的毛。蜷在雪地上时，它还可以把蓬松的尾巴绕到身旁。",
  sections: [
    {
      key: "identity", title: "认识它",
      paragraphs: ["北极狐是犬科动物，生活在北极苔原和一些寒冷的岛屿上。与同属的许多狐狸相比，它脸较短，耳朵也更小、更圆。"],
      sources: [polar, adw],
    },
    {
      key: "body", title: "看看它的身体",
      paragraphs: ["雪地里的北极狐冬毛很密。耳朵边缘小而圆，尾巴厚实，脚底也有毛。"],
      bodyParts: [
        { name: "短圆的耳朵", explanation: "耳朵较小，能减少露在寒风中的部分。" },
        { name: "厚冬毛", explanation: "冬毛可以帮助保暖，脚掌下的毛也能隔开寒冷的地面。" },
      ],
      images: [plate],
      sources: [polar, adw],
    },
    {
      key: "habitat", title: "它的家在哪里",
      paragraphs: ["北极狐沿北极苔原分布，一些生活在岛屿海岸附近，也有群体住在山地苔原。不同地方的地面在各季节会有雪、岩石和低矮植物。"],
      images: [shore],
      sources: [polar, redList],
    },
    {
      key: "foraging", title: "它怎样找到和吃下食物",
      paragraphs: ["北极狐会吃能遇到的食物。部分大陆群体常捕食旅鼠等小动物，一些海岸群体会找海鸟、鸟蛋，或取食海岸冲上来的动物遗体。"],
      sources: [polar, adw],
    },
    {
      key: "dailyLife", title: "它怎样生活",
      paragraphs: ["白色型北极狐冬天的毛大部分为白色，夏天背部变为灰褐色。蓝色型则多保持较深的毛色。北极狐也会蜷起身子，把尾巴搭在身体附近歇息。"],
      images: [summer, curl],
      sources: [polar, adw],
    },
    {
      key: "growth", title: "幼兽怎样长大",
      paragraphs: ["幼狐出生在洞中，早期靠吃奶长大。以后会在洞口附近活动，两只成年狐常一起给幼狐带食物。"],
      images: [young],
      sources: [polar, adw],
    },
    {
      key: "ecology", title: "它和周围的生命有什么关系",
      paragraphs: ["苔原上有些北极狐以旅鼠为主要食物，遇上旅鼠多的年份，幼狐往往更容易得到食物。沿海地点能找到其他食物，北极狐和猎物的关系也会随地点而变。"],
      sources: [polar, adw],
    },
    {
      key: "survival", title: "它现在过得怎么样",
      paragraphs: ["世界自然保护联盟（IUCN）在 2014 年的全球评估中，将北极狐列为“无危”（LC），这份评估已标记为需要更新。各地的情况有差别，例如斯堪的纳维亚半岛部分山地的群体仍需要保护。"],
      sources: [redList, polar],
    },
  ],
  observation: {
    images: [white, summer, curl],
    prompt: "先找两张站立图的耳朵，再比较背毛颜色。最后看看蜷着的北极狐把尾巴放到哪里。",
    note: "三张都是 AI 场景示意。前两张演示白色型的冬毛和夏毛，野外也能见到其他色型。",
    questions: [
      { question: "哪张站立图里的背部是灰褐色？", answer: "第二张，画的是白色型在夏天的毛。" },
      { question: "最后一张里，尾巴在身体旁还是伸向远处？", answer: "在身体旁，蓬松尾巴绕到了脸前附近。" },
    ],
  },
  illustrations: [
    {
      image: plate, title: "短圆耳朵和密冬毛",
      alt: "AI 水彩示意中，一只冬毛为白色的北极狐坐在雪边，耳朵短圆，细密被毛覆盖身体，长尾蜷在身旁。",
      caption: "这是一只冬天换上白色厚毛的北极狐。短圆耳朵露出头顶，长尾绕在身边。",
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
