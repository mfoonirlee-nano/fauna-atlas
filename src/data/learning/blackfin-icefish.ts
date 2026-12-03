import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '黑鳍冰鱼生活在南大洋的冷水里。它头扁、胸鳍宽，血液很浅，因为里面没有血红蛋白。',
  illustrations: [
    {
      image: './images/learning/blackfin-icefish/paired-dorsal-fins.webp',
      title: '扁头和前后两片背鳍',
      alt: '黑鳍冰鱼侧身，吻部扁长，头后有宽胸鳍，背上能分辨前后两片不同形状的鳍。',
      caption: '先找身体前方扁扁的吻，再沿背部向后看。靠前的背鳍和后面较长的背鳍分别长在不同位置。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['黑鳍冰鱼的学名是 Chaenocephalus aceratus，属于鳄冰鱼科。它是南大洋的鱼，头背轮廓扁平，身旁有大大的胸鳍。'],
      sources: ['https://www.fishbase.se/summary/Chaenocephalus-aceratus.html', 'https://www.nature.com/articles/s41559-019-0812-7'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '扁平的头', explanation: '从眼睛向前看，吻部平而长，嘴位于它的下方。' },
        { name: '前后两片背鳍', explanation: '两片鳍分在背部的前后两处。宽大的胸鳍长在身体两侧，位置更靠下。' },
        { name: '颜色很浅的血液', explanation: '血红蛋白通常给血染上红色，也帮血运送氧。黑鳍冰鱼没有血红蛋白。血液在身体里，外观图看不到。' },
      ],
      images: ['./images/learning/blackfin-icefish/paired-dorsal-fins.webp'],
      sources: ['https://www.fishbase.se/summary/Chaenocephalus-aceratus.html', 'https://www.nature.com/articles/s41559-019-0812-7'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['黑鳍冰鱼生活在南大洋寒冷的水域，南极半岛、南设得兰群岛和南乔治亚岛附近都有记录。成鱼多在离大陆或岛屿较近的海底上方活动。'],
      images: ['./images/species/blackfin-icefish/02-observation.webp'],
      sources: ['https://nora.nerc.ac.uk/775/1/Reid_et_al._Scotia_Sea_icefish_revised_textfigs.pdf', 'https://doi.org/10.2305/IUCN.UK.2024-1.RLTS.T241133178A241133181.en'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['研究者检查过南乔治亚岛附近黑鳍冰鱼胃里的食物，看到鱼和磷虾等甲壳动物。较大的鱼常吃更多的鱼，小一些的个体则常吃更多甲壳动物。'],
      images: ['./images/species/blackfin-icefish/05-observation.webp'],
      sources: ['https://nora.nerc.ac.uk/775/1/Reid_et_al._Scotia_Sea_icefish_revised_textfigs.pdf', 'https://www.fishbase.se/summary/Chaenocephalus-aceratus.html'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['黑鳍冰鱼常在海底附近游。研究人员曾用水下设备在布韦岛附近看到成鱼守在海底的卵团旁，有些个体一直留在那里。'],
      images: ['./images/species/blackfin-icefish/04-observation.webp'],
      sources: ['https://nora.nerc.ac.uk/775/1/Reid_et_al._Scotia_Sea_icefish_revised_textfigs.pdf', 'https://www.bas.ac.uk/data/our-data/publication/nesting-behavior-of-the-icefish-chaenocephalus-aceratus-at-bouvetoya-island-southern-ocean/'],
    },
    {
      key: 'growth',
      title: '小冰鱼怎样长大',
      paragraphs: ['卵在海底发育。幼鱼孵出后，会有一段较长的时间随水漂游。成鱼多回到靠近海底的水层。'],
      sources: ['https://nora.nerc.ac.uk/775/1/Reid_et_al._Scotia_Sea_icefish_revised_textfigs.pdf', 'https://www.fishbase.se/summary/Chaenocephalus-aceratus.html', 'https://www.bas.ac.uk/data/our-data/publication/nesting-behavior-of-the-icefish-chaenocephalus-aceratus-at-bouvetoya-island-southern-ocean/'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['磷虾和小鱼是黑鳍冰鱼的食物。它在不同水层长大时，碰到的食物会变化。同一片海区的其他鱼也常靠这些小动物生活。'],
      sources: ['https://nora.nerc.ac.uk/775/1/Reid_et_al._Scotia_Sea_icefish_revised_textfigs.pdf', 'https://www.fishbase.se/summary/Chaenocephalus-aceratus.html'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）于 2023 年完成全球评估，将黑鳍冰鱼列为“易危”（VU），评估于 2024 年发布。捕捞与冷水栖息环境变化都会影响它所在的海域。'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2024-1.RLTS.T241133178A241133181.en', 'https://nora.nerc.ac.uk/775/1/Reid_et_al._Scotia_Sea_icefish_revised_textfigs.pdf'],
    },
  ],
  observation: {
    prompt: '在前后两片背鳍的全身图里沿背部找鳍，再到斜面近景找从身体两侧伸出去的扇形胸鳍。',
    images: ['./images/species/blackfin-icefish/06-observation.webp', './images/species/blackfin-icefish/04-observation.webp'],
    note: '两张都是 AI 生成示意，适合比较各片鳍在身体上的位置。血液和血红蛋白的情况来自动物标本及研究。',
    questions: [
      { question: '背鳍长在鱼的哪一面？', answer: '在身体的上方。可以沿背线找出前后两片。' },
      { question: '像扇子一样张开的大鳍在哪？', answer: '在身体两侧，位于头后方，是胸鳍。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
