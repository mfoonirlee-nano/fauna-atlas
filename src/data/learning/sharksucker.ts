import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '印头鱼的头顶有一个长圆的吸盘。它能把自己贴在海龟或大鱼身上，也能松开吸盘游走。',
  illustrations: [
    {
      image: './images/learning/sharksucker/head-suction-disc.webp',
      title: '头顶上的吸盘',
      alt: '印头鱼头部的俯视近景，头顶长圆形吸盘的中线两侧排列着细横片。',
      caption: '顺着鱼吻向后找，长圆的盘在头顶。细横片在盘的中线两侧一片片排开。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['印头鱼的学名是 Echeneis naucrates，属于鮣科。细长的身体上有深浅条带，头顶有一个长圆吸盘。它跟其他会附着在动物身上的鮣鱼有些相似。'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/sharksucker/', 'https://fishesofaustralia.net.au/home/species/3711'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '头顶吸盘', explanation: '由前方的背鳍演变而来，盘中的许多横向结构能帮助它贴住别的动物。' },
        { name: '突出的下颌', explanation: '从侧面看，下颌比上颌伸得更前。' },
        { name: '细长的鱼身', explanation: '身体后半段还有一片背鳍和一片臀鳍。它离开别的动物时能自己游。' },
      ],
      images: ['./images/learning/sharksucker/head-suction-disc.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/sharksucker/', 'https://fishesofaustralia.net.au/home/species/3711', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7671162/'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['印头鱼广布于温带偏暖到热带的海域。沿岸的礁区、浅海和开阔海域都可能遇到它。它常游在更大动物附近。'],
      images: ['./images/species/sharksucker/06-observation.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/sharksucker/', 'https://fishesofaustralia.net.au/home/species/3711'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['印头鱼吃小鱼和小型甲壳动物。它贴在较大动物身边时，有时会取食对方吃剩的碎屑，也会吃对方身上的一些小型附着动物。'],
      images: ['./images/species/sharksucker/05-observation.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/sharksucker/', 'https://fishesofaustralia.net.au/home/species/3711'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['印头鱼能附在鲨鱼、海龟等动物身上随它们移动。它也会松开吸盘，游到别处。'],
      images: ['./images/species/sharksucker/04-observation.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/sharksucker/', 'https://fishesofaustralia.net.au/home/species/3711'],
    },
    {
      key: 'growth',
      title: '小鱼怎样长大',
      paragraphs: ['卵漂在水中，孵出的小鱼起初身体很小。小鱼长大一些以后，头顶的吸盘才逐渐发育成形。'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/sharksucker/'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['有时印头鱼会吃大鱼身上的小型寄生动物。一些幼鱼还会在礁区靠近其他鱼，取走体表的寄生动物。它依附的对象可以换成不同动物。'],
      images: ['./images/species/sharksucker/03-observation.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/sharksucker/', 'https://fishesofaustralia.net.au/home/species/3711'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）于 2012 年完成全球评估，将印头鱼列为“无危”（LC）。评估于 2015 年发布、2017 年勘误，目前标为“需要更新”。各地海域的变化还需结合当地记录看。'],
      sources: ['https://www.iucnredlist.org/species/190393/115317934', 'https://fishesofaustralia.net.au/home/species/3711'],
    },
  ],
  observation: {
    prompt: '在背面近景里找带横纹的长圆形吸盘，再看搭乘海龟的图，找小鱼用身体的哪一面贴着海龟。',
    images: ['./images/species/sharksucker/02-observation.webp', './images/species/sharksucker/03-observation.webp'],
    note: '两张都是 AI 生成示意。可以比较头顶吸盘的位置和附着时的方向，盘内横纹不供计数。',
    questions: [
      { question: '吸盘是在嘴边还是头顶？', answer: '长在头顶，从嘴上方朝后延伸。' },
      { question: '搭乘的鱼用头顶吸盘贴住了什么？', answer: '画面中它贴在比自己大的海龟腹面。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
