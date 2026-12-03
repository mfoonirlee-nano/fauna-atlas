import type { SpeciesLearningProfile } from '../../types/species.js';

const zoo = "https://nationalzoo.si.edu/animals/binturong";
const mdd = "https://www.mammaldiversity.org/taxon/1006097/";
const redList = "https://www.iucnredlist.org/species/41690/45217088";
const plate = "./images/learning/binturong/prehensile-tail-on-branch.webp";
const grip = "./images/species/binturong/02-observation.webp";
const face = "./images/species/binturong/03-observation.webp";
const fruit = "./images/species/binturong/04-observation.webp";
const rest = "./images/species/binturong/05-observation.webp";
const dusk = "./images/species/binturong/06-observation.webp";

export const learningProfile = {
  version: 1,
  introduction: "熊狸在树上走动时，可以用长尾巴卷住枝条。它在枝间找果子，休息时也常趴在粗树枝上。",
  sections: [
    {
      key: "identity", title: "认识它",
      paragraphs: ["熊狸属于灵猫科，生活在亚洲的热带和亚热带森林。黑灰色的粗毛、脸上的长胡须和能卷曲的长尾巴，都是辨认它的线索。"],
      sources: [zoo, mdd],
    },
    {
      key: "body", title: "看看它的身体",
      paragraphs: ["熊狸的尾巴有力，末端弯起来能抓住枝条。它脚掌也能抓握，慢慢移动时，四脚和尾巴可以一起借力。"],
      bodyParts: [
        { name: "能卷住枝条的尾巴", explanation: "熊狸在树上移动，偶尔会让尾巴绕住旁边的枝，帮身体站稳。" },
        { name: "脸旁的长胡须", explanation: "浅色长胡须伸在脸的两侧，在深色毛上容易分辨。" },
      ],
      images: [plate],
      sources: [zoo],
    },
    {
      key: "habitat", title: "它的家在哪里",
      paragraphs: ["熊狸分布在南亚和东南亚的一些地区，常利用枝叶丰富的森林。有粗枝和细枝相连的树冠，可以让它在里面找食物和休息。"],
      sources: [zoo, mdd, redList],
    },
    {
      key: "foraging", title: "它怎样找到和吃下食物",
      paragraphs: ["熊狸常吃果实，无花果是它会寻找的一类食物。它也会取食小动物或其他植物材料。树上的果实可以从近处伸头去咬。"],
      images: [fruit],
      sources: [zoo],
    },
    {
      key: "dailyLife", title: "它怎样生活",
      paragraphs: ["熊狸有时在傍晚或夜里活动，白天也可能出来。它会留在较粗的枝上休息，有时趴下后，尾巴的末端朝下弯成弧形。"],
      images: [rest, dusk],
      sources: [zoo],
    },
    {
      key: "growth", title: "幼兽怎样长大",
      paragraphs: ["小熊狸出生后一开始看不见，先靠母乳长大。随着身体长壮、眼睛睁开，它会开始接触别的食物和周围的枝条。"],
      sources: [zoo],
    },
    {
      key: "ecology", title: "它和周围的生命有什么关系",
      paragraphs: ["熊狸吃过一些无花果后，种子可以跟着粪便落到别处。种子落在合适的地方，就有机会发芽。"],
      sources: [zoo],
    },
    {
      key: "survival", title: "它现在过得怎么样",
      paragraphs: ["世界自然保护联盟（IUCN）在 2016 年的全球评估中，将熊狸列为“易危”（VU）。一些森林被砍伐和分割，还有熊狸因捕捉而从野外减少。"],
      sources: [redList],
    },
  ],
  observation: {
    images: [grip, rest, face],
    prompt: "找找第一张图里尾巴挨着哪一根枝。再看看休息图里身体靠在哪里、头边的胡须朝哪个方向伸。",
    note: "这些都是 AI 场景示意。能看清枝条和尾巴接触的位置，动作和力道要结合录像观察。",
    questions: [
      { question: "两张全身图里，哪张的尾巴更接近身旁细枝？", answer: "第一张。尾巴向上绕到了细枝边。" },
      { question: "最后一张里，脸边哪一处与深色的毛对比明显？", answer: "靠近鼻口的长胡须颜色很浅，从脸的两侧伸出去。" },
    ],
  },
  illustrations: [
    {
      image: plate, title: "尾巴也能抓住枝条",
      alt: "AI 水彩图中，一只长胡须的熊狸沿着粗枝走，身后的尾巴绕住一根较细的枝条。",
      caption: "熊狸移动时能用长尾卷住树枝。观察图里尾巴从身体后方怎样弯向枝条。",
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
