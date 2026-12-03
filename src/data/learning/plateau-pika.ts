import type { SpeciesLearningProfile } from '../../types/species.js';

const handbook = 'https://doi.org/10.5281/zenodo.6617943';
const redList = 'https://doi.org/10.2305/IUCN.UK.2019-3.RLTS.T41258A160699229.en';
const burrowing = 'https://doi.org/10.1007/s13280-014-0568-x';
const roundEar = './images/learning/plateau-pika/round-ears-dark-lips.webp';
const cheek = './images/species/plateau-pika/02-black-lip-and-ear-markings.webp';
const burrow = './images/species/plateau-pika/03-burrow-meadow-mosaic.webp';
const forage = './images/species/plateau-pika/04-forb-and-grass-feeding.webp';
const family = './images/species/plateau-pika/05-family-at-shared-burrow.webp';

export const learningProfile = {
  version: 1,
  introduction: '高原鼠兔在草地上跑跳，用短小的圆耳留意周围。靠近鼻尖的地方，通常能看到一圈深色。',
  sections: [
    {
      key: 'identity', title: '认识它',
      paragraphs: ['高原鼠兔和兔子同属兔形目。它的身体圆，尾巴在外面不容易看见，耳朵比常见家兔的短。鼻尖和嘴唇边通常为深色，因此也叫黑唇鼠兔。'],
      sources: [handbook],
    },
    {
      key: 'body', title: '看看它的身体',
      paragraphs: ['高原鼠兔的圆耳朵常有一圈浅色细边。灰黄到棕褐色的背毛会随季节改变，冬毛通常更长、更软。'],
      bodyParts: [
        { name: '短圆的耳朵', explanation: '耳朵露在头顶，可留意同伴的叫声和周围的动静。' },
        { name: '带爪的脚', explanation: '能在地面跑跳，也能刨开土挖洞。脚底的一些部位被密毛盖住。' },
      ],
      images: [roundEar],
      sources: [handbook],
    },
    {
      key: 'habitat', title: '它的家在哪里',
      paragraphs: ['它主要生活在青藏高原和邻近高山地区，包括植被低矮的高寒草甸。地面有低草和裸露的土，地下有它挖出的洞道，一个洞道系统可以通向几个洞口。'],
      images: [burrow],
      sources: [handbook, redList],
    },
    {
      key: 'foraging', title: '它怎样找到和吃下食物',
      paragraphs: ['它会从洞口出来，在附近跑几步，咬取低矮的草叶和其他植物。一些高原鼠兔会把干草存在洞里。到了冷季，它仍可出洞取食，储存的草有时能补上一些。'],
      images: [forage],
      sources: [handbook],
    },
    {
      key: 'dailyLife', title: '它怎样生活',
      paragraphs: ['高原鼠兔多在白天活动，一个家庭可以共用有多个出入口的洞道。有时地面上的鼠兔会发出短促的叫声，其中有向同伴示警的声音。'],
      sources: [handbook],
    },
    {
      key: 'growth', title: '幼兽怎样长大',
      paragraphs: ['雌性会在地下洞道里育幼，一窝通常有好几只。幼兽长大后也会在洞口附近活动。看到几只大小不同的鼠兔挤在一起时，认识它们的年龄和亲缘还需要继续观察。'],
      images: [family],
      sources: [handbook],
    },
    {
      key: 'ecology', title: '它和周围的生命有什么关系',
      paragraphs: ['高原鼠兔是一些猛禽和食肉动物的猎物。它挖出来的洞还有别的用途，研究者记录到一些鸟会利用这些洞筑巢。洞口出现得多，也可能跟草地本来的状况有关，需要结合植被等线索来判断。'],
      sources: [burrowing],
    },
    {
      key: 'survival', title: '它现在过得怎么样',
      paragraphs: ['世界自然保护联盟（IUCN）在 2016 年完成、2019 年发布的全球评估中，将高原鼠兔列为“无危”（LC），同时记录到种群下降的趋势。草地变化和某些地方的灭鼠措施会影响鼠兔，也可能影响依靠它们或洞穴生活的其他动物。'],
      sources: [redList, burrowing],
    },
  ],
  observation: {
    images: [cheek, family],
    prompt: '先看近景，找两只耳朵的轮廓和鼻尖的颜色。再看草地上几只鼠兔和洞口的位置，想想它们往哪里跑能回到地下。',
    note: '这些是 AI 生成的场景图。洞口只画出地表能看到的位置，地下洞道是否互通需要实地记录。',
    questions: [
      { question: '高原鼠兔和常见家兔的耳朵长得一样吗？', answer: '高原鼠兔的耳朵较短，外缘更圆。' },
      { question: '草地上有三处洞口，能直接说地下有三窝鼠兔吗？', answer: '一个家庭生活的洞道可以有多个出入口，还要调查洞道和鼠兔的活动。' },
    ],
  },
  illustrations: [
    {
      image: roundEar, title: '圆耳朵和深色唇边',
      alt: 'AI 水彩示意中，一只高原鼠兔蹲在短草边，嘴唇边颜色较深，圆框展示带浅边的圆耳。',
      caption: '高原鼠兔的耳朵短而圆，边缘常有细细的浅色毛。圆框用于看耳缘，未按统一比例绘制。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
