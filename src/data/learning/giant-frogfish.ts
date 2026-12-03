import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '康氏躄鱼可以伏在礁底，身体像一块海绵。等小鱼靠近时，它会摆动长在头前的小诱饵。',
  illustrations: [
    {
      image: './images/learning/giant-frogfish/tufted-fishing-lure.webp',
      title: '头前的小诱饵',
      alt: '康氏躄鱼的前侧面，头前方伸出一条细杆，杆尖有小小的丝束，底部的一片胸鳍撑在岩面上。',
      caption: '先从嘴沿着前额往上找细杆，它的末端有个小小的丝束。康氏躄鱼伏在礁底时能摆动这枚诱饵。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['康氏躄鱼的学名是 Antennarius commerson。它是礁区的躄鱼，身体较圆，鱼皮有小突起，常见的颜色能与身边的海绵相似。'],
      sources: ['https://fishesofaustralia.net.au/home/species/2846', 'https://fishesofaustralia.net.au/home/genus/85'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '头前的细杆', explanation: '前面的一根背鳍棘变成细杆，尖端像一小束丝。它能摆动来引小鱼靠近。' },
        { name: '能支撑身体的胸鳍', explanation: '靠近头后的一对鳍弯向下方，可以撑在海底或岩石上。' },
        { name: '宽大的嘴', explanation: '嘴突然张开时，鱼能把靠近的小动物连同周围的水吸进来。' },
      ],
      images: ['./images/learning/giant-frogfish/tufted-fishing-lure.webp'],
      sources: ['https://fishesofaustralia.net.au/home/species/2846'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['康氏躄鱼见于印度洋和太平洋的温暖海域，常在较浅的珊瑚礁、岩礁和海草区活动。有时能在一片海绵旁看见它。'],
      images: ['./images/species/giant-frogfish/05-observation.webp'],
      sources: ['https://fishesofaustralia.net.au/home/species/2846', 'https://doi.org/10.2305/IUCN.UK.2022-2.RLTS.T67968507A67970897.en'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['它会停在原地，小幅摆动头前的诱饵。等小鱼游得足够近，就会迅速张开宽嘴，把小鱼连水吸进来。'],
      images: ['./images/species/giant-frogfish/03-observation.webp'],
      sources: ['https://fishesofaustralia.net.au/home/species/2846'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['康氏躄鱼可以用胸鳍扶住礁石，在海底慢慢挪动。有些个体像周围海绵一样呈黄褐色，也有全身深色的个体。'],
      images: ['./images/species/giant-frogfish/02-observation.webp'],
      sources: ['https://fishesofaustralia.net.au/home/species/2846', 'https://fishesofaustralia.net.au/home/genus/85'],
    },
    {
      key: 'growth',
      title: '小躄鱼怎样长大',
      paragraphs: ['雌鱼把卵排在一团浮在水里的胶状物中。小鱼孵出后先随水漂游，长大一些才会到礁区附近生活。'],
      sources: ['https://fishesofaustralia.net.au/home/species/2846'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['海绵旁有很多小鱼和其他动物活动。康氏躄鱼可以借相近的色泽把自己藏起来，在那儿等待可能成为食物的小鱼。'],
      images: ['./images/species/giant-frogfish/04-observation.webp'],
      sources: ['https://fishesofaustralia.net.au/home/species/2846', 'https://fishesofaustralia.net.au/home/genus/85'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）于 2021 年完成全球评估，将康氏躄鱼列为“无危”（LC），评估于 2022 年发布。观察它时，给它伏着的礁底和海绵留出空间。'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2022-2.RLTS.T67968507A67970897.en', 'https://fishesofaustralia.net.au/home/species/2846'],
    },
  ],
  observation: {
    prompt: '在撑住身体的图里找胸鳍与岩石接触的位置。再看头部近景，顺着前额找一找小诱饵。',
    images: ['./images/species/giant-frogfish/02-observation.webp', './images/species/giant-frogfish/03-observation.webp'],
    note: '两张都是 AI 生成示意，适合辨认附肢位置。静态画面只画出姿势，诱饵怎样摆动需要参照观察记录。',
    questions: [
      { question: '它撑着岩石的那片鳍在哪里？', answer: '在头后、紧贴身体侧面，它能向下弯来支撑身体。' },
      { question: '小诱饵相对于嘴在什么位置？', answer: '在嘴的上方，长在从头前伸出的细杆末端。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
