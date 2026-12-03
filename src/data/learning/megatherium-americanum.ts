import type { SpeciesLearningProfile } from '../../types/species.js';

const museum = "https://www.nhm.ac.uk/discover/what-was-megatherium.html";
const skeleton = "https://mm.fieldmuseum.org/2892526d-cbee-4b7c-9123-9b8b39a30f1d";
const fossils = "https://paleobiodb.org/classic/checkTaxonInfo?taxon_no=83805";

const diagram = './images/learning/megatherium-americanum/curved-claws-and-strong-tail.webp';
const side = './images/species/megatherium-americanum/02-observation.webp';
const front = './images/species/megatherium-americanum/04-observation.webp';
const habitat = './images/species/megatherium-americanum/05-observation.webp';
const tail = './images/species/megatherium-americanum/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: "大地懒有结实的后腿、粗尾和长长的弯爪。把它和今天挂在树上的树懒相比，会看到它们身体比例有很大不同。",
  sections: [
    {
      key: 'identity',
      title: "认识大地懒",
      paragraphs: [
        "这里的大地懒是一种生活在南美洲的已灭绝哺乳动物，与今天的树懒有亲缘关系。大地懒很重，有强壮的四肢和粗尾，可以在地面上活动。",
      ],
      images: [side],
      sources: [museum, skeleton],
    },
    {
      key: 'body',
      title: "从爪看到后腿和尾巴",
      paragraphs: [
        "前肢末端有长弯爪，后肢和尾根粗壮。骨架提供这些硬结构的依据。图中四肢站地只是用来观察比例的一种复原姿势。",
      ],
      bodyParts: [
        { name: "前肢与弯爪", explanation: "前肢能伸向植物，爪的具体用途可以结合骨骼和食物线索讨论。" },
        { name: "厚尾与后肢", explanation: "身体后部强壮，研究者据此讨论在后腿站起时尾巴是否能参与支撑。" },
      ],
      images: [diagram],
      sources: [museum, skeleton],
    },
    {
      key: 'habitat',
      title: "它以前住在哪里",
      paragraphs: [
        "今阿根廷、乌拉圭和玻利维亚都有这一种大地懒的化石记录。岩层中的骨骼及其他遗存可以帮助了解当时的环境。",
      ],
      images: [habitat],
      sources: [museum, fossils],
    },
    {
      key: 'foraging',
      title: "爪大，吃的却是植物",
      paragraphs: [
        "科学家研究大地懒的牙齿，包括其中记录的化学线索，找到了以植物取食的证据。它可能用前肢拉近枝叶，以便送到嘴边。",
      ],
      sources: [museum],
    },
    {
      key: 'dailyLife',
      title: "它怎样移动",
      paragraphs: [
        "骨架和足迹可用于比较不同的走路和站立姿势。它有可能短时间撑起身体抬高前半身。具体一生里哪种姿势最常用，单组足迹很难回答。",
      ],
      images: [tail],
      sources: [museum, skeleton],
    },
    {
      key: 'growth',
      title: "小大地懒是什么样子",
      paragraphs: [
        "大地懒是哺乳动物，幼体需要吃奶。想知道它长到多大时开始自己找食物，需要能辨认成长阶段的遗存，现在还难以把这些过程一一还原。",
      ],
      sources: [museum, skeleton],
    },
    {
      key: 'ecology',
      title: "它与谁共享陆地",
      paragraphs: [
        "它靠植物取得食物，也与早期进入南美洲的人类生活在部分相同地区。少数遗存带有切割痕，提示有过接触。各地相遇过程与频率仍需更多遗存。",
      ],
      images: [front],
      sources: [museum, fossils],
    },
    {
      key: 'survival',
      title: "它什么时候消失",
      paragraphs: [
        "大地懒的代表性化石来自更新世，末期记录的年代要看具体遗址和测年。它已灭绝，各地最后已知个体的年代不能用一处遗存来替代。",
      ],
      sources: [museum, fossils],
    },
  ],
  observation: {
    images: [side, tail],
    prompt: "在侧面图找到弯爪，然后看后侧图。粗尾从身体的哪里伸出来？前爪和尾巴哪一处靠近地面？",
    note: "两张是 AI 生成的科学复原示意。可以比较前肢、后肢和尾巴的相对位置，图中毛色、动作和背景都有复原选择。",
    questions: [
      { question: "从图里比较哪一端是强壮的后半身？", answer: "粗尾相连的一端。它的后腿与臀部都很结实。" },
      { question: "为什么不能只看大爪就判断它吃肉？", answer: "大爪只能告诉我们身体结构，牙齿的化学线索支持它吃植物。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "大地懒的弯爪、后肢和粗尾",
      alt: "AI 科学复原示意。大地懒以四肢站立，前肢末端可见长弯爪，身体后方为粗厚且向末端渐细的尾巴。",
      caption: "先找前肢弯爪，再比较粗壮后肢与尾根。姿态和毛皮含复原选择，图中爪与脚掌的形状不用于数指骨。",
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
} as const satisfies SpeciesLearningProfile;
