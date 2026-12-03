import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '北太平洋巨型章鱼有八条能弯曲的腕。它可以用吸盘抓稳岩石，还能靠吸盘感知碰到的东西。',
  illustrations: [
    {
      image: './images/learning/giant-pacific-octopus/arm-sucker-rows.webp',
      title: '一条腕上的两排吸盘',
      alt: '北太平洋巨型章鱼一条弯曲的腕露出内侧，浅色圆形吸盘并排，越接近腕尖越小。',
      caption: '翻到一条腕的内侧，可以看见两排圆圆的吸盘。靠近腕尖的吸盘较小。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['北太平洋巨型章鱼的学名是 Enteroctopus dofleini。它是头足类软体动物，也是体形最大的章鱼之一。它常呈红褐色，还能随环境改变体表的颜色和花纹。'],
      sources: ['https://www.gbif.org/species/2289485', 'https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/giant-pacific-octopus'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '八条腕', explanation: '腕能弯曲和伸展，章鱼用它们在海底爬行、探查岩缝，也用来抓食物。' },
        { name: '两排吸盘', explanation: '每条腕的内侧有两排吸盘，能吸住岩石。吸盘碰到东西时，也能感知其中的一些味道。' },
        { name: '嘴里的硬喙', explanation: '嘴藏在腕围起来的地方。里面的硬喙像鸟嘴，可以咬开食物。' },
      ],
      images: ['./images/learning/giant-pacific-octopus/arm-sucker-rows.webp'],
      sources: ['https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/giant-pacific-octopus', 'https://aquarium.org/animals/giant-pacific-octopus/'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['北太平洋的亚洲和北美洲沿岸都能见到这种章鱼。它常在海底的岩石、碎石和海藻较多的地方活动，会利用岩洞或石缝藏身。'],
      images: ['./images/species/giant-pacific-octopus/03-observation.webp'],
      sources: ['https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/giant-pacific-octopus', 'https://doi.org/10.2305/IUCN.UK.2018-2.RLTS.T162958A958049.en'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['它会把腕伸进岩缝，用吸盘探查，找到螃蟹、蛤蜊等食物后拉向嘴边。它也会抓小鱼。有时在章鱼洞外会看到被吃剩的空壳。'],
      images: ['./images/species/giant-pacific-octopus/05-observation.webp'],
      sources: ['https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/giant-pacific-octopus', 'https://aquarium.org/animals/giant-pacific-octopus/'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['它平时常独自活动，在岩洞里停留，也会沿海底探路。碰到危险时，它可以改变颜色，或者喷出墨汁挡住对方视线，再趁机会游开。'],
      images: ['./images/species/giant-pacific-octopus/04-observation.webp'],
      sources: ['https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/giant-pacific-octopus'],
    },
    {
      key: 'growth',
      title: '小章鱼怎样长大',
      paragraphs: ['雌章鱼会把一串串卵挂在洞顶，用腕摆动或把水吹向卵。小章鱼孵化后先在水里漂游，长大一些再到海底生活。刚孵出来的小章鱼已经有小腕和吸盘。'],
      images: ['./images/species/giant-pacific-octopus/06-observation.webp'],
      sources: ['https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/giant-pacific-octopus', 'https://aquarium.org/animals/giant-pacific-octopus/'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['它会吃岩礁上的蟹、贝类和一些鱼，也可能被更大的鱼、海豹等动物捕食。它在不同成长阶段活动的水层不一样，碰到的食物和捕食者也会变化。'],
      sources: ['https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/giant-pacific-octopus', 'https://aquarium.org/animals/giant-pacific-octopus/'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）于 2014 年完成全球评估，将它列为“无危”（LC）。这份 2018 年发布的评估目前标为“需要更新”。阿拉斯加有捕其他鱼时误捕到它的记录，研究者会另外调查那里捕到的数量。'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2018-2.RLTS.T162958A958049.en', 'https://www.fisheries.noaa.gov/alaska/science-data/octopus-research-alaska'],
    },
  ],
  observation: {
    prompt: '在腕的近景里找一串圆圆的吸盘，再看看岩洞图里，哪一些腕伸到洞外或伏在岩石上。',
    images: ['./images/species/giant-pacific-octopus/02-observation.webp', './images/species/giant-pacific-octopus/03-observation.webp'],
    note: '两张都是 AI 生成示意，主要用来观察吸盘和腕在不同位置的姿势。互相遮挡的腕和吸盘不适合用来计数。',
    questions: [
      { question: '吸盘长在腕的哪一面？', answer: '长在腕的内侧，也就是能贴到岩石的那一面。' },
      { question: '岩洞对章鱼有什么用？', answer: '章鱼能在岩洞里藏身，雌章鱼也能把卵挂在洞顶。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
