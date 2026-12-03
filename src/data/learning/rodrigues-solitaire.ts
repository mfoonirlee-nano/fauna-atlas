import type { SpeciesLearningProfile } from '../../types/species.js';

const museum = "https://www.nhm.ac.uk/discover/the-dodo-bird-the-real-facts-about-this-icon-of-extinction.html";
const knob = "https://doi.org/10.1111/bij.12087";
const record = "https://doi.org/10.1093/zoolinnean/zlae086";
const red = "https://doi.org/10.2305/IUCN.UK.2016-3.RLTS.T22690062A93259685.en";

const diagram = './images/learning/rodrigues-solitaire/small-wing-and-long-legs.webp';
const side = './images/species/rodrigues-solitaire/02-observation.webp';
const head = './images/species/rodrigues-solitaire/03-observation.webp';
const habitat = './images/species/rodrigues-solitaire/05-observation.webp';
const views = './images/species/rodrigues-solitaire/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: "罗德里格斯孤鸽不会飞，靠长腿在印度洋小岛的林地走动。它的小翅膀给研究者留下了有趣的骨骼线索。",
  sections: [
    {
      key: 'identity',
      title: "认识罗德里格斯孤鸽",
      paragraphs: ["罗德里格斯孤鸽是不会飞的鸽形鸟。它和渡渡鸟是近亲，两种鸟的岛屿不同。孤鸽的脖子和腿较长，小翅膀收在身体两侧。"],
      images: [side],
      sources: [museum, record],
    },
    {
      key: 'body',
      title: "小翅膀里有什么线索",
      paragraphs: ["可以从侧面找到收起来的小翅膀。保存下来的翼骨上有一块硬的突起，雄鸟的通常更明显。突起在翅内，小翅膀表面的羽毛会盖住里面的骨头。"],
      images: [diagram],
      sources: [knob, museum],
    },
    {
      key: 'habitat',
      title: "它以前住在哪里",
      paragraphs: ["孤鸽曾生活在印度洋的罗德里格斯岛。早期记录和岛上的骨骼遗存让我们知道它的历史分布，罗德里格斯岛以外的渡渡鸟另有自己的历史范围。"],
      images: [habitat],
      sources: [museum, record],
    },
    {
      key: 'foraging',
      title: "它在地上找什么食物",
      paragraphs: ["有历史材料描述孤鸽在地面取食。它可能吃下落的果实和种子，具体哪些植物常出现在它的食谱里，还需要更多证据。"],
      images: [head],
      sources: [museum, record],
    },
    {
      key: 'dailyLife',
      title: "不用飞的小翅膀也能做什么",
      paragraphs: ["孤鸽在地面走路。早期观察者写到它在争斗时会用小翅膀，研究者又用翼骨上的突起和受伤痕迹检验这个解释。一次争斗的详细动作仍难以还原。"],
      images: [views],
      sources: [knob, museum],
    },
    {
      key: 'growth',
      title: "小孤鸽怎样长大",
      paragraphs: ["雌雄成鸟体型有差别，一具较小的骨架也可能属于成年雌鸟。研究者会比对多个标本和历史描述，避免只凭个头大小判断一个体是幼鸟。"],
      sources: [knob, record],
    },
    {
      key: 'ecology',
      title: "它和岛上的植物有什么关系",
      paragraphs: ["岛上的植物果实和种子可能为孤鸽提供食物。遗存与历史记录能帮助我们比较它与渡渡鸟的地面生活，两个岛上的食谱和生活环境要各自查证。"],
      sources: [museum, record],
    },
    {
      key: 'survival',
      title: "什么时候再也没见到它",
      paragraphs: ["孤鸽在 18 世纪灭绝，早期航海记录对最后一次看到它的年代说法有差别。IUCN 2016 年全球评估也将它列为已灭绝。"],
      sources: [museum, record, red],
    },
  ],
  observation: {
    images: [side, head],
    prompt: "先在一张图里找收拢的小翅膀，再换一个方向，看长颈怎样接到身体。",
    note: "两张是 AI 生成的科学复原示意。小翅膀和腿的比例参考骨头，羽色和姿势是复原选择。",
    questions: [
      { question: "小翅膀在身体的什么部位？", answer: "在身体侧面、肩后方。" },
      { question: "全身图中比较长的是腿还是翅膀？", answer: "腿比较长，翅膀收在身侧显得短。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "孤鸽的小翅膀与长腿",
      alt: "AI 科学复原示意。罗德里格斯孤鸽站立，收拢的翅膀短而小，颈和腿较长。",
      caption: "从侧面比较小翅膀和长腿。翼骨的突起位于羽毛之下，形状来自骨骼研究。",
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
} as const satisfies SpeciesLearningProfile;
