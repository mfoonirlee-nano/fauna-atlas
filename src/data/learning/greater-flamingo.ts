import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const museum = {
  title: '法国国家自然历史博物馆：大红鹳的滤食、湿地与育雏',
  url: 'https://www.mnhn.fr/en/the-greater-flamingo',
  kind: 'general',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;
const zoo = 'https://animals.sandiegozoo.org/animals/flamingo/';
const birdlife = 'https://datazone.birdlife.org/species/factsheet/greater-flamingo-phoenicopterus-roseus';
const iucn = 'https://doi.org/10.2305/IUCN.UK.2019-3.RLTS.T22697360A155527405.en';

export const learningSources = [museum];

export const learningProfile = {
  version: 1,
  introduction: '大红鹳踩进浅水里，常把头倒过来，让弯喙在水里滤食。它的长腿把大部分身体留在水面上。',
  sections: [
    {
      key: 'identity',
      title: '认识大红鹳',
      paragraphs: ['大红鹳的颈和腿都很长，成鸟主要呈淡粉白色。展翅时会露出平时收在身体旁边的黑色飞羽。'],
      images: ['./images/species/greater-flamingo/02-body.webp'],
      sources: [museum.url, birdlife],
    },
    {
      key: 'body',
      title: '喙在中段向下弯',
      paragraphs: ['大红鹳的喙靠近脸的一段呈淡粉色，向下折弯的部分末端为黑色。低头取食时，喙能随着头翻转到水里。'],
      bodyParts: [
        { name: '弯喙', explanation: '喙边的细小角质薄片在取食时能留下细小食物。' },
        { name: '长腿', explanation: '走在浅水中时，身体仍能留在水面上方。' },
      ],
      images: ['./images/learning/greater-flamingo/downturned-bill.webp'],
      sources: [museum.url, zoo],
    },
    {
      key: 'habitat',
      title: '在哪些浅水中生活',
      paragraphs: ['大红鹳在非洲、南欧和亚洲部分地区的湿地活动。内陆盐湖、近海泻湖等地方，常有大片可供步行和觅食的浅水。'],
      images: ['./images/species/greater-flamingo/06-habitat.webp'],
      sources: [museum.url, birdlife],
    },
    {
      key: 'foraging',
      title: '能从一口水里留下什么',
      paragraphs: ['有时大红鹳先用脚搅动底泥，再把喙放进水。水和泥里的小型甲壳动物、软体动物或藻类可以留下，水则从喙边排出。'],
      images: ['./images/species/greater-flamingo/04-feeding.webp'],
      sources: [museum.url, zoo],
    },
    {
      key: 'dailyLife',
      title: '和同伴一起找合适的水位',
      paragraphs: ['同一片浅水可以聚集许多大红鹳。水位或食物条件改变时，它们也会飞到别的湿地。飞行中颈和腿都伸直。'],
      images: ['./images/species/greater-flamingo/05-flight.webp'],
      sources: [birdlife, museum.url],
    },
    {
      key: 'growth',
      title: '泥做的小墩上长大',
      paragraphs: ['亲鸟常在湿地用泥堆起一个小墩，在顶上孵卵。初孵的雏鸟羽毛浅，之后会有一段灰色羽毛的阶段。亲鸟会喂它们一段时间。'],
      images: ['./images/species/greater-flamingo/03-chick.webp'],
      sources: [museum.url, zoo],
    },
    {
      key: 'ecology',
      title: '食物会影响羽毛颜色',
      paragraphs: ['有些水中生物含有类胡萝卜素，这是一类常呈橙红色的色素。大红鹳从食物取得这些色素，新长的羽毛会呈现不同深浅的粉色。'],
      sources: [zoo, museum.url],
    },
    {
      key: 'survival',
      title: '水位变了，鸟往哪里去',
      paragraphs: ['世界自然保护联盟（IUCN）2018 年全球评估为无危（LC），2019 年发布了修订版。留住能随水位变化的浅水区，保护它停留和筑巢的湿地，有助于同一群鸟在不同季节找到需要的条件。'],
      sources: [iucn, birdlife, museum.url],
    },
  ],
  illustrations: [
    {
      image: './images/learning/greater-flamingo/downturned-bill.webp',
      title: '下弯的喙和黑色喙尖',
      alt: 'AI 教学示意。左边的大红鹳站在浅水里，身体淡粉白色。右边放大头部，显示喙在中段下弯，末端黑色。',
      caption: '沿着喙从脸看到尖端，找折弯的位置。放大图不按比例，滤食用的细薄片在合着的喙里。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/greater-flamingo/02-body.webp', './images/species/greater-flamingo/04-feeding.webp'],
    prompt: '找弯喙在两种姿势里的方向。也可以看看白鹈鹕的长喙，再比较两种鸟怎样把喙伸进水里。',
    note: 'AI 生成情景示意。取食图适合看头和喙的方向，图中喙内的细小薄片不可见。',
    questions: [
      { question: '滤食图里，头和站立时的头朝向一样吗？', answer: '方向变了。它低下颈，把头翻转后让弯喙进入水中。' },
      { question: '大红鹳用喙里的薄片留下什么？', answer: '薄片帮助留下水中的小动物或藻类。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
