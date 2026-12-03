import type { SpeciesLearningProfile } from '../../types/species.js';

const zoo = "https://animals.sandiegozoo.org/animals/hippo";
const adw = "https://animaldiversity.org/accounts/Hippopotamus_amphibius/";
const redList = "https://www.iucnredlist.org/species/10103/18567364";
const plate = "./images/learning/hippopotamus/eyes-ears-and-nostrils-at-waterline.webp";
const body = "./images/species/hippopotamus/02-body.webp";
const surface = "./images/species/hippopotamus/03-breathing.webp";
const underwater = "./images/species/hippopotamus/04-underwater.webp";
const grazing = "./images/species/hippopotamus/05-grazing.webp";
const river = "./images/species/hippopotamus/06-habitat.webp";

export const learningProfile = {
  version: 1,
  introduction: "河马在水里常只露出头顶的一部分。找一找，它的耳朵、眼睛和鼻孔都在水面上方。",
  sections: [
    {
      key: "identity", title: "认识它",
      paragraphs: ["河马是原生于非洲的大型哺乳动物。它身体粗壮，嘴很宽，白天经常待在水里。倭河马是河马科的另一种动物，体型较小。"],
      sources: [zoo, adw],
    },
    {
      key: "body", title: "看看它的身体",
      paragraphs: ["河马的眼睛、耳朵和鼻孔长在头部较高的位置，身体可以大部分留在水中。"],
      bodyParts: [
        { name: "靠近头顶的鼻孔", explanation: "鼻孔露在水面时能呼吸。河马潜到水下时，鼻孔可以闭起。" },
        { name: "较高的眼睛和耳朵", explanation: "把头抬到水面附近，河马就能看到岸边、留意周围的动静。" },
      ],
      images: [plate],
      sources: [zoo, adw],
    },
    {
      key: "habitat", title: "它的家在哪里",
      paragraphs: ["河马生活在撒哈拉以南非洲的河流和湖泊等淡水环境，身边还需要能上岸取食的草地。水深会随季节变化，河马也会换到条件合适的水域。"],
      images: [river],
      sources: [zoo, adw, redList],
    },
    {
      key: "foraging", title: "它怎样找到和吃下食物",
      paragraphs: ["河马主要吃草。它往往在傍晚离开水域，沿着经常走的小路去吃草。宽宽的嘴唇贴着地面，把草叶送入口中。"],
      images: [grazing],
      sources: [zoo, adw],
    },
    {
      key: "dailyLife", title: "它怎样生活",
      paragraphs: ["白天有时能看见几只河马一起在水里休息。在水底活动时，它会用脚蹬河底往前，隔一段时间再上来换气。"],
      images: [underwater],
      sources: [zoo, adw],
    },
    {
      key: "growth", title: "幼兽怎样长大",
      paragraphs: ["母河马通常一次生一只小河马，有时会在浅水中生产。小河马出生后跟着妈妈，可以在陆地上吃奶，也能在水中吃奶。"],
      sources: [zoo, adw],
    },
    {
      key: "ecology", title: "它和周围的生命有什么关系",
      paragraphs: ["河马从水里上岸吃草，反复踩过的地方会形成小路。一些小路在涨水时能让水流进低处，形成小鱼可以利用的水洼。"],
      sources: [adw],
    },
    {
      key: "survival", title: "它现在过得怎么样",
      paragraphs: ["世界自然保护联盟（IUCN）在 2016 年完成、2017 年发布的全球评估中，将河马列为“易危”（VU）。捕猎和合适的淡水栖息地减少，会给一些河马群带来压力。"],
      sources: [redList],
    },
  ],
  observation: {
    images: [body, surface, underwater],
    prompt: "在第一张找出鼻孔、眼睛和耳朵。再比较两张水里的图，看看什么时候能直接在水面换气。",
    note: "这些都是 AI 场景示意。画面能帮助观察呼吸部位和水线，水下图里的动作要结合一段录像才容易看清。",
    questions: [
      { question: "哪张水中图能看到鼻孔在水面之上？", answer: "第二张。眼睛和小耳朵也露在水面上。" },
      { question: "水下图里，身体下面露出的脚在哪里？", answer: "靠近河底。河马可以用脚蹬水底往前。" },
    ],
  },
  illustrations: [
    {
      image: plate, title: "眼睛、耳朵和鼻孔的位置",
      alt: "AI 水彩示意中，一只河马露出头部上方，鼻孔、眼睛和小耳朵都高于水线。",
      caption: "河马不用把整个头抬出水面，只要鼻孔露出就能换气。眼睛和耳朵也处在较高的位置。",
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
