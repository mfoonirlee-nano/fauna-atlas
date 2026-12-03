import type { SpeciesLearningProfile } from '../../types/species.js';

const cats = "https://www.catsg.org/living-species-jaguar";
const redList = "https://www.iucnredlist.org/species/15953/123791436";
const plate = "./images/learning/jaguar/rosettes-with-central-spots.webp";
const spots = "./images/species/jaguar/02-observation.webp";
const wade = "./images/species/jaguar/03-observation.webp";
const trail = "./images/species/jaguar/04-observation.webp";
const rest = "./images/species/jaguar/05-observation.webp";
const young = "./images/species/jaguar/06-observation.webp";

export const learningProfile = {
  version: 1,
  introduction: "美洲豹的身侧有一圈圈黑色斑纹。一些斑圈里面还带一个或几个小黑点，走近看才容易找到。",
  sections: [
    {
      key: "identity", title: "认识它",
      paragraphs: ["美洲豹是生活在美洲的大型猫科动物。它肩背厚实、脑袋宽，睁着眼睛看前方时，能看到一对短圆耳朵。"],
      sources: [cats],
    },
    {
      key: "body", title: "看看它的身体",
      paragraphs: ["美洲豹身侧的深色斑纹像没围全的圆环。部分斑圈里还有更小的黑点，头和脚上的许多斑则小得多。"],
      bodyParts: [
        { name: "带小黑点的斑圈", explanation: "在肩后或身体侧面找同一圈斑，看看圈里有没有黑点。" },
        { name: "厚实的四肢", explanation: "腿和脚掌支撑着宽壮的身体，也帮助它在河岸和湿地活动。" },
      ],
      images: [plate],
      sources: [cats],
    },
    {
      key: "habitat", title: "它的家在哪里",
      paragraphs: ["美洲豹会利用森林、林地、草地和湿地，在许多地区常在水边活动。它可以涉过浅水，也能游过水道。"],
      images: [wade],
      sources: [cats, redList],
    },
    {
      key: "foraging", title: "它怎样找到和吃下食物",
      paragraphs: ["美洲豹多悄悄接近猎物，等到距离够近才扑上去。它能在林间接近陆地动物，也会到水边捕食。"],
      images: [trail],
      sources: [cats],
    },
    {
      key: "dailyLife", title: "它怎样生活",
      paragraphs: ["美洲豹通常独自活动，会沿林地和水边移动。它能在浓密的树荫下歇息，也会通过气味或抓痕留下活动线索。"],
      images: [rest],
      sources: [cats],
    },
    {
      key: "growth", title: "幼兽怎样长大",
      paragraphs: ["小美洲豹出生后由母豹照顾，早期靠喝奶长大。它们之后会跟着母豹走动、逐渐练习捕猎，长成后开始独自生活。"],
      images: [young],
      sources: [cats],
    },
    {
      key: "ecology", title: "它和周围的生命有什么关系",
      paragraphs: ["美洲豹是大型捕食动物。在一些水网密布的地方，它会捕食水豚或凯门鳄。在别处却可能常捉鹿或西貒等动物，猎物种类取决于当地环境。"],
      sources: [cats, redList],
    },
    {
      key: "survival", title: "它现在过得怎么样",
      paragraphs: ["世界自然保护联盟（IUCN）在 2016 年完成、2017 年发布的全球评估中，将美洲豹列为“近危”（NT），2018 年发布勘误版。林地被切开和人类冲突会让一些当地群体更难在连通的地方活动。"],
      sources: [redList, cats],
    },
  ],
  observation: {
    images: [spots, wade],
    prompt: "先沿着第一张图里美洲豹的背和身侧找斑圈，再看第二张里的水面到了腿的哪里。",
    note: "两张都是 AI 场景示意。斑圈可以拿来练习观察，真实个体的花纹和涉水动作要用实地照片或录像核对。",
    questions: [
      { question: "哪些地方的斑纹容易看见圈里的黑点？", answer: "肩后和身体侧面的斑圈较大，部分斑圈中央有小黑点。" },
      { question: "涉水图里，身体和尾巴都在水下吗？", answer: "身体仍高于水面，腿的下部进入水中。" },
    ],
  },
  illustrations: [
    {
      image: plate, title: "斑圈和圈中的小黑点",
      alt: "AI 水彩侧面近景中，一只美洲豹露出宽头和肩背，体侧有几道带小黑点的深色斑圈。",
      caption: "留意体侧的深色斑圈。有些斑圈里有小黑点，也有一些圈中没有明显黑点。",
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
