import type { SpeciesLearningProfile } from '../../types/species.js';

const identification = 'https://www.allaboutbirds.org/guide/Snowy_Owl/id';
const lifeHistory = 'https://www.allaboutbirds.org/guide/Snowy_Owl/lifehistory';
const canadaReport = 'https://www.canada.ca/en/environment-climate-change/services/species-risk-public-registry/cosewic-assessments-status-reports/snowy-owl-2025.html';
const populationStudy = 'https://doi.org/10.1017/S0959270924000248';
const globalAssessment = 'https://doi.org/10.2305/IUCN.UK.2021-3.RLTS.T22689055A205475036.en';
const viewing = 'https://www.nps.gov/articles/enjoy-snowy-owls-from-distance.htm';

export const learningProfile = {
  version: 1,
  introduction: '雪鸮是一种圆头、黄眼睛的猫头鹰。它会在北极的白昼捕猎，浓密的羽毛一直盖到脚趾。',
  sections: [
    {
      key: 'identity', title: '认识雪鸮',
      paragraphs: ['雪鸮是一种大型猫头鹰。它有圆圆的头、黄色的眼睛和短而弯的深色喙。羽毛以白色为底，上面的深色斑纹有疏有密。'],
      images: ['./images/species/snowy-owl/02-adult-flight-field-marks.webp'],
      sources: [identification, canadaReport],
    },
    {
      key: 'body', title: '为什么有的雪鸮更白',
      paragraphs: ['雄鸟长大后往往越来越白，雌鸟通常保留较多深色横纹。羽色也会随年龄变化，有些鸟的斑纹很相像，需要结合其他线索判断年龄和性别。'],
      bodyParts: [
        { name: '腿和脚趾上的羽毛', explanation: '浓密的羽毛像一层保暖衣，盖住腿脚，爪尖可以露出来。' },
        { name: '钩爪和弯喙', explanation: '雪鸮用爪抓住猎物，也能用弯喙撕开食物。' },
      ],
      images: ['./images/learning/snowy-owl/white-and-barred-plumage.webp'],
      sources: [identification, lifeHistory, canadaReport],
    },
    {
      key: 'habitat', title: '它为什么喜欢开阔地',
      paragraphs: ['雪鸮在环绕北极的苔原繁殖。苔原树少，地上有矮植物，雪鸮可以在微高处看向四周。一些个体入冬后会到较南边的海岸、草地或农田，有些会留在更北的地方。'],
      images: ['./images/species/snowy-owl/03-treeless-tundra-habitat.webp'],
      sources: [lifeHistory, canadaReport],
    },
    {
      key: 'foraging', title: '怎样找到一只旅鼠',
      paragraphs: ['旅鼠是一种小型啮齿动物，也是雪鸮在许多繁殖地的重要食物。雪鸮常在开阔地守望，发现猎物后低飞过去，用爪扑住。它还会捕食其他小型哺乳动物和鸟，食物随地点和季节变化。'],
      images: ['./images/species/snowy-owl/04-daylight-lemming-hunt.webp'],
      sources: [lifeHistory, canadaReport],
    },
    {
      key: 'dailyLife', title: '白天也能看见它捕猎',
      paragraphs: ['北极夏天有些地方会连续许多天太阳不落。雪鸮在这段时间照样觅食。其他季节，它在白天、傍晚或夜间都有可能活动。猎物和天气也会影响它什么时候出动。'],
      sources: [lifeHistory, canadaReport],
    },
    {
      key: 'growth', title: '幼鸟从地面的小窝孵出',
      paragraphs: ['雌鸟常在较高、较干的地面刮出浅窝，再在窝里孵卵。繁殖期间雄鸟会带回食物。雏鸟长大一些会走到浅窝外面，仍然需要亲鸟照顾。'],
      images: ['./images/species/snowy-owl/05-ground-scrape-and-eggs.webp'],
      sources: [lifeHistory, canadaReport],
    },
    {
      key: 'ecology', title: '旅鼠丰年对雪鸮有什么影响',
      paragraphs: ['同一地的旅鼠有时很多，有时很少。旅鼠多时，雪鸮较容易找到食物，有些地方会有更多雪鸮留下繁殖，也有机会养活更多幼鸟。雪鸮也会去别处寻找猎物较多的地方。'],
      sources: [canadaReport, populationStudy],
    },
    {
      key: 'survival', title: '雪鸮现在过得怎么样',
      paragraphs: ['档案采用 2021 年世界自然保护联盟（IUCN）的全球评估，等级是易危（VU）。这份评估估计约有 1.4 万至 2.8 万只成熟个体。北极很大，有些地区难以持续监测。', '雪鸮在路边的开阔地找食时，也会面临车辆撞击的风险。遇见雪鸮时，可以和它保持距离，让它继续休息或找食物。'],
      images: ['./images/species/snowy-owl/06-distance-winter-monitoring.webp'],
      sources: [globalAssessment, populationStudy, canadaReport, viewing],
    },
  ],
  illustrations: [
    {
      image: './images/learning/snowy-owl/white-and-barred-plumage.webp',
      title: '雪鸮的白羽和深色横斑',
      alt: 'AI 教学示意。两只圆头、黄眼的雪鸮站在岩石上，左侧个体斑纹较少，右侧个体胸腹和翼上横斑较密，两只的脚趾都覆有白羽。',
      caption: '对照胸腹和翅膀的斑纹，再找找盖住脚趾的羽毛。画面展示羽色差异，年龄和性别需要结合其他线索判断。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/snowy-owl/01-arctic-tundra-portrait.webp', './images/species/snowy-owl/03-treeless-tundra-habitat.webp'],
    prompt: '在第一张图里找找圆头、深色横纹和脚上的羽毛。第二张图里的树多吗？看看另一种猫头鹰雕鸮的档案，比一比头顶轮廓。',
    note: '两张图为 AI 生成情景示意，用来观察外形和开阔苔原。',
    questions: [
      { question: '为什么很白的雪鸮也可能有斑纹？', answer: '雪鸮以白羽为底，斑纹的多少会随年龄、性别和个体而变化。' },
      { question: '当地旅鼠变多时，为什么雪鸮更容易养活幼鸟？', answer: '亲鸟找到猎物的机会增加了，就能给幼鸟带回更多食物。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
