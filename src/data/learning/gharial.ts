import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const zoo = 'https://nationalzoo.si.edu/animals/gharial';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2019-1.RLTS.T8966A149227430.en';
const sandbanks = 'https://doi.org/10.1038/s41598-021-84143-7';
const acousticStudy = 'https://doi.org/10.1111/joa.14171';
const regionalSurvey = 'https://doi.org/10.1017/S0030605323001485';

const snouts = './images/learning/gharial/adult-snout-comparison.webp';
const sandbank = './images/species/gharial/03-free-flowing-river-habitat.webp';
const fish = './images/species/gharial/04-underwater-lateral-fish-strike.webp';
const young = './images/species/gharial/05-female-hatchling-nursery.webp';

export const learningSources = [
  {
    title: 'Smithsonian’s National Zoo — Gharial',
    url: zoo,
    kind: 'general',
    accessedAt: '2026-12-03',
  },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '恒河鳄有一条像窄夹子一样的长吻，用它在河水里捉鱼。前端长着圆鼓鼓凸起的是成熟雄鳄。',
  illustrations: [
    {
      image: snouts,
      title: '成年恒河鳄的长吻和壶状突起',
      alt: 'AI 绘制的两幅恒河鳄头部侧视图。上方雄鳄的细长吻端有一处圆鼓鼓的突起，下方雌鳄的吻端较平。',
      caption: '上方是成熟雄性的头部，鼻孔一带有壶状突起。下方是雌性的头部。图用于比较吻端形状，两只鳄的大小不按同一比例绘制。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: [
        '恒河鳄是南亚大河里的鳄类。嘴前伸出的部分叫吻，恒河鳄的吻尤其细长。雌雄都有长吻，成熟的雄鳄吻端还会鼓起一个像小壶的突起。',
      ],
      sources: [zoo],
    },
    {
      key: 'body',
      title: '看看它的身体',
      lead: '把上下两幅头部图放在一起看，差别最明显的地方在吻的最前端。',
      paragraphs: [
        '雄鳄的这个鼻端突起叫 ghara。研究人员记录到成熟雄鳄在水下发出的短促声音，也在追查这种突起怎样参与发声。',
      ],
      bodyParts: [
        { name: '窄而长的吻', explanation: '能在水中快速侧摆，帮助它接近鱼。' },
        { name: '交错的尖牙', explanation: '合嘴时，上下两排细牙交错，能夹住滑溜的鱼。' },
        { name: '吻端的壶状突起', explanation: '这块隆起长在成熟雄鳄的鼻孔周围。雌鳄也有长吻，但吻端较平。' },
      ],
      images: [snouts],
      sources: [zoo, acousticStudy],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: [
        '恒河鳄过去分布在南亚多条大河，现有主要种群在印度和尼泊尔。河里既有供成鳄活动的深水，也有幼鳄可以停留的浅水。水位降下去时，露出的沙岸能晒背和挖巢。',
      ],
      images: [sandbank],
      sources: [assessment, zoo, regionalSurvey],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: [
        '成年恒河鳄主要吃鱼。鱼游到附近时，它能快速把长吻向一侧摆过去，合上嘴夹住鱼。小鳄也吃水里的昆虫、甲壳动物等小猎物。',
      ],
      images: [fish],
      sources: [zoo],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: [
        '恒河鳄的大部分活动都在河里。它能在深水与浅岸之间游动，也会上沙洲晒太阳。繁殖季节的沙岸还是它在陆地上重要的活动地点。',
      ],
      sources: [zoo, sandbanks],
    },
    {
      key: 'growth',
      title: '小恒河鳄怎样长大',
      paragraphs: [
        '雌鳄会在干季裸露的沙岸上挖穴产卵，再用沙盖住巢。幼鳄出壳后会在近岸浅水聚集，成鳄可以在附近守护。',
      ],
      images: [young],
      sources: [zoo, sandbanks],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: [
        '河里的鱼是大恒河鳄的主要食物。大河也要留有露出水面的沙岸能筑巢。印度一处研究发现，水流减弱后，部分沙岸长满植物，可供恒河鳄挖巢的地方就少了。',
      ],
      sources: [zoo, sandbanks],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: [
        '世界自然保护联盟（IUCN）于 2017 年评估，2019 年发布结果，将恒河鳄列为极危。评估记录了总趋势上升，各地的恢复程度仍不同。河道不通、产卵沙岸变少、误入渔网都让它们面临风险。',
        '保护需要保住能连通的河道、沙洲和鱼群，还要减少渔具误伤。这样成鳄在水里能觅食，幼鳄也有机会从沙岸孵出。',
      ],
      sources: [assessment, zoo, sandbanks, regionalSurvey],
    },
  ],
  observation: {
    images: [sandbank, young],
    prompt: '先找河道图中露出水面的沙地。再看幼鳄图，小鳄是在深水里，还是在紧贴沙岸的浅水边？',
    note: '两幅图是 AI 生成的场景示意，用来比较恒河鳄活动的水域和产卵沙岸。画里的河水深度和幼鳄数量不能当成野外调查结果。',
    questions: [
      { question: '幼鳄在图中的什么地方聚集？', answer: '它们在与沙岸接壤的浅水边聚集。' },
      { question: '河里有鱼，为什么还要为恒河鳄保留沙岸？', answer: '鱼给它们提供食物，雌鳄则要上岸在沙里挖巢产卵。' },
      { question: '怎样从吻端认出图里成熟的雄鳄？', answer: '它的吻也很长，最前端还有一个像小壶的圆鼓突起。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
