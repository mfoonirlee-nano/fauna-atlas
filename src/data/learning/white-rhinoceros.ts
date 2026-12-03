import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

export const learningSources = [
  {
    title: 'San Diego Zoo Wildlife Alliance — White Rhinoceros',
    url: 'https://animals.sandiegozoo.org/animals/white-rhinoceros',
    kind: 'general',
    accessedAt: '2026-12-03',
  },
] as const satisfies readonly SpeciesSource[];

const zoo = learningSources[0].url;
const redList = 'https://doi.org/10.2305/IUCN.UK.2020-1.RLTS.T4185A45813880.en';
const northRedList = 'https://doi.org/10.2305/IUCN.UK.2020-1.RLTS.T4183A45813838.en';
const reserve = 'https://www.olpejetaconservancy.org/what-we-do/conservation/wildlife-conservation/rhinos/';
const grazingStudy = 'https://doi.org/10.1007/s10021-007-9109-9';
const southAssessment = 'https://www.sanbi.org/wp-content/uploads/2025/07/White-rhino_Oct-2024.pdf';
const lip = './images/learning/white-rhinoceros/square-lip-and-horns.webp';
const grazing = './images/species/white-rhinoceros/02-square-lip-grazing.webp';
const grassland = './images/species/white-rhinoceros/03-grassland-water-pan-habitat.webp';
const mud = './images/species/white-rhinoceros/04-mud-coating-after-wallow.webp';
const calf = './images/species/white-rhinoceros/05-cow-and-calf.webp';

export const learningProfile = {
  version: 1,
  introduction: '白犀也叫方唇犀。它把长头垂到地面，用宽宽的嘴吃草。',
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: [
        '白犀是一种生活在非洲的大型哺乳动物。它有灰色皮肤、粗壮的腿，鼻梁上前后长着两只角。它的另一个名字“方唇犀”，来自眼前这张宽而近似方形的嘴。',
      ],
      sources: [redList, zoo],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [
        '白犀低头时，宽嘴能贴近短草，两只角还在鼻梁上方。看侧脸，靠近鼻尖的那只角通常更长。',
      ],
      bodyParts: [
        { name: '宽阔平直的上唇', explanation: '能收拢面前的一片草叶，方便贴着地面取食。' },
        { name: '前后排列的两只角', explanation: '主要由角蛋白构成，人的指甲里也有这种材料。' },
      ],
      images: [lip],
      sources: [zoo],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: [
        '今天白犀的主要野外种群在非洲南部。它在有草可吃的草原和稀树草原上活动。这样的地方有成片的草和零散的树，水塘可供它饮水和泡泥浆。',
      ],
      images: [grassland],
      sources: [redList, zoo, southAssessment],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: [
        '白犀走过草地，把长头低下，用宽方的嘴贴近地面一口口咬草。短草是常见食物。有些地方短草少，它也会吃长些的草。',
      ],
      images: [grazing],
      sources: [zoo, grazingStudy],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: [
        '白犀会去泥塘里打滚，出来时皮肤上有时还裹着一层泥。成年的雄犀常独自活动，一些雌犀会和幼犀或别的雌犀一起走。白犀还会在固定地点留下粪便和尿液，气味可以让路过的同类察觉这些标记。',
      ],
      images: [mud],
      sources: [zoo],
    },
    {
      key: 'growth',
      title: '幼犀怎样长大',
      paragraphs: [
        '雌犀通常一次生一只幼犀。幼犀刚出生时喝母乳，长大些会跟着母亲吃草。学会低头吃草后，小犀牛还会在母亲身边生活一段时间。',
      ],
      images: [calf],
      sources: [zoo, southAssessment],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: [
        '白犀常在同一片地方反复吃草，能让一些草长时间保持较矮，给其他也吃短草的动物留下合适的觅食地。研究者发现这种影响在一些较湿润的草原更明显，草地的变化也和降雨及其他食草动物有关。',
      ],
      sources: [grazingStudy, zoo],
    },
    {
      key: 'survival',
      title: '它现在过得怎么样',
      paragraphs: [
        '世界自然保护联盟（IUCN）在 2020 年把整个白犀物种评为“近危”（NT）。北方白犀是其中一个亚种，同年单独评为“极危，可能已在野外灭绝”。目前已知还活着的两只北方白犀都是雌性，由保护区看护。',
        '偷猎者为取得犀角而捕杀白犀，是它面临的一项主要威胁。保护人员巡查草地、监测白犀，也保护它们能喝到水、有草可吃的生活范围。',
      ],
      sources: [redList, northRedList, reserve, southAssessment],
    },
  ],
  observation: {
    images: [grazing, calf],
    prompt: '找一找吃草图里白犀的嘴和两只角，再看幼犀图里大犀牛与小犀牛的头。在低头的姿势里，哪一部分最贴近草？',
    note: '这些是 AI 生成的场景图。可以观察低头取食的姿势，角长、身高和幼犀年龄要用实际记录来核对。',
    questions: [
      { question: '白犀为什么也叫方唇犀？', answer: '它的上唇宽而平直，嘴看起来近似方形，适合贴着地面吃草。' },
      { question: '白犀整个物种是近危，北方白犀的情况一样吗？', answer: '不一样。北方白犀亚种单独评为极危，可能已在野外灭绝。整个物种的评估还包括南方白犀。' },
    ],
  },
  illustrations: [
    {
      image: lip,
      title: '宽嘴贴近短草',
      alt: 'AI 水彩示意中，灰色白犀低头，宽方的上唇贴近短草，鼻梁上有一前一后两只角。',
      caption: '白犀低头用宽方的上唇贴近地面取食。鼻梁上的两只角前后排列，前角通常更长。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
