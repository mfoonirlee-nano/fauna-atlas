import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const zoo = 'https://animals.sandiegozoo.org/animals/chinese-giant-salamander';
const taxonomy = 'https://amphibiansoftheworld.amnh.org/Amphibia/Caudata/Cryptobranchidae/Andrias/Andrias-davidianus';
const speciesLimits = 'https://doi.org/10.1093/evolinnean/kzae007';
const actionPlan = 'https://www.iucn-amphibians.org/wp-content/uploads/sites/4/2025/01/Chinese-Giant-Salamanders_EN.pdf';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2023-1.RLTS.T179010104A48438418.en';
const surveys = 'https://doi.org/10.1017/S0030605320000411';
const breeding = 'https://doi.org/10.3390/ani8100161';
const feeding = 'https://doi.org/10.1098/rsif.2012.1028';

const anatomy = './images/learning/chinese-giant-salamander/adult-head-and-skin-folds.webp';
const head = './images/species/chinese-giant-salamander/02-flattened-head-and-skin-folds.webp';
const stream = './images/species/chinese-giant-salamander/03-forest-stream-habitat.webp';
const prey = './images/species/chinese-giant-salamander/04-nocturnal-crab-encounter.webp';
const eggs = './images/species/chinese-giant-salamander/05-den-master-egg-guarding.webp';

export const learningSources = [
  {
    title: 'San Diego Zoo Wildlife Alliance — Chinese Giant Salamander',
    url: zoo,
    kind: 'general',
    accessedAt: '2026-12-03',
  },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '中国大鲵是生活在山溪里的两栖动物。它伏在水底时，宽扁的头几乎贴着石头，身体两侧有一道道皮褶。',
  illustrations: [
    {
      image: anatomy,
      title: '成年大鲵的宽扁头部和侧皮褶',
      alt: 'AI 绘制的成年大鲵，宽扁的头上有两只小眼，靠近观察者的一侧从前腿到后腿可见波浪状皮褶，后方是长尾。',
      caption: '从小眼和宽头往后看，前腿与后腿之间那道起伏的边缘是皮褶。宽头和皮褶在大鲵属的多个物种中都能见到。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: [
        '中国大鲵属于大鲵属，是体型很大的有尾两栖动物，也叫娃娃鱼。它的头很宽，眼睛却很小，皮肤常有深浅不一的斑纹。',
        '过去，许多来自不同地方的大鲵都叫中国大鲵。研究人员比较馆藏标本和遗传资料后，发现其中包含多个物种。这里介绍的是现在使用这个学名的一支。',
      ],
      sources: [zoo, taxonomy, speciesLimits],
    },
    {
      key: 'body',
      title: '看看它的身体',
      lead: '观察成体的身体，找找宽扁的头、身体两侧的皮褶和尾巴。',
      paragraphs: ['小大鲵会长出伸在头部两侧的外鳃。外鳃随发育退去，图里这只成体头后没有外鳃。'],
      bodyParts: [
        { name: '宽扁的头和嘴', explanation: '它合嘴伏在水底。觅食时，宽大的两颌能迅速张开，让水流带动附近的猎物。' },
        { name: '皮褶', explanation: '前腿与后腿之间的皮肤有褶皱，能让更多皮肤接触水，帮助大鲵从水中获取氧气。' },
        { name: '侧扁的尾巴', explanation: '尾巴从左右两侧看宽，从上往下看薄。它左右摆尾，能在水里前进。' },
      ],
      images: [anatomy],
      sources: [actionPlan, zoo, feeding],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: [
        '中国的大鲵多生活在有岩石、流水清凉的山溪。巨石下的空隙、水边岩洞和深潭边缘都能提供遮蔽。',
        '新的遗传研究显示，使用这个学名的一支大鲵可能原本生活在四川盆地西南缘一带。旧地图还画进了其他大鲵的生活范围。研究人员需要核对记录里的大鲵原本来自哪里，才能了解这个物种今天在野外的分布。',
      ],
      images: [stream],
      sources: [surveys, speciesLimits, taxonomy],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: [
        '大鲵可以感到水中细微的振动，帮助它发现附近的小动物。猎物够近时，它猛地张开宽口，水和猎物一起被吸进去。',
        '过去以中国大鲵名义记录过的食物包括小鱼、虾、蟹和其他水里的小动物。现在这个物种的野生个体经常吃什么、各种食物各占多少，还有待研究。',
      ],
      images: [prey],
      sources: [zoo, feeding, speciesLimits],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: [
        '大鲵会在石缝和水下洞穴里躲藏，也会沿着石底活动。动物园资料记录它多在夜里出来找食物。野生个体常隐蔽在岩石间，研究人员很难连续看到它从白天到夜里的活动。',
      ],
      sources: [zoo, surveys],
    },
    {
      key: 'growth',
      title: '小大鲵怎样长大',
      paragraphs: [
        '雌性把卵留在水下巢穴里。研究人员用摄像机观察过近似自然环境中的繁殖，看到雄性守在卵串旁，还会摆尾，让巢穴里的水流动起来。',
        '幼体有羽毛状的外鳃。外鳃会在长大的过程中逐渐退去，长大的大鲵仍然生活在水里。',
      ],
      images: [eggs],
      sources: [breeding, actionPlan],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: [
        '鱼、虾和其他小动物是大鲵食物网的一部分。溪里有带来氧气的流水，也要有供大鲵藏身的石缝和能找到食物的水域。水坝、采砂或岸坡破坏会改变这些条件。',
        '调查人员也在一些看起来适合大鲵生活的溪流里找不到它们。捕捉曾使中国多个地方的大鲵减少，保护需要照看溪流，也要制止捕捉。',
      ],
      sources: [surveys, actionPlan, zoo],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: [
        '世界自然保护联盟（IUCN）于 2020 年评估、2023 年发布中国大鲵的极危等级，表示它在野外面临极高的灭绝风险。当时物种界线仍在厘清，评估也参考了一些范围更广的历史衰退资料。',
        '保护工作包括保住山溪、制止盗捕，并查清野外个体的来源。养殖大鲵曾被放到不同流域，野外看到一只大鲵，还需要证据才能确定它是不是当地原有种群的后代。',
      ],
      sources: [assessment, actionPlan, speciesLimits, surveys],
    },
  ],
  observation: {
    images: [head, stream],
    prompt: '在近景图里找找小眼睛。再看看山溪图，哪里留有能让大鲵躲进去的空隙？',
    note: '两幅图是 AI 生成的场景示意，用来找身体特征和藏身处。野外种群的身份还需要标本、遗传等资料核对。',
    questions: [
      { question: '溪流图中的大鲵靠着什么藏身？', answer: '它伏在大石头的边缘，石头下方留着能遮住身体的空隙。' },
      { question: '小大鲵头后的外鳃长大后会怎样？', answer: '外鳃会逐渐退去。成体没有外鳃，皮肤仍能帮助它从水中获取氧气。' },
      { question: '为什么旧地图上的大鲵记录需要重新核对？', answer: '许多地方的大鲵曾用同一个名字。今天已经知道其中有多个物种，而且一些目击到的个体可能来自养殖放流。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
