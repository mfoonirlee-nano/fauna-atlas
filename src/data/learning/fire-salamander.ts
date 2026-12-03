import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const account = 'https://animaldiversity.org/accounts/Salamandra_salamandra/';
const taxonomy = 'https://amphibiansoftheworld.amnh.org/Amphibia/Caudata/Salamandridae/Salamandrinae/Salamandra/Salamandra-salamandra';
const study = 'https://www.mdpi.com/1424-2818/16/8/510';
const assessment = 'https://www.iucnredlist.org/species/59467/219148292';

const diagram = './images/learning/fire-salamander/black-and-yellow-markings.webp';
const spots = './images/species/fire-salamander/02-observation.webp';
const shelter = './images/species/fire-salamander/04-observation.webp';
const larva = './images/species/fire-salamander/05-observation.webp';
const dark = './images/species/fire-salamander/06-observation.webp';

export const learningSources = [
  { title: 'IUCN Red List — Salamandra salamandra', url: assessment, kind: 'conservation', accessedAt: '2026-12-03' },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '火蝾螈的黑色皮肤上常有鲜黄斑纹。成年个体多在阴湿的地面走动，小幼体却常在水里生活。',
  illustrations: [
    {
      image: diagram,
      title: '黑色皮肤上的黄斑',
      alt: 'AI 绘制的成年火蝾螈的斜侧面，头、背、尾和腿的黑色皮肤上分布着形状不规则的黄色斑块。',
      caption: '黑色皮肤上有一块块黄色斑纹。图中是斑块明显的个体，有些火蝾螈的浅色花纹更像长条。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['火蝾螈是有尾巴的两栖动物，主要原生分布在欧洲。它有四条腿和一条长尾巴，能从树叶和石块间爬过去。'],
      sources: [account, taxonomy],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: ['火蝾螈的背、头和尾常是黑色，带黄斑或偏橙色的斑纹。斑纹形状因地区和个体而异；小幼体还可以从头部两侧找到外鳃。'],
      bodyParts: [
        { name: '皮肤上的黄斑', explanation: '可呈小斑点、大斑块或长一些的条纹。' },
        { name: '尾巴', explanation: '火蝾螈由幼体长成成体的过程中会保留尾巴。' },
      ],
      images: [diagram],
      sources: [account],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['火蝾螈常生活在阴凉湿润的树林。倒木、树根和岩缝能让它躲起来，附近的溪沟、小水坑或池塘可供许多幼体发育。'],
      images: [shelter],
      sources: [account, study],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['火蝾螈在潮湿的地面找小动物吃，如蚯蚓、蛞蝓和一些昆虫。它会在落叶和湿润的缝隙附近寻找。'],
      sources: [account],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['火蝾螈白天常躲在石块或倒木下。天气温和、地面够湿时，尤其是晚上，它更容易出来走动。'],
      images: [dark],
      sources: [account, study],
    },
    {
      key: 'growth',
      title: '火蝾螈怎样长大',
      paragraphs: ['许多地方的雌火蝾螈会把幼体产到水里。幼体用头两侧的外鳃呼吸，长成后外鳃会消失。少数种群的幼体出生时已经可以在陆地生活。'],
      images: [larva],
      sources: [account, study],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['亮眼的体色可以警告捕食者。落叶下的小型无脊椎动物给火蝾螈提供食物，林地里的水和躲藏处也影响它在哪些地方能长期生活。'],
      sources: [account, study],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['世界自然保护联盟在 2022 年评估火蝾螈，2023 年发布的名录把它列为全球易危。栖息地变化和一些地区传播的蝾螈壶菌会给种群带来压力。'],
      sources: [assessment, study],
    },
  ],
  observation: {
    images: [spots, larva],
    prompt: '先看看成年火蝾螈背上的黄斑，再找找水中幼体头部两侧伸出的细茸状结构。',
    note: '两幅都是 AI 生成的场景示意，展示成体和水中幼体的不同外形，花纹和外鳃姿态会随个体而变。',
    questions: [
      { question: '成体亮色斑纹的底色是什么？', answer: '主要是黑色。' },
      { question: '幼体头两侧的细茸状结构是什么？', answer: '是外鳃，可以帮助它在水里呼吸。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
