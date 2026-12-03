import type { SpeciesLearningProfile } from '../../types/species.js';

const zoo = "https://perthzoo.wa.gov.au/animal/numbat";
const mdd = "https://www.mammaldiversity.org/taxon/1000219/";
const adw = "https://animaldiversity.org/accounts/Myrmecobius_fasciatus/";
const redList = "https://www.iucnredlist.org/species/14222/21949380";
const plate = "./images/learning/numbat/eye-stripe-and-banded-back.webp";
const nose = "./images/species/numbat/02-observation.webp";
const bands = "./images/species/numbat/03-observation.webp";
const walk = "./images/species/numbat/04-observation.webp";
const hollow = "./images/species/numbat/05-observation.webp";
const day = "./images/species/numbat/06-observation.webp";

export const learningProfile = {
  version: 1,
  introduction: "袋食蚁兽的背后半段有浅色横纹。白天，它会在落叶和枯木旁低头寻找白蚁。",
  sections: [
    {
      key: "identity", title: "认识它",
      paragraphs: ["袋食蚁兽是澳大利亚的小型有袋类动物。它有长尖的鼻口，眼睛两旁各有一道深色纹，背部靠后常有浅色横纹。"],
      sources: [zoo, mdd],
    },
    {
      key: "body", title: "看看它的身体",
      paragraphs: ["袋食蚁兽颈前和肩部常偏红褐，背后半部的浅色横纹很显眼。它有短腿和一条蓬松的长尾。"],
      bodyParts: [
        { name: "尖鼻口和细长舌头", explanation: "鼻口能靠近松土的窄缝，长舌伸进缝里能粘起白蚁。" },
        { name: "背部靠后的横纹", explanation: "浅色条纹集中在背后半段，和肩部的红褐色毛形成对比。" },
      ],
      images: [plate],
      sources: [zoo, adw],
    },
    {
      key: "habitat", title: "它的家在哪里",
      paragraphs: ["袋食蚁兽的天然残存群体在西澳大利亚，有些保护地也进行了再引入。它需要能找到白蚁的林地，也会利用空心枯木和地下洞穴休息。"],
      images: [hollow],
      sources: [mdd, adw, redList],
    },
    {
      key: "foraging", title: "它怎样找到和吃下食物",
      paragraphs: ["袋食蚁兽主要吃白蚁。它先用鼻子在浅土和落叶附近找，再用前爪扒开松散土层，用舌头把白蚁粘起来。"],
      images: [nose],
      sources: [zoo, adw],
    },
    {
      key: "dailyLife", title: "它怎样生活",
      paragraphs: ["袋食蚁兽白天活动，有时把大半时间花在觅食上。天气太热时，它可以进空心木或洞里歇一歇，再在较凉的时候出来。"],
      images: [day],
      sources: [zoo],
    },
    {
      key: "growth", title: "幼兽怎样长大",
      paragraphs: ["小袋食蚁兽出生后会贴在母亲腹下吃奶。雌兽没有封闭的育儿袋，幼崽长大一些后会留在窝里，等母兽回来。"],
      sources: [zoo, adw],
    },
    {
      key: "ecology", title: "它和周围的生命有什么关系",
      paragraphs: ["白蚁有时会来到较浅的土层，袋食蚁兽这时比较容易够到它们。白蚁在接近地表的时间会随冷暖而变化，袋食蚁兽的觅食时间也会改变。"],
      sources: [zoo],
    },
    {
      key: "survival", title: "它现在过得怎么样",
      paragraphs: ["世界自然保护联盟（IUCN）在 2015 年完成、2016 年发布的全球评估中，将袋食蚁兽列为“濒危”（EN）。这份评估已标记为需要更新。林地减少、赤狐和野化家猫捕食，都给一些地方的袋食蚁兽带来压力。"],
      sources: [redList, zoo],
    },
  ],
  observation: {
    images: [bands, walk, hollow],
    prompt: "从侧面沿背部找浅色横纹，再找哪张图里尾巴伸得较高，最后到枯木图中找有阴影的开口。",
    note: "这些都是 AI 场景示意。可以比较条纹、腿和洞口位置，看不到洞的里面。",
    questions: [
      { question: "浅横纹更多在肩附近还是背的后半段？", answer: "背的后半段。头和肩附近主要是较深的纹或红褐色毛。" },
      { question: "第三张图里，哪一处可以遮住部分阳光？", answer: "空心木内部。袋食蚁兽可以进去躲避高温。" },
    ],
  },
  illustrations: [
    {
      image: plate, title: "眼边深纹和后背浅条纹",
      alt: "AI 水彩侧面示意中，一只袋食蚁兽站在枯枝旁，眼边有深色细纹，较深的后背有一道道浅横纹。",
      caption: "从眼睛附近找深色细纹，再沿着身体后半段找浅色横纹。花纹位置是观察袋食蚁兽的线索。",
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
