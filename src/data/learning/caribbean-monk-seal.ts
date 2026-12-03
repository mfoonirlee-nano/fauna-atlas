import type { SpeciesLearningProfile } from '../../types/species.js';

const noaa = "https://repository.library.noaa.gov/view/noaa/17045/noaa_17045_DS1.pdf";
const rule = "https://www.federalregister.gov/documents/2008/10/28/E8-25704/endangered-and-threatened-species-final-rule-to-remove-the-caribbean-monk-seal-from-the-federal-list";

const diagram = './images/learning/caribbean-monk-seal/profile-and-flippers.webp';
const side = './images/species/caribbean-monk-seal/02-observation.webp';
const head = './images/species/caribbean-monk-seal/03-observation.webp';
const habitat = './images/species/caribbean-monk-seal/05-observation.webp';
const views = './images/species/caribbean-monk-seal/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: "加勒比僧海豹曾在热带海岸上休息。照片和皮张留住了它的深色背部、浅色腹部和短短的前鳍。",
  sections: [
    {
      key: 'identity',
      title: "认识加勒比僧海豹",
      paragraphs: ["这种已经灭绝的海豹曾生活在加勒比海一带。它有圆头、宽厚带胡须的吻部，成年个体通常背深腹浅。"],
      images: [side],
      sources: [noaa, rule],
    },
    {
      key: 'body',
      title: "前鳍和后鳍长在哪里",
      paragraphs: ["它的前肢和后肢都成为鳍状肢。短前鳍靠近肩下，后鳍出现在身体末端。照片上头的两侧没有海狮那样凸出来的外耳。"],
      images: [diagram],
      sources: [noaa, rule],
    },
    {
      key: 'habitat',
      title: "它曾在哪些海岸活动",
      paragraphs: ["历史报告记录了加勒比海与墨西哥湾多处海岸和岛礁。远离陆地的低矮小岛和浅滩，也曾有海豹上岸的记录。"],
      images: [habitat],
      sources: [noaa, rule],
    },
    {
      key: 'foraging',
      title: "它怎样取得食物",
      paragraphs: ["研究者从牙齿和亲缘海豹的食性推测，它可能吃鱼、头足类和甲壳动物。留下的观察不足以肯定每天的食谱和捕猎动作。"],
      images: [head],
      sources: [noaa],
    },
    {
      key: 'dailyLife',
      title: "为什么海里的动物会上岸",
      paragraphs: ["旧照片和文字说明它会趴在海岸休息。海里觅食和岸上活动各用到不同环境。它会潜到多深、水里停留多久，旧记录没有可靠测量。"],
      images: [views],
      sources: [noaa, rule],
    },
    {
      key: 'growth',
      title: "小海豹怎样长大",
      paragraphs: ["一些早期记录描述了带着吃奶幼崽的母海豹。刚出生的幼崽毛色深，成年后常能看到腹部比背部浅。不同年龄的身体外形不能只用成体图概括。"],
      sources: [noaa, rule],
    },
    {
      key: 'ecology',
      title: "它和沿岸生命有什么关系",
      paragraphs: ["浅海可能提供鱼和其他动物作为食物，礁岛则提供离开水面的地方。食物网里的具体位置要靠牙齿、记录和近缘种比较一起研究。"],
      sources: [noaa, rule],
    },
    {
      key: 'survival',
      title: "它什么时候消失",
      paragraphs: ["最后确认的记录来自 1952 年的塞拉尼拉浅滩。调查与历史记录持续复核后，NOAA 于 2008 年认定已灭绝。捕杀是严重威胁，最后个体的死亡日期还不清楚。"],
      sources: [noaa, rule],
    },
  ],
  observation: {
    images: [side, head],
    prompt: "在全身图寻找前鳍和后鳍，再看头部图，找眼睛前方的胡须。",
    note: "两幅是 AI 生成的科学复原示意。照片提供体形和较深背色的线索，今天的画面不代表一次真实海滩观察。",
    questions: [
      { question: "画里的短前鳍靠近肩部还是尾端？", answer: "靠近肩部，在身体前侧。" },
      { question: "胡须在头部哪里？", answer: "从眼睛前方的宽厚吻部向外伸。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "加勒比僧海豹的前后鳍",
      alt: "AI 科学复原示意。成年加勒比僧海豹侧卧，圆头前有胡须，身体两侧和后端分别有前、后鳍状肢。",
      caption: "沿粗圆的身体看短前鳍和成对的后鳍。照片与标本给出体形与毛色线索，沙岸和姿势为复原选择。",
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
} as const satisfies SpeciesLearningProfile;
