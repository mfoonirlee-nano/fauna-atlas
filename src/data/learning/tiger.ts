import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

export const learningSources = [
  {
    title: 'Smithsonian National Zoo — Tiger',
    url: 'https://nationalzoo.si.edu/animals/tiger',
    kind: 'general',
    accessedAt: '2026-12-03',
  },
] as const satisfies readonly SpeciesSource[];

const zoo = learningSources[0].url;
const specialistGroup = 'https://www.catsg.org/living-species-tiger';
const redList = 'https://doi.org/10.2305/IUCN.UK.2022-1.RLTS.T15955A214862019.en';
const stripes = './images/learning/tiger/branching-stripes.webp';
const stripePhoto = './images/species/tiger/02-stripe-pattern-profile.webp';
const habitatPhoto = './images/species/tiger/03-forest-grassland-water-mosaic.webp';
const ambushPhoto = './images/species/tiger/04-wild-boar-ambush.webp';
const cubsPhoto = './images/species/tiger/05-tigress-with-cubs.webp';

export const learningProfile = {
  version: 1,
  introduction: '虎走进高草时，身上的黑条纹容易和草影混在一起。仔细看，每只虎的条纹排列都有差别。',
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: [
        '虎就是常说的老虎，属于猫科。常见的虎背上是橙黄色或红褐色的毛，腹部较白，黑条纹沿着头、身体和尾巴分布。条纹有宽有窄，有些像树枝一样分叉。',
      ],
      sources: [specialistGroup],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [
        '虎的深色条纹会把身体的轮廓分成一段一段，从光影斑驳的树丛或高草间看过去，整只虎就不那么容易被发现。',
      ],
      bodyParts: [
        { name: '形状各异的条纹', explanation: '研究者能对照同一侧的照片，凭条纹的位置、粗细和分叉来识别个体。' },
        { name: '强壮的前肢和尖长犬齿', explanation: '前肢能控制猎物，犬齿和有力的下颌能帮助虎抓住、咬住猎物。' },
      ],
      images: [stripes],
      sources: [specialistGroup, zoo],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: [
        '虎生活在亚洲。南亚和东南亚有较暖的森林、草地和红树林，东北亚也有虎生活在冬天很冷的森林里。植被能给它躲藏的位置，水和足够的猎物也很重要。',
      ],
      images: [habitatPhoto],
      sources: [specialistGroup, zoo],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: [
        '虎主要吃野猪和鹿等动物。它能借着高草、灌木和地形悄悄接近，等距离够近才突然扑过去，这种捕猎方式叫伏击。有时它会把猎物拖到有遮挡的地方，吃不完的部分留到以后再吃。',
      ],
      images: [ambushPhoto],
      sources: [specialistGroup, zoo],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: [
        '成年虎大多独自活动，但附近也可能有别的虎。它会留下气味、在树上留下抓痕，其他虎经过时能察觉这些标记。它们也会用吼叫等声音交流。',
      ],
      sources: [specialistGroup, zoo],
    },
    {
      key: 'growth',
      title: '幼虎怎样长大',
      paragraphs: [
        '幼虎刚出生时依靠母虎照顾和喂奶。长大一点，幼虎会跟随母虎活动，慢慢学会捕猎。它们在能自己找食物后逐渐离开，寻找可以生活的地方。',
      ],
      images: [cubsPhoto],
      sources: [specialistGroup, zoo],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: [
        '野猪和鹿是一些地区虎的重要猎物。林地给虎提供藏身的地方，也养活了它能捕食的动物。野猪和鹿变少时，一片森林能支持的虎通常也会变少。',
      ],
      sources: [specialistGroup],
    },
    {
      key: 'survival',
      title: '它现在过得怎么样',
      paragraphs: [
        '世界自然保护联盟（IUCN）在 2021 年完成、2022 年发布的全球评估中，把虎列为“濒危”（EN），表示它在野外的灭绝风险很高。',
        '偷猎、猎物减少，以及道路和新开发的土地切开森林，都给虎带来压力。保护工作要守住虎的生活区和它的猎物，也要保留能往来于两片森林之间的通道。',
      ],
      sources: [redList, specialistGroup],
    },
  ],
  observation: {
    images: [stripePhoto, ambushPhoto],
    prompt: '先沿着侧面图里虎肋部的一条黑纹找它的尽头，再看看高草图。虎身体的哪些部位被草挡住了？露出来的条纹和草影容易分清吗？',
    note: '这些是 AI 生成的场景图，可以用来练习找条纹和遮挡。真实的个体识别要使用野外相机的记录。',
    questions: [
      {
        question: '研究者在不同日子拍到虎，怎样判断可能是同一只？',
        answer: '先确认照片足够清楚，再对照同一侧身体的照片，查找相同位置的条纹形状和分叉。',
      },
      {
        question: '保护虎时，为什么也要保护野猪和鹿？',
        answer: '许多地方的虎以这些动物为主要猎物。森林里有可供捕食的动物，虎才有足够的食物。',
      },
    ],
  },
  illustrations: [
    {
      image: stripes,
      title: '有的条纹会分叉',
      alt: 'AI 水彩示意中，侧身虎的橙色毛上有长短不同的黑条纹，圆框展示一段分叉的条纹。',
      caption: '可以从虎的背侧顺着一条黑纹向下找，看它是否分成两股。圆框用来观察形状，未按统一比例绘制。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
