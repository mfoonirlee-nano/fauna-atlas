import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const trust = 'https://parrots.org/encyclopedia/blue-and-yellow-macaw/';
const adw = 'https://animaldiversity.org/accounts/Ara_ararauna/';
const birdlife = {
  title: 'BirdLife DataZone：蓝黄金刚鹦鹉的分布和生态',
  url: 'https://datazone.birdlife.org/species/factsheet/blue-and-yellow-macaw-ara-ararauna',
  kind: 'general',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;
const iucn = {
  title: 'IUCN：蓝黄金刚鹦鹉 2018 年 8 月 9 日全球评估',
  url: 'https://www.iucnredlist.org/species/22685539/131917270',
  kind: 'conservation',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;

export const learningSources = [birdlife, iucn];

export const learningProfile = {
  version: 1,
  introduction: '蓝黄金刚鹦鹉有蓝背和金黄色胸腹，绿色藏在额头。再靠近一点，还能找见白脸上的深色细羽。',
  sections: [
    {
      key: 'identity',
      title: '认识蓝黄金刚鹦鹉',
      paragraphs: ['这是一种生活在南美洲和中美洲南端的大型鹦鹉。它的背和翅膀大多呈蓝色，胸腹金黄，长长的尾羽从身后伸出。'],
      images: ['./images/species/blue-and-yellow-macaw/02-observation.webp'],
      sources: [trust, adw],
    },
    {
      key: 'body',
      title: '额头是绿的，脸上的细纹很深',
      paragraphs: ['蓝黄金刚鹦鹉的额头是绿色，和头顶后方的蓝羽连在一起。脸上有白色裸皮，几列短短的暗色羽毛组成细纹。'],
      bodyParts: [
        { name: '额头', explanation: '先找黑喙上方，再找那一片绿色羽毛。' },
        { name: '白色裸皮', explanation: '眼睛附近羽毛很少，但仍有暗色细羽排列成纹。' },
      ],
      images: ['./images/learning/blue-and-yellow-macaw/golden-belly-and-feather-lined-cheek.webp'],
      sources: [trust, adw],
    },
    {
      key: 'habitat',
      title: '在热带森林和河边林地活动',
      paragraphs: ['蓝黄金刚鹦鹉利用热带森林、河旁林地和附近的棕榈沼泽。果树能提供食物，较大的树洞可作巢址。'],
      images: ['./images/species/blue-and-yellow-macaw/06-observation.webp'],
      sources: [adw, trust, birdlife.url],
    },
    {
      key: 'foraging',
      title: '一只脚能把果子握在面前',
      paragraphs: ['蓝黄金刚鹦鹉吃果实、种子等。它可以把食物握在一只脚里，用黑色弯喙夹住、剥开，再吃里面的部分。'],
      images: ['./images/species/blue-and-yellow-macaw/05-observation.webp'],
      sources: [adw, trust],
    },
    {
      key: 'dailyLife',
      title: '张开翅膀飞过树林',
      paragraphs: ['蓝黄金刚鹦鹉常成对或成群在树间飞动。飞行中长长的尾羽伸在后面，翅膀扇动时会露出身体两面的蓝和黄。'],
      images: ['./images/species/blue-and-yellow-macaw/04-observation.webp'],
      sources: [trust, birdlife.url],
    },
    {
      key: 'growth',
      title: '小鸟在高处的树洞里长大',
      paragraphs: ['亲鸟可在高处的树洞里孵卵和育雏，一些巢位在枯死棕榈里的洞中。幼鸟先在里面等亲鸟喂食，长出羽毛后才逐渐会出巢活动。'],
      sources: [trust, adw, birdlife.url],
    },
    {
      key: 'ecology',
      title: '不同的果树把觅食地点连起来',
      paragraphs: ['各种树木开花和结果的时间不同，鹦鹉能随食物变化换树觅食。这些成熟的树还可能提供停歇与筑巢位置。'],
      sources: [trust, birdlife.url],
    },
    {
      key: 'survival',
      title: '留下果树和能筑巢的大树',
      paragraphs: ['世界自然保护联盟（IUCN）2018 年全球评估为无危（LC），评估指出数量在下降。森林减少和野生个体被捕捉会影响一些地方的种群。'],
      sources: [iucn.url, birdlife.url, trust],
    },
  ],
  illustrations: [
    {
      image: './images/learning/blue-and-yellow-macaw/golden-belly-and-feather-lined-cheek.webp',
      title: '金黄胸腹和白脸上的深细纹',
      alt: 'AI 教学示意。左边成年鸟在树枝上停歇，蓝翼、金黄胸腹和长尾可见。右边放大绿额、白色裸皮上的黑色细羽，以及深色弯喙。',
      caption: '先对照蓝背和黄腹，再从绿额找到白脸上的深色细纹。放大图不按比例。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/blue-and-yellow-macaw/02-observation.webp', './images/species/blue-and-yellow-macaw/03-observation.webp'],
    prompt: '先在全身图找蓝、黄，再到头部近景找绿色和脸纹。也可以和绯红金刚鹦鹉比较两种鸟的头和翅。',
    note: 'AI 生成情景示意。情景图用于观察可见羽色，画出的细纹条数不作为识别标准。',
    questions: [
      { question: '蓝色和金黄色分别更容易在身体哪一面看到？', answer: '从背、翅容易看到蓝色，从胸腹容易看到金黄色。' },
      { question: '额头在哪儿，是什么颜色？', answer: '在喙上方、两眼之前的头部，能看到绿色羽毛。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
