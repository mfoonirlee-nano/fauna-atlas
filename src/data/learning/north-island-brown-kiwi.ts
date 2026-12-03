import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const speciesGuide = 'https://www.doc.govt.nz/nature/native-animals/birds/birds-a-z/kiwi/brown-kiwi';
const kiwiFacts = 'https://www.doc.govt.nz/nature/native-animals/birds/birds-a-z/kiwi/facts';
const assessmentSource = {
  title: 'IUCN：北岛褐几维 2017 年全球评估',
  url: 'https://doi.org/10.2305/IUCN.UK.2017-3.RLTS.T45353580A119177586.en',
  kind: 'conservation',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;
const fieldGuide = {
  title: '新西兰鸟类在线图鉴：北岛褐几维的外形、繁殖与习性',
  url: 'https://www.nzbirdsonline.org.nz/species/north-island-brown-kiwi',
  kind: 'general',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;

export const learningSources = [assessmentSource, fieldGuide];

export const learningProfile = {
  version: 1,
  introduction: '北岛褐几维夜里在林地上走，用长喙探进土里。和大多数鸟不同，它的鼻孔靠近喙尖。',
  sections: [
    {
      key: 'identity', title: '认识北岛褐几维',
      paragraphs: ['北岛褐几维是新西兰的一种不会飞的鸟。它的羽毛棕褐、蓬松，像一层粗毛，身下有粗壮的腿，脸上伸出细长的喙。'],
      images: ['./images/species/north-island-brown-kiwi/02-observation.webp'],
      sources: [speciesGuide, kiwiFacts, fieldGuide.url],
    },
    {
      key: 'body', title: '鼻孔靠近喙尖',
      paragraphs: ['北岛褐几维把喙伸进落叶或软土时，喙尖附近的小鼻孔也到了食物跟前。嗅觉能帮助它寻找藏在地下的小动物。'],
      bodyParts: [
        { name: '细长的喙', explanation: '能探进软土和叶堆，喙尖附近还能感到一些活动带来的细小动静。' },
        { name: '粗壮的腿', explanation: '它没有能把身体带上天空的大翼，用腿在林地上走。' },
      ],
      images: ['./images/learning/north-island-brown-kiwi/bill-tip-nostrils.webp'],
      sources: [speciesGuide, kiwiFacts, fieldGuide.url],
    },
    {
      key: 'habitat', title: '湿润林地和隐蔽的洞',
      paragraphs: ['北岛褐几维生活在新西兰北岛。林地、灌丛等地方的湿润地面有食物，树根间的空隙或地洞则能给它藏身。'],
      images: ['./images/species/north-island-brown-kiwi/06-observation.webp'],
      sources: [speciesGuide, kiwiFacts],
    },
    {
      key: 'foraging', title: '在落叶下面找蚯蚓',
      paragraphs: ['它把长喙探入枯叶或潮湿的土，寻找蚯蚓、昆虫幼虫等小动物。闻到或感觉到食物的位置后，它能用喙把猎物夹出来。'],
      images: ['./images/species/north-island-brown-kiwi/03-observation.webp'],
      sources: [speciesGuide, kiwiFacts],
    },
    {
      key: 'dailyLife', title: '夜里外出，白天藏起来',
      paragraphs: ['北岛褐几维大多夜里出门。白天常躲在洞穴、树根或浓密的植物下面。几维之间会发出叫声，人在听见声音时也未必能看见它们。'],
      images: ['./images/species/north-island-brown-kiwi/05-observation.webp'],
      sources: [speciesGuide, kiwiFacts],
    },
    {
      key: 'growth', title: '从一枚大卵孵出',
      paragraphs: ['几维的卵相对身体很大。北岛褐几维通常由雄鸟在巢中孵卵。小几维破壳时已经有羽毛，过一段时间就会走出巢，在附近的地面开始找食物。'],
      sources: [fieldGuide.url, kiwiFacts],
    },
    {
      key: 'ecology', title: '脚下的落叶连着一张食物网',
      paragraphs: ['潮湿的落叶和土壤里生活着蚯蚓和昆虫幼虫。北岛褐几维利用这些小动物作为食物。地面过于干燥，或原来铺着落叶的林地减少时，合适的取食环境也会改变。'],
      sources: [speciesGuide, kiwiFacts],
    },
    {
      key: 'survival', title: '怎样让几维安心走在地面上',
      paragraphs: ['世界自然保护联盟（IUCN）2017 年全球评估为易危（VU）。犬只和其他被带到新西兰的动物会捕食它。保育人员控制外来的捕食动物、保护栖息地，几维活动的区域也需要管好犬只。'],
      sources: [assessmentSource.url, speciesGuide, kiwiFacts],
    },
  ],
  illustrations: [
    {
      image: './images/learning/north-island-brown-kiwi/bill-tip-nostrils.webp',
      title: '长喙尖端附近的鼻孔',
      alt: 'AI 教学示意。北岛褐几维全身覆有棕褐羽，长喙细而略向下弯。另一个放大的侧面显示喙尖附近可见的鼻孔。',
      caption: '对照全身图和头部放大图，找接近喙尖的小鼻孔。放大图不按比例。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/north-island-brown-kiwi/02-observation.webp', './images/species/north-island-brown-kiwi/03-observation.webp'],
    prompt: '先观察圆圆的身体和粗腿，再看它把喙伸到哪里。可以和同样在地面活动的鸮鹦鹉比一比喙的形状。',
    note: '两张为 AI 生成情景示意，能看到外形和觅食姿势。小鼻孔的位置可从课堂解说图寻找。',
    questions: [
      { question: '北岛褐几维的鼻孔在哪儿？', answer: '在细长喙的尖端附近。它的喙探入地面时，鼻孔也会靠近藏食物的地方。' },
      { question: '白天为什么不容易在林地看见它？', answer: '它多数在夜里活动，白天常在洞里、树根间或密密的植物下休息。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
