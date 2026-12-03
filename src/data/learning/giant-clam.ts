import type { SpeciesLearningProfile } from '../../types/species.js';

const NOAA_SPECIES = 'https://www.fisheries.noaa.gov/species/true-giant-clam';
const NOAA_REVIEW = 'https://www.fisheries.noaa.gov/s3/2024-07/StatusReview-GiantClams-508.pdf';
const CLAM_BEHAVIOR = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4231208/';
const CLAM_BODY = 'https://journals.australian.museum/yonge-1981-rec-aust-mus-3317-735777/';
const IUCN_ASSESSMENT = 'https://doi.org/10.2305/IUCN.UK.2024-2.RLTS.T22137A119167161.en';
const RESTOCKING = 'https://doi.org/10.1007/s00338-017-1558-9';
const WATER_OPENINGS_ILLUSTRATION = './images/learning/giant-clam/mantle-and-water-openings.webp';

export const learningProfile = {
  version: 1,
  introduction: '巨砗磲有两片厚壳，张开时能看到带花纹的软组织。它在有日光的浅海滤食，住在身体里的微小藻类也能给它提供养分。',
  illustrations: [
    {
      image: WATER_OPENINGS_ILLUSTRATION,
      title: '海水从哪里进，从哪里出',
      alt: 'AI 解说示意。巨砗磲张开带深褶的厚壳，外套膜上可见宽而低的入水口和略凸起的圆形出水管。',
      caption: '宽而低的开口让海水流进身体，隆起的小圆管把水排出去。鳃藏在壳内，能截留海水里的食物颗粒。示意不按比例。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: [
        '“砗磲”读 chē qú。巨砗磲是一种海里的软体动物，学名是 Tridacna gigas。它和蛤蜊都靠两片壳保护柔软的身体，属于双壳类。',
        '它是砗磲中最大的一种，最大的壳长记录是 137 厘米。这个长度量的是贝壳前后两端，一般个体的壳没有这么长。它的厚壳上有深褶，壳缘像起伏的波浪。',
      ],
      sources: [NOAA_SPECIES, NOAA_REVIEW],
    },
    {
      key: 'body',
      title: '看看它的身体',
      bodyParts: [
        { name: '两片厚壳', explanation: '保护柔软的身体。成体的壳很重，能帮助它稳稳待在礁底。' },
        { name: '外套膜', explanation: '覆在身体上的软组织，可以从壳缘伸出来。膜里有细小的管道，给共生的藻类提供住处。' },
        { name: '进、出水口', explanation: '海水进到身体里，流过鳃，再从另一处开口排出。图里能看到开口，鳃藏在里面。' },
      ],
      paragraphs: ['从侧面看，壳上的深褶由底部向壳缘展开。在开壳的个体上，还能看到横过壳缘的外套膜。'],
      images: ['./images/species/giant-clam/02-heavy-shell-rib-profile.webp'],
      sources: [NOAA_REVIEW, CLAM_BODY, CLAM_BEHAVIOR],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: [
        '巨砗磲的原生分布横跨东部印度洋和太平洋一带的热带海域。澳大利亚的大堡礁和菲律宾等地有野生记录。一些过去有记录的地方如今很少见到它。',
        '它常住在阳光能照到的浅水礁区，礁湖、硬底和珊瑚旁的沙地都可能有它。阳光照到展开的外套膜时，里面的藻类就能利用光能。',
      ],
      images: ['./images/species/giant-clam/04-sunlit-open-mantle.webp'],
      sources: [NOAA_REVIEW, NOAA_SPECIES, IUCN_ASSESSMENT],
    },
    {
      key: 'foraging',
      title: '它怎样得到养分',
      paragraphs: [
        '巨砗磲让海水流过鳃，截住水里的微小浮游生物和食物碎屑，这叫滤食。海水从出水口流出去，留下的颗粒可以成为食物。',
        '住在外套膜里的微小藻类能用阳光制造养分，这叫光合作用。巨砗磲能利用其中一部分养分。它长大后仍会滤食。',
      ],
      images: [WATER_OPENINGS_ILLUSTRATION],
      sources: [NOAA_REVIEW, CLAM_BEHAVIOR],
    },
    {
      key: 'dailyLife',
      title: '影子掠过时，它会怎样',
      paragraphs: [
        '有日光时，常能看到外套膜展开在壳缘附近。巨砗磲能察觉突然掠过的影子，有时会把外套膜缩回去，让两片壳靠拢，减少柔软部分露在外面的面积。',
        '观察时可以看壳缘和外套膜的位置。野外见到巨砗磲时，留些距离，让它照常活动。',
      ],
      sources: [CLAM_BEHAVIOR, NOAA_REVIEW],
    },
    {
      key: 'growth',
      title: '它怎样从水里来到礁底',
      paragraphs: [
        '成熟的巨砗磲把精子和卵放进海水，精子和卵能在水中结合。刚孵出的幼体能在水中游动，过一段时间才在礁底定居。',
        '小砗磲可以用足丝固定在粗糙的礁面上。足丝是从身体下方伸出的细丝，像一束系绳。大型成体通常靠自身重量留在礁底。',
      ],
      curiosity: '繁殖图画出了散入海水的云团。仅凭这一帧，无法分清云团里的是卵还是精子。',
      images: [
        './images/species/giant-clam/05-broadcast-spawning-plume.webp',
        './images/species/giant-clam/06-juvenile-byssal-attachment.webp',
      ],
      sources: [NOAA_REVIEW, CLAM_BODY, CLAM_BEHAVIOR],
    },
    {
      key: 'ecology',
      title: '它和礁上的其他生命',
      paragraphs: [
        '微小的藻类住进巨砗磲的外套膜，巨砗磲从它们制造的养分中受益。这种一起生活的关系叫共生。巨砗磲的卵里没有这些藻，幼体要从海水里获得它们。',
        '巨砗磲的硬壳也给小生物提供落脚的地方。科学家在巨砗磲的壳上见到过珊瑚和一些住在硬管里的蠕虫。',
      ],
      sources: [NOAA_REVIEW, CLAM_BEHAVIOR],
    },
    {
      key: 'survival',
      title: '它现在过得怎么样',
      paragraphs: [
        '世界自然保护联盟（IUCN）在 2024 年把巨砗磲的全球状态评为“极危”（CR），表示它在野外面临极高的灭绝风险。有人采捕巨砗磲来吃，也有人为贝壳而捕捞。长期采捕让许多海域的大型成体变少了。',
        '保护人员会限制采捕、保留合适的浅礁，也在一些地方人工繁育后把巨砗磲放回海里。放回之后，还需要观察它们能否活下来、成功繁殖，并让新一代在礁上长大。',
      ],
      sources: [IUCN_ASSESSMENT, NOAA_REVIEW, RESTOCKING],
    },
  ],
  observation: {
    prompt: '先从侧面找厚壳上的深褶，再看近景的软膜上有哪些开口。翻看心形鸟蛤的档案，比较两种双壳动物的壳缘轮廓。',
    note: '这是 AI 生成的外形示意。可以观察壳褶、软膜和开口的位置。鳃和微小藻类藏在里面，图中无法直接看到。',
    images: [
      './images/species/giant-clam/02-heavy-shell-rib-profile.webp',
      './images/species/giant-clam/03-mantle-and-siphonal-openings-macro.webp',
    ],
    questions: [
      { question: '近景里，开口出现在厚壳上，还是壳里面伸出来的软组织上？', answer: '开口在软组织上，这部分叫外套膜。厚重、带深褶的是外套膜周围的壳。' },
      { question: '巨砗磲为什么常住在光线能照到的浅水里？', answer: '外套膜里的藻类需要阳光来制造养分，巨砗磲能利用其中一部分。它也能从水中过滤微小食物。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
