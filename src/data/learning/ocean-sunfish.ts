import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '翻车鱼的身体扁圆，像一块竖着游的圆盘。它用背上和肚子下方的两片长鳍向前游。',
  illustrations: [
    {
      image: './images/learning/ocean-sunfish/clavus-and-swimming-fins.webp',
      title: '上下长鳍与短宽舵鳍',
      alt: '翻车鱼侧面全身图，圆盘状身体后段有向上和向下伸出的长鳍，身体末端是一道短宽的波状边缘。',
      caption: '向上伸的是背鳍，向下伸的是臀鳍。两片长鳍之间，身体最后方还有一道短宽的舵鳍。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['翻车鱼的学名是 Mola mola，属于翻车鲀科。它和几种圆盘状的近亲很像。辨认成鱼时，研究者会一起观察身体轮廓、鳞片和身体后缘的形状。'],
      sources: ['https://australian.museum/learn/animals/fishes/ocean-sunfish-mola-mola/', 'https://doi.org/10.1007/s10228-017-0603-6'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '背鳍和臀鳍', explanation: '背上的长鳍和身体下方的长鳍一起摆动，推动鱼向前。' },
        { name: '舵鳍', explanation: '身体后面有一道短宽的鳍缘。它能帮鱼转向，成年个体的鳍缘常呈波浪形。' },
        { name: '小嘴', explanation: '嘴比圆圆的身子小得多。牙齿连在一起，形成像小喙一样的硬边。' },
      ],
      images: ['./images/learning/ocean-sunfish/clavus-and-swimming-fins.webp'],
      sources: ['https://australian.museum/learn/animals/fishes/ocean-sunfish-mola-mola/', 'https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/ocean-sunfish'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['翻车鱼生活在温带和较暖的海域。它能在离岸的海水中活动，在有些海岸附近也能观察到。下潜时，它会离开阳光明亮的浅层水域。'],
      sources: ['https://australian.museum/learn/animals/fishes/ocean-sunfish-mola-mola/', 'https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/ocean-sunfish'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['翻车鱼会吃水母和其他身体柔软的漂浮动物，也有吃小鱼和小型甲壳动物的记录。它可以主动游到较深的水里找食物。画面里的水母和鱼靠得近，只能看出它们的位置。'],
      images: ['./images/species/ocean-sunfish/05-observation.webp'],
      sources: ['https://australian.museum/learn/animals/fishes/ocean-sunfish-mola-mola/', 'https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/ocean-sunfish'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['有时会看到翻车鱼侧着身体靠近海面。追踪记录也显示，有些个体会主动游远并往深水潜。不同海域的研究对它为什么停在表面有不同发现，单凭一个姿势很难断定原因。'],
      images: ['./images/species/ocean-sunfish/04-observation.webp'],
      sources: ['https://australian.museum/learn/animals/fishes/ocean-sunfish-mola-mola/', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3460849/'],
    },
    {
      key: 'growth',
      title: '小鱼怎样长大',
      paragraphs: ['早期记录把一些带小棘的幼鱼归为翻车鱼。幼鱼长大时，身体逐渐变得更像大鱼，后缘也会改变。几种近亲的幼鱼难以区分，研究人员还在用遗传资料核对它们各自的成长过程。'],
      sources: ['https://apps-afsc.fisheries.noaa.gov/ichthyo/LHDataELH.php?GSID=Mola%21mola', 'https://australian.museum/learn/animals/fishes/ocean-sunfish-mola-mola/'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['翻车鱼身上可能附着一些靠它生活的寄生动物。研究者观察过小鱼接近翻车鱼，也在北太平洋的开阔水面拍到信天翁啄走它身上的寄生动物。这样的互动只在某些地点和条件下见到。'],
      images: ['./images/species/ocean-sunfish/06-observation.webp'],
      sources: ['https://pmc.ncbi.nlm.nih.gov/articles/PMC3460849/'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）在 2011 年完成全球评估，将当时记录的 Mola mola 列为“易危”（VU）。这份 2015 年公布的评估目前标为“需要更新”，一些近亲后来有了更清楚的分类。捕其他鱼的渔具也可能误捕翻车鱼。'],
      sources: ['https://www.iucnredlist.org/species/190422/97667070', 'https://doi.org/10.1007/s10228-017-0603-6', 'https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/ocean-sunfish'],
    },
  ],
  observation: {
    prompt: '先在全身图里找向上和向下伸出的两片长鳍，再到近景图里沿身体后方找一道波浪形的边。',
    images: ['./images/species/ocean-sunfish/02-observation.webp', './images/species/ocean-sunfish/03-observation.webp'],
    note: '两张都是 AI 生成示意。可以观察鳍的位置和外轮廓，辨认物种需要更仔细地检查鳞片和鳍。',
    questions: [
      { question: '哪两片鳍一起摆动，帮它向前游？', answer: '背上的背鳍和身体下方的臀鳍。' },
      { question: '短宽的舵鳍长在哪里？', answer: '在身体的最后方，横在两片长鳍后面。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
