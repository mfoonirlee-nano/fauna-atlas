import type { SpeciesLearningProfile } from '../../types/species.js';

const museum = "https://australian.museum/learn/animals/mammals/quokka/";
const zoo = "https://perthzoo.wa.gov.au/data/animals/quokka";
const redList = "https://doi.org/10.2305/IUCN.UK.2020-1.RLTS.T20165A166611530.en";
const plate = "./images/learning/quokka/short-tail-and-hind-feet.webp";
const side = "./images/species/quokka/03-observation.webp";
const hop = "./images/species/quokka/04-observation.webp";
const browse = "./images/species/quokka/05-observation.webp";
const shade = "./images/species/quokka/06-observation.webp";

export const learningProfile = {
  version: 1,
  introduction: "短尾矮袋鼠在澳大利亚的灌丛里吃嫩叶。它的前脚小，后脚往前蹬时能带着身体跳过去。",
  sections: [
    {
      key: "identity", title: "认识它",
      paragraphs: ["短尾矮袋鼠是澳大利亚的小型有袋类动物。它和袋鼠同属袋鼠科，身形比较圆，耳朵短圆，尾巴也较短。"],
      sources: [museum, zoo],
    },
    {
      key: "body", title: "看看它的身体",
      paragraphs: ["它脸上的毛较短，耳朵周围有细毛。找食物时，前脚可以扶住植物，迈步和跳动时常能看清比前脚更大的后脚。"],
      bodyParts: [
        { name: "后脚", explanation: "短尾矮袋鼠会用两只后脚蹬地跳，也能在灌丛间走动。" },
        { name: "较短的尾巴", explanation: "尾巴向尾尖变细，上面的毛比身上的少。" },
      ],
      images: [plate],
      sources: [museum, zoo],
    },
    {
      key: "habitat", title: "它的家在哪里",
      paragraphs: ["短尾矮袋鼠生活在西澳大利亚的西南部，包括一些近岸岛屿。澳大利亚大陆上的群体常利用溪流或湿地旁的密灌丛，岛上的群体也能住在较干的灌木地。"],
      images: [shade],
      sources: [museum, zoo, redList],
    },
    {
      key: "foraging", title: "它怎样找到和吃下食物",
      paragraphs: ["它会吃草和树叶，较喜欢新长出来的嫩叶。要够到近前的枝子时，有时会用前脚扶住，再用嘴咬下叶子。"],
      images: [browse],
      sources: [museum, zoo],
    },
    {
      key: "dailyLife", title: "它怎样生活",
      paragraphs: ["短尾矮袋鼠多在夜间活动，白天会在密灌丛下歇息。它能沿着草木间走惯的小路移动，走几步后也会跳过不平的地方。"],
      images: [hop],
      sources: [museum, zoo],
    },
    {
      key: "growth", title: "幼兽怎样长大",
      paragraphs: ["母兽通常一次生一只幼崽。小短尾矮袋鼠在育儿袋里吃奶，约半年后开始离开育儿袋，之后还会跟在妈妈附近喝奶。"],
      sources: [museum, zoo],
    },
    {
      key: "ecology", title: "它和周围的生命有什么关系",
      paragraphs: ["一些西澳大陆的短尾矮袋鼠群体会受到引入的赤狐捕食。不同地方的捕食者和灌丛条件有差别，袋鼠也会利用密植被隐蔽。"],
      sources: [museum, redList],
    },
    {
      key: "survival", title: "它现在过得怎么样",
      paragraphs: ["世界自然保护联盟（IUCN）将短尾矮袋鼠列为全球“易危”（VU）。这份评估完成于 2012 年，后于 2020 年修订。栖息地减少和引入的捕食者会影响一些大陆群体。"],
      sources: [redList, museum],
    },
  ],
  observation: {
    images: [side, hop, browse],
    prompt: "看它在地上移动时，哪两只脚较大。再找它吃叶子时用哪一对脚扶着枝子。",
    note: "这些都是分别生成的 AI 场景示意，用来比较身体和姿势。较远的脚有时会被身体挡住。",
    questions: [
      { question: "侧身时，尾巴从哪里向后伸出？", answer: "从身体后面、靠近后脚的地方伸出，贴近地面。" },
      { question: "最后一张里，它的前脚靠着什么？", answer: "靠着灌木的叶子和小枝，嘴也靠近叶子。" },
    ],
  },
  illustrations: [
    {
      image: plate, title: "后脚、前脚和尾巴",
      alt: "AI 水彩示意中，一只短尾矮袋鼠侧身停在地面，后脚比前脚大，颜色较深的细尾向身后延伸。",
      caption: "它的前脚较小，后脚更长。细尾巴向后伸，越到末端越细。",
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
