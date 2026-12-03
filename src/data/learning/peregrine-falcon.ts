import type { SpeciesLearningProfile } from '../../types/species.js';

const identification = 'https://www.allaboutbirds.org/guide/Peregrine_Falcon/id';
const lifeHistory = 'https://www.allaboutbirds.org/guide/Peregrine_Falcon/lifehistory';
const migrationStudy = 'https://doi.org/10.1038/s41586-021-03265-0';
const flightStudy = 'https://doi.org/10.1242/jeb.201.3.403';
const recovery = 'https://www.fws.gov/press-release/1999-08/peregrine-falcon-back-babbit-announces-removal-worlds-fastest-bird-endangered';
const globalAssessment = 'https://doi.org/10.2305/IUCN.UK.2021-3.RLTS.T45354964A206217909.en';

export const learningProfile = {
  version: 1,
  introduction: '游隼的脸颊像画着一道黑色的粗笔痕。它常在空中追飞鸟，有时会从高处迅速俯冲。',
  sections: [
    {
      key: 'identity', title: '认识游隼',
      paragraphs: ['游隼是一种隼形目的猛禽。常见成鸟有蓝灰色的背、颜色较浅的胸腹和脸旁明显的深色斑纹。深色横斑在腹部较容易看见，幼鸟和不同地区成鸟的样子会有差别。'],
      images: ['./images/species/peregrine-falcon/01-cliff-portrait.webp'],
      sources: [identification],
    },
    {
      key: 'body', title: '看脸旁的深纹和脚爪',
      paragraphs: ['游隼的脸上有一道从眼睛附近向下伸的宽深色纹，常叫髭纹。对照全身图和放大的头部，可以找找这道纹和旁边较亮的脸颊。'],
      bodyParts: [
        { name: '尖长的翅膀', explanation: '适合快飞。俯冲时，游隼会把翅膀往身体收。' },
        { name: '弯喙和脚爪', explanation: '强壮的爪抓住猎物，弯喙能把食物撕成小块。' },
      ],
      images: ['./images/learning/peregrine-falcon/malar-stripe-and-talons.webp'],
      sources: [identification, lifeHistory, flightStudy],
    },
    {
      key: 'habitat', title: '从海岸崖壁到城市高楼',
      paragraphs: ['除南极洲外，世界上许多地区有游隼。它常在海岸、山崖或开阔地区活动。有些也在城市生活，高楼的突出平台能像崖壁一样提供巢址。'],
      images: ['./images/species/peregrine-falcon/03-urban-nest-ledge.webp'],
      sources: [lifeHistory, recovery],
    },
    {
      key: 'foraging', title: '怎样在空中追鸟',
      paragraphs: ['游隼常在高处寻找飞鸟，再跟踪、追赶或俯冲，用脚攻击、抓住猎物。鸽子、滨鸟和其他鸟都可能是食物。一次俯冲有多快，要看起始高度、飞行姿势等条件。'],
      images: ['./images/species/peregrine-falcon/04-aerial-bird-hunt.webp'],
      sources: [lifeHistory, flightStudy],
    },
    {
      key: 'dailyLife', title: '游隼在哪些时候迁飞',
      paragraphs: ['游隼常在白天飞行、捕猎，也会在能看清四周的高处停歇。北方高纬的一些种群会随季节飞很远，另一些地区的游隼则常留在同一片区域。'],
      images: ['./images/species/peregrine-falcon/05-migration-coastline.webp'],
      sources: [lifeHistory, migrationStudy, recovery],
    },
    {
      key: 'growth', title: '从岩台上的卵到会飞的幼鸟',
      paragraphs: ['有些游隼直接在岩台的砂砾里刮一个浅窝。雏鸟出壳后要靠亲鸟带回食物，羽毛长好才能离开巢台。刚学会飞的幼鸟还要练习追逐和捕捉猎物。'],
      sources: [lifeHistory],
    },
    {
      key: 'ecology', title: '城市里也有游隼的食物',
      paragraphs: ['同一种游隼在不同地方会遇到不同猎物。例如住在城市的游隼可以捕捉原鸽，在海边则能遇到滨鸟等鸟类。城市高处的巢台和附近的飞鸟，让它能在一些城区生活。'],
      sources: [lifeHistory, recovery],
    },
    {
      key: 'survival', title: '游隼数量怎样恢复',
      paragraphs: ['北美曾有一些地区因杀虫剂 DDT 等影响，游隼的蛋壳变薄，孵卵时容易破。禁用这种杀虫剂、繁育、放归和保护巢址等措施帮助当地恢复。档案采用 2021 年世界自然保护联盟（IUCN）全球无危（LC）评估，当时判断全球趋势上升。'],
      images: ['./images/species/peregrine-falcon/06-cliff-monitoring.webp'],
      sources: [globalAssessment, recovery],
    },
  ],
  illustrations: [
    {
      image: './images/learning/peregrine-falcon/malar-stripe-and-talons.webp',
      title: '黑髭纹、钩喙与脚爪',
      alt: 'AI 教学示意。左侧成鸟抓着岩块，能看到黄色脚趾、深色钩爪和腹部横斑。右侧头部特写突出深色髭纹和钩喙。',
      caption: '在全身图找弯爪，再在头部放大图看眼睛下方的深色髭纹。成鸟的深浅花纹会有个体差异，放大图不按比例。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/peregrine-falcon/01-cliff-portrait.webp', './images/species/peregrine-falcon/02-high-speed-stoop.webp'],
    prompt: '在站立图里找脸旁的深色纹和钩爪，再看俯冲时翅膀收在什么位置。也可以翻到金雕的档案，对照两种猛禽的脸。',
    note: '两张都是 AI 生成情景示意，俯冲瞬间的姿态可用来观察，实际飞行速度需要测量。',
    questions: [
      { question: '游隼会先用喙还是用脚抓飞鸟？', answer: '游隼能用脚和爪迎击、抓住猎物，随后才用弯喙处理食物。' },
      { question: '一座高楼为什么可能成为游隼的家？', answer: '楼上的突出平台能像自然崖壁的岩台一样提供巢址，附近也可能有能捕食的鸟。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
