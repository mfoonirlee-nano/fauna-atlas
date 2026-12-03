import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '澳洲肺鱼大多用鳃在水里呼吸。水中可用的氧变少时，它还能浮起来，用肺吸一口空气。',
  illustrations: [
    {
      image: './images/learning/australian-lungfish/leaf-shaped-paired-fins.webp',
      title: '像叶子一样的成对鱼鳍',
      alt: '一条澳洲肺鱼的侧面。靠近头后和靠近身体后方，各有一枚可见的叶状鳍，鱼体由宽逐渐变窄。',
      caption: '从头后找到近侧的胸鳍，再向身体后方找腹鳍。两枚鳍的中间有较厚的部分，边缘较薄。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['澳洲肺鱼的学名是 Neoceratodus forsteri。它是生活在淡水里的肺鱼，有宽而钝的头、大鳞片和像叶子一样的鱼鳍。'],
      sources: ['https://fishesofaustralia.net.au/home/species/1988', 'https://australian.museum/learn/animals/fishes/australian-lungfish-neoceratodus-forsteri-krefft-1870/'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '叶状的胸鳍和腹鳍', explanation: '长在身体两侧。鳍中间比较厚，边缘较薄，游动时可以调整身体方向。' },
        { name: '连续的鳍缘', explanation: '背上的鳍沿身体后部连到尾和腹面后方，摆动时能把身体向前推。' },
        { name: '鳃和一个肺', explanation: '通常用鳃从水中取得氧气，需要时还可以到水面用肺吸入空气。' },
      ],
      images: ['./images/learning/australian-lungfish/leaf-shaped-paired-fins.webp'],
      sources: ['https://fishesofaustralia.net.au/home/species/1988', 'https://australian.museum/learn/animals/fishes/australian-lungfish-neoceratodus-forsteri-krefft-1870/', 'https://doi.org/10.1071/ZO9650413'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['澳洲肺鱼原生于澳大利亚昆士兰东南部的玛丽河和伯内特河，也曾被移到附近一些河流。它住在终年有水的河道，常利用较深的河池和有水草的浅水边缘。'],
      sources: ['https://fishesofaustralia.net.au/home/species/1988', 'https://doi.org/10.2305/IUCN.UK.2019-3.RLTS.T122899816A123382021.en'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['澳洲肺鱼常在河底找小动物吃，例如螺、虾和昆虫幼虫。嘴里有坚硬的齿板，可以压碎较硬的食物。'],
      images: ['./images/species/australian-lungfish/04-nocturnal-snail-foraging-encounter.webp'],
      sources: ['https://fishesofaustralia.net.au/home/species/1988', 'https://australian.museum/learn/animals/fishes/australian-lungfish-neoceratodus-forsteri-krefft-1870/'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['澳洲肺鱼常在较暗的时候活动。水中氧变少或者水变得停滞时，它会上浮把嘴伸到水面，换一口空气，再继续在水里活动。'],
      images: ['./images/species/australian-lungfish/03-facultative-surface-air-breath.webp'],
      sources: ['https://fishesofaustralia.net.au/home/species/1988', 'https://doi.org/10.1071/ZO9650413'],
    },
    {
      key: 'growth',
      title: '小肺鱼怎样长大',
      paragraphs: ['成鱼把卵一粒粒产在浅水区的水草上。卵黏附在茎叶间。刚孵化的幼鱼会待在水草附近，身体渐渐长大后开始利用更多水域。'],
      images: ['./images/species/australian-lungfish/05-single-adhesive-egg-macrophyte.webp'],
      sources: ['https://fishesofaustralia.net.au/home/species/1988', 'https://www.museum.qld.gov.au/assets/media/project/qm/qm-website/collections-and-research/memoirs/nature-memoirs/nature-volume-21/mqm-n21-2-7-kemp.pdf'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['澳洲肺鱼会吃河底的螺和其他小动物。浅处密集的水草能固定鱼卵，也给刚孵化的小鱼提供了遮蔽。'],
      sources: ['https://fishesofaustralia.net.au/home/species/1988', 'https://www.museum.qld.gov.au/assets/media/project/qm/qm-website/collections-and-research/memoirs/nature-memoirs/nature-volume-21/mqm-n21-2-7-kemp.pdf'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）于 2019 年完成并发布全球评估，将澳洲肺鱼列为“濒危”（EN）。成鱼能活很久，研究人员还会看有多少幼鱼长成。水流改变和浅水植被减少会影响繁殖水域。'],
      images: ['./images/species/australian-lungfish/06-river-water-edna-monitoring.webp'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2019-3.RLTS.T122899816A123382021.en', 'https://doi.org/10.1371/journal.pone.0210168'],
    },
  ],
  observation: {
    prompt: '先沿侧身图找胸鳍和腹鳍，再到浮向水面的图找吻端、空气和河水交接的位置。',
    images: ['./images/species/australian-lungfish/02-leaf-shaped-fins-diagnostic-profile.webp', './images/species/australian-lungfish/03-facultative-surface-air-breath.webp'],
    note: '两张都是 AI 生成示意。可以观察叶状鳍和浮向水面的姿势。肺在身体里，外观图无法直接看到。',
    questions: [
      { question: '哪片鳍更靠近头？', answer: '头后的位置是胸鳍。腹鳍在身体的更后方。' },
      { question: '浮起来时，哪个部位先接近水面？', answer: '头部前端的嘴靠近水面，它可以在那里吸入空气。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
