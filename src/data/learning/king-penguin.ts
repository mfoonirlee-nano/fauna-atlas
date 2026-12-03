import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const antarctic = 'https://www.antarctica.gov.au/about-antarctica/animals/penguins/king-penguin/';
const iucn = {
  title: 'IUCN：王企鹅 2020 年 9 月 8 日全球评估',
  url: 'https://www.iucnredlist.org/species/22697748/184637776',
  kind: 'conservation',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;
const birdlife = {
  title: 'BirdLife DataZone：王企鹅迁移、觅食与繁殖',
  url: 'https://datazone.birdlife.org/species/factsheet/king-penguin-aptenodytes-patagonicus',
  kind: 'general',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;

export const learningSources = [iucn, birdlife];

export const learningProfile = {
  version: 1,
  introduction: '王企鹅成鸟颈侧有橙黄色，长大的雏鸟却穿着厚厚的棕色绒羽。它们在海岛上歇脚，成年鸟要下海寻找食物。',
  sections: [
    {
      key: 'identity',
      title: '认识王企鹅',
      paragraphs: ['王企鹅是大型企鹅。成鸟背部偏灰，肚子白，黑色头的后颊有一块橙黄色羽毛，颜色也向上胸过渡。'],
      images: ['./images/species/king-penguin/02-observation.webp'],
      sources: [antarctic, birdlife.url],
    },
    {
      key: 'body',
      title: '翅膀下水后像一对鳍',
      paragraphs: ['王企鹅不会飞。它的翅较硬，游动时用类似划动的动作向前推进。身体修长，和窄长的喙一起从水中穿过。'],
      bodyParts: [
        { name: '鳍状翅', explanation: '能划水并帮助在水中改变方向。' },
        { name: '长喙', explanation: '细长的喙方便抓住小鱼等猎物。' },
      ],
      images: ['./images/species/king-penguin/05-observation.webp'],
      sources: [antarctic, birdlife.url],
    },
    {
      key: 'habitat',
      title: '在岛上繁殖，在海里觅食',
      paragraphs: ['王企鹅在南乔治亚岛、麦夸里岛等岛屿的海岸繁殖。它们能在开阔的海滩或其他少有冰雪遮盖的岸边聚集，成年鸟再游到海里找食物。'],
      images: ['./images/species/king-penguin/06-observation.webp'],
      sources: [antarctic, birdlife.url],
    },
    {
      key: 'foraging',
      title: '下潜寻找小鱼和鱿鱼',
      paragraphs: ['王企鹅潜到水中找灯笼鱼等小鱼，也会吃鱿鱼。要给岸上的雏鸟送食物时，亲鸟会再次从海里回到繁殖地点。'],
      sources: [antarctic, birdlife.url],
    },
    {
      key: 'dailyLife',
      title: '海里和岸上各有工作',
      paragraphs: ['在海里，王企鹅游泳和觅食；到了繁殖季，它们还得回岸上孵卵、照顾幼鸟。两只亲鸟可以轮流照顾和外出觅食。'],
      images: ['./images/species/king-penguin/03-observation.webp'],
      sources: [antarctic, birdlife.url],
    },
    {
      key: 'growth',
      title: '棕绒毛换成成鸟羽毛',
      paragraphs: ['亲鸟把一枚卵放在脚背上，用腹部皮褶盖住。长大一些的雏鸟身上有厚厚的棕色绒羽。以后，它会换长出适于下水的羽毛，身上的颜色也逐渐改变。'],
      images: ['./images/learning/king-penguin/adult-and-brown-chick.webp', './images/species/king-penguin/04-observation.webp'],
      sources: [antarctic, birdlife.url],
    },
    {
      key: 'ecology',
      title: '岸上的幼鸟需要海里的食物',
      paragraphs: ['幼鸟留在岸上时吃亲鸟带回来的食物。鱼群的活动范围会变，亲鸟也会去不同海域找小鱼，岸上和海洋由这些往返联系起来。'],
      sources: [antarctic, birdlife.url],
    },
    {
      key: 'survival',
      title: '让海岸和周边海洋保持合适',
      paragraphs: ['世界自然保护联盟（IUCN）2020 年全球评估为无危（LC），评估记录的数量趋势是增加。海水温度影响鱼群在哪里活动，繁殖海岸也需要少受人打扰。'],
      sources: [iucn.url, birdlife.url],
    },
  ],
  illustrations: [
    {
      image: './images/learning/king-penguin/adult-and-brown-chick.webp',
      title: '王企鹅的成鸟和棕绒羽雏鸟',
      alt: 'AI 教学示意。左侧成鸟有橙黄色颈斑、白肚皮与灰背；右侧较大的雏鸟全身披着厚棕绒羽。',
      caption: '对照两只企鹅头颈和身体的颜色，再比较羽毛的质感。图中大小不按比例。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/king-penguin/02-observation.webp', './images/species/king-penguin/04-observation.webp'],
    prompt: '找找成鸟的颈斑和雏鸟厚厚的绒羽。也可以和帝企鹅的灰色绒羽雏鸟比较，观察两种幼鸟的毛色。',
    note: 'AI 生成情景示意。图中是分开画出的成鸟和雏鸟阶段，可以比较外形。',
    questions: [
      { question: '哪张图容易看见颈侧橙黄色的羽毛？', answer: '成鸟图。图中的雏鸟全身多为棕色绒羽。' },
      { question: '雏鸟留下的这层绒羽，以后会怎样变化？', answer: '它会换羽，长出适合下水的羽毛，颜色也会变化。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
