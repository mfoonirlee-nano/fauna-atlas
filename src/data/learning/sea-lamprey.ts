import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '海七鳃鳗身子细长。它有一个圆口盘，眼睛后面有一排小圆孔。小时候，它会藏在河床里滤食。',
  illustrations: [
    {
      image: './images/learning/sea-lamprey/oral-disc-closeup.webp',
      title: '从正面看圆口盘',
      alt: '海七鳃鳗圆形口盘的正面放大图，一圈圈浅色的角质齿围着中央的开口。',
      caption: '圆口盘的外缘能贴住物体。里面有许多硬硬的小突起，叫角质齿。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['海七鳃鳗的学名是 Petromyzon marinus，属于无颌鱼。成体细长光滑，身体上没有鳞片，圆形口盘取代了像其他鱼那样开合的上下颌。'],
      sources: ['https://www.marinespecies.org/aphia.php?p=taxdetails&id=101174', 'https://www.fws.gov/species/sea-lamprey-petromyzon-marinus'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '圆形口盘', explanation: '像个吸盘，边缘可以贴住石头或其他鱼。里面有一圈圈硬的小突起，叫角质齿。' },
        { name: '两排鳃孔', explanation: '眼睛后面每侧七个。水流过鳃时，能给它带来氧气。' },
        { name: '细长身体', explanation: '靠身体摆动游泳，身体两侧没有成对的胸鳍和腹鳍。' },
      ],
      images: ['./images/learning/sea-lamprey/oral-disc-closeup.webp'],
      sources: ['https://www.fws.gov/species/sea-lamprey-petromyzon-marinus', 'https://www.glfc.org/sea-lamprey-lifecycle.php'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['它原生在大西洋两岸的一些沿海和通往海洋的河流。幼体住在淡水河床，能钻入细沙和软泥。另有一些终生生活在淡水里的种群。'],
      images: ['./images/species/sea-lamprey/05-buried-ammocoete-filter-feeding.webp'],
      sources: ['https://www.fws.gov/species/sea-lamprey-petromyzon-marinus', 'https://doi.org/10.2305/IUCN.UK.2024-2.RLTS.T16781A58298056.en'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['幼体藏在沙泥里，从流过的水中滤出小生物和细碎颗粒。身体变成另一种形态后，海七鳃鳗可用口盘附到其他鱼身上，取食它们的体液。这叫寄生，从别的动物身上取得营养。'],
      sources: ['https://www.fws.gov/species/sea-lamprey-petromyzon-marinus', 'https://www.glfc.org/sea-lamprey-lifecycle.php'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['准备繁殖时，它会沿溪流往上游。在有砾石和流水的地方，能用口盘吸住小石头，把石头挪开，清理一块产卵的位置。'],
      images: ['./images/species/sea-lamprey/03-gravel-riffle-nest-building.webp'],
      sources: ['https://www.fws.gov/species/sea-lamprey-petromyzon-marinus', 'https://www.glfc.org/sea-lamprey-lifecycle.php'],
    },
    {
      key: 'growth',
      title: '幼体怎样长大',
      paragraphs: ['卵在淡水里孵化。幼体可以在沙泥里滤食好几年，之后逐渐长出发达的眼睛和圆口盘。这种从幼体到另一种生活形态的变化叫变态。成熟后，它会返回河流产卵。'],
      sources: ['https://www.fws.gov/species/sea-lamprey-petromyzon-marinus', 'https://www.glfc.org/sea-lamprey-lifecycle.php'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['进入北美上游四个大湖的外来海七鳃鳗，会附在当地原有的鱼身上取食，例如湖鳟。在大西洋沿岸原产的河流里，它早就在当地食物网中生活。评价影响前，要先看是哪一片水域。'],
      sources: ['https://www.glfc.org/sea-lamprey-lifecycle.php', 'https://www.fws.gov/species/sea-lamprey-petromyzon-marinus'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）于 2022 年完成的全球评估将它列为“无危”（LC），评估于 2024 年发表。原生河流保留畅通的通道，有助于它回河繁殖。北美上游大湖会控制外来种群，以减少对当地鱼类的影响。'],
      images: ['./images/species/sea-lamprey/06-edna-stream-monitoring.webp'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2024-2.RLTS.T16781A58298056.en', 'https://www.glfc.org/sea-lamprey-lifecycle.php', 'https://www.fws.gov/species/sea-lamprey-petromyzon-marinus'],
    },
  ],
  observation: {
    prompt: '先找成体图里圆形的口盘，再看挪动小石头的图和藏在沙泥里的幼体图，比较前端露在哪里。',
    images: ['./images/species/sea-lamprey/02-oral-disc-and-seven-gill-pores.webp', './images/species/sea-lamprey/03-gravel-riffle-nest-building.webp', './images/species/sea-lamprey/05-buried-ammocoete-filter-feeding.webp'],
    note: '三张都是 AI 生成示意。它们表现可观察的阶段和姿势。齿的数量和繁殖情况需要实际检查。',
    questions: [
      { question: '准备产卵时，海七鳃鳗怎样用口盘？', answer: '它用口盘吸住小石头，把石头挪开，清理产卵的地方。' },
      { question: '幼体住在沙泥里，怎样吃东西？', answer: '把身体前端留在水流能经过的地方，从流过的水中滤出细小的食物。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
