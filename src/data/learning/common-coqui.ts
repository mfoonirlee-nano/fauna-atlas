import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const account = 'https://animaldiversity.org/accounts/Eleutherodactylus_coqui/';
const invasion = 'https://nas.er.usgs.gov/queries/factsheet.aspx?SpeciesID=60';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2021-1.RLTS.T56522A3041672.en';

const diagram = './images/learning/common-coqui/land-eggs-and-legged-froglet.webp';
const call = './images/species/common-coqui/03-observation.webp';
const leaves = './images/species/common-coqui/04-observation.webp';
const adult = './images/species/common-coqui/02-observation.webp';
const eggs = './images/species/common-coqui/05-observation.webp';
const young = './images/species/common-coqui/06-observation.webp';

export const learningSources = [
  { title: 'IUCN Red List — Eleutherodactylus coqui', url: assessment, kind: 'conservation', accessedAt: '2026-12-03' },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '科基蛙的蝌蚪阶段留在卵里。跳到叶面上的小蛙刚孵出来时，就已经有四条腿。',
  illustrations: [
    {
      image: diagram,
      title: '陆地上的卵和有四条腿的幼蛙',
      alt: 'AI 绘制的一只浅棕色小科基蛙和几枚完整的浅色圆卵在湿润的叶面，幼蛙已经有四条腿。',
      caption: '科基蛙能在陆地上产卵。幼体在卵里完成了重要的变化，孵出来时已经是有四条腿的小蛙。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['科基蛙是原生于波多黎各的一种小蛙。雄蛙能发出分成两声的鸣叫，名字取自听起来像“科基”的声音。'],
      sources: [account, assessment],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: ['科基蛙的皮肤常偏浅褐色。趾端有较宽的圆垫，能帮它贴住枝叶；雄蛙鸣叫时，喉部的声囊会鼓起来。'],
      bodyParts: [
        { name: '趾端', explanation: '有能贴住植物表面的圆垫，帮助它在叶子上移动。' },
        { name: '雄蛙的声囊', explanation: '鸣叫时可以鼓起，露在头部的下方。' },
      ],
      images: [adult],
      sources: [account],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['它原生生活在波多黎各的湿润林地，也能利用附近有遮挡的地方。落叶层、叶心或其他阴湿处可以给它藏身。'],
      images: [leaves],
      sources: [account, assessment],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['科基蛙主要吃小型节肢动物，比如蚂蚁、蟋蟀和蜘蛛。小蛙能捕捉的食物较小，成蛙可以吃体形更大的猎物。'],
      sources: [account],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['科基蛙多在夜间活动，雄蛙常在枝叶间鸣叫。干燥的时候，小蛙更可能待在地面落叶的湿润空隙里。'],
      images: [call],
      sources: [account],
    },
    {
      key: 'growth',
      title: '科基蛙怎样长大',
      paragraphs: ['雌蛙可以把卵产在陆地潮湿的缝隙或叶子间，雄蛙有时会守在卵团旁。幼体在卵里长出腿，出壳时已经是小蛙。'],
      images: [diagram, eggs],
      sources: [account],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['原产地的植物与落叶影响它在哪里能找到食物和湿润的产卵处。到了夏威夷等引入地，数量多时会取食当地昆虫，影响和原产地不同。'],
      sources: [account, invasion],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['世界自然保护联盟在 2020 年评估科基蛙，2021 年发布的名录把它列为全球无危。这个全球等级和它在夏威夷等引入地的生态影响是不同的记录。'],
      sources: [assessment, invasion],
    },
  ],
  observation: {
    images: [eggs, young],
    prompt: '在第一幅找到落叶间的卵团，再看第二幅刚孵出的小蛙有没有腿。',
    note: '两幅都是 AI 生成的场景示意，展示陆地上的卵与幼蛙外形。图中卵的位置和数量只代表一种画法。',
    questions: [
      { question: '第一幅的卵团是在池塘里还是在叶片间？', answer: '在陆地潮湿的叶片间。' },
      { question: '第二幅的小蛙有哪些已经能辨认的部位？', answer: '能找到眼睛和四条腿。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
