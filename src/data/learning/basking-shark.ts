import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '姥鲨是很大的鱼，却常靠吃水里的小动物长大。它张着宽大的嘴游动，让海水一直流进口中。',
  illustrations: [
    {
      image: './images/learning/basking-shark/open-mouth-filter-feeding.webp',
      title: '张开大嘴滤食',
      alt: '一条姥鲨从斜侧面游过，嘴宽大而张开，嘴后和胸鳍之间是一列长长的鳃裂。',
      caption: '姥鲨张嘴向前游，水从嘴进去，从长长的鳃裂流出。挡住小食物的鳃耙藏在里面。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['姥鲨的学名是 Cetorhinus maximus，属于软骨鱼。它有宽大的嘴、头后细长的鳃裂和像新月一样分叉的尾鳍。鲸鲨也是用嘴里的结构过滤食物的大鱼，但它和姥鲨属于不同的科。'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/basking-shark/', 'https://www.gbif.org/species/2420726'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '宽大的嘴', explanation: '张开时能让很多水流进去。嘴里也有小牙齿，拦下食物主要靠另一个部位。' },
        { name: '鳃裂和鳃耙', explanation: '头后两侧的长开口是鳃裂。里面的鳃耙像排得很密的梳齿，可以滤出小动物。' },
        { name: '大背鳍', explanation: '靠前的背鳍又高又大。姥鲨在很浅的水层游时，有时会露出背鳍。' },
      ],
      images: ['./images/species/basking-shark/04-observation.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/basking-shark/', 'https://www.sharktrust.org/about-basking-sharks'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['姥鲨在不同大洋的温带海域都有记录，有时会到靠岸的水面找食物。它也能游过开阔海域和较深的水层。'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2021-1.RLTS.T4292A194720078.en', 'https://www.whoi.edu/press-room/news-release/basking-migration/'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['姥鲨边游边张嘴，让海水流过身体前部。鳃耙把很小的甲壳动物等浮游动物留住，水再从鳃裂出去。这种从水里筛出食物的吃法叫滤食。'],
      images: ['./images/learning/basking-shark/open-mouth-filter-feeding.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/basking-shark/', 'https://www.sharktrust.org/about-basking-sharks'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['人们常在水面附近看见姥鲨。给大西洋西部一些姥鲨装上追踪标记后，研究者发现它们在远行途中也会反复下潜。海面看到的活动只是一段行程的一部分。'],
      images: ['./images/species/basking-shark/03-observation.webp'],
      sources: ['https://www.whoi.edu/press-room/news-release/basking-migration/', 'https://www.sharktrust.org/about-basking-sharks'],
    },
    {
      key: 'growth',
      title: '小姥鲨怎样长大',
      paragraphs: ['有一份历史记录提到母姥鲨产下活的小鲨。小姥鲨的吻部较突出，长大后头和嘴的比例会变化。关于它常在哪里出生、孕育要多长时间，目前仍缺少直接观察。'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/basking-shark/', 'https://www.whoi.edu/press-room/news-release/basking-migration/'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['浮游动物会在一些水层或海域集中起来。当小动物聚得多，姥鲨游过一段相同的路就可能滤到更多食物。研究者发现它会随食物集中处移动，但还在研究它远行时在深水里能吃到什么。'],
      sources: ['https://www.sharktrust.org/about-basking-sharks', 'https://www.whoi.edu/press-room/news-release/basking-migration/'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）在 2018 年完成全球评估，将姥鲨列为“濒危”（EN），修订版于 2021 年发布。过去有人专门捕捞姥鲨，现在它也可能被渔具误捕或被船撞伤。'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2021-1.RLTS.T4292A194720078.en', 'https://www.whoi.edu/press-room/news-release/basking-migration/'],
    },
  ],
  observation: {
    prompt: '对比两张侧身图。哪一张嘴张得更大？头后哪一排长长的开口在两张图里都能看见？',
    images: ['./images/species/basking-shark/04-observation.webp', './images/species/basking-shark/05-observation.webp'],
    note: '两张都是 AI 生成示意，可比较张嘴幅度和鳃裂的位置。只凭画面难以辨认嘴里的滤食结构或判断吃了多少食物。',
    questions: [
      { question: '头后那排长开口叫什么？', answer: '叫鳃裂。水从嘴进来，经过里面的鳃，再从鳃裂出去。' },
      { question: '姥鲨张嘴游动时，会从水里滤出什么？', answer: '鳃耙会留下随水漂动的小动物，例如很小的甲壳动物。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
