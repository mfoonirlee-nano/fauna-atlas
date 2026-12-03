import type { SpeciesLearningProfile } from '../../types/species.js';

const parkService = 'https://biodiversitysg.nparks.gov.sg/our-biodiversity/reptiles/snakes/reticulated-python/';
const taxonomy = 'https://reptile-database.reptarium.cz/Malayopython/reticulatus';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2018-2.RLTS.T183151A1730027.en';
const dietStudy = 'https://doi.org/10.1046/j.1365-2435.1998.00179.x';
const fieldStudy = 'https://doi.org/10.1016/S0006-3207(98)00068-8';
const tradeStudy = 'https://doi.org/10.2305/IUCN.CH.2016.SSC-OP.61.en';
const pitStudy = 'https://doi.org/10.1242/jeb.127449';

const pattern = './images/learning/reticulated-python/reticulated-scale-pattern.webp';
const forest = './images/species/reticulated-python/01-rainforest-riverbank-portrait.webp';
const head = './images/species/reticulated-python/02-net-pattern-and-labial-pits.webp';
const juvenile = './images/species/reticulated-python/03-arboreal-juvenile.webp';
const rat = './images/species/reticulated-python/04-plantation-edge-rat-ambush.webp';
const eggs = './images/species/reticulated-python/05-female-coiled-around-eggs.webp';

export const learningProfile = {
  version: 1,
  introduction: '网纹蟒的背上有一条条连起来的深色花纹，像盖着一张网。它在亚洲的林地和水边活动，也很会游泳。',
  illustrations: [
    {
      image: pattern,
      title: '背上相连的网状花纹',
      alt: 'AI 绘制的盘绕网纹蟒。黑褐色线条围出相连的不规则菱形，里面有金褐色，身体侧面有较浅的斑。',
      caption: '沿着一条深色边线看，会发现它和前后其他边线相连。野生型网纹蟒的深线能连成网，色泽和每块斑纹的形状会有变化。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['网纹蟒是蟒类的一种，也是现存最长的蛇种之一。它的头和身体覆盖着鳞片，深色边线围成不规则格子。中文名里的“网纹”就指这种相连的花纹。'],
      sources: [taxonomy, parkService],
    },
    {
      key: 'body',
      title: '看看它的身体',
      lead: '顺着背上的一条深线看，它会接到别的线，围出一些不规则的格子。',
      paragraphs: ['头部近嘴边还有热感窝，是唇鳞上的小凹处。它们能感受温暖物体发出的热辐射，帮助蟒蛇发现附近的猎物，尤其在光线暗时很有用。'],
      bodyParts: [
        { name: '网状斑纹', explanation: '深色线条把背和身体两侧的浅色斑块连成网状，是辨认野生型网纹蟒的线索。' },
        { name: '热感窝', explanation: '唇鳞附近的小凹处帮蛇感知温度线索，图中主要示意身上的花纹。' },
      ],
      images: [pattern],
      sources: [parkService, pitStudy],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['网纹蟒自然分布在东南亚和南亚部分地区。湿润的森林、河岸和其他水域都可以是它活动的地方。在新加坡，也有网纹蟒利用城市水道。'],
      images: [forest],
      sources: [taxonomy, assessment, parkService],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['网纹蟒会等猎物靠近后捕捉，再缠住猎物并整只吞下。苏门答腊的样本中，许多小网纹蟒吃鼠，大蛇吃的动物往往更大。不同地区可找到的猎物也会不同。'],
      images: [rat],
      sources: [parkService, dietStudy],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['网纹蟒通常在夜间活动。它会在地面或水边移动，也能游过水道。身形较轻的小蛇还能沿枝条爬行，图里的一只小蛇正横在枝条上。'],
      images: [juvenile],
      sources: [parkService, fieldStudy],
    },
    {
      key: 'growth',
      title: '小网纹蟒怎样长大',
      paragraphs: ['雌蟒产卵后会盘在卵团周围。在图里，从身体的内侧缝隙能看到几枚卵。卵孵出后，小网纹蟒可以自己移动和觅食。'],
      images: [eggs],
      sources: [parkService, fieldStudy],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['鼠类是许多小网纹蟒的食物。一些会到田地、村边和城市附近的水道活动，那里也可能有鼠。蛇的大小、食物和能藏身的地方，会影响它出现在哪里。'],
      sources: [dietStudy, fieldStudy, parkService],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['世界自然保护联盟（IUCN）于 2011 年评估、2018 年发布，把网纹蟒的全球等级列为无危。这个等级看整个物种的风险。各地是否减少，还需要在当地调查。'],
      curiosity: '一些地方会捕捉网纹蟒取得蛇皮。评估捕捉和贸易的影响，需要核对来源并长期记录。遇到蛇时，可以隔着安全距离观察，让它自行离开。',
      sources: [assessment, tradeStudy, parkService],
    },
  ],
  observation: {
    images: [head, eggs],
    prompt: '沿近景图里的深色纹路找一找相连的线，再看看盘着的雌蟒围住了什么。',
    note: '两幅图是 AI 生成的场景示意，适合观察网纹和盘绕的形状。只露出一部分的卵不用于数一整窝的数量。',
    questions: [
      { question: '网纹是分开的点，还是彼此相连的线？', answer: '许多深色线条彼此相连，像网一样围住一些较浅的斑块。' },
      { question: '雌蟒盘绕着什么？', answer: '它的身体盘在卵团周围，缝隙里能看到一些卵。' },
      { question: '看到小网纹蟒会吃鼠，可以说所有网纹蟒只吃鼠吗？', answer: '不能这样判断。不同体型的蟒蛇会取食大小不同的猎物，各地区的食物也不同。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
