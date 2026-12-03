import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

export const learningSources = [
  {
    title: "Wysocki 等 · 致命刃齿虎不同成长阶段的牙齿萌出",
    url: "https://doi.org/10.1371/journal.pone.0129847",
    kind: "ecology",
    accessedAt: '2026-12-03',
  },
] as const satisfies readonly SpeciesSource[];

const museum = "https://www.floridamuseum.ufl.edu/florida-vertebrate-fossils/species/smilodon-fatalis/";
const cat = "https://tarpits.org/stories/smilodon-saber-tooths-and-tigersoh-my";
const diet = "https://tarpits.org/stories/suiting-smilodon";
const fossils = "https://paleobiodb.org/classic/checkTaxonInfo?taxon_no=46515";
const teeth = learningSources[0].url;

const diagram = './images/learning/smilodon-fatalis/long-upper-canines.webp';
const side = './images/species/smilodon-fatalis/02-observation.webp';
const face = './images/species/smilodon-fatalis/03-observation.webp';
const habitat = './images/species/smilodon-fatalis/05-observation.webp';
const tail = './images/species/smilodon-fatalis/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: "致命刃齿虎的两枚长牙从上颌伸出来。研究者通过头骨和不同成长阶段的牙齿，追踪了这两枚牙怎样长出来。",
  sections: [
    {
      key: 'identity',
      title: "认识致命刃齿虎",
      paragraphs: [
        "致命刃齿虎是已经灭绝的猫科动物，前肢粗壮，尾巴较短，上颌有两枚下伸的长犬齿。它与今天的虎分别属于猫科的不同支系。",
      ],
      images: [side],
      sources: [museum, cat],
    },
    {
      key: 'body',
      title: "两枚长牙从哪里长出",
      paragraphs: [
        "犬齿是嘴前方用于咬住食物的牙。致命刃齿虎的一对上犬齿特别长，从上颌向下伸，像两片向后微弯的刀片。仔细找找头骨上这两枚牙伸出的位置。",
      ],
      bodyParts: [
        { name: "上犬齿", explanation: "从上颌伸出的长牙，与门牙和下颌牙的形状不同。" },
        { name: "粗壮的前肢", explanation: "骨头粗，附着肌肉的地方发达。研究者据此推测它能用前肢按住猎物。" },
      ],
      images: [diagram],
      sources: [museum, cat],
    },
    {
      key: 'habitat',
      title: "它的化石在哪里发现",
      paragraphs: [
        "在北美、中美和南美西部发现过致命刃齿虎遗存。加州拉布雷亚的天然沥青保存了许多个体的骨头，佛罗里达的遗址也留下了骨骼。",
      ],
      images: [habitat],
      sources: [museum, fossils, diet],
    },
    {
      key: 'foraging',
      title: "它吃哪些动物",
      paragraphs: [
        "从拉布雷亚骨骼化学成分得出的食物线索，显示当地的致命刃齿虎曾吃野牛等大型食草动物。长牙可能有助于咬猎物的软组织，完整的捕猎过程还有不同解释。",
      ],
      images: [face],
      sources: [museum, diet],
    },
    {
      key: 'dailyLife',
      title: "骨头能讲多少活动故事",
      paragraphs: [
        "粗壮前肢和短尾让我们了解它的大致身体比例。愈合的骨头说明一些个体受伤后仍活过一段时间，光靠这些骨头难以判断它们是否成群生活。",
      ],
      images: [tail],
      sources: [museum, cat],
    },
    {
      key: 'growth',
      title: "幼年时也有长犬齿吗",
      paragraphs: [
        "研究人员比较不同年龄个体的牙齿，发现幼年会换牙。上面那对长犬齿生长很久，幼年留下的头骨和牙齿能帮助研究它们什么时候开始伸出来。",
      ],
      sources: [teeth],
    },
    {
      key: 'ecology',
      title: "它在食物网中做什么",
      paragraphs: [
        "致命刃齿虎从猎物获得食物，拉布雷亚的许多食草动物和其他食肉动物也留下了遗存。有时它们的骨头保存在同一处，食物关系还需结合牙齿与骨头的化学线索。",
      ],
      sources: [museum, diet],
    },
    {
      key: 'survival',
      title: "它什么时候消失",
      paragraphs: [
        "致命刃齿虎在更新世晚期结束前后消失。不同遗址的化石可有早有晚，研究者需要结合多处测年结果，才能估计它最后延续了多久。",
      ],
      sources: [museum, fossils],
    },
  ],
  observation: {
    images: [face, tail],
    prompt: "先在头部复原图里找出伸下来的长牙，再在后侧图里找短尾巴。想一想，分别需要看到什么部位？",
    note: "这两张是 AI 生成的科学复原示意。牙齿、前肢与尾巴有骨骼依据，皮毛颜色、光线和站姿都含复原选择。",
    questions: [
      { question: "那两枚长牙长在上颌还是下颌？", answer: "位于上颌，从头骨下方伸出来。" },
      { question: "为什么研究者要比较幼年和成年个体的牙齿？", answer: "牙齿的位置和生长程度会随着成长而变化，比较它们能找出换牙和长出长犬齿的线索。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "从上颌长出来的两枚长犬齿",
      alt: "AI 科学复原示意。左边是致命刃齿虎的头与粗壮前肢，右边是略偏侧面的上颌和头骨骨架示意，可见两枚细长上犬齿。",
      caption: "右边是参考化石绘制的上颌示意，可以比较两枚长犬齿的位置和牙形。形象与皮毛色调含复原选择。",
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
} as const satisfies SpeciesLearningProfile;
