import type { SpeciesLearningProfile } from '../../types/species.js';

const institute = "https://cecoal.conicet.gov.ar/una-misma-especie-para-los-gliptodontes-sudamericanos/";
const paper = "https://doi.org/10.1080/02724634.2018.1525390";

const diagram = './images/learning/glyptodon-reticulatus/domed-armor-and-ringed-tail.webp';
const side = './images/species/glyptodon-reticulatus/02-observation.webp';
const head = './images/species/glyptodon-reticulatus/03-observation.webp';
const habitat = './images/species/glyptodon-reticulatus/05-observation.webp';
const views = './images/species/glyptodon-reticulatus/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: "网纹雕齿兽背上隆起一块大骨甲。沿着后身往下看，尾巴还有一圈一圈的小甲片。",
  sections: [
    {
      key: 'identity',
      title: "认识网纹雕齿兽",
      paragraphs: ["网纹雕齿兽是一种已灭绝的哺乳动物，和今天的犰狳有亲缘关系。背部大而隆起，头低，四肢短粗。"],
      images: [side],
      sources: [institute, paper],
    },
    {
      key: 'body',
      title: "背甲和尾甲怎么看",
      paragraphs: ["背部有许多叫骨皮的小骨块，它们拼成高拱外形。尾部骨甲一圈圈排列，往末端逐渐收窄。骨皮的形状能帮助研究者辨认不同个体。"],
      images: [diagram],
      sources: [institute, paper],
    },
    {
      key: 'habitat',
      title: "它以前住在哪里",
      paragraphs: ["南美洲南部的更新世地层保留了这种动物的代表性遗存。单一地点遇到一块骨甲，只能确定当时那里留下了这个动物的材料。"],
      images: [habitat],
      sources: [institute, paper],
    },
    {
      key: 'foraging',
      title: "低头能接近哪些食物",
      paragraphs: ["头和口靠近地面，牙齿与取食植物相符。它可能利用容易够到的低矮植物。化石还不能告诉我们偏爱什么草或树叶。"],
      images: [head],
      sources: [institute, paper],
    },
    {
      key: 'dailyLife',
      title: "粗腿怎样帮助它",
      paragraphs: ["粗短的四肢在身体下方支撑大骨甲。遗骨可以说明骨甲的重量落在何处，走路速度、休息姿势和一天的路线仍要进一步研究。"],
      images: [views],
      sources: [institute, paper],
    },
    {
      key: 'growth',
      title: "小雕齿兽的甲一样吗",
      paragraphs: ["研究者比较了不同年龄的标本，发现幼体的骨皮厚度和外观能随成长改变。有的旧资料把较小个体当成另一个种，后来证据支持重新辨认。"],
      sources: [institute, paper],
    },
    {
      key: 'ecology',
      title: "它和生活环境有什么关系",
      paragraphs: ["低处的植物提供食物线索，地层还能给出环境信息。研究者把骨甲和地层放在一起解释，同时区分同一区域的其他雕齿兽及相邻时期的记录。"],
      sources: [institute, paper],
    },
    {
      key: 'survival',
      title: "它生活在什么年代",
      paragraphs: ["网纹雕齿兽有更新世晚期的代表性化石，今天已灭绝。越晚的已知化石越接近我们能追踪到的晚期，最后一只何时消失仍难知道。"],
      sources: [institute, paper],
    },
  ],
  observation: {
    images: [side, views],
    prompt: "在侧身图看背部拱起的形状，再从另一张图找尾巴上的环纹和背甲的边缘。",
    note: "这两幅除了骨甲外形依据，还含皮毛和姿势的复原选择。图片属于 AI 生成的科学复原示意。",
    questions: [
      { question: "背部像平板还是抬高的拱？", answer: "中间向上抬高，形成大拱。" },
      { question: "一圈圈的骨甲出现在什么地方？", answer: "尾巴上。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "网纹雕齿兽的拱形背甲和环尾",
      alt: "AI 科学复原示意。网纹雕齿兽有高拱的连续背甲、低头和短腿，尾巴按环纹排列，末端细下去。",
      caption: "长着许多甲片的背部形成一个隆起的拱。尾部是一节节环形骨甲。甲片颜色、体态和软组织细节含复原选择。",
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
} as const satisfies SpeciesLearningProfile;
