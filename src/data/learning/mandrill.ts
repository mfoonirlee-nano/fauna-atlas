import type { SpeciesLearningProfile } from '../../types/species.js';

const zoo = "https://animals.sandiegozoo.org/animals/mandrill";
const redList = "https://www.iucnredlist.org/species/12754/17952325";
const fruitStudy = "https://pubmed.ncbi.nlm.nih.gov/40097860/";
const plate = "./images/learning/mandrill/red-nose-and-blue-ridges.webp";
const face = "./images/species/mandrill/02-observation.webp";
const comparison = "./images/species/mandrill/03-observation.webp";
const floor = "./images/species/mandrill/04-observation.webp";
const fruit = "./images/species/mandrill/05-observation.webp";
const branch = "./images/species/mandrill/06-observation.webp";

export const learningProfile = {
  version: 1,
  introduction: "有些成年雄山魈鼻梁是红色的，两侧还有蓝色的隆起。远看就能发现颜色，近看还能看见蓝色皮肤的纹路。",
  sections: [
    {
      key: "identity", title: "认识它",
      paragraphs: ["山魈是生活在非洲中西部森林的猴类动物。它身体结实，尾巴很短，长着突出的鼻口。成年雄性的脸上常有鲜明的红色和蓝色。"],
      sources: [zoo, redList],
    },
    {
      key: "body", title: "看看它的身体",
      paragraphs: ["成年雄山魈的鼻梁常是红色，鼻子两旁有几道蓝色的皮肤隆起。雌性、幼兽以及有些雄性的颜色较淡。"],
      bodyParts: [
        { name: "红色的鼻梁", explanation: "红色多集中在突出的鼻梁中央和鼻尖附近。" },
        { name: "蓝色隆起", explanation: "蓝色在鼻梁两侧，可以沿着皮肤上的凸起看见几道纹路。" },
      ],
      images: [plate],
      sources: [zoo],
    },
    {
      key: "habitat", title: "它的家在哪里",
      paragraphs: ["山魈主要生活在热带森林。它会在林下的地面和低处的枝条之间活动，有时也到林地边缘或林中开阔处找东西吃。"],
      images: [floor],
      sources: [zoo, redList],
    },
    {
      key: "foraging", title: "它怎样找到和吃下食物",
      paragraphs: ["山魈吃果实、种子和一些其他植物部分，也会吃昆虫。它会在地上找落下来的果实，也可以爬到树上取食。"],
      images: [fruit],
      sources: [zoo, fruitStudy],
    },
    {
      key: "dailyLife", title: "它怎样生活",
      paragraphs: ["山魈常成群活动，在地面走动，休息时也会用树枝。它能用叫声和气味向其他山魈传递线索。"],
      images: [branch],
      sources: [zoo],
    },
    {
      key: "growth", title: "幼兽怎样长大",
      paragraphs: ["母山魈通常一次生一只幼仔。幼仔先抓住妈妈的身体吃奶，随后开始自己在近处走动，在同伴身边练习寻找食物。"],
      sources: [zoo],
    },
    {
      key: "ecology", title: "它和周围的生命有什么关系",
      paragraphs: ["加蓬洛佩的一项长期研究发现，当林里不同树种陆续结果时，当地山魈吃的果实也会变化。油棕果是那个研究地点经常记录到的食物。"],
      sources: [fruitStudy],
    },
    {
      key: "survival", title: "它现在过得怎么样",
      paragraphs: ["世界自然保护联盟（IUCN）在 2016 年完成、2019 年发布的全球评估中，将山魈列为“易危”（VU）。捕猎和森林栖息地减少是让一些群体数量下降的压力。"],
      sources: [redList],
    },
  ],
  observation: {
    images: [face, comparison],
    prompt: "先找第一张脸上红色和蓝色的位置。再比较第二张里两只山魈的体型和脸上的颜色。",
    note: "两张都是 AI 场景示意。可以比较脸部特征，真实个体的年龄、性别和颜色变化需要多看一些线索。",
    questions: [
      { question: "蓝色贴着鼻子中线，还是在中线的两侧？", answer: "在中线的两侧，中间最红的是鼻梁。" },
      { question: "第二张图里哪一只的脸色更鲜明？", answer: "左边体型较大的一只，它的鼻梁和鼻侧颜色较显眼。" },
    ],
  },
  illustrations: [
    {
      image: plate, title: "红鼻梁与鼻侧蓝色隆起",
      alt: "AI 水彩近景中，一只成年雄山魈的鼻梁中央为红色，左右有几道蓝色皮肤隆起。",
      caption: "成年雄山魈鼻梁中央常是红色，鼻梁两侧的蓝色皮肤有一排凸起。",
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
