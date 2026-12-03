import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

export const learningSources = [
  {
    title: 'Smithsonian National Zoo — Asian elephant',
    url: 'https://nationalzoo.si.edu/animals/asian-elephant',
    kind: 'general',
    accessedAt: '2026-12-03',
  },
] as const satisfies readonly SpeciesSource[];

const zoo = learningSources[0].url;
const redList = 'https://doi.org/10.2305/IUCN.UK.2020-3.RLTS.T7140A45818198.en';
const seedDispersal = 'https://doi.org/10.1890/07-1573.1';
const trunk = './images/learning/asian-elephant/trunk-tip-and-grass.webp';
const habitat = './images/species/asian-elephant/03-forest-river-mosaic.webp';
const forage = './images/species/asian-elephant/04-wild-grass-foraging.webp';
const calf = './images/species/asian-elephant/05-matrilineal-calf-care.webp';
const passage = './images/species/asian-elephant/06-aerial-corridor-monitoring.webp';

export const learningProfile = {
  version: 1,
  introduction: '亚洲象能用长鼻卷起一把草，也能用鼻尖的小突起抓住细小的东西。',
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: [
        '亚洲象是生活在亚洲的大型陆地哺乳动物。它有粗壮的腿、长长的鼻子和灰色皮肤。亚洲象的耳朵比非洲象的小，头顶常可看见两个圆拱的隆起。长象牙在一些成年雄象身上特别明显。',
      ],
      sources: [zoo],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [
        '象鼻由鼻子和上唇合在一起形成，里面没有骨头，能靠肌肉伸缩、弯曲。亚洲象的鼻尖上缘有一个像小手指的突起，能帮助抓取细小的东西。',
      ],
      bodyParts: [
        { name: '长鼻和鼻尖', explanation: '可以闻气味、摸东西、卷起食物，也能先把水吸进鼻子，再送进嘴里。' },
        { name: '宽大的后牙', explanation: '用来磨碎草叶和枝条。长在嘴外的象牙是另一类牙。' },
      ],
      images: [trunk],
      sources: [zoo],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: [
        '亚洲象现今分布在南亚、东南亚和中国云南南部等地。它们能在森林里取食和休息，也会去草地、灌丛和河边找吃的、喝水。不同季节需要的食物和水不一定在同一个地方。',
      ],
      images: [habitat],
      sources: [redList, zoo],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: [
        '亚洲象吃草、嫩枝、树叶、树皮和果实。它能用鼻子在地面寻找草，用鼻端卷住草或叶子，再弯起长鼻把它们送入口中。食物的种类会随地方和季节改变。',
      ],
      images: [forage],
      sources: [zoo, redList],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: [
        '有亲缘关系的雌象和幼象常一起活动，群体有时分开觅食，之后又聚到一起。成年雄象有时独自活动，也会和别的象来往。亚洲象会用鼻子接触同伴，也发出低沉的声音和远处的象交流。',
      ],
      sources: [zoo, redList],
    },
    {
      key: 'growth',
      title: '幼象怎样长大',
      paragraphs: [
        '母象通常一次生一只幼象。刚出生的幼象很快会试着站起来，用嘴喝奶，也会跟着母象走。长大些，它开始尝植物，同时仍会吃奶。象群里其他雌象有时也会照看幼象。',
      ],
      images: [calf],
      sources: [zoo],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: [
        '亚洲象吃果实的时候，也可能把种子一起吞进去。有些种子会留在排出的粪便里。大象已经走到了别处，种子就有机会在那儿发芽。研究者用喂食实验和野生象的移动记录，研究过这种传播种子的方式。',
      ],
      sources: [seedDispersal],
    },
    {
      key: 'survival',
      title: '它现在过得怎么样',
      paragraphs: [
        '世界自然保护联盟（IUCN）在 2019 年完成、2020 年发布的全球评估中，将亚洲象列为“濒危”（EN）。',
        '森林被农地、道路和城镇分隔后，象群在食物和水源之间往来会更困难。象走进农田时还可能吃掉庄稼。保护工作既要留出象群可以通过的林地，也要帮助居民减少庄稼损失。',
      ],
      images: [passage],
      sources: [redList, zoo],
    },
  ],
  observation: {
    images: [forage, calf],
    prompt: '在吃草图里找贴近草丛的长鼻，再看看幼象图，鼻子又在碰什么？说说同一个部位在这两张图里的动作。',
    note: '这些是 AI 生成的场景图。图中的接触动作能帮助观察长鼻的位置，幼象的年龄和个体之间的亲缘需要其他记录。',
    questions: [
      {
        question: '亚洲象怎样把地上的一把草送进嘴里？',
        answer: '它先用鼻子卷住草，再弯起长鼻，把草送到嘴边。',
      },
      {
        question: '一颗果实的种子，怎么可能随着象走到别处？',
        answer: '象吃果实时可能把种子吞下。它边走边活动，之后把种子随粪便排在别的地方。',
      },
    ],
  },
  illustrations: [
    {
      image: trunk,
      title: '能卷草的长鼻和鼻尖',
      alt: 'AI 水彩示意中，一头亚洲象用弯起的长鼻卷住草，圆框放大展示鼻尖上缘单个指状突起。',
      caption: '鼻尖上缘的小突起帮助亚洲象抓取细物，长鼻能弯起来卷草。局部示意未按统一比例绘制。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
