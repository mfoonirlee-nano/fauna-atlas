import type { SpeciesLearningProfile } from '../../types/species.js';

const mdd = 'https://www.mammaldiversity.org/taxon/1006127/';
const zoo = 'https://animals.sandiegozoo.org/animals/zebra';
const redList = 'https://doi.org/10.2305/IUCN.UK.2016-2.RLTS.T41013A45172424.en';
const flies = 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0210831';
const stripes = './images/learning/plains-zebra/branching-shoulder-stripes.webp';
const profile = './images/species/plains-zebra/02-body-profile.webp';
const grazing = './images/species/plains-zebra/03-grazing.webp';
const herd = './images/species/plains-zebra/04-family-group.webp';
const foal = './images/species/plains-zebra/05-mare-and-foal.webp';
const water = './images/species/plains-zebra/06-savanna-habitat.webp';

export const learningProfile = {
  version: 1,
  introduction: '平原斑马在非洲草地上结群吃草。顺着它身上的黑白条纹看，有的能一路跟到腿上，有的会在身体侧面分开。',
  sections: [
    {
      key: 'identity', title: '认识它',
      paragraphs: ['平原斑马是马科动物。山斑马和细纹斑马也有条纹，平原斑马是其中单独的一种，身上的条纹宽窄、走向会随地区和个体变化。'],
      sources: [mdd, zoo],
    },
    {
      key: 'body', title: '看看它的身体',
      paragraphs: ['平原斑马颈后的鬃毛短而直立。沿着肩膀和身侧找，能看到条纹弯曲和分叉。有些条纹的位置和形状会成为辨认同一匹斑马的线索。'],
      bodyParts: [
        { name: '身体侧面的条纹', explanation: '研究者可以给同一个位置拍照，对比分叉和条纹走向。' },
        { name: '直立的短鬃', explanation: '鬃毛沿着颈背排开，短毛里也能见到明暗不同的部分。' },
      ],
      images: [stripes],
      sources: [zoo, flies],
    },
    {
      key: 'habitat', title: '它的家在哪里',
      paragraphs: ['平原斑马主要生活在非洲东部和南部的草原与开阔林地。一些群体随季节移动，去能找到草和饮水的地方。'],
      images: [water],
      sources: [zoo, redList],
    },
    {
      key: 'foraging', title: '它怎样找到和吃下食物',
      paragraphs: ['平原斑马主要吃草。它低头用前牙咬下草叶，再用后面的牙嚼碎。有时也会啃一些叶子或嫩枝。'],
      images: [grazing],
      sources: [zoo],
    },
    {
      key: 'dailyLife', title: '它怎样生活',
      paragraphs: ['平原斑马常以家庭群生活，几匹成年斑马带着幼仔一起活动。当许多家庭在同一处吃草或移动时，可以聚成更大的群。'],
      images: [herd],
      sources: [zoo, redList],
    },
    {
      key: 'growth', title: '幼兽怎样长大',
      paragraphs: ['小斑马出生不久就能站起来，跟着母马移动，早期靠吃奶长大。它身上也已经有条纹，深色部分常比成年时偏褐。'],
      images: [foal],
      sources: [zoo],
    },
    {
      key: 'ecology', title: '它和周围的生命有什么关系',
      paragraphs: ['有些虻会飞向斑马，那是一类会叮咬马科动物的昆虫。2019 年有研究对比了圈养斑马和家马附近的虻，发现虻落在斑马身上的次数较少。给家马披上条纹罩布后，虻在罩布上降落的次数也比在单色布上少。'],
      sources: [flies],
    },
    {
      key: 'survival', title: '它现在过得怎么样',
      paragraphs: ['世界自然保护联盟（IUCN）在 2016 年的全球评估中，将平原斑马列为“近危”（NT），评估时记录到种群整体减少。过度猎捕和草原栖息地减少，会让一些地方的平原斑马越来越少。'],
      sources: [redList],
    },
  ],
  observation: {
    images: [profile, foal],
    prompt: '先顺着第一张图里的斑马颈背找短鬃，再看看体型较小的幼仔身上哪里已经长了条纹。',
    note: '两张都是 AI 场景示意。画中个体的花纹可以拿来练习辨认，真实个体需要对照来自同一位置的照片。',
    questions: [
      { question: '第一张图里，短鬃在脖子的哪一侧？', answer: '沿着颈背上缘，头后方的一排短毛向上立。' },
      { question: '小斑马只在腿上有条纹吗？', answer: '它的脸、颈、身体侧面和腿上都能找到条纹。' },
    ],
  },
  illustrations: [
    {
      image: stripes, title: '肩部条纹的走向和分叉',
      alt: 'AI 水彩侧面近景，平原斑马的短鬃立在颈背上，几道黑白条纹沿着肩膀分开。',
      caption: '沿着斑马的肩部找，条纹会弯曲，有些会分叉。画中的条纹供观察形状。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
