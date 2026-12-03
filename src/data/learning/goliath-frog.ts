import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const zoo = 'https://animals.sandiegozoo.org/animals/goliath-frog';
const taxonomy = 'https://amphibiansoftheworld.amnh.org/Amphibia/Anura/Conrauidae/Conraua/Conraua-goliath';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2019-1.RLTS.T5263A96062132.en';
const nestsStudy = 'https://doi.org/10.1080/00222933.2019.1642528';
const huntingStudy = 'https://doi.org/10.1017/S0030605323000224';
const fieldMorphology = 'https://animaldiversity.org/accounts/Conraua_goliath/';

const hindLegs = './images/learning/goliath-frog/folded-hind-legs.webp';
const adult = './images/species/goliath-frog/02-adult-field-marks.webp';
const rapids = './images/species/goliath-frog/03-rainforest-rapids-habitat.webp';
const night = './images/species/goliath-frog/04-nocturnal-forest-foraging.webp';
const nestPool = './images/species/goliath-frog/05-cleared-gravel-nest-pool.webp';

export const learningSources = [
  {
    title: 'San Diego Zoo Wildlife Alliance — Goliath Frog',
    url: zoo,
    kind: 'general',
    accessedAt: '2026-12-03',
  },
  {
    title: 'University of Michigan Museum of Zoology — Conraua goliath',
    url: fieldMorphology,
    kind: 'general',
    accessedAt: '2026-12-03',
  },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '非洲巨蛙是现生体型最大的蛙。它常生活在西非的雨林河流边，长后腿弯折着，收在身旁。',
  illustrations: [
    {
      image: hindLegs,
      title: '蹲在河石上的非洲巨蛙',
      alt: 'AI 绘制的橄榄褐色成年非洲巨蛙侧影。它伏在湿石上，粗壮的后腿弯折在身旁，近侧后脚的部分蹼从石头后面露出。',
      caption: '后腿虽然收在身体旁，仍能看出它比前腿粗壮得多。画面边缘露出了一小段后脚的蹼，其他趾头被石头挡住。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: [
        '非洲巨蛙是两栖动物，学名是 Conraua goliath。长大的巨蛙头宽，背上常有橄榄绿或褐色斑纹，靠近腹部一侧的颜色较浅。',
      ],
      sources: [taxonomy, fieldMorphology, zoo],
    },
    {
      key: 'body',
      title: '看看它的身体',
      lead: '侧面看一只蹲着的非洲巨蛙，可以比较伸在身体前方的前脚和收在身旁的后腿。',
      paragraphs: ['后脚的趾之间连着宽蹼，摊开像小桨，能帮助巨蛙在水里划动。蹲着时粗壮的后腿弯起来，伸开可以用力蹬地。'],
      bodyParts: [
        { name: '粗壮的后腿', explanation: '弯起时贴着身体两侧，蹬开就能把身体向前推。' },
        { name: '后脚的蹼', explanation: '脚趾之间相连的薄皮能增大划水面积。' },
      ],
      images: [hindLegs],
      sources: [fieldMorphology, zoo],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: [
        '非洲巨蛙分布在喀麦隆和赤道几内亚部分地区，常生活在雨林里有岩石、激流或瀑布的河段。岸边有湿石和树荫，也有一些被石头围住、流速较慢的水洼。',
      ],
      images: [rapids],
      sources: [taxonomy, assessment, nestsStudy],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: [
        '成蛙会在河岸和湿石附近找吃的，昆虫、虾等小动物都可能成为食物。蝌蚪在水里取食，食物与成蛙不同，会吃水里的植物性材料。',
      ],
      images: [night],
      sources: [fieldMorphology, zoo],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: [
        '夜里更常发现成蛙在湿岩上活动。它也会停在水边，遇到干扰时能从石头上跳进水里。雨季涨水时，河缘的急流和浅池边界还会改变。',
      ],
      sources: [zoo, nestsStudy, fieldMorphology],
    },
    {
      key: 'growth',
      title: '小巨蛙怎样长大',
      paragraphs: [
        '研究人员在喀麦隆西部一段河边，找到三类有卵或蝌蚪的浅池，包括岩面上的天然凹洼和砂砾间的围石水洼。石块和碎屑的变化提示一些巢池被清理过，搬石的动作和雌雄分工仍待直接观察。',
        '卵孵出带尾的蝌蚪。蝌蚪在水里长大，逐渐长出腿，尾巴缩短，最后变成能离开水面的幼蛙。',
      ],
      images: [nestPool],
      sources: [nestsStudy, fieldMorphology],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: [
        '河流既带来食物，也可能把卵冲走。浅池能给部分卵和蝌蚪提供较平静的水域。喀麦隆的研究人员也看到虾在一些水池里吃卵。不同浅池的环境会随着涨水和落水变化。',
      ],
      sources: [nestsStudy],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: [
        '世界自然保护联盟（IUCN）在 2018 年评估、2019 年发布，将非洲巨蛙列为濒危。喀麦隆的研究记录了捕捉和售卖巨蛙的情况，受捕捉的个体有时会被运往其他地方。',
        '保护既要减少非法捕捉，也要留住能让蛙生活和繁殖的河道。去河边观察两栖动物时，和它们留些距离，避免翻动浅池里的石头。',
      ],
      sources: [assessment, huntingStudy, nestsStudy],
    },
  ],
  observation: {
    images: [adult, nestPool],
    prompt: '在成蛙图里比较前腿和后腿，再看看浅池图里石块和水的位置。',
    note: '两幅是 AI 生成的场景示意，用来认识形态和巢池环境。第二幅画的是可能见到的一类河缘浅池。',
    questions: [
      { question: '成蛙收在身体旁的哪一对腿更粗？', answer: '后腿更粗，蹬开时可以帮助它跳跃。' },
      { question: '卵和蝌蚪可以在河边什么地方长大？', answer: '在岩石凹洼或砂砾间的小浅池里。浅池的水往往比大河里平静。' },
      { question: '浅池边看到一圈石块，就能知道是谁搬来的吗？', answer: '从石块的摆放只能找到一些线索，还要直接观察才能确定哪只蛙做了什么。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
