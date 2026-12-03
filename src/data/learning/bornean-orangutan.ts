import type { SpeciesLearningProfile } from '../../types/species.js';

const zoo = "https://nationalzoo.si.edu/animals/orangutan";
const mdd = "https://www.mammaldiversity.org/taxon/1000722/";
const seeds = "https://pmc.ncbi.nlm.nih.gov/articles/PMC6007347/";
const redList = "https://doi.org/10.2305/IUCN.UK.2024-1.RLTS.T17975A259043172.en";
const plate = "./images/learning/bornean-orangutan/long-arm-and-branch-grip.webp";
const grip = "./images/species/bornean-orangutan/02-observation.webp";
const face = "./images/species/bornean-orangutan/03-observation.webp";
const fruit = "./images/species/bornean-orangutan/04-observation.webp";
const nest = "./images/species/bornean-orangutan/05-observation.webp";
const infant = "./images/species/bornean-orangutan/06-observation.webp";

export const learningProfile = {
  version: 1,
  introduction: "婆罗洲猩猩能伸长手臂拉住树枝，换到另一根枝上，也能把树枝拉到身边够果子。",
  sections: [
    {
      key: "identity", title: "认识它",
      paragraphs: ["婆罗洲猩猩是大型类人猿，野生种群生活在婆罗洲。它有红褐色的长毛，也是当地树冠里体型最大的动物之一。"],
      sources: [mdd, zoo],
    },
    {
      key: "body", title: "看看它的身体",
      paragraphs: ["婆罗洲猩猩的手臂比腿长。部分成年雄性的脸两侧还会长出宽大的颊垫。"],
      bodyParts: [
        { name: "很长的前臂和手", explanation: "在树上移动时，长手臂能先够到前方的枝，手指合拢后可以抓住枝条。" },
        { name: "脸颊两侧的厚垫", explanation: "部分成年雄性会长出厚颊垫，脸两边显得更宽。" },
      ],
      images: [plate, face],
      sources: [zoo],
    },
    {
      key: "habitat", title: "它的家在哪里",
      paragraphs: ["婆罗洲猩猩常在婆罗洲的低地热带森林活动，也利用一些泥炭沼泽森林。相邻树木的枝条靠得较近时，它可以在树之间移动寻找食物。"],
      sources: [mdd, zoo, redList],
    },
    {
      key: "foraging", title: "它怎样找到和吃下食物",
      paragraphs: ["婆罗洲猩猩常吃果实，也会吃叶、树皮和昆虫。它能抓住一根枝条，把枝上的果子或叶子拉到身边。"],
      images: [fruit],
      sources: [zoo, redList],
    },
    {
      key: "dailyLife", title: "它怎样生活",
      paragraphs: ["婆罗洲猩猩通常分散活动，母亲常带着幼仔。到了休息的时候，它会把枝条弯拢，再添上叶子，搭出能躺下的树上睡窝。"],
      images: [nest],
      sources: [zoo, redList],
    },
    {
      key: "growth", title: "幼兽怎样长大",
      paragraphs: ["小猩猩在早期会抓住妈妈的毛，跟着她在树上移动。它要跟妈妈生活好几年，慢慢学会吃哪些果子、怎样换枝和搭窝。"],
      images: [infant],
      sources: [zoo],
    },
    {
      key: "ecology", title: "它和周围的生命有什么关系",
      paragraphs: ["婆罗洲猩猩吞食一些果实后，有的种子能随粪便落到别处。在婆罗洲中部的研究记录里，有些经过这段路的种子还能萌发。"],
      sources: [seeds],
    },
    {
      key: "survival", title: "它现在过得怎么样",
      paragraphs: ["世界自然保护联盟（IUCN）将婆罗洲猩猩列为全球“极危”（CR）。评估完成于 2016 年，修订版于 2024 年发布。砍伐、火灾和捕猎会使一些猩猩失去生活空间。"],
      sources: [redList],
    },
  ],
  observation: {
    images: [grip, nest],
    prompt: "先看第一张手臂向哪边伸，再看看另一张的手和身旁哪些枝叶相接。",
    note: "两张都是 AI 场景示意。画里能辨认握枝的位置，树窝从开始到搭好的过程需要继续观察。",
    questions: [
      { question: "第一张图里，哪只手抓住了身体上方的树枝？", answer: "图左侧伸得较高的那只手。手臂从肩部伸向上方。" },
      { question: "第二张图里，哪几样东西能托住猩猩？", answer: "下面的粗枝和周围聚拢的枝叶。" },
    ],
  },
  illustrations: [
    {
      image: plate, title: "长手臂伸向树枝",
      alt: "AI 水彩示意中，一只婆罗洲猩猩坐在树枝上，一只长手臂伸向上方握住另一段枝。",
      caption: "看猩猩从肩膀伸出去的长手臂。手抓住上方树枝时，身体仍能坐在下方的粗枝上。",
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
