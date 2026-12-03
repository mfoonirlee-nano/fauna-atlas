import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const id = 'https://www.allaboutbirds.org/guide/bald_eagle/id';
const life = 'https://www.allaboutbirds.org/guide/Bald_Eagle/lifehistory';
const fws = {
  title: '美国鱼类及野生动物管理局：白头海雕的栖地和保护历史',
  url: 'https://www.fws.gov/species/bald-eagle-haliaeetus-leucocephalus',
  kind: 'conservation',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;
const birdlife = {
  title: 'BirdLife DataZone：白头海雕全球档案',
  url: 'https://datazone.birdlife.org/species/factsheet/bald-eagle-haliaeetus-leucocephalus',
  kind: 'conservation',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;
const iucn = {
  title: 'IUCN：白头海雕 2024 年 6 月 12 日全球评估',
  url: 'https://www.iucnredlist.org/species/22695144/264598530',
  kind: 'conservation',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;

export const learningSources = [fws, birdlife, iucn];

export const learningProfile = {
  version: 1,
  introduction: '白头海雕的成鸟有白色的头和尾。刚会飞的幼鸟却主要是褐色，要经过几次换羽才会接近成鸟的样子。',
  sections: [
    {
      key: 'identity',
      title: '认识白头海雕',
      paragraphs: ['白头海雕是北美的大型猛禽。成年鸟的头和尾巴是白色，翅膀和身体大多是深褐色，粗大的弯喙呈黄色。'],
      images: ['./images/species/bald-eagle/02-observation.webp'],
      sources: [id, life, birdlife.url],
    },
    {
      key: 'body',
      title: '宽翼和强壮的脚',
      paragraphs: ['张开的翅很宽，翅尖长羽会像手指一样分开。靠近水面捕猎时，它的双脚能牢牢抓住滑动的鱼。'],
      bodyParts: [
        { name: '宽翼', explanation: '能够伸开翅膀在空中盘旋或滑翔。' },
        { name: '脚爪', explanation: '大脚上的弯爪能抓紧猎物或树枝。' },
      ],
      images: ['./images/species/bald-eagle/03-observation.webp'],
      sources: [id, life],
    },
    {
      key: 'habitat',
      title: '在有鱼的水域附近落脚',
      paragraphs: ['白头海雕常见于北美的海岸、湖和大河附近。这里通常有开阔水面能找鱼，也有树枝或其他较高位置可以观察附近。'],
      sources: [id, life, fws.url],
    },
    {
      key: 'foraging',
      title: '可以抓鱼，也取食其他动物',
      paragraphs: ['白头海雕常从水面用脚抓鱼，也可以取食水鸟、其他小动物和已经死去的动物。水域和季节变化时，能找到的食物也会变化。'],
      images: ['./images/species/bald-eagle/04-observation.webp'],
      sources: [life, birdlife.url],
    },
    {
      key: 'dailyLife',
      title: '在高处停歇，再飞到水上',
      paragraphs: ['在水边，白头海雕常站在地势较高的位置观察。它也会在空中盘旋，从更远处看到水面上有没有机会得到食物。'],
      sources: [id, life],
    },
    {
      key: 'growth',
      title: '褐色幼鸟慢慢换出白头',
      paragraphs: ['亲鸟常在水边的大树上用枝条搭巢。刚长出会飞羽毛的幼鸟多为褐色，喙较暗；在接下来几年里，它们逐步换出成年鸟的白头、白尾和黄喙。'],
      images: ['./images/learning/bald-eagle/white-headed-adult-and-brown-juvenile.webp', './images/species/bald-eagle/06-observation.webp'],
      sources: [id, life, fws.url],
    },
    {
      key: 'ecology',
      title: '水里要能找到食物，水边也要有树',
      paragraphs: ['鱼是白头海雕在很多地点的重要食物。开阔的水面适合寻找鱼，靠水的高树则能让它歇脚和搭巢。'],
      sources: [life, fws.url, birdlife.url],
    },
    {
      key: 'survival',
      title: '曾经减少的鹰得到保护',
      paragraphs: ['世界自然保护联盟（IUCN）2024 年的全球评估为无危（LC），评估记录的趋势是增加。美国限制使用曾影响鸟蛋的 DDT，也保护巢和栖地，帮助这样的猛禽种群恢复。'],
      sources: [iucn.url, fws.url, birdlife.url],
    },
  ],
  illustrations: [
    {
      image: './images/learning/bald-eagle/white-headed-adult-and-brown-juvenile.webp',
      title: '同一种海雕的白头成鸟和褐色幼鸟',
      alt: 'AI 教学示意。左边成鸟有鲜明白头、白尾和黄色喙，右边较年轻的白头海雕头、尾和喙的色调明显偏暗。',
      caption: '比较头、尾和喙这三处，留意白色羽毛在成长过程中才逐步出现。图示两种典型羽色，不按比例。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/bald-eagle/02-observation.webp', './images/species/bald-eagle/05-observation.webp'],
    prompt: '先找两只鸟的头和喙，再比较颜色。也可以看看金雕成鸟的后颈色，比较白头海雕与另一种大型猛禽。',
    note: 'AI 生成情景示意。两张形态图对应不同成长阶段，羽色变化不能用两张图划出固定年龄。',
    questions: [
      { question: '成鸟和幼鸟的头分别主要是什么颜色？', answer: '成鸟是白色，图集里的幼鸟主要是深褐色。' },
      { question: '幼鸟叫白头海雕，却还没有白头，接下来会发生什么？', answer: '长大以后通过换羽会逐步长出白色头羽和尾羽。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
