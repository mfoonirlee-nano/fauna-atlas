import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const adw = 'https://animaldiversity.org/accounts/Ciconia_ciconia/';
const bto = 'https://www.bto.org/learn/about-birds/birdfacts/white-stork';
const iucn = {
  title: 'IUCN：白鹳 2025 年 6 月 5 日全球评估',
  url: 'https://www.iucnredlist.org/species/22697691/281839847',
  kind: 'conservation',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;
const birdlife = {
  title: 'BirdLife DataZone：白鹳的分布、生态和保护',
  url: 'https://datazone.birdlife.org/species/factsheet/white-stork-ciconia-ciconia',
  kind: 'general',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;

export const learningSources = [iucn, birdlife];

export const learningProfile = {
  version: 1,
  introduction: '白鹳用红色的长腿走过浅水。起飞后它把颈和腿伸直，张开的白翅后面露出黑色飞羽。',
  sections: [
    {
      key: 'identity',
      title: '认识白鹳',
      paragraphs: ['成年白鹳的身体大多是白色的，长喙和长腿通常呈红色。站立时，从收拢的翅膀边缘已经能看到一些黑羽。'],
      images: ['./images/species/white-stork/02-observation.webp'],
      sources: [adw, bto],
    },
    {
      key: 'body',
      title: '在空中伸直颈和腿',
      paragraphs: ['白鹳飞起来时，长颈朝前伸，双腿朝尾巴后面伸。宽翅张开后，靠外和靠后的一些长羽显出黑色。'],
      bodyParts: [
        { name: '黑色飞羽', explanation: '黑色长羽比合翅时更容易看见。' },
        { name: '长腿', explanation: '在浅水里迈步，让身体留在水面上方。' },
      ],
      images: ['./images/learning/white-stork/straight-neck-and-black-flight-feathers.webp'],
      sources: [adw, bto],
    },
    {
      key: 'habitat',
      title: '湿草地、农田和高处的巢',
      paragraphs: ['白鹳常在欧洲、西亚及非洲的开阔地带活动。湿草地和农田能找到小动物，附近较高的树、屋顶或人工平台有时可以筑巢。'],
      sources: [adw, birdlife.url],
    },
    {
      key: 'foraging',
      title: '在草地上边走边找',
      paragraphs: ['白鹳会一步步向前，伸下长喙抓昆虫、蚯蚓、青蛙或小型哺乳动物。不同季节和湿地条件下，能找到的食物不一样。'],
      images: ['./images/species/white-stork/03-observation.webp'],
      sources: [adw, birdlife.url],
    },
    {
      key: 'dailyLife',
      title: '用宽翼借上升气流',
      paragraphs: ['白鹳的许多种群会迁徙。白天太阳照暖地面，形成上升气流时，它能用宽翼在空中盘旋升高，再滑向下一段路线。也有白鹳留在原处附近过冬。'],
      images: ['./images/species/white-stork/04-observation.webp'],
      sources: [bto, adw, birdlife.url],
    },
    {
      key: 'growth',
      title: '在高处的枝条巢里喂小鸟',
      paragraphs: ['白鹳会衔枝条搭很大的巢，也常回到原巢修补。幼鸟还不会自己觅食时，由亲鸟喂食；它们小时候的喙比成鸟的暗。'],
      images: ['./images/species/white-stork/05-observation.webp', './images/species/white-stork/06-observation.webp'],
      sources: [adw, bto],
    },
    {
      key: 'ecology',
      title: '沿路需要能歇脚的开阔地',
      paragraphs: ['迁徙中的白鹳需要停下来休息和觅食。草地和浅湿地里的昆虫与小动物，能提供继续飞行所需的食物。'],
      sources: [adw, birdlife.url],
    },
    {
      key: 'survival',
      title: '保住停歇、觅食和筑巢的地点',
      paragraphs: ['世界自然保护联盟（IUCN）2025 年全球评估为无危（LC），评估记录的数量趋势是增加。一些地方仍通过保留湿地和安全的巢位，给白鹳留下活动空间。'],
      sources: [iucn.url, birdlife.url, bto],
    },
  ],
  illustrations: [
    {
      image: './images/learning/white-stork/straight-neck-and-black-flight-feathers.webp',
      title: '白鹳的长颈与黑色飞羽',
      alt: 'AI 教学示意。左边白鹳站立，红喙和红腿清楚。右边白鹳双翼张开，长颈向前伸，外缘露出黑色飞羽。',
      caption: '对照站立与飞行时黑羽的位置，再找飞行图里向前伸的长颈。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/white-stork/02-observation.webp', './images/species/white-stork/04-observation.webp'],
    prompt: '找红腿在浅水和空中各指向哪边，再看黑羽在哪张图里更多。也可以和白鹈鹕比较各自翅膀上的深色飞羽。',
    note: 'AI 生成情景示意。这两张情景图用于比较姿势与羽色，翅膀的展开程度也会改变能看到的羽毛。',
    questions: [
      { question: '白鹳飞的时候，长颈往哪个方向伸？', answer: '朝身体前方伸，长腿则朝尾巴后方伸。' },
      { question: '站立图和飞行图，哪张更容易看见黑色飞羽？', answer: '飞行图更容易，张开的翅膀露出黑色长羽。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
