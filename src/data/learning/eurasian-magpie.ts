import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const eunis = 'https://eunis.eea.europa.eu/species/Pica%20pica';
const ioc = 'https://www.worldbirdnames.org/new/updates/species-updates/';
const rspb = 'https://www.rspb.org.uk/birds-and-wildlife/magpie';
const cornell = 'https://www.allaboutbirds.org/guide/Eurasian_Magpie/lifehistory';
const flight = {
  title: '康奈尔鸟类学实验室：欧亚喜鹊的静止与飞行特征',
  url: 'https://www.allaboutbirds.org/guide/Eurasian_Magpie/id',
  kind: 'general',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;
const birdlife = {
  title: 'BirdLife DataZone：欧亚喜鹊 2024 年全球评估',
  url: 'https://datazone.birdlife.org/species/factsheet/eurasian-magpie-pica-pica',
  kind: 'conservation',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;

const assessment = {
  title: 'IUCN：欧亚喜鹊 2024 年 5 月 14 日全球评估',
  url: 'https://www.iucnredlist.org/species/103727048/264575751',
  kind: 'conservation',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;

export const learningSources = [flight, birdlife, assessment];

export const learningProfile = {
  version: 1,
  introduction: '欧亚喜鹊站在树枝上，长尾伸在身后。它一展翅，飞羽上的白色区域也会露出来。',
  sections: [
    {
      key: 'identity',
      title: '认识欧亚喜鹊',
      paragraphs: ['欧亚喜鹊是鸦科的鸟。它的头和胸是黑的，肩和肚子有白羽，长尾在亮光下会带一点绿色光泽。日常所说的喜鹊在不同地方也可能指近亲，例如东方喜鹊。'],
      images: ['./images/species/eurasian-magpie/02-observation.webp'],
      sources: [rspb, flight.url, ioc],
    },
    {
      key: 'body',
      title: '飞起来，白色羽毛换了位置',
      paragraphs: ['停栖时先看到白肩斑。双翼展开后，从合适角度还能看到黑色翅尖内侧一片白羽。那片白色本来就在羽毛上，合翼时大多收进翅里。'],
      bodyParts: [
        { name: '长尾', explanation: '几根尾羽的长度不同，收拢后尾尖很窄。' },
        { name: '翅和尾', explanation: '深色羽毛在不同角度的光线下可显出蓝绿色光泽。' },
      ],
      images: ['./images/learning/eurasian-magpie/white-wing-panels-and-long-tail.webp'],
      sources: [flight.url, rspb],
    },
    {
      key: 'habitat',
      title: '树和草地常挨在一起',
      paragraphs: ['它生活在欧洲及亚洲部分地区，林缘、农田、城镇绿地都可能见到。找吃的常下到较开阔的地面，较高的树枝又提供停歇和筑巢位置。'],
      sources: [cornell, rspb],
    },
    {
      key: 'foraging',
      title: '在草地上低头找食物',
      paragraphs: ['欧亚喜鹊会吃昆虫、种子、果实等。食物随季节和地点改变，有时也会吃其他来源的食物。'],
      images: ['./images/species/eurasian-magpie/04-observation.webp'],
      sources: [cornell, rspb],
    },
    {
      key: 'dailyLife',
      title: '在地面走，也到枝头停',
      paragraphs: ['欧亚喜鹊常在地面寻找食物，之后也会飞回树上。有时能见到几只鸟一起活动，繁殖时成对守住巢附近的范围。'],
      images: ['./images/species/eurasian-magpie/06-observation.webp'],
      sources: [cornell, rspb],
    },
    {
      key: 'growth',
      title: '用细枝搭出带顶的巢',
      paragraphs: ['欧亚喜鹊会用喙衔来树枝搭巢，有些巢还用枝条在上方搭出一个顶，留出进出的开口。幼鸟先在巢里由亲鸟喂食。'],
      images: ['./images/species/eurasian-magpie/05-observation.webp'],
      sources: [cornell, rspb],
    },
    {
      key: 'ecology',
      title: '同一棵树有几种用法',
      paragraphs: ['树枝能用来停歇，高处适合筑巢。树的附近如果有草地或灌丛，也常能找到昆虫和果实。一起保留树木和开阔处，更容易给鸟提供这些条件。'],
      sources: [rspb, cornell],
    },
    {
      key: 'survival',
      title: '城镇的绿地也有用',
      paragraphs: ['世界自然保护联盟（IUCN）2024 年全球评估为无危（LC），评估记录的趋势是稳定。城市绿地里的树木和地面植被分别提供筑巢和觅食的地方。'],
      sources: [assessment.url, birdlife.url, eunis, rspb],
    },
  ],
  illustrations: [
    {
      image: './images/learning/eurasian-magpie/white-wing-panels-and-long-tail.webp',
      title: '长尾和展开的白色翼斑',
      alt: 'AI 教学示意。左边欧亚喜鹊在枝上收翅，白肩与长尾可见。右边欧亚喜鹊张翼，黑色翅尖里面有白色羽区。',
      caption: '先找白肩，再找展开双翼后位于翅尖内侧的白羽。羽毛的蓝绿色光泽会随光线改变。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/eurasian-magpie/02-observation.webp', './images/species/eurasian-magpie/06-observation.webp'],
    prompt: '先比较停着和飞着的尾形，再找白色羽毛出现在哪里。也可以看看渡鸦，比较它们站立时尾巴的长短和轮廓。',
    note: 'AI 生成情景示意。用两种姿势观察羽毛的位置，图中角度会影响看到的范围。',
    questions: [
      { question: '飞行图比枝头图多露出了哪块白色？', answer: '张开的翅膀上，黑色翅尖内侧露出一片白色羽毛。' },
      { question: '欧亚喜鹊在两个姿势下都有很长的什么？', answer: '尾巴。收拢后它伸出身体很远。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
