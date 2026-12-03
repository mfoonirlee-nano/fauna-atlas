import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '南美肺鱼身体细长，胸鳍和腹鳍像柔软的细丝。它生活在淡水里，长成后要定时浮上来换气。',
  illustrations: [
    {
      image: './images/learning/south-american-lungfish/filament-shaped-fins.webp',
      title: '细丝状的胸鳍和腹鳍',
      alt: '南美肺鱼侧身图，头后垂下一条细胸鳍，身体后段另一条细鳍向后拖出。',
      caption: '顺着身体从头看到尾，找一找哪里伸出细细的鳍。前面是胸鳍，后面是腹鳍。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['南美肺鱼的学名是 Lepidosiren paradoxa。它是生活在南美淡水里的肺鱼，身体像长条，胸鳍和腹鳍都细细的。'],
      sources: ['https://animaldiversity.org/accounts/Lepidosiren_paradoxa/', 'https://www.fishbase.se/summary/Lepidosiren-paradoxa'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '细丝状的鳍', explanation: '头后有成对的细胸鳍，腹部靠后也有一对细腹鳍。侧面只容易看清靠近观察者的那一侧。' },
        { name: '两个肺', explanation: '成鱼需要到水面吸入空气，再回到水下活动。' },
        { name: '齿板', explanation: '嘴里有坚硬的齿板，能处理带壳的食物。' },
      ],
      images: ['./images/learning/south-american-lungfish/filament-shaped-fins.webp'],
      sources: ['https://animaldiversity.org/accounts/Lepidosiren_paradoxa/', 'https://www.fishbase.se/summary/Lepidosiren-paradoxa'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['南美肺鱼见于南美的亚马孙河、巴拉圭河等水系。它喜欢水流缓慢或接近静止的淡水，例如沼泽、池塘和有植物的浅水。'],
      images: ['./images/species/south-american-lungfish/02-observation.webp'],
      sources: ['https://animaldiversity.org/accounts/Lepidosiren_paradoxa/', 'https://doi.org/10.2305/IUCN.UK.2022-2.RLTS.T49830702A159889457.en'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['它会把小动物连水吸到嘴里，再用齿板处理。螺和其他小型水生动物都是食物，有时也会吞进植物碎屑。'],
      sources: ['https://animaldiversity.org/accounts/Lepidosiren_paradoxa/', 'https://www.fishbase.se/summary/Lepidosiren-paradoxa'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['成鱼会从水里浮上来，让吻部接近水面换气。在一些水域，旱季水量变少时，它能钻进湿泥，降低活动，待水位回升后再出来。'],
      images: ['./images/species/south-american-lungfish/04-observation.webp'],
      sources: ['https://animaldiversity.org/accounts/Lepidosiren_paradoxa/', 'https://www.fishbase.se/summary/Lepidosiren-paradoxa'],
    },
    {
      key: 'growth',
      title: '小肺鱼怎样长大',
      paragraphs: ['繁殖时，卵在水底的洞里发育，雄鱼会守在附近。小鱼的头旁有外露的鳃，长大后外鳃逐渐退去，呼吸空气变得十分重要。'],
      images: ['./images/species/south-american-lungfish/05-observation.webp'],
      sources: ['https://animaldiversity.org/accounts/Lepidosiren_paradoxa/', 'https://www.fishbase.se/summary/Lepidosiren-paradoxa'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['南美肺鱼会吃螺等生活在浅水底部的小动物。缓流里的泥底和植物也为它提供可以躲藏、寻找食物和产卵的空间。'],
      sources: ['https://animaldiversity.org/accounts/Lepidosiren_paradoxa/', 'https://doi.org/10.2305/IUCN.UK.2022-2.RLTS.T49830702A159889457.en'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）于 2020 年完成全球评估，将南美肺鱼列为“无危”（LC），评估于 2022 年发布。研究各地种群的处境需要查看当地湿地和水道的记录。'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2022-2.RLTS.T49830702A159889457.en', 'https://www.fishbase.se/summary/Lepidosiren-paradoxa'],
    },
  ],
  observation: {
    prompt: '比较头部近景和身体后方的图。找两条细鳍各从哪里伸出，再看看它们和鱼身相比有多细。',
    images: ['./images/species/south-american-lungfish/03-observation.webp', './images/species/south-american-lungfish/06-observation.webp'],
    note: '两张都是 AI 生成示意。可用来辨认鳍的前后位置，画中的姿势和比例未用实物测量。',
    questions: [
      { question: '靠近头后的一条叫什么？', answer: '那是胸鳍。腹鳍长在身体更靠后的位置。' },
      { question: '细丝状的结构是鱼身的哪一部分？', answer: '是成对的鱼鳍。另一侧的一部分会被身体挡住。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
