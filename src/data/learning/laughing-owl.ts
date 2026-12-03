import type { SpeciesLearningProfile } from '../../types/species.js';

const birds = "https://www.nzbirdsonline.org.nz/species/laughing-owl";

const diagram = './images/learning/laughing-owl/pale-face-and-streaked-breast.webp';
const side = './images/species/laughing-owl/02-observation.webp';
const head = './images/species/laughing-owl/03-observation.webp';
const habitat = './images/species/laughing-owl/05-observation.webp';
const views = './images/species/laughing-owl/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: "笑鸮两眼四周有浅色的面盘，褐色的胸前还有一道道深纹。老照片、皮张和遗存让这些外形和生活线索保留下来。",
  sections: [
    {
      key: 'identity',
      title: "认识笑鸮",
      paragraphs: ["笑鸮是一种曾生活在新西兰的猫头鹰。名字来自早期观察者对叫声的描述。标本能帮我们认出它浅色的面盘和带纹路的羽毛。"],
      images: [side],
      sources: [birds],
    },
    {
      key: 'body',
      title: "面盘、胸纹和羽腿",
      paragraphs: ["眼睛周围浅色羽毛围出面盘，黄色眼睛在其间很醒目。胸前的深色纹路多顺着身体伸向下方，腿部也覆有浅色羽毛。"],
      images: [diagram],
      sources: [birds],
    },
    {
      key: 'habitat',
      title: "它以前住在哪里",
      paragraphs: ["新西兰北岛、南岛和斯图尔特岛都留下过笑鸮的历史记录。它能利用岩地、开阔地和森林，洞穴与石缝可供藏身。"],
      images: [habitat],
      sources: [birds],
    },
    {
      key: 'foraging',
      title: "它吃哪些动物",
      paragraphs: ["巢址留下许多食物残渣。研究者能从细小的骨头和其他残片找出小鸟、蜥蜴、昆虫和鼠类的线索，再比较不同时期的食物。"],
      images: [head],
      sources: [birds],
    },
    {
      key: 'dailyLife',
      title: "它怎样在夜间活动",
      paragraphs: ["早期记录把许多活动和叫声放在夜里，白天会在岩洞或石缝里歇息。文字能描述听到的声音，可惜没有可以听到它本身叫声的可靠录音。"],
      images: [views],
      sources: [birds],
    },
    {
      key: 'growth',
      title: "幼鸟在哪里长大",
      paragraphs: ["记录中的巢由干草等材料铺成，常在洞里、岩缝或岩块下。一些窝有两枚白卵。留下来的少量幼鸟照片帮助研究者辨认幼鸟羽毛。"],
      sources: [birds],
    },
    {
      key: 'ecology',
      title: "外来的鼠改变了它的食物吗",
      paragraphs: ["有些巢址后期留下的食物遗存包括引入的鼠类，和更早的食物组合不完全一样。这样的变化能帮助认识动物食谱如何随环境改变。"],
      sources: [birds],
    },
    {
      key: 'survival',
      title: "它什么时候消失",
      paragraphs: ["最后确认的标本来自 1914 年。后来仍有人报告目击或声音，资料认为大概在 1940 年前后已灭绝。外来捕食者可能带来压力，确切消失时间未知。"],
      sources: [birds],
    },
  ],
  observation: {
    images: [side, head],
    prompt: "先在面朝读者的图里找眼睛周围的浅色羽毛，再换到侧面图找胸纹和腿部的浅羽。",
    note: "两幅图是 AI 生成的科学复原示意，可找颜色分布和羽纹。真实叫声和具体现身事件不由这些图片提供。",
    questions: [
      { question: "浅色面盘靠近哪里？", answer: "在眼睛周围。" },
      { question: "胸前深色的线多向哪里伸？", answer: "从上向下伸，形成纵纹。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "笑鸮的浅面盘和胸前纵纹",
      alt: "AI 科学复原示意。笑鸮停在岩石上，黄色眼睛周围是较浅的面盘，褐色胸前有深纵纹，腿上覆浅羽。",
      caption: "从眼睛附近找浅色面盘，再沿胸前找纵纹，最后看看腿上的浅羽。羽色和纹理参考馆藏与早期记录。",
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
} as const satisfies SpeciesLearningProfile;
