import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const globalAssessment = 'https://datazone.birdlife.org/species/factsheet/hoatzin-opisthocomus-hoazin';
const leafDigestion = 'https://doi.org/10.1126/science.245.4923.1236';
const gutStudy = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2565963/';
const climbingStudy = 'https://doi.org/10.1126/sciadv.aat0787';
const fieldStudy = 'https://digitalcommons.usf.edu/auk/vol111/iss3/14/';
const nestingStudy = 'https://doi.org/10.1111/j.1474-919X.1988.tb02714.x';
const identification = {
  title: 'WWF 圭亚那野生动物识别指南：麝雉成鸟',
  url: 'https://wwflac.awsassets.panda.org/downloads/wildlife_guidelines_2023.pdf#page=163',
  kind: 'general',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;

export const learningSources = [identification];

export const learningProfile = {
  version: 1,
  introduction: '麝雉顶着一簇细长的冠羽，常停在南美洲水边的树枝上。它能靠消化道里的微小生物处理吃下去的叶子。',
  sections: [
    {
      key: 'identity', title: '认识麝雉',
      paragraphs: ['麝雉是麝雉目唯一现存的鸟。成鸟有红褐色的细长冠羽、红眼睛和一片没有长羽毛的蓝色面皮。长尾末端的颜色比较浅。'],
      images: ['./images/species/hoatzin/02-full-body-diagnostic-profile.webp'],
      sources: [globalAssessment, identification.url],
    },
    {
      key: 'body', title: '看头顶的冠羽、眼睛和蓝色脸皮',
      paragraphs: ['麝雉头顶立起的一簇羽毛叫冠羽。面部的蓝色来自露出的皮肤，在红眼周围更容易看到。短喙和长尾也能帮助我们辨认这只鸟。'],
      bodyParts: [
        { name: '嗉囊', explanation: '嗉囊是食管膨大的一段。麝雉的嗉囊和相邻食管是处理叶子的地方，位置在胃前面。' },
        { name: '翅膀', explanation: '成鸟能在相邻的树和灌丛间短距离飞行。' },
      ],
      images: ['./images/learning/hoatzin/crest-and-blue-facial-skin.webp'],
      sources: [identification.url, leafDigestion, fieldStudy],
    },
    {
      key: 'habitat', title: '麝雉为什么常出现在水边',
      paragraphs: ['麝雉生活在南美洲北部和中部，分布包括亚马孙、奥里诺科等河流流域。低地河岸、潮湿灌丛和季节性淹水的森林里，枝叶既能供它取食，又能提供停栖和筑巢的地方。'],
      images: ['./images/species/hoatzin/01-floodplain-riparian-portrait.webp'],
      sources: [globalAssessment, fieldStudy],
    },
    {
      key: 'foraging', title: '叶子下肚后去了哪里',
      paragraphs: ['麝雉从树枝上咬取嫩叶，也会吃嫩芽、花或少量果实。叶子进入嗉囊和相邻食管后，里面的微生物会把一部分植物材料分解。这样的分解称为发酵。'],
      images: ['./images/species/hoatzin/03-young-leaf-foraging.webp'],
      sources: [leafDigestion, gutStudy, fieldStudy],
    },
    {
      key: 'dailyLife', title: '白天在枝叶间活动',
      paragraphs: ['麝雉常成小群在河边的树枝间取食和停歇。繁殖季有些个体会一起守卫、照看巢，邻近群体之间也会发生争斗。不同地方记录到的群体大小不一样。'],
      sources: [fieldStudy, nestingStudy],
    },
    {
      key: 'growth', title: '小麝雉能用翅爪攀爬',
      paragraphs: ['麝雉常在水道上方的树枝上筑巢。雏鸟的每只翅膀上有两枚显眼、可动的小爪，能和脚一起抓住枝条。研究人员也观察到雏鸟用翅和腿游泳。长大后，这些显眼的翼爪通常退化。'],
      sources: [nestingStudy, climbingStudy],
    },
    {
      key: 'ecology', title: '叶子和小小的消化帮手',
      paragraphs: ['麝雉的食物主要来自河岸植物。不同类型的微生物生活在它的消化道里，帮助分解吃进去的叶子。幼鸟开始自己取食后，消化道内的微生物组成也会随发育变化。'],
      sources: [leafDigestion, gutStudy, fieldStudy],
    },
    {
      key: 'survival', title: '河岸的树还重要吗',
      paragraphs: ['档案采用 2024 年世界自然保护联盟（IUCN）的全球无危（LC）评估，当时判断总体趋势下降。评估没有给出成熟个体总数。河岸林的树木减少时，麝雉能用来找食物、筑巢的枝叶也会变少。'],
      sources: [globalAssessment, fieldStudy],
    },
  ],
  illustrations: [
    {
      image: './images/learning/hoatzin/crest-and-blue-facial-skin.webp',
      title: '红褐冠羽和蓝色面皮',
      alt: 'AI 教学示意。左侧成鸟停在枝条上，能看到长尾和浅色尾端。右侧头部放大图可见红褐色冠羽、红眼和蓝色裸露面皮。',
      caption: '对照全身侧面和放大的头部，找头顶的羽毛和红眼周围露出的蓝色皮肤。放大图不按比例。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/hoatzin/02-full-body-diagnostic-profile.webp', './images/species/hoatzin/03-young-leaf-foraging.webp'],
    prompt: '找出麝雉的冠羽、蓝色面皮和长尾。再看看凤冠鸠的档案，比较两种鸟头顶羽毛的形状。',
    note: '两幅为 AI 生成情景示意，用来观察可见外形和取食环境。',
    questions: [
      { question: '麝雉头顶翘起来的是哪一部分？', answer: '那是一簇细长的冠羽，和眼睛旁没有羽毛的蓝色皮肤是不同的部位。' },
      { question: '麝雉消化叶子时，微生物在哪儿帮忙？', answer: '它们在胃前的嗉囊和相邻食管里帮助分解叶子。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
