import type { SpeciesLearningProfile } from '../../types/species.js';

const polarInstitute = 'https://npolar.no/en/species/arctic-tern/';
const identification = 'https://www.allaboutbirds.org/guide/Arctic_Tern/id';
const trackingStudy = 'https://doi.org/10.1073/pnas.0909493107';
const globalAssessment = 'https://doi.org/10.2305/IUCN.UK.2018-2.RLTS.T22694629A132065195.en';

export const learningProfile = {
  version: 1,
  introduction: '北极燕鸥拖着一条深深分叉的尾巴。它在北方生儿育女，随后飞过大洋，到南极附近的海域找食物。',
  sections: [
    {
      key: 'identity', title: '认识北极燕鸥',
      paragraphs: ['北极燕鸥是细长的小型海鸟。繁殖季的成鸟有黑色的头顶、尖尖的红喙和短红腿。到了非繁殖季，它的前额往往变白，喙和腿的颜色也会变深。'],
      images: ['./images/species/arctic-tern/01-arctic-coast-breeding-adult.webp'],
      sources: [polarInstitute, identification],
    },
    {
      key: 'body', title: '看清长尖翼和叉形尾',
      paragraphs: ['北极燕鸥的两根外侧尾羽比中间的长。鸟站着时，尾羽会伸到折起的翼尖后面。飞行中尾羽张开，尾巴的分叉更容易看清。'],
      bodyParts: [
        { name: '长而尖的翅膀', explanation: '细长的翅膀适合长时间在海上飞行。' },
        { name: '尖喙', explanation: '可以从水面附近迅速夹住小鱼等食物。' },
      ],
      images: ['./images/learning/arctic-tern/forked-tail-and-short-red-legs.webp'],
      sources: [polarInstitute, identification],
    },
    {
      key: 'habitat', title: '在北方筑巢，在南方海上生活',
      paragraphs: ['北半球夏天，北极燕鸥在北方海岸、岩岛、苔原和一些内陆水域附近繁殖。之后它越过大洋，来到包括南极海冰边缘在内的南大洋海域。'],
      images: ['./images/species/arctic-tern/03-antarctic-pack-ice-migration.webp'],
      sources: [polarInstitute, trackingStudy],
    },
    {
      key: 'foraging', title: '从水面附近抓小鱼',
      paragraphs: ['它会在水上低飞，短暂悬停，发现猎物后浅浅地向水中俯冲。它主要吃小鱼，也会捕食小甲壳动物，吃到什么取决于不同海域有哪些猎物。'],
      images: ['./images/species/arctic-tern/04-shallow-plunge-foraging.webp'],
      sources: [polarInstitute],
    },
    {
      key: 'dailyLife', title: '怎样知道它飞了多远',
      paragraphs: ['研究人员追踪了来自格陵兰和冰岛的 11 只北极燕鸥，估算这一组鸟的年迁飞路程平均约 7.1 万千米。每只的走法和距离都有变化，也会在途中停留找食。'],
      sources: [trackingStudy],
    },
    {
      key: 'growth', title: '小鸟在浅浅的地面巢里孵出',
      paragraphs: ['北极燕鸥在沙砾、苔藓或短草中做浅巢，一窝常有一到两枚卵。亲鸟都会孵卵，也会带回食物。冷雨和大风会让刚孵出的小鸟更难生存。'],
      images: ['./images/species/arctic-tern/05-ground-scrape-and-two-eggs.webp'],
      sources: [polarInstitute],
    },
    {
      key: 'ecology', title: '小鱼和岛上的邻居',
      paragraphs: ['小鱼到了表层，北极燕鸥才容易够到它们。许多北极燕鸥会挨着筑巢，有潜在捕食者靠近时，它们会一起驱赶。在一些北方岛屿，其他海鸟也会在这些群落附近筑巢。'],
      sources: [polarInstitute],
    },
    {
      key: 'survival', title: '为什么观鸟时要给鸟巢留距离',
      paragraphs: ['档案采用 2018 年世界自然保护联盟（IUCN）的全球评估，等级是无危（LC），当时判断数量趋势下降。对某地的繁殖群来说，小鱼变少或有人频繁接近巢，都可能给育幼添麻烦。可以遵守当地的观鸟距离规定。'],
      images: ['./images/species/arctic-tern/06-distance-colony-monitoring.webp'],
      sources: [globalAssessment, polarInstitute],
    },
  ],
  illustrations: [
    {
      image: './images/learning/arctic-tern/forked-tail-and-short-red-legs.webp',
      title: '短红腿和长叉尾',
      alt: 'AI 教学示意。左侧北极燕鸥站着，可见黑色头顶、红喙和短红腿。右侧同种燕鸥展开尖翼，白色尾羽分叉。',
      caption: '左边看繁殖季成鸟的红喙和短红腿，右边找尾巴两侧较长的羽毛。图中两个角度呈现同一种鸟。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/arctic-tern/01-arctic-coast-breeding-adult.webp', './images/species/arctic-tern/02-flight-field-marks.webp'],
    prompt: '在站着和飞行的图里分别找红喙、翼尖和尾巴。再看看家燕的档案，比较两种鸟的叉形尾。',
    note: '两张均为 AI 生成的场景示意，供观察姿态和可见外形。',
    questions: [
      { question: '为什么尾巴末端看起来像叉子？', answer: '尾巴两侧的羽毛比中间的长，张开时露出中间的缺口。' },
      { question: '研究中的 7.1 万千米是每只鸟都飞过的距离吗？', answer: '这是追踪的一组鸟的平均数，个体的路线和距离有差别。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
