import type { SpeciesLearningProfile } from '../../types/species.js';

const feather = "https://www.amnh.org/explore/news-blogs/velociraptor-feather-evidence";
const museum = "https://www.nhm.ac.uk/discover/velociraptor-facts.html";
const directory = "https://www.nhm.ac.uk/discover/dino-directory/velociraptor.html";
const fossils = "https://paleobiodb.org/classic/checkTaxonInfo?taxon_no=54554";

const diagram = './images/learning/velociraptor-mongoliensis/feathered-forearm.webp';
const side = './images/species/velociraptor-mongoliensis/02-observation.webp';
const head = './images/species/velociraptor-mongoliensis/03-observation.webp';
const habitat = './images/species/velociraptor-mongoliensis/05-observation.webp';
const views = './images/species/velociraptor-mongoliensis/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: "蒙古伶盗龙的前肢带着羽毛。骨头上的小突起，让科学家找到了一种羽毛曾经长在那里的证据。",
  sections: [
    {
      key: 'identity',
      title: "认识蒙古伶盗龙",
      paragraphs: ["蒙古伶盗龙是晚白垩世的食肉恐龙，头部低而长，身体较小，尾部细长。研究者从骨头发现它前肢有羽毛。"],
      images: [side],
      sources: [museum, feather],
    },
    {
      key: 'body',
      title: "前臂哪里长过羽毛",
      paragraphs: ["科学家在前臂骨上发现一列小突起。比较现生鸟，类似的突起是长羽毛附着的地方。图中只表现外面能观察的前肢羽毛。"],
      images: [diagram],
      sources: [feather],
    },
    {
      key: 'habitat',
      title: "它以前住在哪里",
      paragraphs: ["代表性化石来自今天蒙古国戈壁。岩层记录沙丘和较干燥的环境。现今看到的戈壁景色，不能直接当作当时每一天的天气。"],
      images: [habitat],
      sources: [directory, museum, fossils],
    },
    {
      key: 'foraging',
      title: "弯爪能告诉我们什么",
      paragraphs: ["后脚第二趾有抬起的大弯爪，牙齿与足爪都支持吃动物的解释。研究人员用它与现生动物比较，推测弯爪可能帮助按住猎物。"],
      images: [head],
      sources: [museum, directory],
    },
    {
      key: 'dailyLife',
      title: "它的后脚怎样落地",
      paragraphs: ["一些类似恐龙的足迹主要留下两根趾的痕迹。科学家据此推想，蒙古伶盗龙走路时可能把带弯爪的第二趾抬起。尾巴向后伸，能辅助平衡。"],
      images: [views],
      sources: [museum, directory],
    },
    {
      key: 'growth',
      title: "小时候的羽毛也一样吗",
      paragraphs: ["保存羽茎附着点的前臂让人能推测它长过羽毛。现在还缺少一套涵盖不同年龄的羽毛遗存，无法逐一描出幼年长到成年的换羽过程。"],
      sources: [feather, museum],
    },
    {
      key: 'ecology',
      title: "与原角龙有什么化石线索",
      paragraphs: ["蒙古国有一件两种动物交缠的化石。一只是蒙古伶盗龙，另一只是原角龙。这件遗存说明它们曾在同一地点相遇，具体相遇经过和结局仍可研究。"],
      sources: [museum, directory],
    },
    {
      key: 'survival',
      title: "它什么时候消失",
      paragraphs: ["已知化石属于晚白垩世。岩层能帮我们估计它生活的年代，最后一只蒙古伶盗龙消失的具体日期并未保留下来。"],
      sources: [directory, fossils],
    },
  ],
  observation: {
    images: [side, views],
    prompt: "在两幅原图里分别找前肢上的羽毛，再看看身后哪一段是长尾巴。",
    note: "两幅图是 AI 生成的科学复原示意。羽毛附着位置有骨骼线索，图中的色彩和动作不能替代化石证据。",
    questions: [
      { question: "长羽毛在图中靠近前肢还是后脚？", answer: "长羽毛从前臂一侧伸出，图中可以顺着前肢找到。" },
      { question: "哪一部分从臀部向后伸出很长？", answer: "尾巴。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "蒙古伶盗龙前臂上的羽毛",
      alt: "AI 科学复原示意。蒙古伶盗龙的头部和胸前局部，前臂沿骨骼外侧连成一排较长的羽毛。",
      caption: "复原图展示前肢羽毛的位置。羽毛附着的骨头有化石证据，完整羽色、姿势与每片羽毛的位置仍含推测。",
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
} as const satisfies SpeciesLearningProfile;
