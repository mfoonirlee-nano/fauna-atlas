import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const NCBI = 'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=273928&mode=Info';
const GENOME = 'https://www.nature.com/articles/s41598-023-35246-w';
const HORN_MECHANICS = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4046419/';
const POPULATION_STUDY = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6835817/';
const TOKYO_ZOO = 'https://www.tokyo-zoo.net/zh-CHS/tama/encyclopedia/japanese-rhinoceros-beetle/index.html';
const HORN_ILLUSTRATION = './images/learning/japanese-rhinoceros-beetle/male-and-female-horns.webp';

export const learningProfile = {
  version: 1,
  introduction: '雄性独角仙头上有一根分叉长角，在树干上能用它挑起对手。雌虫没有这样的长角，也会爬到树皮渗出汁液的地方进食。',
  illustrations: [
    {
      image: HORN_ILLUSTRATION,
      title: '雌雄成虫头部和前胸的差别',
      alt: 'AI 解说示意。左侧雄性独角仙有分叉长头角和短前胸角，右侧雌性成虫没有这些长角。',
      caption: '两幅都是成虫。先找雄虫头上的长角，再看它后面较短的前胸角。雌虫的头和前胸都相对平缓。不同个体的角形和大小有差异。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: [
        '独角仙是一种金龟科的甲虫，也叫双叉犀金龟，学名是 Trypoxylus dichotomus。其他犀金龟也可能有角，独角仙是其中一个物种。',
        '雄成虫的头角通常长而分叉。雌成虫没有同样的长角，照样已经长成。就算是两只雄虫，头角也可能一长一短。',
      ],
      sources: [NCBI, GENOME, POPULATION_STUDY],
    },
    {
      key: 'body',
      title: '看看它的身体',
      bodyParts: [
        { name: '头角', explanation: '雄虫的长角从头上伸出，末端分叉。它能把角伸到对手身体下面往上抬。' },
        { name: '前胸角', explanation: '雄虫头角后面还有一根较短的角，长在头后面的前胸。' },
        { name: '鞘翅', explanation: '背上两片硬壳是变硬的前翅，像一对盖子，保护藏在下面的后翅。' },
      ],
      paragraphs: ['成虫有六条足，能抓住树皮。对照图中雌雄成虫的头和前胸，最容易看出角的差异。'],
      images: [HORN_ILLUSTRATION],
      sources: [GENOME, HORN_MECHANICS],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: [
        '独角仙见于东亚的多个地区，包括中国、日本和朝鲜半岛。研究者在不同地区记录到雄虫的体形和角形差别，日本种群是其中一部分。',
        '在阔叶林里，成虫能利用有树汁的树干，幼虫常在地下腐殖土或正在腐烂的木头里生活。腐殖土里含有落叶等慢慢分解后的物质。',
      ],
      images: ['./images/species/japanese-rhinoceros-beetle/06-habitat.webp'],
      sources: [TOKYO_ZOO, GENOME, POPULATION_STUDY],
    },
    {
      key: 'foraging',
      title: '它到哪里找食物',
      paragraphs: [
        '成虫沿树干爬到树皮破损、树汁渗出的位置，在那里用口器吃树汁。雌虫和雄虫都会到这些地方。',
        '幼虫的食物在地面以下。它们在腐殖土或腐木里取食分解中的植物物质。',
      ],
      images: ['./images/species/japanese-rhinoceros-beetle/02-body.webp'],
      sources: [GENOME, HORN_MECHANICS],
    },
    {
      key: 'dailyLife',
      title: '树汁旁的较量',
      paragraphs: [
        '两只雄虫相遇时，有时会争夺能吃到树汁的位置。一只会把头角伸到另一只下方往上挑，试着让对手的脚离开树皮。正在抓住树皮的对手也会用足抵抗。',
        '守住树汁也让雄虫有机会遇到来吃东西的雌虫。不同地区的研究记录了头角形状和用力大小的差别，单量头角无法预知一次较量的结果。',
      ],
      images: ['./images/species/japanese-rhinoceros-beetle/04-behavior.webp'],
      sources: [HORN_MECHANICS, POPULATION_STUDY],
    },
    {
      key: 'growth',
      title: '从土里的幼虫到有翅甲虫',
      paragraphs: [
        '雌虫把卵产在含腐殖质的土里。孵出的幼虫身体柔软，常弯成 C 形。这种胖白的甲虫幼虫通常叫蛴螬，读 qí cáo。',
        '独角仙会经过卵、幼虫、蛹和成虫四个阶段。长大的幼虫会在土中做一个小蛹室，变成蛹。成虫从蛹中出来，背上长着硬鞘翅。',
      ],
      images: ['./images/species/japanese-rhinoceros-beetle/05-life.webp'],
      sources: [GENOME, TOKYO_ZOO],
    },
    {
      key: 'ecology',
      title: '独角仙和树的关系',
      paragraphs: [
        '活树渗出的树汁给成虫提供食物。落叶和腐木慢慢分解，形成幼虫能生活和取食的地方。一片林子里的活树、落叶和腐木，都与独角仙的生活有关。',
      ],
      sources: [GENOME, HORN_MECHANICS],
    },
    {
      key: 'survival',
      title: '它现在过得怎么样',
      paragraphs: [
        '档案沿用“未评估”（NE）的标记。多摩动物公园的物种页也标为未评级。要判断它在野外的处境，还需要比较各地的种群调查。',
        '在林子里观察时，可以留意有树汁的树干和落叶层，把树皮、腐木和幼虫都留在原处。',
      ],
      sources: [TOKYO_ZOO, POPULATION_STUDY],
    },
  ],
  observation: {
    prompt: '先找树干上雄成虫的两根角分别长在哪里，再在另一幅图里找落叶下弯成弧形的幼虫。',
    note: '这些是 AI 生成的观察示意。成虫和幼虫同框是为比较不同生命阶段。',
    images: ['./images/species/japanese-rhinoceros-beetle/03-detail.webp', './images/species/japanese-rhinoceros-beetle/05-life.webp'],
    questions: [
      { question: '雄虫较长的角和较短的角长在哪里？', answer: '较长的分叉角长在头部。较短的角长在头后面的前胸。' },
      { question: '为什么保留落叶和腐木，对独角仙的幼虫有帮助？', answer: '树叶和木头分解后形成幼虫能藏身、取食的地方。长成成虫以后，独角仙才常到树干上寻找树汁。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;

export const learningSources = [
  { title: '东京都多摩动物公园 — 独角仙分布、生活史与等级说明', url: TOKYO_ZOO, kind: 'general', accessedAt: '2026-12-03' },
] as const satisfies readonly SpeciesSource[];
