import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '独角鲸生活在北极海域。许多雄鲸的上颌会伸出一根带螺旋纹的长牙。',
  illustrations: [
    {
      image: './images/learning/narwhal/tusk-and-low-ridge.webp',
      title: '上颌伸出的长牙',
      alt: '一头斑驳灰色的雄性独角鲸游动，长直牙从嘴上方前端伸出，背部只有一道很低的隆脊。',
      caption: '顺着长牙向后找，可以看到牙从上颌前方伸出。沿着背部往后看，是一道低低的隆脊。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['独角鲸的学名是 Monodon monoceros。它和白鲸同属一科，是用肺呼吸的齿鲸。独角鲸背上没有高背鳍，成鲸常有灰黑相间的斑纹。'],
      sources: ['https://www.mammaldiversity.org/taxon/1006445/', 'https://www.fisheries.noaa.gov/species/narwhal'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '螺旋长牙', explanation: '大多数雄鲸由左边的上颌牙长出一根长牙。雌鲸通常没有外露长牙，也有少数雌鲸长出长牙。' },
        { name: '低矮背脊', explanation: '背上只有一道很低的隆脊，没有突出的背鳍。' },
        { name: '头顶的呼吸孔', explanation: '它要用肺呼吸，游上来把头顶的呼吸孔露到空气中才能换气。' },
      ],
      images: ['./images/learning/narwhal/tusk-and-low-ridge.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/narwhal', 'https://www.canada.ca/en/environment-climate-change/services/species-risk-public-registry/cosewic-assessments-status-reports/narwhal/chapter-3.html'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['独角鲸主要生活在北极大西洋一侧，包括加拿大北部和格陵兰周围。不同季节利用的海域不同，有时到峡湾附近，有时游进有海冰覆盖的外海。'],
      images: ['./images/species/narwhal/05-observation.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/narwhal', 'https://doi.org/10.2305/IUCN.UK.2017-3.RLTS.T13704A50367651.en'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['独角鲸能潜到深水觅食，会吃鳕鱼、比目鱼、鱿鱼和虾等。它会发出短促的声音，听回声来判断前方有什么，这叫回声定位。研究者还在了解它在不同条件下如何使用长牙。'],
      sources: ['https://www.fisheries.noaa.gov/species/narwhal', 'https://doi.org/10.1371/journal.pone.0162069'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['独角鲸有时会结群游动。不同群体会随季节移动。海面有冰时，它需要找到冰与冰之间能露出水的空隙，把呼吸孔伸出水面。'],
      images: ['./images/species/narwhal/06-observation.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/narwhal', 'https://doi.org/10.2305/IUCN.UK.2017-3.RLTS.T13704A50367651.en'],
    },
    {
      key: 'growth',
      title: '小鲸怎样长大',
      paragraphs: ['母鲸通常一次生一头幼鲸。小鲸在水里游，靠喝母乳长大。幼鲸的皮肤颜色通常较均匀，随着成长，成鲸身上的深浅斑纹会变得更明显。'],
      sources: ['https://www.fisheries.noaa.gov/species/narwhal', 'https://www.canada.ca/en/environment-climate-change/services/species-risk-public-registry/cosewic-assessments-status-reports/narwhal/chapter-3.html'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['独角鲸吃北极海域里的鱼和鱿鱼。在有些海域，虎鲸也会捕食独角鲸。海冰分布改变时，独角鲸能活动的通道，以及其他动物能到达的地方，也可能跟着变化。'],
      sources: ['https://www.fisheries.noaa.gov/species/narwhal', 'https://doi.org/10.2305/IUCN.UK.2017-3.RLTS.T13704A50367651.en'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）在 2017 年完成并公布全球评估，列为“无危”（LC）。各地鲸群的处境有差别。海冰覆盖变化和船只噪声可能影响独角鲸生活，研究者会在不同海域继续调查。'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2017-3.RLTS.T13704A50367651.en', 'https://www.fisheries.noaa.gov/species/narwhal'],
    },
  ],
  observation: {
    prompt: '在长牙近景里找它从哪里伸出，再沿侧身图的背线找一找有没有突出的背鳍。',
    images: ['./images/species/narwhal/02-observation.webp', './images/species/narwhal/04-observation.webp'],
    note: '两张都是 AI 生成示意。可以观察牙的前端位置和背线，牙的长短、用途和个体性别需要更多证据。',
    questions: [
      { question: '长牙从哪里伸出来？', answer: '从嘴上面的上颌前端伸出来。大多数雄鲸的长牙来自左边。' },
      { question: '海面结冰时，它怎样呼吸？', answer: '游到海冰之间的开水处，把头顶的呼吸孔露出水面。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
