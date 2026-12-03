import type { SpeciesLearningProfile } from '../../types/species.js';

const nps = 'https://www.nps.gov/subjects/bison/bison-facts.htm';
const yellowstone = 'https://www.nps.gov/yell/learn/nature/bison.htm';
const redList = 'https://www.iucnredlist.org/species/2815/123789863';
const shoulder = './images/learning/american-bison/shoulder-hump-and-horns.webp';
const side = './images/species/american-bison/02-observation.webp';
const grazing = './images/species/american-bison/04-observation.webp';
const winter = './images/species/american-bison/05-observation.webp';
const calf = './images/species/american-bison/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: '美洲野牛从侧面看，肩背高高隆起。冬天草被雪盖住时，它能用头把雪拨向两边。',
  sections: [
    {
      key: 'identity', title: '认识它',
      paragraphs: ['美洲野牛是北美洲的大型食草动物，和家牛同属牛科。它前半身厚重，下巴有长毛，成年牛的头上长着一对短而弯的角。'],
      sources: [nps, yellowstone],
    },
    {
      key: 'body', title: '看看它的身体',
      paragraphs: ['美洲野牛的肩颈有厚实的肌肉，背部在肩膀上方明显隆起。从侧面看，背线从肩背往后逐渐降低。'],
      bodyParts: [
        { name: '高起的肩背', explanation: '肩颈的肌肉帮它抬头或摆头，也能带动头部扫开松雪。' },
        { name: '短而弯的角', explanation: '成年雄牛和雌牛都有角，角常向上弯。' },
      ],
      images: [shoulder],
      sources: [nps, yellowstone],
    },
    {
      key: 'habitat', title: '它的家在哪里',
      paragraphs: ['美洲野牛生活在北美洲的草原，也会在疏林和开阔草甸活动。牛群会在有草吃的地方停留，随着季节和天气到别处寻找食物。'],
      images: [side],
      sources: [nps, yellowstone],
    },
    {
      key: 'foraging', title: '它怎样找到和吃下食物',
      paragraphs: ['美洲野牛多低头吃草，也会吃莎草等植物。到了冬天，它可以把头贴近地面，左右扫开雪，露出雪下的草叶。'],
      images: [grazing, winter],
      sources: [nps, yellowstone],
    },
    {
      key: 'dailyLife', title: '它怎样生活',
      paragraphs: ['雌牛和幼仔常在一起，成年雄牛有时单独活动或结成小群。美洲野牛还会躺到松土上打滚，在地面留下浅浅的土坑。'],
      sources: [nps, yellowstone],
    },
    {
      key: 'growth', title: '幼兽怎样长大',
      paragraphs: ['小牛出生时常有红褐色的毛，很快就能站起来，跟在母牛身边。随着小牛长大，毛色会变深，肩背的隆起和角也渐渐显出来。'],
      images: [calf],
      sources: [nps, yellowstone],
    },
    {
      key: 'ecology', title: '它和周围的生命有什么关系',
      paragraphs: ['美洲野牛啃过的草会变短，打滚留下的浅坑露出土。黄石的灰狼和灰熊有时会捕食野牛，特别是幼牛。'],
      sources: [nps, yellowstone],
    },
    {
      key: 'survival', title: '它现在过得怎么样',
      paragraphs: ['世界自然保护联盟（IUCN）在 2016 年完成、2017 年发布的全球评估中，将美洲野牛列为“近危”（NT）。过去的大量捕猎让野牛群大幅减少。一些牛群后来在保护区等地方恢复，宽广的活动空间对它们依然重要。'],
      sources: [redList, yellowstone],
    },
  ],
  observation: {
    images: [side, winter],
    prompt: '先沿第一张图找出野牛背部的最高点。再看第二张图，找找它身体上哪一部分离积雪最近。',
    note: '两张都是 AI 场景示意。图里能辨认肩背轮廓和低头的动作，左右扫雪的过程可以再找野外录像观察。',
    questions: [
      { question: '野牛的背部最高点靠近肩膀还是后腿？', answer: '靠近肩膀。过了最高点，背线往后降低。' },
      { question: '雪地里的野牛把头抬高还是低下？', answer: '它低着头，鼻口接近雪面。' },
    ],
  },
  illustrations: [
    {
      image: shoulder, title: '高起的肩背和弯角',
      alt: 'AI 水彩示意，一只美洲野牛侧身站在覆有薄雪的草地上，肩背隆起，短角向上弯。',
      caption: '站在侧面能看清野牛的肩背，它比后半身更高。头上的短角向上弯。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
