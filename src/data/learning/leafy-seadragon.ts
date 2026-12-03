import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '叶海龙身上伸出许多像叶子的薄片。在海藻间游过时，细长的鱼身容易混进摇动的叶片里。',
  illustrations: [
    {
      image: './images/learning/leafy-seadragon/leaf-shaped-appendages.webp',
      title: '细长身体边的叶片',
      alt: '叶海龙的全身侧面，细长的吻和尾之间伸出多片带短柄的薄叶状附肢。',
      caption: '先沿着吻找出鱼的身体，再看哪些窄柄从身体伸出去，末端长着叶片状附肢。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['叶海龙的学名是 Phycodurus eques。它跟海马同属海龙科。细长的嘴、身体上的硬环和伸出去的叶状附肢，能帮你从海藻间辨认它。'],
      sources: ['https://fishesofaustralia.net.au/home/species/3126', 'https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/leafy-sea-dragon'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '叶状附肢', explanation: '薄片长在身上，能让它的外形混入海藻的轮廓。' },
        { name: '薄小的鱼鳍', explanation: '背鳍和头后的小胸鳍很薄。它们轻轻摆动，带着鱼慢慢游。' },
        { name: '管状的吻', explanation: '鱼嘴位于细长管子的末端，可以把小动物吸进去。' },
      ],
      images: ['./images/learning/leafy-seadragon/leaf-shaped-appendages.webp'],
      sources: ['https://fishesofaustralia.net.au/home/species/3126', 'https://www.waikikiaquarium.org/experience/animal-guide/fishes/seahorses-seadragons-and-pipefishes/leafy-seadragon/'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['叶海龙只见于澳大利亚南部和西南部的一些近岸海域。那里有长着海藻的岩礁、海草床，也有相邻的沙地。'],
      images: ['./images/species/leafy-seadragon/06-seagrass-habitat.webp'],
      sources: ['https://fishesofaustralia.net.au/home/species/3126', 'https://doi.org/10.2305/IUCN.UK.2017-2.RLTS.T17096A67622420.en'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['叶海龙吃糠虾等小型甲壳动物。它慢慢游近，再把小动物连同一点水一起吸进细长的嘴。'],
      images: ['./images/species/leafy-seadragon/04-mysid-feeding.webp'],
      sources: ['https://fishesofaustralia.net.au/home/species/3126', 'https://www.waikikiaquarium.org/experience/animal-guide/fishes/seahorses-seadragons-and-pipefishes/leafy-seadragon/'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['叶海龙游得较慢，常在海藻周围轻轻摆动小鳍。水草和鱼身上的薄片都可能随水摆动，从水下往远处看尤其容易混在一起。'],
      images: ['./images/species/leafy-seadragon/03-transparent-fins.webp'],
      sources: ['https://www.waikikiaquarium.org/experience/animal-guide/fishes/seahorses-seadragons-and-pipefishes/leafy-seadragon/', 'https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/leafy-sea-dragon'],
    },
    {
      key: 'growth',
      title: '小叶海龙怎样长大',
      paragraphs: ['雌鱼把卵交给雄鱼，卵附在雄鱼尾部下方的育卵组织上。幼鱼孵出后会自己游动，之后开始寻找很小的食物。'],
      images: ['./images/species/leafy-seadragon/05-male-eggs.webp'],
      sources: ['https://fishesofaustralia.net.au/home/species/3126', 'https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/leafy-sea-dragon'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['叶海龙会在海藻丛里藏身，也在附近找小动物吃。它需要海藻和海草形成的复杂空间，那里也住着许多其他小型海洋动物。'],
      sources: ['https://fishesofaustralia.net.au/home/species/3126', 'https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/leafy-sea-dragon'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）于 2016 年完成全球评估，将叶海龙列为“无危”（LC），评估于 2017 年公布。部分近岸海区的污染和栖息地变化仍会影响叶海龙。'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2017-2.RLTS.T17096A67622420.en', 'https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/leafy-sea-dragon'],
    },
  ],
  observation: {
    prompt: '从侧身图找细细的吻，再换到小鳍近景。沿着鱼身外缘找两种形状，一种像叶片，另一种像扇形的薄膜。',
    images: ['./images/species/leafy-seadragon/02-leafy-profile.webp', './images/species/leafy-seadragon/03-transparent-fins.webp'],
    note: '两张都是 AI 生成示意，能用来找身体和附肢的位置。图片里画出的浅色薄鳍不供细部计数。',
    questions: [
      { question: '哪些部位会摆动着推它游？', answer: '较小的背鳍和胸鳍，轮廓像薄薄的小扇面。' },
      { question: '叶片形状的薄片长在哪里？', answer: '沿鱼体伸出，头、身体和尾部都能看到一些。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
