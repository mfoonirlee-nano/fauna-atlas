import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

export const learningSources = [
  {
    title: 'Australian Museum — Short-beaked Echidna: habitat, feeding and development',
    url: 'https://australian.museum/learn/animals/mammals/short-beaked-echidna/',
    kind: 'general',
    accessedAt: '2026-12-03',
  },
] as const satisfies readonly SpeciesSource[];

const museum = learningSources[0].url;
const nsw = 'https://www.environment.nsw.gov.au/topics/animals-and-plants/native-animals/native-animal-facts/land-mammals/echidnas';
const geographicReview = 'https://doi.org/10.1071/AZ26020';
const hibernation = 'https://doi.org/10.1242/jeb.02701';
const digging = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6366199/';
const redList = 'https://doi.org/10.2305/IUCN.UK.2016-2.RLTS.T41312A21964662.en';
const kangarooIsland = 'https://www.dcceew.gov.au/environment/biodiversity/threatened/action-plan/priority-mammals/kangaroo-island-echidna';

const spineIllustration = './images/learning/short-beaked-echidna/spines-and-digging-claws.webp';
const foraging = './images/species/short-beaked-echidna/02-termite-gallery-foraging.webp';
const defensiveDigging = './images/species/short-beaked-echidna/04-defensive-digging.webp';

export const learningProfile = {
  version: 1,
  introduction: '针鼹背上长着硬刺，能用粗壮的前爪扒开土和朽木。它产卵，也用乳汁喂养幼兽。',
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: [
        '这里的针鼹指短吻针鼹。它有圆圆的身体、短腿和细管状的吻，背上硬刺之间还长着毛。短吻针鼹和鸭嘴兽都属于单孔目，成年雌兽会下蛋，幼兽出壳后靠母乳长大。',
      ],
      sources: [museum, geographicReview],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [
        '针鼹受到惊扰时可能蜷起身体，或者用前爪挖入松土，把头和肚子藏起来，让背上的硬刺朝外。',
      ],
      bodyParts: [
        { name: '背上的硬刺', explanation: '由特化的毛长成，粗、硬而尖，是它护住身体的一道屏障。' },
        { name: '宽扁的前爪', explanation: '能掀动落叶、扒开松土和朽木，帮助它找食物或藏身。' },
      ],
      images: [spineIllustration],
      sources: [geographicReview, nsw],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: [
        '短吻针鼹分布在澳大利亚和新几内亚的部分地区。从森林、灌丛到较干旱的地方，都有它的踪迹。休息时，它可以钻进空心倒木，在石块间或树根下找个能遮住身体的地方。',
      ],
      images: ['./images/species/short-beaked-echidna/03-forest-heath-habitat.webp'],
      sources: [museum, geographicReview, nsw],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: [
        '针鼹把细长的吻凑近土和朽木，用嗅觉查找昆虫。有时它用前爪扒开蚁巢，再用黏舌把小虫卷进嘴里。成年针鼹没有牙齿，能靠嘴里的硬垫磨食物。',
        '蚂蚁和白蚁是重要食物。有些地方的针鼹也常吃甲虫幼虫，周围有哪些小动物，会影响它吃到什么。',
      ],
      images: [foraging],
      sources: [nsw, museum, geographicReview],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: [
        '针鼹大多独自活动。炎热的地方，它常趁早晚凉快时找吃的，在一天最热的时候躲起来。研究者在塔斯马尼亚记录到冬眠的针鼹。冬眠时，它的体温会降低，身体消耗的能量也会减少。各地的气候不同，活动时间也会变化。',
      ],
      sources: [nsw, hibernation, geographicReview],
    },
    {
      key: 'growth',
      title: '幼兽怎样长大',
      paragraphs: [
        '母针鼹通常只产一枚卵，卵在它腹部临时形成的育儿袋里孵化。刚出壳的幼兽还没长毛，从妈妈腹部皮肤分泌乳汁的地方吃奶。',
        '幼兽开始长出硬刺之后，妈妈会把它安置到育幼洞。幼兽还要继续吃奶，过些时候才会独立。',
      ],
      sources: [museum, nsw],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: [
        '针鼹挖食物时会留下小坑。叶屑和水可能积在这些小坑里，慢慢掺进土壤。研究者在塔斯马尼亚森林发现，针鼹和其他会挖洞的哺乳动物留下的坑里，土有时比附近没有被挖过的地方更松、更湿。',
      ],
      sources: [digging],
    },
    {
      key: 'survival',
      title: '它现在过得怎么样',
      paragraphs: [
        '世界自然保护联盟（IUCN）在 2015 年完成、2016 年发布的全球评估中，将短吻针鼹评为“无危”（LC）。全球评估覆盖整个物种。澳大利亚的袋鼠岛亚种在当地面临更高的风险，澳大利亚联邦把这个亚种列为“濒危”。',
        '袋鼠岛的野猫捕食、车辆碰撞和林地清除都会影响当地的针鼹。保护人员会连接被分开的林地并减少野猫的影响。遇到野生针鼹时，可以留在远处，等它自己走开。',
      ],
      sources: [redList, kangarooIsland],
    },
  ],
  observation: {
    images: [foraging, defensiveDigging],
    prompt: '先在觅食图里沿着前腿找一找前爪。再看针鼹往下挖的另一张图，哪些部位靠近土，哪些部位还露在地面上方？',
    note: '这些是 AI 生成的掘土场景图。画面能帮助比较姿势，猎物的种类和动物当时是否受到惊扰需要另外的证据。',
    questions: [
      {
        question: '针鼹找食物和藏身的时候，为什么都用得到前爪？',
        answer: '它能用前爪扒开昆虫的巢，也能往松土里挖、把身体的一部分藏起来。',
      },
      {
        question: '针鼹出了卵壳，马上就能自己找蚂蚁吃吗？',
        answer: '刚出壳的幼兽还要在母亲的育儿袋里喝奶。转到育幼洞后，它也需要妈妈回来喂奶。',
      },
    ],
  },
  illustrations: [
    {
      image: spineIllustration,
      title: '背上的硬刺和挖土的前爪',
      alt: 'AI 水彩示意中，针鼹用粗壮的前爪贴住松土，圆框放大展示背上尖直的硬刺和细软的毛。',
      caption: '背上的硬刺是特化的毛，能在针鼹蜷起身体时保护它。前爪帮助它扒开地面的土和落叶。圆框用来比较刺和毛的外形，未按统一比例绘制。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
