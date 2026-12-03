import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '蓝鲨有细长的身体、浅色的肚子和一对长长的胸鳍。它能在开阔的海洋里游很远。',
  illustrations: [
    {
      image: './images/learning/blue-shark/long-pectoral-fin.webp',
      title: '身体两侧的长胸鳍',
      alt: '蓝鲨侧身游动，背部呈蓝灰色，腹面浅，靠近观察者的一片胸鳍长而窄。',
      caption: '从头往后找，长胸鳍从鳃后伸向身体两边。背鳍位于身体上方。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['蓝鲨的学名是 Prionace glauca。它是一种软骨鱼，身体较细，吻部向前收尖。朝下看常能看到蓝色或蓝灰色的背，朝上看能看到较浅的腹面。'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/blue-shark/', 'https://doi.org/10.2305/IUCN.UK.2019-3.RLTS.T39381A2915850.en'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '长胸鳍', explanation: '一对长鳍从身体两侧伸出，帮助它在水里调整姿势。' },
        { name: '尖长的吻', explanation: '位于眼睛前面，沿着身体前端逐渐收窄。' },
        { name: '浅色腹部', explanation: '背面比腹面深，从侧面能看出颜色的过渡。' },
      ],
      images: ['./images/learning/blue-shark/long-pectoral-fin.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/blue-shark/'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['蓝鲨分布在多个大洋的温带和热带海域。它常在外海游动，海面下面和较深的水层都有记录。'],
      images: ['./images/species/blue-shark/05-observation.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/blue-shark/', 'https://doi.org/10.2305/IUCN.UK.2019-3.RLTS.T39381A2915850.en'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['它会追着小鱼和鱿鱼游。遇到聚成群的小鱼，有时会有几条蓝鲨一起来到食物多的水域。它夜间也能觅食。'],
      images: ['./images/species/blue-shark/02-observation.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/blue-shark/'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['蓝鲨可以在开阔海域长距离移动，也会换到不同的水层。各地出现的时间和深度会随季节与海水温度变化。'],
      images: ['./images/species/blue-shark/06-observation.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/blue-shark/', 'https://doi.org/10.2305/IUCN.UK.2019-3.RLTS.T39381A2915850.en'],
    },
    {
      key: 'growth',
      title: '小鲨鱼怎样长大',
      paragraphs: ['小蓝鲨在母体里发育。雌鲨直接产下能游动的小鲨。一胎幼鲨的数量可以有很大差别。'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/blue-shark/'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['鲱鱼、沙丁鱼和鱿鱼都可能成为蓝鲨的食物。较大的鲨鱼也会吃小蓝鲨。不同体形的蓝鲨在食物关系里遇到的动物不同。'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/blue-shark/', 'https://doi.org/10.2305/IUCN.UK.2019-3.RLTS.T39381A2915850.en'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）于 2018 年完成全球评估，将蓝鲨列为“近危”（NT），评估于 2019 年发布。渔船可能会专门捕捞蓝鲨，也可能在捕别的鱼时误捕。'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2019-3.RLTS.T39381A2915850.en', 'https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/blue-shark/'],
    },
  ],
  observation: {
    prompt: '比比一张近照和一张侧面图。找一片从身体侧边伸出的细长胸鳍，再看看背和肚子怎样由深到浅。',
    images: ['./images/species/blue-shark/02-observation.webp', './images/species/blue-shark/03-observation.webp'],
    note: '两张都是 AI 生成示意。用来观察鳍的位置和颜色过渡，画面里的亮度和鳍长没有实测比例。',
    questions: [
      { question: '长胸鳍长在身体哪一边？', answer: '它们成对长在身体两侧，其中一片可能被身体挡住。' },
      { question: '从侧面看，哪里颜色更浅？', answer: '腹部偏浅，背部偏蓝或蓝灰色。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
