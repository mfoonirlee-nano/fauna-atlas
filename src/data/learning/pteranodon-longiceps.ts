import type { SpeciesLearningProfile } from '../../types/species.js';

const museum = "https://www.amnh.org/explore/ology/ology-cards/358-pteranodon-longiceps?view=modal";
const kansas = "https://www.kgs.ku.edu/Current/2000/bennett/bennett3.html";
const fossils = "https://paleobiodb.org/classic/checkTaxonInfo?taxon_no=52932";

const diagram = './images/learning/pteranodon-longiceps/toothless-beak-and-crest.webp';
const side = './images/species/pteranodon-longiceps/02-observation.webp';
const head = './images/species/pteranodon-longiceps/03-observation.webp';
const habitat = './images/species/pteranodon-longiceps/05-observation.webp';
const views = './images/species/pteranodon-longiceps/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: "长头无齿翼龙的尖喙伸向前，头冠则伸向后。把两个结构放在一起看，就能认出它特别长的头骨。",
  sections: [
    {
      key: 'identity',
      title: "认识长头无齿翼龙",
      paragraphs: ["长头无齿翼龙是会飞的古爬行动物，属于翼龙。它有长喙、头后方延伸的冠，以及由前肢和翼膜组成的翼。"],
      images: [side],
      sources: [museum, kansas],
    },
    {
      key: 'body',
      title: "向前的喙、向后的冠",
      paragraphs: ["嘴前端的喙又尖又长，里面没有牙齿。头冠从头骨后上方伸向后。两个结构都有化石依据，头冠到底做过什么还在讨论。"],
      images: [diagram],
      sources: [museum, kansas],
    },
    {
      key: 'habitat',
      title: "它以前住在哪里",
      paragraphs: ["长头无齿翼龙的代表性化石来自今天美国堪萨斯州。那里的某些岩石来自晚白垩世的内陆海，因此今天离海很远的地点也能发现它。"],
      images: [habitat],
      sources: [kansas, fossils],
    },
    {
      key: 'foraging',
      title: "没有牙齿也能抓住食物",
      paragraphs: ["鱼类遗存支持无齿翼龙吃鱼。长喙可能帮它从水里取得食物。入水的深浅、怎样接近鱼和吞下的过程，需要分别用骨骼与力学研究。"],
      images: [head],
      sources: [museum, kansas],
    },
    {
      key: 'dailyLife',
      title: "翼是怎样展开的",
      paragraphs: ["它的第四指非常长，像一根支撑杆，撑开一大片薄翼膜。翼骨化石给出能飞行的骨骼结构，完整翼膜后缘需要比较复原。"],
      images: [views],
      sources: [museum, kansas],
    },
    {
      key: 'growth',
      title: "不同个体的头冠有多大",
      paragraphs: ["多件头骨的冠大小有差异。体形、年龄和雌雄都可能影响比较，研究者要综合骨骼发育状态。图中示意的是一种长冠成体。"],
      sources: [museum, kansas],
    },
    {
      key: 'ecology',
      title: "它和内陆海中的鱼有什么关系",
      paragraphs: ["鱼是早期记录和化石证据给出的食物线索。海中有鱼的地点为飞行的猎手提供食物，化石收集点也能帮助研究者认识古海上的生活。"],
      sources: [museum, kansas],
    },
    {
      key: 'survival',
      title: "它什么时候消失",
      paragraphs: ["长头无齿翼龙的代表性化石来自晚白垩世，翼龙类后来灭绝。岩层提供化石年代，不能凭一件标本确定本种最后个体的时间。"],
      sources: [fossils, kansas],
    },
  ],
  observation: {
    images: [side, head],
    prompt: "先在全身图找翅膀和头，再靠近看头部图，分别指向尖喙和长冠伸出去的方向。",
    note: "这两张是 AI 生成的科学复原示意。头骨特征参考化石，皮肤、颜色和翼膜边缘含复原选择。",
    questions: [
      { question: "喙和头冠分别朝哪边伸？", answer: "喙朝头的前方，头冠从头的后上方向后伸。" },
      { question: "全身图上，哪一部分比头更宽？", answer: "向身体两侧展开的翼膜范围更宽。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "向前的尖喙和向后的长冠",
      alt: "AI 科学复原示意。长头无齿翼龙的侧面，细长的喙尖伸向前方，另一端的头冠向后伸。",
      caption: "从眼睛所在位置分别向前、向后看。向前伸出的是无牙的喙，向后伸出的是头冠。轮廓参考头骨。",
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
} as const satisfies SpeciesLearningProfile;
