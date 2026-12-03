import type { SpeciesLearningProfile } from '../../types/species.js';

const parks = 'https://parks.tas.gov.au/discovery-and-learning/wildlife/tasmanian-tiger';
const museum = 'https://australian.museum/learn/australia-over-time/extinct-animals/the-thylacine/';
const globalAssessment = 'https://doi.org/10.2305/IUCN.UK.2016-2.RLTS.T21866A21949291.en';

export const learningProfile = {
  version: 1,
  introduction: '袋狼有个像狗的脑袋，后背还带着一排深色横纹。它是一种已经灭绝的有袋哺乳动物。',
  sections: [
    {
      key: 'identity', title: '认识袋狼',
      paragraphs: ['袋狼属于有袋哺乳动物。它有长吻、较短的圆耳和细长的身体，深色条纹集中在背部后段和尾根一带。历史照片、影片和保存的皮毛都为复原外形留下了线索。'],
      images: ['./images/species/thylacine/02-observation.webp'],
      sources: [parks, museum],
    },
    {
      key: 'body', title: '从后背顺着条纹看到尾巴',
      paragraphs: ['袋狼的粗尾根从后背接出去，尾巴渐渐变细。横纹长短不同，通常集中在背部和臀部，并延伸到尾根附近。'],
      bodyParts: [
        { name: '长吻和颌骨', explanation: '它有强壮的上下颌，适合咬住并处理动物性食物。' },
        { name: '育儿袋', explanation: '雌袋狼腹部有育儿袋，行动困难的初生幼崽可以在里面吃奶和长大。' },
      ],
      images: ['./images/learning/thylacine/back-stripes-and-tapered-tail.webp'],
      sources: [parks, museum],
    },
    {
      key: 'habitat', title: '它以前生活在哪里',
      paragraphs: ['化石和其他历史证据显示，袋狼曾在澳大利亚大陆和新几内亚生活，后来残存于塔斯马尼亚。在塔斯马尼亚，人们曾在疏林、草地和湿地相间的地方记录到它。'],
      images: ['./images/species/thylacine/05-observation.webp'],
      sources: [parks, museum],
    },
    {
      key: 'foraging', title: '从历史材料找食物线索',
      paragraphs: ['袋狼是食肉动物，主要捕食体型较小或中等的动物。馆藏牙齿和颌骨能给我们结构线索，少量野外记录提供了捕食线索。每天捉到什么、每种食物吃过多少，今天很难查清。'],
      sources: [museum, parks],
    },
    {
      key: 'dailyLife', title: '影片里能看到怎样的袋狼',
      paragraphs: ['历史资料认为袋狼多在夜里或光线较弱时活动，也有白天的记录。留下的影片能看到圈养袋狼的一些姿势和步态。它在野外一整天怎样行动，还要结合其他记录来判断。'],
      images: ['./images/species/thylacine/06-observation.webp'],
      sources: [parks, museum],
    },
    {
      key: 'growth', title: '小袋狼在哪里吃奶长大',
      paragraphs: ['雌袋狼有一个开口向后的育儿袋。幼崽在袋中吃奶，长大一点才逐渐离开袋子。资料中提到一窝最多可有四只，野外幼崽如何逐步独立的记录较少。'],
      sources: [museum],
    },
    {
      key: 'ecology', title: '袋狼是当地捕食者之一',
      paragraphs: ['袋狼曾通过捕食与塔斯马尼亚的其他动物相联系。殖民时期，有人把牲畜损失归咎于袋狼，捕杀后还能领奖赏。历史指控记录了人和袋狼的冲突，具体的野外食谱要靠观察和标本再研究。'],
      sources: [parks, museum],
    },
    {
      key: 'survival', title: '最后的可靠记录留下了什么',
      paragraphs: ['有赏金的捕杀是袋狼衰退的重要原因。最后确认的圈养袋狼于 1936 年 9 月 7 日在霍巴特动物园死亡。1986 年已宣布灭绝。之后还有人称见到袋狼，仍缺少能确认活体的证据。', '档案采用 2012 年完成、2016 年发表的世界自然保护联盟（IUCN）全球评估，等级是已灭绝（EX）。这个年份和动物园记录的日期来自两套资料。'],
      images: ['./images/species/thylacine/04-observation.webp'],
      sources: [parks, museum, globalAssessment],
    },
  ],
  illustrations: [
    {
      image: './images/learning/thylacine/back-stripes-and-tapered-tail.webp',
      title: '背部条纹和渐细的尾巴',
      alt: 'AI 科学复原示意。完整袋狼侧身站立，浅褐身体的后背有深色横纹，长尾从粗尾根逐渐变细。右下放大后背和尾根。',
      caption: '对照全身和右下放大图，找条纹从哪里开始、尾根在哪里。毛色和站姿为复原示意，放大图不按比例。',
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
  observation: {
    images: ['./images/species/thylacine/02-observation.webp', './images/species/thylacine/03-observation.webp'],
    prompt: '找找袋狼的圆耳、长吻和尾根条纹。再看看袋獾的档案，比较这两种有袋动物的头和尾巴。',
    note: '两张是 AI 科学复原示意。塔斯马尼亚公园管理部门的资料可以查看历史照片。',
    questions: [
      { question: '如果只看脸，为什么可能把袋狼和狗认混？', answer: '它们的头都有长吻，侧面的样子相像。可以再看袋狼后背的条纹，也可从资料了解它的育儿袋。' },
      { question: '1936 年 9 月 7 日的记录说了什么？', answer: '记录的是最后确认的圈养袋狼在霍巴特动物园死亡。野外是否还有袋狼，要看那以后有没有可靠的记录。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
