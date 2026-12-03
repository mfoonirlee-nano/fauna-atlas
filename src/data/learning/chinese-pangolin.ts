import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

export const learningSources = [
  {
    title: '香港渔农自然护理署：中华穿山甲物种行动计划（2019—2024）',
    url: 'https://www.afcd.gov.hk/english/conservation/Con_hkbsap/bsap2016/files/Chinese_Pangolin_SAP_Dec2019.pdf',
    kind: 'ecology',
    accessedAt: '2026-12-03',
  },
] as const satisfies readonly SpeciesSource[];

const actionPlan = learningSources[0].url;
const classificationStudy = 'https://doi.org/10.1038/s42003-026-10314-9';
const dietStudy = 'https://doi.org/10.1177/1940082917709648';
const fieldStudy = 'https://doi.org/10.1038/s41598-021-97618-4';
const redList = 'https://doi.org/10.2305/IUCN.UK.2019-3.RLTS.T12764A168392151.en';

const bodyImage = './images/species/chinese-pangolin/02-scale-and-claw-anatomy.webp';
const feedingImage = './images/species/chinese-pangolin/04-ant-foraging.webp';
const parentingImage = './images/species/chinese-pangolin/05-mother-and-single-pup.webp';
const scalesAndClaws = './images/learning/chinese-pangolin/scales-and-digging-claws.webp';

export const learningProfile = {
  version: 1,
  introduction: '中华穿山甲背上的鳞片像一层层叠起来的瓦片。它用前爪挖洞，也用长舌头从缝里带出食物。',
  illustrations: [
    {
      image: scalesAndClaws,
      title: '层层叠起的鳞片和挖土的前爪',
      alt: '中华穿山甲把弯曲的前爪伸进松土。虚线从背部连向右上的圆形放大图，图中可见相邻鳞片互相盖住一部分。',
      caption: '顺着虚线看鳞片怎样一片盖住一片，再找找哪只前爪伸进了土里。圆框里的鳞片经过放大。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: [
        '中华穿山甲是鳞甲目的一种哺乳动物。看看它尖尖的鼻吻和小而圆的耳朵，再顺着背部往后找。硬鳞盖住了背和尾巴，肚子上露着皮肤，只有一些稀疏的毛。',
      ],
      sources: [classificationStudy, actionPlan],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [
        '鳞片由角蛋白构成，角蛋白也是人指甲的主要成分。遇到危险时，穿山甲会把身体缩成团，把柔软的肚子藏在里面，让硬鳞朝外。',
      ],
      bodyParts: [
        { name: '重叠的硬鳞', explanation: '从背到尾一片盖住一片，帮助保护身体。' },
        { name: '粗壮的前爪', explanation: '能拨开土地挖洞，也能刨开昆虫的巢。' },
        { name: '细长而黏的舌头', explanation: '能伸进狭窄的缝隙，把小虫黏出来。' },
      ],
      images: [scalesAndClaws],
      sources: [actionPlan, fieldStudy],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: [
        '中华穿山甲生活在亚洲，中国南部和东部、台湾、海南以及东南亚的部分地区有它的分布。它能在森林、竹林、灌木丛和林缘活动。适合挖洞的土坡可以供它休息，落叶和朽木附近也有机会找到食物。',
      ],
      curiosity: '2026 年，研究者比较了标本的外形和遗传资料，将南喜马拉雅的穿山甲另列为一个物种。老资料把两者算在一起，所以新旧地图画出的范围会有差别。',
      images: ['./images/species/chinese-pangolin/03-core-natural-habitat.webp'],
      sources: [classificationStudy, actionPlan, fieldStudy],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: [
        '中华穿山甲主要吃蚂蚁和白蚁。找到昆虫的巢后，它能用前爪刨开巢口，把细长的舌头探进去，再把黏在舌头上的小虫带入口中。它没有牙齿，能把这些小虫直接吞下。',
      ],
      curiosity: '香港研究者在一只幼年中华穿山甲的胃里找到了多种蚂蚁和一种白蚁。这个发现告诉我们这只动物吃过什么。要知道其他地方的穿山甲都吃些什么，还得研究更多个体。',
      images: [feedingImage],
      sources: [actionPlan, dietStudy],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: [
        '野外观察多在夜间拍到活动的中华穿山甲。它常在夜里独自走动找食物，白天在洞里歇息。研究者在台湾发现，一只穿山甲可以轮流使用好几个休息洞。数洞口只能帮助寻找它的活动范围，要了解有多少只，还需要更多调查。',
      ],
      sources: [actionPlan, fieldStudy],
    },
    {
      key: 'growth',
      title: '幼仔怎样长大',
      paragraphs: [
        '母穿山甲通常一次生一只幼仔，在洞里给它喂奶。研究者在台湾看到，一只被追踪的母兽带着幼仔换过多个育幼洞，幼仔可以伏在母亲靠近尾根的位置随它移动。',
      ],
      curiosity: '研究者跟踪了这只母兽的一次完整育幼过程，从出生到母幼分开一共记录了 157 天。这个天数只描述这一次野外观察。',
      images: [parentingImage],
      sources: [actionPlan, fieldStudy],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: [
        '有些蚂蚁和白蚁在落叶层或朽木里生活。对穿山甲来说，一片林地除了要有能挖洞的土，也要有这些小动物可吃。保护林地、保留林下的落叶和倒木，可以一起照顾穿山甲和它的食物来源。',
        '台湾的相机还拍到食蟹獴进过育幼洞。这段画面只记录了它进洞的动作，是否在捕猎还需要别的证据。',
      ],
      sources: [actionPlan, dietStudy, fieldStudy],
    },
    {
      key: 'survival',
      title: '它现在过得怎么样',
      paragraphs: [
        '世界自然保护联盟（IUCN）在 2019 年的全球评估中将中华穿山甲列为“极危”（CR），表示野外灭绝风险极高。这份评估的范围还包括后来另列物种的南喜马拉雅种群。',
        '捕猎、非法买卖和林地被开发都会威胁穿山甲。保护工作包括打击非法交易，保留适合它挖洞和觅食的林地。在户外遇到穿山甲，留出距离，让它自行离开。',
      ],
      sources: [redList, classificationStudy, actionPlan],
    },
  ],
  observation: {
    images: [bodyImage, feedingImage],
    prompt: '先在近景里找背上的硬鳞和弯曲的前爪，再在觅食图里找靠近木头缝隙的舌头。哪些部位帮助它挖开虫巢，哪个部位把食物带进嘴里？',
    note: '这些配图是 AI 生成的场景示意。近景中有脚趾被遮挡，木缝里的小虫也看不清，不能据此数脚趾或辨认猎物。',
    questions: [
      {
        question: '前爪和舌头怎样一起帮中华穿山甲吃饭？',
        answer: '前爪刨开昆虫巢，细长的黏舌伸进缝隙，把小虫带回嘴里。',
      },
      {
        question: '在一片林地找到三个洞口，能说这里有三只中华穿山甲吗？',
        answer: '不能。一只就可能轮流使用好几个洞。研究者还会用相机和重复调查，看看有哪些动物在不同时间经过。',
      },
    ],
  },
} as const satisfies SpeciesLearningProfile;
