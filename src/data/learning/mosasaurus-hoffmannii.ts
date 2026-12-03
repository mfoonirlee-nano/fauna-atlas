import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

export const learningSources = [
  {
    title: "Field 等 · 沧龙类近缘属 Clidastes 的新生个体化石",
    url: "https://doi.org/10.1111/pala.12165",
    kind: "ecology",
    accessedAt: '2026-12-03',
  },
] as const satisfies readonly SpeciesSource[];

const museum = "https://www.nhm.ac.uk/discover/what-is-a-mosasaur.html";
const anatomy = "https://doi.org/10.1017/S0016756816000236";
const fluke = "https://portal.research.lu.se/en/publications/soft-tissue-preservation-in-a-fossil-marine-lizard-with-a-bilobed/";
const fossils = "https://paleobiodb.org/classic/checkTaxonInfo?taxon_no=170671";
const newborn = learningSources[0].url;

const diagram = './images/learning/mosasaurus-hoffmannii/four-paddle-limbs.webp';
const head = './images/species/mosasaurus-hoffmannii/03-observation.webp';
const frontal = './images/species/mosasaurus-hoffmannii/04-observation.webp';
const habitat = './images/species/mosasaurus-hoffmannii/05-observation.webp';
const tail = './images/species/mosasaurus-hoffmannii/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: "霍氏沧龙有粗壮的长颌，身体两侧还长出两对鳍状肢。它曾在白垩纪的海里游动。",
  sections: [
    {
      key: 'identity',
      title: "认识霍氏沧龙",
      paragraphs: [
        "霍氏沧龙是已经灭绝的海生有鳞爬行动物。它有长长的颌、流线形身体和鳍状肢，在白垩纪的海洋里生活。",
      ],
      images: [frontal],
      sources: [museum, anatomy],
    },
    {
      key: 'body',
      title: "四只鳍状肢在什么位置",
      paragraphs: [
        "一对鳍状肢长在头后方的身体两侧，另一对更靠近尾巴。头骨化石还能帮助研究者了解它的颌形和牙怎样排。",
      ],
      bodyParts: [
        { name: "扁平的鳍状肢", explanation: "由四肢演变，形状和普通陆地蜥蜴的腿脚不同。" },
        { name: "长尾", explanation: "尾部可能主要提供向前推进的力量。霍氏沧龙尾鳍外缘参考了近缘动物化石。" },
      ],
      images: [diagram],
      sources: [museum, anatomy],
    },
    {
      key: 'habitat',
      title: "它以前住在哪里",
      paragraphs: [
        "今天荷兰马斯特里赫特一带的岩石中发现过霍氏沧龙化石，那些岩石形成在晚白垩世的海洋里。现在看到的陆地，过去可以是海底。",
      ],
      images: [habitat],
      sources: [museum, anatomy, fossils],
    },
    {
      key: 'foraging',
      title: "大颌里有哪些食物线索",
      paragraphs: [
        "霍氏沧龙的颌里有结实的牙，牙的形状和磨损为摄食海生动物提供线索。头骨研究能帮助人想象它怎样咬住猎物。",
      ],
      images: [head],
      sources: [museum, anatomy],
    },
    {
      key: 'dailyLife',
      title: "它怎样在水里前进",
      paragraphs: [
        "它有长尾，身体适合在水中移动。一个沧龙近亲的化石保留了尾部软组织印痕，提示沧龙类可能借尾鳍推进。那件化石提供的是比较线索，霍氏沧龙的尾鳍形状仍需复原。",
      ],
      images: [tail],
      sources: [museum, fluke],
    },
    {
      key: 'growth',
      title: "小沧龙生在什么地方",
      paragraphs: [
        "研究人员在过去的远海沉积物中找到过两件非常幼小的沧龙头骨遗存，属于近亲 Clidastes。它们提示至少一些沧龙类幼体很早就在海里生活，霍氏沧龙自身的出生与成长细节还缺少直接记录。",
      ],
      sources: [newborn],
    },
    {
      key: 'ecology',
      title: "它在古海洋里有什么位置",
      paragraphs: [
        "大颌、牙齿和相关化石表明，沧龙类中有大型捕食者。海中的鱼与别的动物构成食物网，霍氏沧龙可从其中取得食物，具体猎物要逐件寻找证据。",
      ],
      sources: [museum, anatomy],
    },
    {
      key: 'survival',
      title: "它什么时候消失",
      paragraphs: [
        "霍氏沧龙的化石属于晚白垩世。白垩纪末的灭绝事件后，沧龙类消失。研究者用岩层和化石了解年代，末次记录仍可能随新发现改变。",
      ],
      sources: [museum, fossils],
    },
  ],
  observation: {
    images: [frontal, tail],
    prompt: "在前侧复原图找两对鳍状肢，再看尾部图，分别指出哪一段属于躯干、哪一段伸成尾巴。",
    note: "这些是 AI 生成的科学复原示意。图中可看鳍状肢所处位置，尾鳍精确形状、颜色和游动姿势仍含比较和绘画选择。",
    questions: [
      { question: "两对鳍状肢分别在什么位置？", answer: "一对较靠近头后方，另一对较靠近躯干后端。" },
      { question: "研究者为什么参考近缘动物留下的尾鳍软组织？", answer: "骨骼本身往往不会留下完整的软组织边缘，印痕能提供可比较的形状。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "霍氏沧龙的两对鳍状肢",
      alt: "AI 科学复原示意。斜侧观察到霍氏沧龙头后和腰后的前、后两对鳍状肢，外形像四只扁桨。",
      caption: "先找身体前、后两对扁平鳍状肢，再沿躯干看到尾端。尾端软组织轮廓来自近缘种比较。",
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
} as const satisfies SpeciesLearningProfile;
