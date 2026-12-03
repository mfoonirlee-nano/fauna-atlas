import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '皱鳃鲨有一条像鳗鱼一样细长的身体。头后鳃裂的边缘呈褶皱，前面一对在喉部相接。',
  illustrations: [
    {
      image: './images/learning/frilled-shark/frilled-gill-collar.webp',
      title: '头后像皱边一样的鳃裂',
      alt: '皱鳃鲨从斜侧面游动，身体细长，头后沿喉部能看到带细皱边的开口。',
      caption: '顺着头部往后，找鳃裂边缘的褶皱。第一对鳃裂向下延伸到喉部。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['皱鳃鲨的学名是 Chlamydoselachus anguineus。它是一种细长的鲨鱼，嘴靠身体前端，鳃裂边缘像一层层皱边。'],
      sources: ['https://www.fishbase.se/summary/Chlamydoselachus-anguineus.html', 'https://www.fish.gov.au/docs/SharkReport/2023_FRDC_Chlamydoselachus_anguinea_final.pdf'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '带褶皱的鳃裂', explanation: '每侧有六道，最前面的一对伸到喉部下方相接。鳃裂是水经过鳃后流出的开口。' },
        { name: '靠前的嘴', explanation: '嘴开在头的前端，里面有能握住食物的小尖齿。' },
        { name: '靠后的小背鳍', explanation: '只有一片背鳍，位于身体后段。' },
      ],
      images: ['./images/learning/frilled-shark/frilled-gill-collar.webp'],
      sources: ['https://www.fishbase.se/summary/Chlamydoselachus-anguineus.html', 'https://www.fish.gov.au/docs/SharkReport/2023_FRDC_Chlamydoselachus_anguinea_final.pdf'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['皱鳃鲨在几个大洋都有记录，多见于离岸的深水和大陆坡附近。大陆坡是海底从较浅的近岸区向深海下降的一段斜坡。'],
      images: ['./images/species/frilled-shark/06-observation.webp'],
      sources: ['https://www.fishbase.se/summary/Chlamydoselachus-anguineus.html', 'https://doi.org/10.2305/IUCN.UK.2024-1.RLTS.T41794A124416882.en'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['胃里的食物残留显示，它会吃鱿鱼、硬骨鱼和其他小鲨。研究者很少直接看到它在深水里怎样捉住活的猎物。'],
      images: ['./images/species/frilled-shark/04-observation.webp'],
      sources: ['https://www.fishbase.se/summary/Chlamydoselachus-anguineus.html', 'https://www.fish.gov.au/docs/SharkReport/2023_FRDC_Chlamydoselachus_anguinea_final.pdf'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['皱鳃鲨常在较深水层的海底附近活动，也有更靠近海面的记录。完整身体的图里，背鳍和尾巴都在很靠后的地方。'],
      images: ['./images/species/frilled-shark/05-observation.webp'],
      sources: ['https://www.fishbase.se/summary/Chlamydoselachus-anguineus.html', 'https://doi.org/10.2305/IUCN.UK.2024-1.RLTS.T41794A124416882.en'],
    },
    {
      key: 'growth',
      title: '幼鲨怎样长大',
      paragraphs: ['小鲨在母体里发育，主要从卵黄获得营养。出生时已经有细长的身体。深水里很难长期跟踪母鲨，所以发育时间还有不确定之处。'],
      sources: ['https://www.fishbase.se/summary/Chlamydoselachus-anguineus.html', 'https://www.fish.gov.au/docs/SharkReport/2023_FRDC_Chlamydoselachus_anguinea_final.pdf'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['它吃生活在深水里的一些鱿鱼和鱼。这些小动物，也给其他深水捕食者提供食物。'],
      sources: ['https://www.fishbase.se/summary/Chlamydoselachus-anguineus.html', 'https://doi.org/10.2305/IUCN.UK.2024-1.RLTS.T41794A124416882.en'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）于 2023 年完成全球评估，将皱鳃鲨列为“无危”（LC），评估在 2024 年发布。拖网等捕捞有时会误捕它，观察野外个体仍有困难。'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2024-1.RLTS.T41794A124416882.en', 'https://www.fish.gov.au/docs/SharkReport/2023_FRDC_Chlamydoselachus_anguinea_final.pdf'],
    },
  ],
  observation: {
    prompt: '在全身图里从头往尾看，找靠后的背鳍。再看头部近景，沿嘴后方找一条带皱边的鳃裂。',
    images: ['./images/species/frilled-shark/02-observation.webp', './images/species/frilled-shark/03-observation.webp'],
    note: '两张都是 AI 生成示意。可以观察细长体形、背鳍位置和鳃缘形状。鳃裂数量依据物种资料。',
    questions: [
      { question: '背鳍更靠近头还是靠近尾部？', answer: '靠近尾部，长在身体后段。' },
      { question: '头后像皱边一样的开口叫什么？', answer: '叫鳃裂，水流过它的鳃后从这里出去。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
