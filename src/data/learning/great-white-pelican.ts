import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const south = 'https://www.birdlife.org.za/red-data-book/red-list/great-white-pelican/';
const account = 'https://animaldiversity.org/accounts/Pelecanus_onocrotalus/';
const iucn = {
  title: 'IUCN：白鹈鹕 2020 年 9 月 4 日全球评估（2021 年出版）',
  url: 'https://www.iucnredlist.org/species/22697590/177120498',
  kind: 'conservation',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;
const cms = {
  title: '迁徙物种公约：白鹈鹕的分布和全球保护级别',
  url: 'https://www.cms.int/species/pelecanus-onocrotalus',
  kind: 'conservation',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;

export const learningSources = [iucn, cms];

export const learningProfile = {
  version: 1,
  introduction: '白鹈鹕的长嘴下面连着一片能伸展的黄皮肤。它游在水面捕鱼，能用这片喉囊一起兜住鱼和水。',
  sections: [
    {
      key: 'identity',
      title: '认识白鹈鹕',
      paragraphs: ['白鹈鹕是一种大型水鸟。站着或漂在水面时，身体大多显白色。展翅后可以看见长长的黑色飞羽。'],
      images: ['./images/species/great-white-pelican/05-observation.webp'],
      sources: [account, south],
    },
    {
      key: 'body',
      title: '下喙连着能张开的喉囊',
      paragraphs: ['喉囊是一片柔软的皮肤，连在长长的下喙边上。喙合起时，喉囊比较平；下喙张开并展开喉囊时，能看见囊底变深。'],
      bodyParts: [
        { name: '喉囊', explanation: '捕鱼时，能随着下喙展开，兜住鱼和水。' },
        { name: '带蹼的脚', explanation: '脚趾之间有蹼，划水时能推开更多的水。' },
      ],
      images: ['./images/learning/great-white-pelican/expanding-throat-pouch.webp'],
      sources: [account, south],
    },
    {
      key: 'habitat',
      title: '大湖和湿地留出水面',
      paragraphs: ['白鹈鹕见于非洲、欧洲东南部和亚洲的一些湿地。浅水有鱼可找，开阔水面可以游动，岛屿或植被相隔的地方适合停歇和繁殖。'],
      sources: [account, south, cms.url],
    },
    {
      key: 'foraging',
      title: '先兜，再让水流出去',
      paragraphs: ['白鹈鹕捕鱼时把张开的喙伸向水里，兜住鱼和一部分水后，让水从喙边排出，然后吞下鱼。'],
      images: ['./images/species/great-white-pelican/03-observation.webp'],
      sources: [account, south],
    },
    {
      key: 'dailyLife',
      title: '一起把鱼赶向较浅的地方',
      paragraphs: ['白鹈鹕常成群活动。有时几只鸟沿水面游成队，把鱼往浅水赶，让同伴更容易用喙兜到。'],
      images: ['./images/species/great-white-pelican/06-observation.webp'],
      sources: [account, south],
    },
    {
      key: 'growth',
      title: '幼鸟从成群筑巢的地方长大',
      paragraphs: ['白鹈鹕常在湿地的一些安全地方成群繁殖。亲鸟会孵卵、喂还不能自己捕鱼的雏鸟；等到能飞和捕鱼，幼鸟才逐渐独立。'],
      sources: [account, south],
    },
    {
      key: 'ecology',
      title: '鱼群和水位影响在哪里捕鱼',
      paragraphs: ['在一些湿地，鱼群分布会随季节和水位改变。浅水里的鱼容易够到，能安静休息的水边也重要。保护湿地时要留住不同深度与用途的水面。'],
      images: ['./images/species/great-white-pelican/04-observation.webp'],
      sources: [account, south, cms.url],
    },
    {
      key: 'survival',
      title: '保护浅水和安静的繁殖地',
      paragraphs: ['世界自然保护联盟（IUCN）2020 年全球评估为无危（LC），这份报告在 2021 年出版。BirdLife 南非 2025 年地区评估为易危（VU）。在不同湿地，繁殖地和觅食条件会有差别。'],
      sources: [iucn.url, cms.url, south],
    },
  ],
  illustrations: [
    {
      image: './images/learning/great-white-pelican/expanding-throat-pouch.webp',
      title: '喉囊随下喙展开',
      alt: 'AI 教学示意。左侧白鹈鹕在水面合着喙。右侧放大的喙张开，一片淡黄色的喉囊连在下喙下面。',
      caption: '从下喙边缘顺着看向较深的囊底。放大图只示意展开的位置，不按比例。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/great-white-pelican/02-observation.webp', './images/species/great-white-pelican/03-observation.webp'],
    prompt: '先找合着喙时喉囊的位置，再看捕鱼时喙伸向哪。也可以和大红鹳的弯喙比较，想想两种鸟怎样用喙和水接触。',
    note: 'AI 生成情景示意。用于比较喉囊和取食姿势，画面无法测量它兜了多少水。',
    questions: [
      { question: '喉囊连在长嘴的什么位置？', answer: '连着下喙的边缘，从那里往下能看到囊底。' },
      { question: '兜到鱼和水以后，白鹈鹕怎样把鱼吃下去？', answer: '它先让水从喙边排出，再把鱼吞下。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
