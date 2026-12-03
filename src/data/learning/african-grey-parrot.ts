import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const world = 'https://www.worldlandtrust.org/species/grey-parrot/';
const birdlife = {
  title: 'BirdLife DataZone：灰鹦鹉的分布、栖地和保育',
  url: 'https://datazone.birdlife.org/species/factsheet/grey-parrot-psittacus-erithacus',
  kind: 'general',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;
const iucn = {
  title: 'IUCN：灰鹦鹉 2020 年 4 月 2 日全球评估（2021 年出版）',
  url: 'https://www.iucnredlist.org/species/22724813/154428817',
  kind: 'conservation',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;
const parrot = {
  title: 'World Parrot Trust：灰鹦鹉的成鸟羽色和生活史',
  url: 'https://parrots.org/encyclopedia/grey-parrot/',
  kind: 'general',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;

export const learningSources = [birdlife, iucn, parrot];

export const learningProfile = {
  version: 1,
  introduction: '灰鹦鹉大部分羽毛是灰色，短尾却是红色。它会用粗弯的喙处理果实，也在高处的树洞里养育小鸟。',
  sections: [
    {
      key: 'identity',
      title: '认识灰鹦鹉',
      paragraphs: ['灰鹦鹉主要生活在非洲中部和西部的一些森林。这里介绍的是短尾鲜红的灰鹦鹉，和尾色偏暗的近亲提姆那灰鹦鹉分属两个物种。'],
      images: ['./images/species/african-grey-parrot/02-observation.webp'],
      sources: [world, birdlife.url, parrot.url],
    },
    {
      key: 'body',
      title: '灰色的身体，鲜红的短尾',
      paragraphs: ['背上和翅膀的羽毛深浅不一，部分颈部和胸部羽毛有浅色边缘。眼睛周围颜色很浅；沿着身体向后看，可以找到一段鲜红的短尾。'],
      bodyParts: [
        { name: '短尾', explanation: '灰色体羽的后面是一组红尾羽。' },
        { name: '弯黑喙', explanation: '可以夹住果实和种子，也能帮它攀上树枝。' },
      ],
      images: ['./images/learning/african-grey-parrot/grey-plumage-red-tail.webp'],
      sources: [world, parrot.url],
    },
    {
      key: 'habitat',
      title: '森林中留有果树与树洞',
      paragraphs: ['灰鹦鹉利用非洲的低地森林、林缘和附近一些林地。不同树上能找到果实，长出空洞的高树则能提供筑巢或停歇的位置。'],
      sources: [world, birdlife.url],
    },
    {
      key: 'foraging',
      title: '嘴脚一起处理食物',
      paragraphs: ['灰鹦鹉取食果实、种子等。有时会用脚把食物抓到喙边，再用坚硬的喙剥开外皮或咬碎种子。'],
      images: ['./images/species/african-grey-parrot/03-observation.webp'],
      sources: [world, parrot.url, birdlife.url],
    },
    {
      key: 'dailyLife',
      title: '结伴到觅食地，也结伴休息',
      paragraphs: ['野外的灰鹦鹉会聚集在一些树上，也能结群飞往觅食地。成对的亲鸟在繁殖季会使用树洞。'],
      images: ['./images/species/african-grey-parrot/05-observation.webp'],
      sources: [world, parrot.url, birdlife.url],
    },
    {
      key: 'growth',
      title: '已有的树洞是育雏的地方',
      paragraphs: ['灰鹦鹉常选树上已有的空洞繁殖。亲鸟孵卵、喂养幼鸟；小鸟会继续长羽，直到能从洞口飞出去。'],
      images: ['./images/species/african-grey-parrot/04-observation.webp'],
      sources: [world, parrot.url, birdlife.url],
    },
    {
      key: 'ecology',
      title: '不同树木可以提供不同食物',
      paragraphs: ['林中一棵树会在某个季节结果，别的树可能在另外的时间结种子。连续的林地让灰鹦鹉能在不同树木之间移动，寻找当时可以吃的东西。'],
      sources: [world, birdlife.url],
    },
    {
      key: 'survival',
      title: '给野外灰鹦鹉留下森林和安全的巢',
      paragraphs: ['世界自然保护联盟（IUCN）2020 年的全球评估为濒危（EN），报告在 2021 年出版，指出数量在下降。保护巢树和森林、减少非法捕捉，有助于野生灰鹦鹉。'],
      sources: [iucn.url, birdlife.url, world],
    },
  ],
  illustrations: [
    {
      image: './images/learning/african-grey-parrot/grey-plumage-red-tail.webp',
      title: '灰羽、白脸和鲜红短尾',
      alt: 'AI 教学示意。左边为站在枝上的灰鹦鹉成鸟，灰体后露出红色短尾；右边的放大头部可见眼周浅色皮肤和黑色弯喙。',
      caption: '沿着灰羽看到尾端，再看放大图中眼睛周围的浅色区域。放大图不按比例。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/african-grey-parrot/02-observation.webp', './images/species/african-grey-parrot/06-observation.webp'],
    prompt: '找出鲜红色在哪一端，再到近景找眼周与颈部两处不同的浅色。也可以和蓝黄金刚鹦鹉比较尾巴和脸部。',
    note: 'AI 生成情景示意。两幅情景图适合找不同部位的颜色，细小的色阶会随光线变化。',
    questions: [
      { question: '最醒目的鲜红羽毛长在身体哪里？', answer: '在短短的尾巴上。' },
      { question: '近处看，眼睛周围的浅色区域和颈上的浅纹有什么不同？', answer: '眼周是一片较浅的区域，颈部浅纹分布在一片片羽毛边上。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
