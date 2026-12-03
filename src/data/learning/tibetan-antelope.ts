import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

export const learningSources = [
  {
    title: "University of Michigan Museum of Zoology · Animal Diversity Web — Tibetan antelope",
    url: "https://animaldiversity.org/accounts/Pantholops_hodgsonii/",
    kind: "general",
    accessedAt: '2026-12-03',
  },
] as const satisfies readonly SpeciesSource[];

const adw = learningSources[0].url;
const blood = "https://doi.org/10.1126/sciadv.abb5447";
const rail = "https://doi.org/10.1371/journal.pone.0211798";
const tracking = "https://doi.org/10.1016/j.asr.2011.02.015";
const assessment = "https://doi.org/10.2305/IUCN.UK.2016-2.RLTS.T15967A50192544.en";
const trade = "https://cites.org/sites/default/files/documents/COP/19/resolution/E-Res-11-08-R17.pdf";
const china = "https://english.www.gov.cn/archive/statistics/202503/03/content_WS67c551dbc6d0868f4e8f0410.html";

const diagram = './images/learning/tibetan-antelope/male-and-female-horns.webp';
const horns = './images/species/tibetan-antelope/02-male-horns-and-winter-coat.webp';
const steppe = './images/species/tibetan-antelope/03-alpine-desert-steppe-habitat.webp';
const grazing = './images/species/tibetan-antelope/04-female-alpine-sedge-foraging.webp';
const calf = './images/species/tibetan-antelope/05-female-and-calf-migration.webp';

export const learningProfile = {
  version: 1,
  introduction: "在高寒草原上，雄藏羚头顶的两根黑角伸得很高。部分雌藏羚会走上几百千米，到适合生小藏羚的地方。",
  sections: [
    {
      key: 'identity',
      title: "认识它",
      paragraphs: [
        "藏羚也叫藏羚羊，是生活在亚洲高原上的牛科哺乳动物。它有细长的腿、紧密的毛，成年雄性头顶的一对黑角很醒目。",
      ],
      sources: [adw],
    },
    {
      key: 'body',
      title: "看看它的身体",
      paragraphs: [
        "成年雄性的角细长，近乎笔直，靠近头顶的一段能看到一道道环纹。成年雌性通常无角。冬季雄性浅色的头和颈更衬托出深色的面部。",
      ],
      bodyParts: [
        { name: "稠密的被毛", explanation: "绒毛有助于在寒冷的高原保暖。" },
        { name: "运送氧气的血红蛋白", explanation: "高原空气稀薄，研究发现藏羚的一种血红蛋白比较容易抓住氧，让血液能在这里带上氧。" },
      ],
      images: [diagram],
      sources: [adw, blood],
    },
    {
      key: 'habitat',
      title: "它的家在哪里",
      paragraphs: [
        "藏羚主要生活在青藏高原开阔的草原和半荒漠地带，分布以中国西部为主，在印度拉达克北部也有记录。地面常只有低矮草丛，冬天会有雪。",
      ],
      images: [steppe],
      sources: [adw, assessment],
    },
    {
      key: 'foraging',
      title: "它怎样找到和吃下食物",
      paragraphs: [
        "藏羚在缓坡和平地上低头啃吃禾草、莎草和别的低矮植物。寒季地面的绿叶少，裸露地面上能找到的草与夏季会不同。",
      ],
      images: [grazing],
      sources: [adw],
    },
    {
      key: 'dailyLife',
      title: "它怎样生活",
      paragraphs: [
        "藏羚会结群活动。不同地方的群体可以常年留在相近地区，也可以随季节往返。卫星追踪过的雌藏羚，有的从过冬地走到夏季地约 250 至 300 千米。",
      ],
      sources: [adw, tracking],
    },
    {
      key: 'growth',
      title: "小藏羚怎样长大",
      paragraphs: [
        "有些怀孕的雌藏羚在春末初夏结群前往产仔地，一般每次生一只。小藏羚出生后吃奶，很快就能站起来，之后随母亲活动。",
      ],
      images: [calf],
      sources: [adw, tracking],
    },
    {
      key: 'ecology',
      title: "它和周围的生命有什么关系",
      paragraphs: [
        "藏羚从矮草中获得食物，也可能被狼等高原捕食者捕食。草地和水边之间隔着路或围栏时，动物能否顺利到达下一片适合的草地，要看沿途有没有可用的通道。",
      ],
      sources: [adw, rail],
    },
    {
      key: 'survival',
      title: "它现在过得怎么样",
      paragraphs: [
        "IUCN 在 2016 年全球评估中将藏羚列为近危。过去有人为了得到细绒毛而盗猎，巡护和贸易管制帮助种群恢复。中国公布的国内数量和 IUCN 的全球评估各有时间与范围。",
      ],
      sources: [assessment, trade, china],
    },
  ],
  observation: {
    images: [horns, calf],
    prompt: "看看雄藏羚的侧身图，再看看母兽和幼崽图，比较头顶的轮廓。",
    note: "存档场景是 AI 生成示意。可以找角和耳朵的位置，精确角长、年纪与迁徙距离要读实地记录。",
    questions: [
      { question: "成年雄藏羚的角靠近头顶处可以看到什么？", answer: "一圈圈凸起的环纹。" },
      { question: "为什么有些怀孕雌藏羚会沿着高原长途移动？", answer: "它们从冬季活动地出发，到能产仔的地方。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "对照雄藏羚和雌藏羚",
      alt: "水彩示意左侧的成年雄藏羚有两根带环纹的细长黑角，右侧成年雌藏羚头顶无角。",
      caption: "两根黑角在成年雄性头顶高高伸出，成年雌性通常无角。画中的被毛色调随季节与个体而变。",
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
