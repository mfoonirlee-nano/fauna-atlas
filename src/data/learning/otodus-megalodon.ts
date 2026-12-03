import type { SpeciesLearningProfile } from '../../types/species.js';

const size = "https://palaeo-electronica.org/content/2025/5450-biology-of-otodus-megalodon";
const museum = "https://www.nhm.ac.uk/discover/is-megalodon-still-alive.html";
const extinct = "https://doi.org/10.7717/peerj.6088";
const fossils = "https://paleobiodb.org/classic/checkTaxonInfo?taxon_no=80603";

const diagram = './images/learning/otodus-megalodon/serrated-tooth-edge.webp';
const side = './images/species/otodus-megalodon/02-observation.webp';
const head = './images/species/otodus-megalodon/03-observation.webp';
const habitat = './images/species/otodus-megalodon/05-observation.webp';
const views = './images/species/otodus-megalodon/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: "巨齿鲨留下许多宽阔的三角形牙齿。把牙缘放大，就能看到成排的小锯齿。",
  sections: [
    {
      key: 'identity',
      title: "认识巨齿鲨",
      paragraphs: ["巨齿鲨是一种已灭绝的大型海洋鲨鱼。最常找到的遗存是宽三角形牙齿，有时还发现它的椎骨。复原整条鱼，需要用这些材料做比较。"],
      images: [side],
      sources: [museum, size],
    },
    {
      key: 'body',
      title: "三角牙的边缘是什么样",
      paragraphs: ["较深色的牙冠从宽根部向尖端收窄。把两侧的边缘放大，能看见细小锯齿。化石牙齿能保留这些结构，身体外形则更难整个保存。"],
      images: [diagram],
      sources: [museum, size],
    },
    {
      key: 'habitat',
      title: "它的牙齿在哪里发现",
      paragraphs: ["中新世至上新世的海相地层里多次发现巨齿鲨遗存。化石地点可以指向原来的海域。今天有的遗址已经成了陆地。"],
      images: [habitat],
      sources: [museum, fossils],
    },
    {
      key: 'foraging',
      title: "为什么锯齿牙能帮忙取食",
      paragraphs: ["尖而带锯齿的牙齿能切开动物组织。海生哺乳动物骨骼有时也留下类似大型鲨鱼的咬痕。具体猎物和这一口怎样发生，还得结合证据判断。"],
      images: [head],
      sources: [museum, size],
    },
    {
      key: 'dailyLife',
      title: "整条鲨鱼的样子怎样估算",
      paragraphs: ["有些巨齿鲨遗址保存了一列椎骨。研究者比较其他鲨鱼里头、躯干和尾的比例，估计它可能有多长。不同参照会给出不同外形与长度。"],
      images: [views],
      sources: [size, museum],
    },
    {
      key: 'growth',
      title: "巨齿鲨会换牙吗",
      paragraphs: ["和现生鲨鱼一样，巨齿鲨会不断更换牙齿。牙齿脱落后，后方有牙向前补上。脱落的牙沉在海底，有些后来保存成化石。"],
      sources: [museum],
    },
    {
      key: 'ecology',
      title: "它在古海洋里吃什么",
      paragraphs: ["不同地点可能有不同的猎物。一些咬痕说明当时的巨齿鲨会接触海生哺乳动物。全年食谱还不能只用这些骨头确定。"],
      sources: [museum, size],
    },
    {
      key: 'survival',
      title: "它大约什么时候消失",
      paragraphs: ["研究者复核了牙齿产地和年代后，认为巨齿鲨约在 360 万年前灭绝。较老的牙偶尔被水搬到较新的沉积物里，需要结合原来的地层证据判断。"],
      sources: [extinct, museum],
    },
  ],
  observation: {
    images: [side, head],
    prompt: "先认一认全身图的头尾方向，再到头部近图寻找嘴的位置。牙齿的锯齿在正文专图里更容易看清。",
    note: "两幅是 AI 生成的科学复原示意。牙齿保存较多，整条鲨鱼的线条和体长需要比较重建。",
    questions: [
      { question: "大嘴在身体哪一端？", answer: "靠头的一端，位于头部前下方。" },
      { question: "单凭全身示意图能否量出巨齿鲨实际有多长？", answer: "很难。研究者会比较化石椎骨和其他鲨鱼的身体比例作估算。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "巨齿鲨的三角形牙和锯齿",
      alt: "AI 科学复原示意。单枚巨齿鲨牙冠呈三角形，下面有宽牙根，圆框放大了牙冠边缘细小的锯齿。",
      caption: "牙冠边缘有细锯齿，较宽的根部在下方。放大图和整颗牙的比例不同，只示意形状，不是标本照片。",
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
} as const satisfies SpeciesLearningProfile;
