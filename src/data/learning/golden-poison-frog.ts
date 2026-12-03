import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const identification = 'https://www.amnh.org/explore/ology/ology-cards/352-golden-poison-frog?view=modal';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2017-3.RLTS.T55264A85887889.en';
const taxonomy = 'https://doi.org/10.3897/zookeys.1212.126733';
const rangeStudy = 'https://doi.org/10.13128/Acta_Herpetol-11387';
const parentalCare = 'https://www.biotaxa.org/hn/article/download/85203/81250';
const naturalHistory = 'https://salamandra-journal.com/index.php/contents/1985-vol-21/1115-zimmermann-h-e-zimmermann-1/file';

const color = './images/learning/golden-poison-frog/golden-warning-color.webp';
const foraging = './images/species/golden-poison-frog/02-leaf-litter-foraging.webp';
const forest = './images/species/golden-poison-frog/03-lowland-rainforest-habitat.webp';
const calling = './images/species/golden-poison-frog/04-subtle-calling.webp';
const eggs = './images/species/golden-poison-frog/05-terrestrial-egg-clutch.webp';
const carrying = './images/species/golden-poison-frog/06-male-tadpole-transport.webp';

export const learningSources = [
  {
    title: 'American Museum of Natural History — Golden Poison Frog, OLogy',
    url: identification,
    kind: 'general',
    accessedAt: '2026-12-03',
  },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '金色箭毒蛙是一种生活在哥伦比亚雨林落叶间的小蛙。它醒目的颜色能向可能捕食它的动物发出警告。',
  illustrations: [
    {
      image: color,
      title: '醒目的金黄色',
      alt: 'AI 绘制的成体金色箭毒蛙，身体、头和四肢呈亮黄色，深色小眼睛与浅底色形成对比。',
      caption: '图中是一只黄色型成蛙。成体也可以呈橙金或浅绿等颜色。醒目的体色有警示作用，观察时请与动物保持距离。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['金色箭毒蛙是两栖动物。许多成蛙背部和四肢接近一整片亮黄色，也有些个体呈橙金或浅绿。阅读资料时要看标出的物种名字，仅凭颜色很难认出每一种箭毒蛙。'],
      sources: [identification, taxonomy],
    },
    {
      key: 'body',
      title: '看看它的身体',
      lead: '从头看到后腿，图里的黄色覆盖了身体大部分地方。',
      paragraphs: ['野外成蛙的皮肤有防御作用。这种明亮的颜色容易被看见，可以提示捕食者避开。生物学里把这类容易发现的颜色叫警戒色。'],
      bodyParts: [
        { name: '鲜明的皮肤颜色', explanation: '容易引起捕食者注意，可以发出警告。图中所画的是一种成蛙色型。' },
      ],
      images: [color],
      sources: [identification, taxonomy],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['这种蛙只在哥伦比亚西部一小片地方自然分布。成蛙会在低地雨林潮湿的落叶和树根旁活动。附近的积水处也很重要，小蝌蚪在那里继续生长。'],
      images: [forest],
      sources: [assessment, rangeStudy, parentalCare],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['成蛙在落叶上和树根附近寻找小昆虫等猎物。它会靠近后从近处捕捉。图中的小昆虫是一种取食示意，每只蛙吃到的东西会随周围有哪些小动物而变。'],
      images: [foraging],
      sources: [identification, naturalHistory],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['金色箭毒蛙白天会在湿润的林地上活动。雄蛙会发出颤动的叫声，叫声能参与求偶等同类交流。静止的场景图只能帮助认识它当时的姿势。'],
      images: [calling],
      sources: [naturalHistory],
    },
    {
      key: 'growth',
      title: '小金色箭毒蛙怎样长大',
      paragraphs: ['卵可以留在潮湿的陆地上。卵孵化后，蝌蚪会爬到雄蛙背上，由它送到水体。蝌蚪在水里继续生长，随后长腿，尾巴逐渐缩短，变成小蛙。'],
      images: [eggs, carrying],
      sources: [naturalHistory, parentalCare],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['潮湿的落叶层给小昆虫等动物提供住处，金色箭毒蛙在这里找食物和产卵。从陆地到附近水体的这一段路，也连接着它身体很不一样的几个生命阶段。'],
      sources: [assessment, identification, parentalCare],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['世界自然保护联盟（IUCN）于 2016 年评估，2017 年发布，将金色箭毒蛙列为濒危。它的自然分布范围很小，森林被清除或受到污染会影响剩余栖息地。'],
      curiosity: '保护还需要减少非法捕捉、留住湿润的雨林和幼体用到的积水处。去野外观察时，留在步道上，和蛙保持距离。',
      sources: [assessment, rangeStudy],
    },
  ],
  observation: {
    images: [eggs, carrying],
    prompt: '看看第一幅图的卵留在哪里，再找找第二幅图里小蝌蚪的位置。',
    note: '两幅图是 AI 生成的场景示意，分别说明陆地上的卵和雄蛙背运蝌蚪。数量不用于推断一窝有多少卵或通常背多少只。',
    questions: [
      { question: '卵图里，卵团在水里还是在湿润的落叶间？', answer: '卵团在潮湿的落叶间。' },
      { question: '雄蛙背上是什么？接下来会把它们送到哪里？', answer: '背上是蝌蚪，会被送到林下水体继续发育。' },
      { question: '醒目的体色能起什么作用？', answer: '它能让有些捕食者更容易看到警告，从而避开这只蛙。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
