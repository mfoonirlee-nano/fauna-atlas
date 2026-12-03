import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '翱翔蓑鲉在礁石旁游动，能向两侧展开扇子一样的胸鳍。背上还有一排向上伸出的细长鳍棘。',
  illustrations: [
    {
      image: './images/learning/red-lionfish/pectoral-fan.webp',
      title: '从身体一侧展开的胸鳍',
      alt: '翱翔蓑鲉的前半身近景，头后的一片胸鳍展开如扇，能看见红白相间的鳍条间连着薄膜。',
      caption: '从头后找到胸鳍的根部。鳍条从这里一根根向外展开，撑起扇形的薄膜。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['翱翔蓑鲉的学名是 Pterois volitans。它是有条纹的礁区鱼，胸鳍很宽，背上有长鳍棘。几种蓑鲉外形相近，研究者会仔细观察鳍和斑纹。'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/red-lionfish/', 'https://biogeodb.stri.si.edu/caribbean/en/thefishes/species/4640'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '扇形胸鳍', explanation: '胸鳍从身体两侧展开。它游近猎物时，也会张开胸鳍。' },
        { name: '背鳍棘', explanation: '身体上方的长硬棘可在受到惊扰时用于防御，其中一些能注入毒液。' },
        { name: '深浅相间的条纹', explanation: '头和身体上有一条条深浅相间的花纹。' },
      ],
      images: ['./images/learning/red-lionfish/pectoral-fan.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/red-lionfish/'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['翱翔蓑鲉原生于印度洋东部和太平洋的部分热带海域，常在珊瑚礁和有缝隙的岩礁附近活动。它也是西大西洋部分海区的外来鱼类。'],
      images: ['./images/species/red-lionfish/06-observation.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/red-lionfish/', 'https://biogeodb.stri.si.edu/caribbean/en/thefishes/species/4640'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['它会在岩礁旁慢慢靠近小鱼、虾和蟹，常张开胸鳍，再迅速张嘴吞下靠近的食物。'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/red-lionfish/', 'https://biogeodb.stri.si.edu/caribbean/en/thefishes/species/4640'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['它能贴着礁石游，也会停在岩檐或缝隙附近。靠近岩石时还可以借礁体遮挡身体。'],
      images: ['./images/species/red-lionfish/05-observation.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/red-lionfish/'],
    },
    {
      key: 'growth',
      title: '小鱼怎样长大',
      paragraphs: ['雌鱼把成团的小卵释放到海水中，卵在水中受精。孵出的小鱼先随水漂游，逐渐长大后再到礁区附近生活。'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/red-lionfish/', 'https://biogeodb.stri.si.edu/caribbean/en/thefishes/species/4640'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['西大西洋一些非原产地的翱翔蓑鲉会捕食当地小鱼和甲壳动物，也会和原来的捕食者利用同样的食物。它跟外形相似的近亲有时会被一起调查。'],
      images: ['./images/species/red-lionfish/03-observation.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/red-lionfish/', 'https://biogeodb.stri.si.edu/caribbean/en/thefishes/species/4640'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）于 2015 年完成全球评估，将翱翔蓑鲉列为“无危”（LC），评估于 2016 年发布，目前标为“需要更新”。在原产海域与有外来种群的海域，管理目标有差别。'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2016-3.RLTS.T190468A78940195.en', 'https://biogeodb.stri.si.edu/caribbean/en/thefishes/species/4640'],
    },
  ],
  observation: {
    prompt: '比较胸鳍展开图和背部近景。找找哪种鱼鳍像从身体两侧张开的小扇子，哪一些细长硬棘伸向上方。',
    images: ['./images/species/red-lionfish/02-observation.webp', './images/species/red-lionfish/04-observation.webp'],
    note: '两张都是 AI 生成示意。可以观察不同鱼鳍的位置，棘和鳍条要用实际标本和照片核对。',
    questions: [
      { question: '扇子一样展开的是什么鳍？', answer: '它们是身体左右两侧的胸鳍。' },
      { question: '背上的长硬棘有什么用？', answer: '鱼受惊时可以用鳍棘防御，其中一些鳍棘能注入毒液。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
