import type { SpeciesLearningProfile } from '../../types/species.js';

const noaa = 'https://www.fisheries.noaa.gov/species/green-turtle';
const oceanConservation = 'https://www.oca.gov.tw/ch/home.jsp?dataserno=202103170001&id=289&mcustomize=ocamaritime_view.jsp&parentpath=0%2C5';
const globalAssessment = 'https://doi.org/10.2305/IUCN.UK.2025-2.RLTS.T4615A285108125.en';
const regionalAssessments = 'https://www.seaturtlestatus.org/articles/conservation-status-of-green-turtle-populations-worldwide';

const habitatDiagram = './images/learning/green-sea-turtle/life-stage-habitats.webp';
const seagrass = './images/species/green-sea-turtle/01-seagrass-meadow-grazing.webp';
const beak = './images/species/green-sea-turtle/02-serrated-beak-grazing.webp';
const young = './images/species/green-sea-turtle/03-pelagic-juvenile-sargassum.webp';
const surface = './images/species/green-sea-turtle/04-ocean-migration-surface-breath.webp';
const nest = './images/species/green-sea-turtle/05-night-nest-covering.webp';
const hatchlings = './images/species/green-sea-turtle/06-dark-beach-hatchling-monitoring.webp';

export const learningProfile = {
  version: 1,
  introduction: '绿海龟在浅海吃海草，也能在海里游很远。它用肺呼吸，雌龟还会游回出生的海滩一带挖巢产卵。',
  illustrations: [
    {
      image: habitatDiagram,
      title: '绿海龟长大时生活在哪里',
      alt: '三幅 AI 绘制的示意图从左到右依次展示沙滩上的初孵小海龟、漂浮马尾藻下游泳的幼龟、在近岸海草床上方游动的较大绿海龟。',
      caption: '刚孵化的小海龟从沙滩入海，早期幼龟生活在外海，许多个体长大一些后才进入近岸浅水。三幅分别示意不同环境，龟的大小不按比例。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: [
        '绿海龟是一种海洋爬行动物，在有坚硬外壳的海龟中体型最大。它的头相对小，长大的绿海龟背壳常呈褐色、灰色或橄榄色，还有深浅相间的花纹。',
        '名字里的“绿”指皮下脂肪的颜色。脂肪藏在身体里面，从背壳上看不到。',
      ],
      sources: [noaa],
    },
    {
      key: 'body',
      title: '看看它的身体',
      lead: '先看看从身体两侧伸出的鳍肢。它们像桨一样划水，带着背上有硬壳的身体前进。',
      paragraphs: ['靠近两眼前方的额头上通常有一对较大的鳞片，脸颊上的鳞片要小一些。'],
      bodyParts: [
        { name: '背甲', explanation: '身体背面坚硬的壳，保护躯干。' },
        { name: '鳍肢', explanation: '像桨一样的四肢。较长的前鳍肢用来划水，雌龟上岸时还会用后鳍肢挖巢。' },
        { name: '短喙', explanation: '嘴边的硬边有细小的锯齿，可以剪断海草。' },
      ],
      images: [seagrass],
      sources: [noaa, oceanConservation],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: [
        '绿海龟分布在大西洋、太平洋和印度洋等海域，多见于热带和亚热带。它长大一些后常到近岸浅水找食物，那里成片的海草像水下的草地。更小的幼龟会在远离岸边的海面附近生活，也会利用成片漂浮的马尾藻。',
        '绿海龟在海里觅食，雌龟还需要能挖巢的沙滩。小海龟在沙里孵化，出壳后爬向大海。',
      ],
      images: [habitatDiagram],
      sources: [noaa, oceanConservation],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: [
        '浅海里的绿海龟会低头用短喙剪下海草。许多成龟主要吃海草和海藻，也有些会吃海绵等小动物。吃什么会随地点变化。',
        '在开阔海面生活的早期幼龟，会在漂浮的藻丛里找小动物和其他食物。幼龟搬到近岸后，许多个体才渐渐以海草和藻类为主食。',
      ],
      images: [beak, young],
      sources: [noaa, oceanConservation],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: [
        '绿海龟用肺呼吸。在水里游泳和找食物时，它得隔一段时间浮出水面换气。图中的绿海龟只把鼻尖一带露出水面，龟壳和鳍肢还在水下。',
        '长大的绿海龟会在觅食海域和繁殖海域之间迁徙。有些路程很长，需要跨越不同国家的海域。同一只龟在浅海找食物和在开阔海域赶路，面对的水深和环境会不同。',
      ],
      images: [surface],
      sources: [noaa, oceanConservation],
    },
    {
      key: 'growth',
      title: '小海龟怎样长大',
      paragraphs: [
        '到了繁殖的时候，雌龟通常回到自己当年孵化的海滩一带。它多在夜里上岸，挖好沙坑、产卵、盖回沙，再回到海里。卵在沙里孵化约两个月，确切时间随巢里的条件而变。',
        '刚孵化的幼龟自己爬向大海。在自然的暗夜里，面向大海的地平线通常比较亮，可以给它们指方向。岸边的强灯光会让它们走错。',
      ],
      images: [nest, hatchlings],
      sources: [noaa, oceanConservation],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: [
        '绿海龟从海草得到食物，反复吃掉叶尖也会改变草床的样子。有些草床能长出新叶补上，效果要看有多少龟来吃、海草长得有多快。',
        '在日本久米岛的一项研究里，有些草床在持续啃食下变稀。研究人员在挡住龟的一小块地方看到海草重新长了起来。龟也需要有足够的海草可吃。',
      ],
      sources: [noaa, 'https://doi.org/10.1038/s41598-026-49615-8'],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: [
        '世界自然保护联盟（IUCN）于 2024 年 12 月完成评估，2025 年发布结果，将绿海龟的全球等级从濒危改为无危。纳入评估的地点总体筑巢量比 20 世纪 70 年代多了约 28%，但各地恢复的速度不同，中南太平洋的绿海龟仍被单独评为濒危。',
        '保护产卵海滩、减少捕捞时误捉海龟，可以让更多龟有机会长大和繁殖。如果跟着大人去看海龟，和它保持距离，夜里也别用灯照向龟和龟巢。',
      ],
      curiosity: '“无危”描述全球物种目前的灭绝风险。各地也会按当地的风险采取保护措施。美国《濒危物种法》继续保护其列入名录的绿海龟种群。',
      sources: [globalAssessment, regionalAssessments, noaa],
    },
  ],
  observation: {
    images: [surface, hatchlings],
    prompt: '看看换气图，海龟头部的哪一小部分露出了水面？再看海滩图，幼龟朝哪边爬？',
    note: '两张图都是 AI 生成的场景示意，用来观察海龟在画面中的位置和移动方向。实际游速和幼龟的存活率需要野外数据。',
    questions: [
      { question: '在换气图中，海龟的头和壳分别在哪里？', answer: '鼻尖一带露出水面，鼻孔能接触空气。背壳还在水下。' },
      { question: '幼龟和成龟会一直待在同一种地方找食物吗？', answer: '小幼龟先在开阔海域生活，许多个体长大一些后到近岸找海草和海藻。' },
      { question: '全球被评为无危以后，为什么还要保护产卵的海滩？', answer: '各地种群面对的风险不同，幼龟仍需要在沙里孵化，并从昏暗的海滩爬进大海。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
