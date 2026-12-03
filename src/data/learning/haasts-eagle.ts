import type { SpeciesLearningProfile } from '../../types/species.js';

const birds = "https://www.nzbirdsonline.org.nz/species/haasts-eagle";

const diagram = './images/learning/haasts-eagle/robust-feet-and-hooked-bill.webp';
const side = './images/species/haasts-eagle/02-observation.webp';
const head = './images/species/haasts-eagle/03-observation.webp';
const habitat = './images/species/haasts-eagle/05-observation.webp';
const views = './images/species/haasts-eagle/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: "哈斯特鹰落在枝上时，粗大的脚爪很容易认出。保存下来的骨头也让人看到它的脚和喙有多强壮。",
  sections: [
    {
      key: 'identity',
      title: "认识哈斯特鹰",
      paragraphs: ["哈斯特鹰是曾生活在新西兰的大型猛禽。头、喙、腿和脚爪都很强壮，研究者根据这些骨骼认识它的身体比例。"],
      images: [side],
      sources: [birds],
    },
    {
      key: 'body',
      title: "看看它怎样抓住枝条",
      paragraphs: ["脚趾末端的爪弯得像钩，可以抓住东西。嘴前端的上喙也向下弯。复原图里，它停在枝上，前面能看到弯喙，下面能看到弯爪。"],
      images: [diagram],
      sources: [birds],
    },
    {
      key: 'habitat',
      title: "它以前住在哪里",
      paragraphs: ["哈斯特鹰的遗骨主要在新西兰南岛发现，斯图尔特岛也有记录。干燥森林和附近开阔地可能是它活动过的地方。"],
      images: [habitat],
      sources: [birds],
    },
    {
      key: 'foraging',
      title: "化石怎样留下食物线索",
      paragraphs: ["一些恐鸟骨头上有与大型猛禽脚爪相符的伤痕。对照鹰的爪骨与这些伤痕，研究者判断恐鸟是它的重要猎物。怎样接近和制伏猎物仍要区分推测。"],
      images: [head],
      sources: [birds],
    },
    {
      key: 'dailyLife',
      title: "它怎样在森林间活动",
      paragraphs: ["哈斯特鹰有能飞的翅膀，宽大的骨架可和其他鹰类比较。研究者据此讨论它怎样在树林和开阔地之间移动，习惯性的起飞时间与停栖地点还不清楚。"],
      images: [views],
      sources: [birds],
    },
    {
      key: 'growth',
      title: "幼鸟和成鸟一样吗",
      paragraphs: ["人们找到多件大小不同的哈斯特鹰骨，但成年雌鹰整体比成年雄鹰大。要认识幼鸟怎样长大，需要能确认年龄的骨骼或其他记录。可靠的巢和育雏资料有限。"],
      sources: [birds],
    },
    {
      key: 'ecology',
      title: "没有恐鸟会怎样",
      paragraphs: ["恐鸟等猎物为哈斯特鹰提供食物。后来恐鸟数量下降，哈斯特鹰也失去了重要的食物来源。这里的猎物线索来自南岛的记录。"],
      sources: [birds],
    },
    {
      key: 'survival',
      title: "它什么时候消失",
      paragraphs: ["哈斯特鹰约在 15 世纪前后消失。主要猎物的灭绝可能是重要原因。考古遗存、骨骼和口述资料提供年代线索，最后一只死亡的日期还无法确定。"],
      sources: [birds],
    },
  ],
  observation: {
    images: [side, head],
    prompt: "先看全身图找弯爪，再在头部图找上喙弯下来的尖端。看看这两种钩形长在什么位置。",
    note: "两幅图是 AI 生成的科学复原示意。喙和脚爪的比例有骨骼线索，羽色与姿势含复原选择。",
    questions: [
      { question: "弯爪和弯喙分别长在哪里？", answer: "弯爪在脚趾末端，弯喙在头的前方。" },
      { question: "哪张图更容易看见喙尖和眼睛的前后位置？", answer: "头部图放大了这两个结构。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "哈斯特鹰的强脚和弯喙",
      alt: "AI 科学复原示意。粗壮的大型鹰停在枝上，钩形喙朝前，大脚的弯爪扣住枝面。",
      caption: "比较弯喙和粗大脚爪在身体上的位置。鸟类骨骼保留下尺寸和比例，羽毛颜色和停栖姿势是复原选择。",
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
} as const satisfies SpeciesLearningProfile;
