import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

export const learningSources = [
  {
    title: 'U.S. Fish & Wildlife Service — A Polar Bear Year: Early Winter',
    url: 'https://www.fws.gov/story/polar-bear-year-early-winter',
    kind: 'ecology',
    accessedAt: '2026-12-03',
  },
] as const satisfies readonly SpeciesSource[];

const hunting = learningSources[0].url;
const parks = 'https://parks.canada.ca/pn-np/mb/wapusk/nature/faune-animals/mammiferes-mammals/ours-bears/polaire-polar';
const diet = 'https://polarbearagreement.org/polar-bear-biology/diet';
const movement = 'https://polarbearagreement.org/polar-bear-biology/movement-and-migration';
const rearing = 'https://polarbearagreement.org/polar-bear-biology/reproduction';
const report = 'https://www.canada.ca/en/environment-climate-change/services/species-risk-public-registry/management-plans/polar-bear-proposed-2025.html';
const redList = 'https://doi.org/10.2305/IUCN.UK.2015-4.RLTS.T22823A14871490.en';
const paws = './images/learning/polar-bear/broad-paws-on-snow.webp';
const ice = './images/species/polar-bear/03-arctic-sea-ice-habitat.webp';
const breathingHole = './images/species/polar-bear/02-seal-breathing-hole-still-hunt.webp';
const swimming = './images/species/polar-bear/04-open-water-swimming.webp';
const cubs = './images/species/polar-bear/05-mother-and-cubs-den-emergence.webp';

export const learningProfile = {
  version: 1,
  introduction: '北极熊有厚毛、宽掌和灵敏的鼻子，它能在海冰上走动，也能在冰块之间下水游泳。',
  sections: [
    {
      key: 'identity', title: '认识它',
      paragraphs: ['北极熊是生活在北极地区的大型熊。它有浅色的厚毛、小圆耳和宽大的脚掌。它常出现在冰和水相接的地方。'],
      sources: [parks, report],
    },
    {
      key: 'body', title: '看看它的身体',
      paragraphs: ['北极熊的脚掌踩在雪上时，宽大的掌面把重量分在较大的面积上。在水里，宽大的前掌可以像桨一样划水。'],
      bodyParts: [
        { name: '宽大的脚掌', explanation: '帮助它在雪和冰上行走，前掌也能推动身体游过水面。' },
        { name: '厚毛和皮下脂肪', explanation: '能减慢身体热量散失，让它在寒冷的地方保持体温。' },
      ],
      images: [paws],
      sources: [parks],
    },
    {
      key: 'habitat', title: '它的家在哪里',
      paragraphs: ['北极熊分布在北冰洋周边，在海面结成的冰上活动，也能到海岸和岛屿上。各地的海冰在不同时间结成、裂开和漂走，北极熊利用冰面的方式也会不同。'],
      images: [ice],
      sources: [report, movement],
    },
    {
      key: 'foraging', title: '它怎样找到和吃下食物',
      paragraphs: ['北极熊主要吃海豹，例如环斑海豹。海豹有时从冰上的透气洞探头换气，北极熊会在附近安静等候，等猎物出现再抓。海豹身上的脂肪可以提供很多能量。'],
      images: [breathingHole],
      sources: [diet, hunting],
    },
    {
      key: 'dailyLife', title: '它怎样生活',
      paragraphs: ['北极熊会沿着冰面行走，也能游过冰块之间的水。有些地区夏天海冰完全化开，北极熊会在陆地等候。那段时间较难捕到海豹，它可以暂时靠身体储存的脂肪维持。'],
      images: [swimming],
      sources: [parks, movement, diet],
    },
    {
      key: 'growth', title: '幼熊怎样长大',
      paragraphs: ['母熊常在冬季的育幼洞里生下幼熊，通常一胎一到两只。幼熊喝奶长大，之后会跟着母熊从洞里出来，在雪地和海冰上活动。再过较长一段时间，它们才会离开母亲。'],
      images: [cubs],
      sources: [rearing, parks],
    },
    {
      key: 'ecology', title: '它和周围的生命有什么关系',
      paragraphs: ['海冰为环斑海豹提供换气、休息等场所，也给北极熊提供接近猎物的平台。冰面改变时，海豹可用的地方和北极熊能等到猎物的位置都可能变化。'],
      sources: [report, hunting],
    },
    {
      key: 'survival', title: '它现在过得怎么样',
      paragraphs: ['世界自然保护联盟（IUCN）在 2015 年的全球评估中，将北极熊列为“易危”（VU）。气温升高使一些地方的海冰提早化开、晚些结冰，能在冰上捕猎的时间因此缩短。研究者持续记录海冰、北极熊的活动和身体状况，了解各地变化。'],
      sources: [redList, report],
    },
  ],
  observation: {
    images: [breathingHole, cubs],
    prompt: '在两张图上各找一个洞口。一个出现在平坦的海冰上，另一个在积起来的雪坡上。北极熊在两个洞口做的事有什么不同？',
    note: '这两张图是 AI 生成的场景示意。可以比较冰面和雪坡的位置，洞里有没有动物以及多深要靠其他记录。',
    questions: [
      { question: '为什么海冰化得早，北极熊会少一些捕猎机会？', answer: '海冰是它接近和等待海豹的平台。海冰较早消失时，它能站在冰上找海豹的时间可能变短。' },
      { question: '北极熊的宽脚掌在水里有什么用？', answer: '宽大的前掌可以推水，帮助它向前游。' },
    ],
  },
  illustrations: [
    {
      image: paws, title: '宽掌踏在雪上',
      alt: 'AI 水彩示意中，一只北极熊侧身走过覆雪的冰面，近侧宽大的前掌贴着雪地。',
      caption: '前掌比腿的下段宽，能把身体重量分到更大的面积。图中示意踩雪的姿势，不能用来判断冰面厚度。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
