import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '座头鲸有一对很长的胸鳍，头上有圆圆的小突起。它要浮到海面换气，有时还能跃出水面。',
  illustrations: [
    {
      image: './images/learning/humpback-whale/long-flippers-and-head-knobs.webp',
      title: '长胸鳍和头上的小突起',
      alt: '座头鲸侧身游动，头上可见小圆突起，靠近画面下方的一片胸鳍又窄又长。',
      caption: '从头向后找，伸得很远的是胸鳍。头顶和嘴边还能看到一颗颗圆圆的小突起。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['座头鲸的学名是 Megaptera novaeangliae。它是用肺呼吸的哺乳动物，也是须鲸的一种。须鲸嘴里的鲸须能把食物留在口中。'],
      sources: ['https://www.mammaldiversity.org/taxon/1006405/', 'https://www.fisheries.noaa.gov/species/humpback-whale'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '长胸鳍', explanation: '座头鲸两侧各有一片长胸鳍。胸鳍能帮助它调整方向，前缘有一排圆圆的小突起。' },
        { name: '头上的小突起', explanation: '头顶和嘴边有许多小圆突起。它们和长胸鳍一起构成座头鲸的外形线索。' },
        { name: '尾叶', explanation: '尾巴末端向左右伸出，游动时上下摆动。鲸尾底面深浅斑纹和尾缘的形状能帮研究者辨认不同个体。' },
      ],
      images: ['./images/learning/humpback-whale/long-flippers-and-head-knobs.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/humpback-whale', 'https://www.marinemammalcenter.org/animal-care/learn-about-marine-mammals/cetaceans/humpback-whale'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['世界各大洋都有座头鲸。许多种群到较冷的海域找食物，到较暖的海域繁殖和生小鲸。北太平洋的一些座头鲸就在阿拉斯加和夏威夷之间往返。'],
      sources: ['https://www.fisheries.noaa.gov/species/humpback-whale', 'https://doi.org/10.2305/IUCN.UK.2018-2.RLTS.T13006A50362794.en'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['座头鲸吃磷虾和小鱼。它张嘴吞进大量带着食物的海水，喉下的褶沟会展开。嘴合拢时，水从鲸须间流出去，小鱼和磷虾留在嘴里。'],
      images: ['./images/species/humpback-whale/05-observation.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/humpback-whale', 'https://www.marinemammalcenter.org/animal-care/learn-about-marine-mammals/cetaceans/humpback-whale'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['座头鲸会把头顶的呼吸孔露出水面换气。有时它会跃出水面，或用胸鳍和尾巴拍水。雄鲸能发出持续很久的声音，重复的声音段落组成了人们说的鲸歌。'],
      images: ['./images/species/humpback-whale/02-observation.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/humpback-whale', 'https://www.marinemammalcenter.org/animal-care/learn-about-marine-mammals/cetaceans/humpback-whale'],
    },
    {
      key: 'growth',
      title: '小鲸怎样长大',
      paragraphs: ['座头鲸通常一次生一头小鲸。小鲸出生后喝母乳，常贴着母鲸游，一般跟着她生活差不多一年。母鲸有时会用长胸鳍碰一碰小鲸。'],
      images: ['./images/species/humpback-whale/06-observation.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/humpback-whale'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['小鱼和磷虾的聚集地点，会影响座头鲸在哪里觅食。有些座头鲸会用气泡把小鱼围得更集中，再从下方游上来取食。在有些地方，几头鲸会一起这样做。'],
      sources: ['https://www.fisheries.noaa.gov/species/humpback-whale'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）在 2018 年完成并公布全球评估，将座头鲸列为“无危”（LC）。全球等级和各地种群的处境有差别。渔具缠绕和船只碰撞仍会伤害它们。'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2018-2.RLTS.T13006A50362794.en', 'https://www.fisheries.noaa.gov/species/humpback-whale'],
    },
  ],
  observation: {
    prompt: '在水下图里找从身体一侧伸出的长胸鳍，再在海面图里沿着尾巴的边缘数一数，抬起来的尾端分成几片？',
    images: ['./images/species/humpback-whale/03-observation.webp', './images/species/humpback-whale/04-observation.webp'],
    note: '两张都是 AI 生成示意。水下图重点表现靠近观察者的胸鳍，尾叶图表现外形和色斑。这些斑纹不能用来识别真实鲸个体。',
    questions: [
      { question: '抬出水面的尾端为什么像分成两片？', answer: '尾端有两片左右展开的尾叶。' },
      { question: '座头鲸吞进许多海水，怎样把食物留下来？', answer: '让水从鲸须间流出，较大的食物就留在口中。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
