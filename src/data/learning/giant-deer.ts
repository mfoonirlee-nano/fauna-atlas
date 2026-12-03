import type { SpeciesLearningProfile } from '../../types/species.js';

const museum = "https://www.nhm.ac.uk/discover/irish-elk-giant-deer.html";
const dna = "https://www.nature.com/articles/nature04134";

const diagram = './images/learning/giant-deer/broad-palmate-antlers.webp';
const side = './images/species/giant-deer/02-observation.webp';
const head = './images/species/giant-deer/03-observation.webp';
const habitat = './images/species/giant-deer/05-observation.webp';
const views = './images/species/giant-deer/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: "成年雄性大角鹿的角向左右展开，宽处像手掌。每对角都从头骨上方长出。",
  sections: [
    {
      key: 'identity',
      title: "认识大角鹿",
      paragraphs: ["大角鹿是曾在欧亚大陆生活的大型鹿。英文旧称里的爱尔兰有丰富遗存，其他地区也保存了它的骨骼。成年雄性大角鹿长着非常宽的角。"],
      images: [side],
      sources: [museum, dna],
    },
    {
      key: 'body',
      title: "鹿角宽在哪里",
      paragraphs: ["成年雄鹿的角从头骨上方长出，向左右展开。中间像伸平的手掌，边缘伸出多个尖枝。头骨和有力的肩颈支撑了这对大角。"],
      images: [diagram],
      sources: [museum],
    },
    {
      key: 'habitat',
      title: "它以前住在哪里",
      paragraphs: ["大角鹿化石见于欧亚大陆多地。有些环境证据指向开阔草地和稀疏林地。不同地点的遗存年代可以相差很远，研究者要按时期一起看。"],
      images: [habitat],
      sources: [museum, dna],
    },
    {
      key: 'foraging',
      title: "从牙齿找出吃过什么",
      paragraphs: ["化石牙齿表面保存细小磨痕。与其他鹿比较后，研究人员发现大角鹿很可能既吃草，也吃树叶。磨痕反映长期取食，不会告诉我们每一口吃了什么。"],
      images: [head],
      sources: [museum],
    },
    {
      key: 'dailyLife',
      title: "大角怎样影响活动",
      paragraphs: ["宽角在枝条很密的地方转身并不方便，开阔林地为这种身体轮廓留下更多空间。研究者也比较现生鹿如何在同类之间展示鹿角，大角鹿的具体动作仍需推断。"],
      images: [views],
      sources: [museum],
    },
    {
      key: 'growth',
      title: "鹿角会一辈子长在头上吗",
      paragraphs: ["像许多鹿一样，雄性大角鹿会脱落旧角，再长出新的一对。继续生长的鹿角需要营养。成年雌鹿通常没有雄性这样的角。"],
      sources: [museum],
    },
    {
      key: 'ecology',
      title: "它和其他鹿有什么联系",
      paragraphs: ["研究者从遗存中提取 DNA，与今天的鹿做比较。结果帮助追查大角鹿的亲缘。它也和其他食草动物一样，从草地和树林里取得植物食物。"],
      sources: [dna, museum],
    },
    {
      key: 'survival',
      title: "最后的化石有多老",
      paragraphs: ["中俄罗斯留下的较晚遗存约距今 8000 年。西欧很多地点的记录早一些。晚期化石帮助估计它还活过多久，不能精确到最后一只死亡的日期。"],
      sources: [museum, dna],
    },
  ],
  observation: {
    images: [side, head],
    prompt: "在侧身图找鹿角从头上长出的地方，再到头部图找掌状宽部和旁边的小角尖。",
    note: "两幅图是 AI 生成的科学复原示意。图里的角供看形状，测量角宽需要实际标本。",
    questions: [
      { question: "掌状部位在鹿角的宽处还是末梢？", answer: "在向两侧张开的宽处，尖枝从周边伸出去。" },
      { question: "哪幅图更容易看到脖子怎样撑在头部下面？", answer: "侧身图能同时看见头、颈和肩的位置。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "大角鹿的掌状大角",
      alt: "AI 科学复原示意。成年雄鹿头顶伸出两根角干，向两边扩成掌状，边上各有几根角尖。",
      caption: "先找头顶两侧的角基，再沿着角干看到像手掌的宽部。外形参考鹿角骨骼，毛色含复原选择。",
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
} as const satisfies SpeciesLearningProfile;
