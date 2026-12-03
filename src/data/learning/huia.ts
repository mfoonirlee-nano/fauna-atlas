import type { SpeciesLearningProfile } from '../../types/species.js';

const birds = "https://www.nzbirdsonline.org.nz/species/huia";

const diagram = './images/learning/huia/contrasting-adult-bills.webp';
const side = './images/species/huia/02-observation.webp';
const head = './images/species/huia/03-observation.webp';
const habitat = './images/species/huia/05-observation.webp';
const views = './images/species/huia/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: "垂耳鸦的喙旁挂着一小片橙色肉垂。成年雌鸟和雄鸟的喙形差别很大，放在一起尤其好认。",
  sections: [
    {
      key: 'identity',
      title: "认识垂耳鸦",
      paragraphs: [
        "垂耳鸦是一种已灭绝的鸣禽，属于新西兰的垂耳鸦科。成鸟的羽毛带黑色光泽，长尾的末端有一条白边，喙旁有橙色的肉垂。",
      ],
      images: [side],
      sources: [birds],
    },
    {
      key: 'body',
      title: "两种喙形怎样区分",
      paragraphs: [
        "成年雄鸟的浅色喙较短、粗，弯曲幅度小。成年雌鸟的喙更细更长，尖端向下弯得明显。可以沿着喙的上缘比较它们的曲线。",
      ],
      bodyParts: [
        { name: "喙基的肉垂", explanation: "橙色肉质小片在喙根两侧。侧面图通常清楚看到近处的一片。" },
        { name: "白色尾尖", explanation: "尾羽大部分为深色，白色集中在尾羽末端。" },
      ],
      images: [diagram],
      sources: [birds],
    },
    {
      key: 'habitat',
      title: "它以前住在哪里",
      paragraphs: [
        "历史记录中的垂耳鸦生活在新西兰北岛的原生森林。森林里有高树和较矮的植物，也有长着苔藓的倒木。",
      ],
      images: [habitat],
      sources: [birds],
    },
    {
      key: 'foraging',
      title: "喙怎样帮它找食物",
      paragraphs: [
        "记录中，雄鸟会剥松一部分烂木表面，让里面的幼虫露出来。雌鸟可用弯而细长的喙，伸进木头更深的缝里取虫。它们也吃森林中的果实。",
      ],
      images: [head],
      sources: [birds],
    },
    {
      key: 'dailyLife',
      title: "它怎样生活",
      paragraphs: [
        "早期记述中，垂耳鸦常成对活动，家族成员也能一起觅食。它们会在地面和枝条间跳动，留意腐木、树皮、苔藓中能吃的小动物。",
      ],
      images: [views],
      sources: [birds],
    },
    {
      key: 'growth',
      title: "小鸟怎样长大",
      paragraphs: [
        "记录说，垂耳鸦用植物材料搭成像浅盘的巢，雌鸟主要负责孵卵。雏鸟出壳后由成鸟喂食。年轻个体的肉垂颜色比成鸟浅。",
      ],
      sources: [birds],
    },
    {
      key: 'ecology',
      title: "它和森林里的生命有什么关系",
      paragraphs: [
        "倒木里的昆虫和幼虫，是垂耳鸦的食物。森林还提供了取食果实、停歇和筑巢的位置。外来哺乳动物进入森林后，也会给鸟类带来捕食压力。",
      ],
      sources: [birds],
    },
    {
      key: 'survival',
      title: "它什么时候消失",
      paragraphs: [
        "最后一条获接受的目击记录来自 1907 年，有研究认为少数个体可能延续到 1920 年代。森林减少、捕猎和外来动物都可能参与造成衰退，最后个体消失的日期未知。",
      ],
      sources: [birds],
    },
  ],
  observation: {
    images: [head, views],
    prompt: "沿着局部图里弯曲的长喙，往眼睛的方向找，哪一块是橙色的？再换到另一幅图，找找白色长在尾羽的哪里。",
    note: "图片是 AI 生成的科学复原示意。观察题的两幅图用于找外形，雌雄喙形的直接对照见正文里分开画的两只成鸟。",
    questions: [
      { question: "哪一处能看见橙色肉垂？", answer: "在喙根的近侧，靠近喙和脸相接的位置。" },
      { question: "白色出现在尾羽的哪里？", answer: "白色集中在尾羽末端，形成一条浅色边。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "垂耳鸦雌雄成鸟的喙",
      alt: "AI 科学复原示意。左侧雄鸟的浅色喙短而较直，右侧雌鸟的喙细长下弯。两只成年鸟的尾端都带白色。",
      caption: "左侧雄鸟的喙短而粗，右侧雌鸟的喙细长下弯。两只鸟都画为成年，喙基的橙色肉垂与白色尾尖可供对照。",
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
} as const satisfies SpeciesLearningProfile;
