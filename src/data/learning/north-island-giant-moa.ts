import type { SpeciesLearningProfile } from '../../types/species.js';

const birds = "https://www.nzbirdsonline.org.nz/species/north-island-giant-moa";

const diagram = './images/learning/north-island-giant-moa/adult-female-and-male.webp';
const side = './images/species/north-island-giant-moa/02-observation.webp';
const head = './images/species/north-island-giant-moa/03-observation.webp';
const habitat = './images/species/north-island-giant-moa/05-observation.webp';
const views = './images/species/north-island-giant-moa/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: "北岛巨恐鸟用双腿在树林里活动。最大个体和小得多的成鸟，可以是同一种恐鸟的雌性和雄性。",
  sections: [
    {
      key: 'identity',
      title: "认识北岛巨恐鸟",
      paragraphs: ["北岛巨恐鸟是一种生活在新西兰的已灭绝鸟类。长颈上顶着小头，体形很高大。早期曾把骨架大小相差很多的个体当成不同种。"],
      images: [side],
      sources: [birds],
    },
    {
      key: 'body',
      title: "大小不同的两只成鸟",
      paragraphs: ["古 DNA 指的是从遗骨里保存下来的遗传信息。研究者用它区分同种的雌雄，发现较大的个体常是雌鸟。骨架中没有翼骨，身体靠两条腿支撑。"],
      images: [diagram],
      sources: [birds],
    },
    {
      key: 'habitat',
      title: "它以前住在哪里",
      paragraphs: ["它曾分布在新西兰北岛和附近的大屏障岛。骨骼、骨盆和腿骨等遗存可以帮助定位历史记录，森林和灌丛是它使用过的环境。"],
      images: [habitat],
      sources: [birds],
    },
    {
      key: 'foraging',
      title: "它从森林里找什么吃",
      paragraphs: ["宽而略向下弯的喙适合处理植物。研究人员还能看胃石和附近遗存，讨论它吃下的枝叶、果实与种子。胃石是曾吞进胃里的小石子，可以帮助磨碎食物。"],
      images: [head],
      sources: [birds],
    },
    {
      key: 'dailyLife',
      title: "它怎样活动",
      paragraphs: ["两只粗壮的腿支撑身体，使它能在地面走动。颈椎能说明头颈怎样转动，真实取食时通常抬多高、每天走多远，骨架很难回答。"],
      images: [views],
      sources: [birds],
    },
    {
      key: 'growth',
      title: "蛋壳能提供什么成长线索",
      paragraphs: ["新西兰怀托摩的一处岩棚发现过大号白色恐鸟蛋的遗存，研究者认为可能属于北岛巨恐鸟。一件蛋壳只给出部分线索，亲鸟孵卵的细节仍难追查。"],
      sources: [birds],
    },
    {
      key: 'ecology',
      title: "它和森林植物有什么关系",
      paragraphs: ["枝叶、果实和种子都可能进入恐鸟的食物。研究它吃下的东西可以认识古森林的植物组合，单块骨头无法列出它完整的食谱。"],
      sources: [birds],
    },
    {
      key: 'survival',
      title: "它什么时候消失",
      paragraphs: ["北岛巨恐鸟在约 15 世纪前后灭绝。遗址中有捕猎与加工的线索，人类捕猎是主要解释之一。学者根据多处遗存年代估计消失时间。"],
      sources: [birds],
    },
  ],
  observation: {
    images: [side, views],
    prompt: "对照两幅原图找它的腿、颈和喙。哪一个部位最适合用来在地面支撑身体？",
    note: "两图是 AI 生成的科学复原示意，可用来找外部结构。雌雄大小的对比见正文专图。",
    questions: [
      { question: "小头从哪个部位和躯干相连？", answer: "从延长的颈部相连。" },
      { question: "观察图里的哪一对肢体可以支撑它走路？", answer: "身体下方的两条腿。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "北岛巨恐鸟的雌雄体形差异",
      alt: "AI 科学复原示意。左侧成年雌鸟高大，右侧成年雄鸟较小，两只恐鸟都有长颈、小头和粗壮的腿。",
      caption: "两只都按成鸟示意，左侧雌性明显较大。大小差别有骨骼与古 DNA 研究依据，图中姿态与体形大小未按标本测量作比例图。",
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
} as const satisfies SpeciesLearningProfile;
