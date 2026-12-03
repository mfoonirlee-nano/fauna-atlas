import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const museum = 'https://qrius.si.edu/browse/object/10025469';
const speciesAccount = 'https://iucncsg.org/crocodylians/crocodylus-niloticus/';
const assessment = 'https://iucncsg.org/crocodylians/conservation-of-crocodilians/';
const taxonomy = 'https://reptile-database.reptarium.cz/Crocodylus/niloticus';
const skinStudy = 'https://doi.org/10.1242/jeb.076836';
const offspring = 'https://doi.org/10.1111/j.1469-7998.1977.tb04137.x';
const movement = 'https://doi.org/10.4102/koedoe.v57i1.1234';
const dietStudy = 'https://doi.org/10.1670/07-1071.1';

const waterline = './images/learning/nile-crocodile/head-at-waterline.webp';
const shore = './images/species/nile-crocodile/01-river-sandbank-adult.webp';
const ripples = './images/species/nile-crocodile/02-ripple-sensory-hunt.webp';
const floodplain = './images/species/nile-crocodile/04-seasonal-floodplain-movement.webp';
const young = './images/species/nile-crocodile/05-hatchling-mouth-transport.webp';

export const learningSources = [
  { title: 'Smithsonian National Museum of Natural History — Nile Crocodile', url: museum, kind: 'general', accessedAt: '2026-12-03' },
  { title: 'IUCN SSC Crocodile Specialist Group — Nile crocodile', url: speciesAccount, kind: 'general', accessedAt: '2026-12-03' },
  { title: 'IUCN SSC Crocodile Specialist Group — Conservation status of crocodilians', url: assessment, kind: 'conservation', accessedAt: '2026-12-03' },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '尼罗鳄待在水面附近时，可以让鼻孔和眼睛露出来，同时把大部分身体留在水下。',
  illustrations: [
    {
      image: waterline,
      title: '水面上的眼睛和鼻孔',
      alt: 'AI 绘制的尼罗鳄头部侧面，从鼻尖向后可以看到露在水面之上的鼻孔和眼睛，大部分吻部在浅蓝色水线之下。',
      caption: '鼻孔在吻的前端，眼睛在头部较高的位置。尼罗鳄的头贴近水面时，这两个部位可以同时露出水面。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['尼罗鳄是非洲的大型爬行动物，吻部较宽，背上有粗硬的鳞甲。旧资料里有一些曾被叫作尼罗鳄的种群，研究人员后来把其中的西非圣鳄认作另一个物种。'],
      sources: [taxonomy, speciesAccount],
    },
    {
      key: 'body',
      title: '看看它的身体',
      lead: '水线把画面分成上下两层。找找水面上靠前的鼻孔和后方的眼睛。',
      paragraphs: ['尼罗鳄可以把大部分身体留在水下，同时用露出的眼睛看水面，用露出的鼻孔呼吸。它还有一条粗长的尾巴，在水中左右摆动时能推动身体前进。'],
      bodyParts: [
        { name: '眼睛', explanation: '眼睛长在头的上部，头只有一小部分露出水面时也能看见周围。' },
        { name: '鼻孔', explanation: '鼻孔位于吻端上方，浮到水面时可以接触空气。' },
      ],
      images: [waterline],
      sources: [museum, speciesAccount],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['尼罗鳄目前主要分布在非洲东部、南部和马达加斯加等地，住在河流、湖泊、水库或淡水湿地。水深、岸边的遮挡和沙地，给它提供游动、休息或繁殖的地方。'],
      images: [floodplain],
      sources: [speciesAccount, taxonomy],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['鳄的嘴边有能感到接触和水动的小感觉器官。尼罗鳄靠近食物时，会用嘴夹住猎物。幼鳄可以吃水生昆虫，小鳄长大一些后会吃鱼和其他小动物。不同水域的食物和年龄不同的鳄都可能有区别。'],
      images: [ripples],
      sources: [skinStudy, dietStudy, speciesAccount],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['尼罗鳄在水里很灵活，也会上岸晒太阳。南非一处湿地的跟踪研究记录到，部分尼罗鳄会在雨季与干季之间换到其他水域。水位和不同水域能不能连通，都会影响它们在哪里活动。'],
      images: [shore],
      sources: [speciesAccount, movement],
    },
    {
      key: 'growth',
      title: '小尼罗鳄怎样长大',
      paragraphs: ['雌鳄会在岸边的沙土里挖巢产卵。卵孵化前后，雌鳄可以打开巢穴，并用嘴轻轻含住幼鳄送向水边。'],
      images: [young],
      sources: [speciesAccount, offspring],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['鱼给尼罗鳄提供了重要的食物，巨蜥等动物也会捕食小鳄。水位升高时，沙岸的一些地方可能被淹没，母鳄需要有足够高、能挖巢的岸地。'],
      sources: [speciesAccount, dietStudy],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['世界自然保护联盟的鳄类专家组列出尼罗鳄全球为无危，最近一次评估在 2017 年。各水域的情况有差别。有些地方的栖息地缩小或误入渔具，会给当地种群带来压力。'],
      curiosity: '能保护湿地又能让居民安全用水，是共存的一部分。去可能有鳄的水边时，应和成人一起遵守当地的警示与活动范围。',
      sources: [assessment, speciesAccount],
    },
  ],
  observation: {
    images: [shore, young],
    prompt: '看看沙岸上的成鳄，找找身后的长尾。第二幅的成鳄面向哪里？',
    note: '两幅图都是 AI 生成的场景示意，用来找身体部位和沙岸的位置。画面不记录真实个体。',
    questions: [
      { question: '成鳄用哪个身体部位在水里推着自己向前？', answer: '粗长的尾巴在水里左右摆动，推动身体向前。' },
      { question: '鼻孔和眼睛长在头部怎样的位置？', answer: '鼻孔在吻的前端上方，眼睛在更靠后的头顶部，两者都能露出水面。' },
      { question: '小鳄出壳后，母鳄可以怎样把它送到水边？', answer: '它可以用嘴轻轻含住幼鳄，把它送到水边。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
