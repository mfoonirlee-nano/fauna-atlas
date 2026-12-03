import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

export const learningSources = [
  {
    title: 'San Diego Zoo Wildlife Alliance — Axolotl',
    url: 'https://animals.sandiegozoo.org/animals/axolotl',
    kind: 'general',
    accessedAt: '2026-12-03',
  },
  {
    title: 'New Zealand Herpetological Society — Ambystoma mexicanum',
    url: 'https://www.reptiles.org.nz/herpetofauna/exotic-pet/ambystoma-mexicanum',
    kind: 'general',
    accessedAt: '2026-12-03',
  },
] as const satisfies readonly SpeciesSource[];

const zoo = learningSources[0].url;
const anatomyReference = learningSources[1].url;
const amphibianCatalogue = 'https://amphibiansoftheworld.amnh.org/Amphibia/Caudata/Ambystomatidae/Ambystoma/Ambystoma-mexicanum';
const restoredWetlands = 'https://doi.org/10.1371/journal.pone.0314257';
const breedingProtocol = 'https://doi.org/10.1038/nprot.2014.040';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2020-3.RLTS.T1095A53947343.en';

const bodyDiagram = './images/learning/axolotl/external-gills-and-tail-fin.webp';
const gills = './images/species/axolotl/02-external-gills-and-fin.webp';
const canal = './images/species/axolotl/03-chinampa-canal-habitat.webp';
const eggs = './images/species/axolotl/05-eggs-on-aquatic-plants.webp';
const refuge = './images/species/axolotl/06-chinampa-refuge-canal.webp';

export const learningProfile = {
  version: 1,
  introduction: '墨西哥钝口螈的头后面有一簇簇像羽毛的鳃。它带着这些外鳃在淡水中生活，成年后也是这样。',
  illustrations: [
    {
      image: bodyDiagram,
      title: '羽毛状的外鳃和薄薄的尾鳍',
      alt: 'AI 绘制的深褐斑纹墨西哥钝口螈侧面图，头后近侧可见三根带细丝的外鳃，薄薄的鳍沿尾部上下缘展开。',
      caption: '钝口螈头后两侧各有三根外鳃的主柄，图中能看到靠近我们的一侧。尾部浅色的薄边是尾鳍。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: [
        '墨西哥钝口螈是一种有尾的两栖动物。它有宽宽的头、四条短腿，头后左右各长着几簇外鳃。野生个体通常呈深灰褐色，带斑纹。水族箱里常见的粉白个体是人工饲养中培育出来的色型。',
        '成年钝口螈通常还带着幼体时的外鳃和尾鳍，但身体已经能繁殖。长大后还保留一些幼体特征，这叫“幼态延续”。',
      ],
      sources: [amphibianCatalogue, zoo, 'https://doi.org/10.1038/s41598-017-00059-1'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      lead: '从侧面看，外鳃长在头后，尾部上缘还有一条像薄片的鳍。',
      paragraphs: ['图片能帮你找到外鳃和尾鳍。肺藏在身体里面，只看外表看不到。'],
      bodyParts: [
        { name: '羽毛状外鳃', explanation: '鳃伸到身体外面，细小的分枝接触水，帮助身体从水里获得氧。' },
        { name: '肺', explanation: '它也有肺，能到水面吞一口空气。' },
        { name: '宽宽的嘴', explanation: '张口很快，附近的水和小猎物会一起被吸进去。' },
      ],
      images: [bodyDiagram],
      sources: [zoo, anatomyReference, 'https://doi.org/10.1242/bio.061860'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: [
        '它过去生活在墨西哥谷地的霍奇米尔科湖和查尔科湖。美国自然历史博物馆整理的物种资料把现知的天然分布限定在墨西哥城南边、霍奇米尔科湖残存的水域。',
        '今天，这片湿地还有不少运河，有的水道就在传统农田旁边。水里的植物可以提供藏身处，也给卵留下能附着的地方。',
      ],
      images: [canal],
      sources: [amphibianCatalogue, restoredWetlands, zoo],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: [
        '它吃水里的蠕虫、昆虫幼虫、小甲壳动物，也会吃小鱼。猎物靠近时，它会猛地张开嘴，让水流把附近的小动物带进口中。这种方式叫吸入式摄食。',
        '研究人员用高速摄影记录过幼体和成体的张嘴动作。动作太快，平常用眼睛很难看清，慢放录像才能比较嘴是怎样张开的。',
      ],
      sources: [zoo, 'https://doi.org/10.1242/bio.061860'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: [
        '钝口螈可以躲在水草和软泥之间。圣迭戈动物园的资料记载，它白天会躲藏，夜间较活跃。野外运河的水温和藏身处并不一样，不能只凭一次观察给它排出一整天的作息。',
        '它平时在水中生活，有时会上浮吞气。观察图片时，可以比较它能贴近水底躲藏的地方，以及游向水面时要经过的水层。',
      ],
      sources: [zoo, restoredWetlands],
    },
    {
      key: 'growth',
      title: '小钝口螈怎样长大',
      paragraphs: [
        '繁殖时，雄螈在水底留下小胶团，里面带有精子，叫精包。雌螈拾起精包，卵在体内受精。随后它把透明胶质包着的卵一枚枚附在水草或石块上。',
        '小螈孵出来后在水里生活。它会继续长大，逐渐能够繁殖，通常仍带着幼小时就有的外鳃和尾鳍。',
      ],
      images: [eggs],
      sources: [zoo, breedingProtocol],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: [
        '霍奇米尔科有从别处引入的鲤鱼和罗非鱼。研究发现，这些鱼和钝口螈利用的一些食物来源相同。外来鱼还可能捕食卵和幼体，影响下一代。',
        '水草也关系到下一代。雌螈可以把卵留在水下的茎叶上。水中有能藏身和产卵的地方，对钝口螈和它吃的小动物都很重要。',
      ],
      sources: ['https://doi.org/10.1007/s10530-010-9697-8', assessment, zoo],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: [
        '世界自然保护联盟（IUCN）在 2019 年评估、2020 年发布的结果中，把墨西哥钝口螈列为极危，表示它在野外面临极高的灭绝风险。污水、湿地缩小和外来鱼给剩下的野生种群带来压力。',
        '当地农户和研究人员在运河里用滤障挡住外来鱼，也设法改善水质，让部分水道恢复成可以躲藏和生活的地方。水族箱里养着许多钝口螈，野生个体仍需要健康的湿地。家养动物应留在人工照料的环境里。',
      ],
      images: [refuge],
      sources: [assessment, restoredWetlands, zoo],
    },
  ],
  observation: {
    images: [gills, eggs],
    prompt: '在侧面图上找到头后羽毛状的外鳃，再看看卵在水草的什么位置。',
    note: '两张图都是 AI 生成的场景示意。侧面只能看清靠近画面的部分外鳃，卵图可以用来观察附着的位置。',
    questions: [
      { question: '钝口螈的外鳃和尾鳍分别长在哪里？', answer: '羽毛状的外鳃长在头后两侧，尾鳍沿着尾部伸展。' },
      { question: '在图里，卵是怎么留在水草上的？', answer: '一些透明的小卵一枚枚附着在水草的茎叶上。' },
      { question: '水族箱里有很多钝口螈，为什么还要修复野外的运河？', answer: '野生钝口螈需要适合呼吸、觅食和产卵的水道。圈养数量无法说明这些水道里的环境和种群有没有恢复。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
