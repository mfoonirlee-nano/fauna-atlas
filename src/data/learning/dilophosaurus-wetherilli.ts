import type { SpeciesLearningProfile } from '../../types/species.js';

const museum = "https://www.nhm.ac.uk/discover/dino-directory/dilophosaurus.html";
const revisit = "https://www.jsg.utexas.edu/news/2020/11/no-frills-for-jurassic-park-dino/";
const paper = "https://doi.org/10.1017/jpa.2020.14";
const fossils = "https://paleobiodb.org/classic/checkTaxonInfo?taxon_no=55479";

const diagram = './images/learning/dilophosaurus-wetherilli/paired-head-crests.webp';
const side = './images/species/dilophosaurus-wetherilli/02-observation.webp';
const head = './images/species/dilophosaurus-wetherilli/03-observation.webp';
const habitat = './images/species/dilophosaurus-wetherilli/05-observation.webp';
const views = './images/species/dilophosaurus-wetherilli/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: "双嵴龙的头顶有两道薄薄的骨嵴。换到斜前方看，可以找出它们分别立在头顶的哪一边。",
  sections: [
    {
      key: 'identity',
      title: "认识双嵴龙",
      paragraphs: ["双嵴龙是一种两足行走的食肉恐龙，头顶有两道沿前后方向延伸的骨嵴。它的身体细长，后面伸出长尾。"],
      images: [side],
      sources: [museum, paper],
    },
    {
      key: 'body',
      title: "头嵴怎样排在一起",
      paragraphs: ["化石头骨上有两道薄骨嵴。转到斜前方看，能看出一道在左、一道在右。外缘是不是像图里一样圆，取决于没有完全保存的软组织。"],
      images: [diagram],
      sources: [paper, revisit],
    },
    {
      key: 'habitat',
      title: "它以前住在哪里",
      paragraphs: ["双嵴龙的代表性化石发现于今天美国亚利桑那州的凯恩塔组。那些沉积物形成于早侏罗世，可以提供河流与陆地环境的线索。"],
      images: [habitat],
      sources: [museum, paper, fossils],
    },
    {
      key: 'foraging',
      title: "它怎样处理食物",
      paragraphs: ["牙齿和颌骨支持双嵴龙吃动物。研究人员发现它的颌骨能附着较发达的肌肉。具体捕食哪些动物，还要从别的化石找线索。"],
      images: [head],
      sources: [revisit, paper],
    },
    {
      key: 'dailyLife',
      title: "两条腿怎样撑起身子",
      paragraphs: ["它的后肢支撑身体，长尾伸向后方，可能在行走时协助保持平衡。骨骼便于推想姿势，走多快、会不会和同类一起活动，还缺直接证据。"],
      images: [views],
      sources: [museum, paper],
    },
    {
      key: 'growth',
      title: "能从不完整骨架看出长大吗",
      paragraphs: ["有些双嵴龙标本只保留部分头骨或骨架。研究者对照骨头大小、接合程度和来源，再讨论成长差异。年龄和个体差异都可能改变外形。"],
      sources: [paper, revisit],
    },
    {
      key: 'ecology',
      title: "它与当地其他动物有什么联系",
      paragraphs: ["同一片地区的早侏罗世地层保存了不止一种动物。牙齿等线索把双嵴龙放进古老的食肉动物群中。要认定曾咬住某种动物，还要查专门证据。"],
      sources: [museum, paper, fossils],
    },
    {
      key: 'survival',
      title: "它生活在什么年代",
      paragraphs: ["双嵴龙的化石属于早侏罗世，和许多晚白垩世的恐龙相隔很久。它已经灭绝，目前还不能从已知记录找出最后一只离世的时间。"],
      sources: [museum, fossils],
    },
  ],
  observation: {
    images: [side, head],
    prompt: "在全身图找长尾和后腿，再在头部图仔细看看头嵴在眼睛上方的什么位置。",
    note: "两张是 AI 生成的科学复原示意。骨嵴有头骨线索，颜色和软组织边缘有复原选择。",
    questions: [
      { question: "头嵴出现在头顶还是颈部？", answer: "出现在头顶。" },
      { question: "它用哪一对肢体支撑身体走路？", answer: "用后面一对较长的腿。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "双嵴龙头顶的两道骨嵴",
      alt: "AI 科学复原示意。双嵴龙从斜前方露出两道沿头顶向后伸展的头嵴，中间能分开看。",
      caption: "两道头嵴分别位于头顶两侧。嵴的位置参考头骨，覆盖它的软组织和颜色含复原选择。",
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
} as const satisfies SpeciesLearningProfile;
