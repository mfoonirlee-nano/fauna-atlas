import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '幼年的豹纹鲨常有一道道浅色条纹，成鲨常有深色斑点。它贴着海底活动，身后拖着一片特别长的尾鳍。',
  illustrations: [
    {
      image: './images/learning/zebra-shark/adult-spots-and-long-tail.webp',
      title: '成鲨的斑点与长尾',
      alt: '一条浅褐色的成年豹纹鲨贴近沙底，身上散布小深斑，细长的尾鳍向后延伸。',
      caption: '先找成鲨身上的小斑点，再从后背向尾尖看。它的尾鳍上方延伸得特别长。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['豹纹鲨的学名是 Stegostoma tigrinum。它是鲨鱼中的一种软骨鱼，成鲨常有小深斑，小时候却常能看到浅色横纹。英语常用名里的斑马，指的正是幼鲨的条纹。'],
      sources: ['https://www.floridamuseum.ufl.edu/science/scientists-look-to-shark-dna-for-the-genetic-signature-of-time/', 'https://aqua.org/explore/animals/zebra-shark', 'https://doi.org/10.2305/IUCN.UK.2024-1.RLTS.T41878A124425292.en'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '嘴和短须', explanation: '嘴开在头部下方。吻部的短须能帮它探查沙底附近的食物。' },
        { name: '长长的尾鳍', explanation: '尾鳍上面的一片向后拖得很长。身体和尾部左右摆动，推动鲨鱼向前。' },
        { name: '背上的长脊', explanation: '一些隆起的线沿着身体向后延伸。靠近看成鲨，可以找到和斑点方向不同的长线。' },
      ],
      images: ['./images/learning/zebra-shark/adult-spots-and-long-tail.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/zebra-shark/', 'https://aqua.org/explore/animals/zebra-shark'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['豹纹鲨分布在印度洋和西太平洋的温暖海域。在珊瑚礁周围、礁石旁和有沙的海底，都能见到它在底部附近活动。'],
      images: ['./images/species/zebra-shark/06-observation.webp'],
      sources: ['https://aqua.org/explore/animals/zebra-shark', 'https://doi.org/10.2305/IUCN.UK.2024-1.RLTS.T41878A124425292.en'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['它会贴近沙底和礁石找食物，吃软体动物、小蟹和一些小鱼。头前有短须和朝下的嘴，身体可以靠近岩缝边缘，从缝隙里取得小动物。'],
      images: ['./images/species/zebra-shark/04-observation.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/zebra-shark/', 'https://aqua.org/explore/animals/zebra-shark'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['豹纹鲨白天常伏在水底，也会沿沙地或礁石游动。它休息时还能让水流过鳃。在一些海域，人们会在特定季节看到几条或更多豹纹鲨聚到同一片水底。'],
      images: ['./images/species/zebra-shark/05-observation.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/zebra-shark/', 'https://aqua.org/explore/animals/zebra-shark'],
    },
    {
      key: 'growth',
      title: '小鲨鱼怎样长大',
      paragraphs: ['豹纹鲨把卵产在有外壳保护的卵囊里，外壳带有细丝，能固定在水底的物体上。孵出来的幼鲨常是深底浅条纹。随着身体长大，常见的花纹会逐渐变成浅底深斑。'],
      images: ['./images/species/zebra-shark/02-observation.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/zebra-shark/', 'https://aqua.org/explore/animals/zebra-shark'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['豹纹鲨常在珊瑚礁和沙地的交界找吃的，附近的螺、贝类和小蟹给它提供食物。体形更大的鲨鱼也可能捕食它。'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/zebra-shark/', 'https://aqua.org/explore/animals/zebra-shark'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）于 2023 年完成全球评估，将豹纹鲨列为“濒危”（EN），评估于 2024 年发布。它可能被专门捕捞，也可能被捕其他鱼的渔具误捕。'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2024-1.RLTS.T41878A124425292.en', 'https://aqua.org/explore/animals/zebra-shark'],
    },
  ],
  observation: {
    prompt: '看两条鲨身上的深浅花纹。哪条身上的浅色花纹连成横带？哪条身上分布着许多小斑点？',
    images: ['./images/species/zebra-shark/02-observation.webp', './images/species/zebra-shark/03-observation.webp'],
    note: '两张是 AI 生成的幼鲨与成鲨示意，可以比较常见花纹。通过这两张图不能确定实际年龄或每条鱼的体色变化时间。',
    questions: [
      { question: '常见的幼鲨和成鲨花纹各是什么样？', answer: '幼鲨多是深色身体上有浅条纹，成鲨多是浅色身体上有深斑点。' },
      { question: '它把嘴贴近海底能找到什么食物？', answer: '常见的食物有螺、贝类和小蟹，也会吃小鱼。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
