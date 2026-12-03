import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '虹鳟身侧常有一条粉红色带，尾巴前还有一片小脂鳍。它的有些种群一生住在淡水，有些会到海里再游回河流。',
  illustrations: [
    {
      image: './images/learning/rainbow-trout/pink-stripe-and-adipose-fin.webp',
      title: '粉红色带和小脂鳍',
      alt: '一条虹鳟的侧面，身侧有粉红色带和小深斑，在大背鳍与有斑点的尾鳍之间还有一枚小脂鳍。',
      caption: '沿着身体看粉红色带。再顺着背部向尾巴找，比大背鳍小得多的那片叫脂鳍。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['虹鳟的学名是 Oncorhynchus mykiss，属于鲑科。许多成年的淡水虹鳟身体侧面有粉红色带，皮肤和尾鳍上常有深色斑点。'],
      sources: ['https://www.fishbase.se/summary/239', 'https://www.fws.gov/species/rainbow-trout-oncorhynchus-mykiss'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '侧面的色带', explanation: '沿鱼体从头后向尾部延伸。淡水成鱼常带粉红色，海里生活的个体可能更偏银色。' },
        { name: '小脂鳍', explanation: '大背鳍和尾鳍之间有一枚小鳍，表面比较平滑。' },
        { name: '尾鳍和小斑点', explanation: '鱼用尾鳍摆动向前游，常能在尾鳍上看到深色小斑点。' },
      ],
      images: ['./images/learning/rainbow-trout/pink-stripe-and-adipose-fin.webp'],
      sources: ['https://www.fishbase.se/summary/239', 'https://www.fws.gov/species/rainbow-trout-oncorhynchus-mykiss'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['虹鳟原生于北太平洋两岸的部分水域。它常在较凉的河流、湖泊生活。有些地区的虹鳟是人类后来引入的。'],
      images: ['./images/species/rainbow-trout/05-observation.webp'],
      sources: ['https://nas.er.usgs.gov/Queries/FactSheet.aspx?SpeciesID=910', 'https://doi.org/10.2305/IUCN.UK.2024-2.RLTS.T166481A18229476.en'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['虹鳟会面对着水流，在水里接住被水带来的小虫。它也会吃落到水面的虫子、小型甲壳动物和较小的鱼。'],
      images: ['./images/species/rainbow-trout/03-observation.webp'],
      sources: ['https://www.fws.gov/species/rainbow-trout-oncorhynchus-mykiss', 'https://www.fishbase.se/summary/239'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['有些虹鳟一生留在淡水。有些鱼到海里生长，再回淡水繁殖。这种在海和河之间往返的生活方式叫洄游，回到淡水的个体常被称作硬头鳟。'],
      sources: ['https://www.fws.gov/species/rainbow-trout-oncorhynchus-mykiss', 'https://nas.er.usgs.gov/Queries/FactSheet.aspx?SpeciesID=910'],
    },
    {
      key: 'growth',
      title: '小虹鳟怎样长大',
      paragraphs: ['雌鱼会用尾巴在有流水的砾石间扒开一个浅坑，把卵产在那里，卵再被细砾覆盖。幼鱼长大后，有些还会离开出生的溪流。'],
      images: ['./images/species/rainbow-trout/06-observation.webp'],
      sources: ['https://www.fws.gov/species/rainbow-trout-oncorhynchus-mykiss', 'https://www.fishbase.se/summary/239'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['在原生水域，虹鳟吃昆虫和小鱼，也可能被更大的鱼和食鱼鸟捕食。在一些引入水域，虹鳟会和当地原有的鱼争用食物和空间。'],
      sources: ['https://nas.er.usgs.gov/Queries/FactSheet.aspx?SpeciesID=910', 'https://www.fishbase.se/summary/239'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）于 2020 年完成评估，将虹鳟列为全球“无危”（LC），评估于 2024 年发布。个别洄游种群的保护状况还需要按所在河流看。'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2024-2.RLTS.T166481A18229476.en', 'https://www.fws.gov/species/rainbow-trout-oncorhynchus-mykiss'],
    },
  ],
  observation: {
    prompt: '先在全身图找一条粉红色带，再到尾部近景，从大背鳍往尾巴找一片小脂鳍。',
    images: ['./images/species/rainbow-trout/02-observation.webp', './images/species/rainbow-trout/04-observation.webp'],
    note: '两张都是 AI 生成示意。可观察色带和脂鳍的位置，判断实际鱼龄和是否入海需要更多资料。',
    questions: [
      { question: '粉红色带是竖着的，还是沿身体向后延伸？', answer: '沿鱼身向后延伸，从头后的体侧一直朝尾部走。' },
      { question: '小脂鳍在哪两片鳍之间？', answer: '在大背鳍与尾鳍之间。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
