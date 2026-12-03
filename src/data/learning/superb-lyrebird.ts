import type { SpeciesLearningProfile } from '../../types/species.js';

const museum = 'https://australian.museum/learn/animals/birds/superb-lyrebird/';
const handbook = 'https://hanzab.birdlife.org.au/species/superb-lyrebird/';
const plumageStudy = 'https://doi.org/10.1071/MU01020';
const displayStudy = 'https://doi.org/10.1016/j.cub.2013.05.018';
const diggingStudy = 'https://doi.org/10.1002/eap.2219';
const fireStudy = 'https://doi.org/10.1071/WR14052';
const fireHabitatStudy = 'https://doi.org/10.1093/ornithapp/duad027';
const globalAssessment = 'https://doi.org/10.2305/IUCN.UK.2018-2.RLTS.T22703605A132071218.en';

export const learningProfile = {
  version: 1,
  introduction: '华丽琴鸟在森林里用脚翻落叶找小虫。雄鸟求偶时还会唱歌、迈步，把长尾翻到背和头上方。',
  sections: [
    {
      key: 'identity', title: '认识华丽琴鸟',
      paragraphs: ['华丽琴鸟是一种澳大利亚的棕色大型鸣禽。成年雄鸟的尾巴特别长，外侧有两根显眼的弯羽。雌鸟和较年轻的雄鸟也有长尾，外侧尾羽的形状则比较普通。'],
      images: ['./images/species/superb-lyrebird/02-adult-male-field-marks.webp'],
      sources: [museum, handbook, plumageStudy],
    },
    {
      key: 'body', title: '尾巴哪里像一把琴',
      paragraphs: ['成年雄鸟有一对弯曲的外侧尾羽，中间主要是较细、像丝一样展开的羽毛。尾羽张开时，两侧的弯羽就像琴形轮廓。雄鸟在展示时会把尾翻过背部和头顶。'],
      bodyParts: [
        { name: '弯曲的外侧尾羽', explanation: '展示时张开，和中间较细的尾羽一起形成特殊形状。' },
        { name: '结实的腿脚', explanation: '琴鸟用脚把落叶往后拨，露出下方的土和猎物。' },
      ],
      images: ['./images/learning/superb-lyrebird/lyre-shaped-tail-feathers.webp'],
      sources: [museum, handbook, plumageStudy, displayStudy],
    },
    {
      key: 'habitat', title: '湿润森林里的地面与树',
      paragraphs: ['华丽琴鸟原来生活在澳大利亚东部和东南部的森林。许多个体在湿润的林地觅食和筑巢。今天塔斯马尼亚也有华丽琴鸟，那里的种群起初由人们从大陆引入。'],
      images: ['./images/species/superb-lyrebird/01-female-rainforest-cover.webp'],
      sources: [museum, handbook],
    },
    {
      key: 'foraging', title: '把落叶翻过来找小动物',
      paragraphs: ['华丽琴鸟用脚往后刮动落叶、浅土和腐烂的树枝，再把露出的食物啄起来。蚯蚓、蜘蛛和昆虫等小动物都是它的食物。'],
      images: ['./images/species/superb-lyrebird/04-leaf-litter-foraging.webp'],
      sources: [museum, handbook, diggingStudy],
    },
    {
      key: 'dailyLife', title: '白天在地上，夜里到树上',
      paragraphs: ['白天它多在森林地面走动，到夜里常上树休息。雄鸟在繁殖时会在地面展示，唱出不同声音，也让步伐、翅膀和尾巴的动作配合。它能模仿其他鸟的叫声。'],
      images: ['./images/species/superb-lyrebird/03-inverted-tail-courtship-display.webp'],
      sources: [museum, handbook, displayStudy],
    },
    {
      key: 'growth', title: '圆顶小窝里的雏鸟',
      paragraphs: ['雌鸟用树枝、蕨叶和苔藓等材料搭巢，巢顶圆，入口在侧面。一窝通常一枚卵，雌鸟独自孵卵、喂养雏鸟。雄性幼鸟要经过好几次换羽，才能长出成年雄鸟那样的尾巴。'],
      images: ['./images/species/superb-lyrebird/06-female-domed-nest.webp'],
      sources: [museum, handbook, plumageStudy],
    },
    {
      key: 'ecology', title: '翻找食物也会翻动森林地表',
      paragraphs: ['琴鸟每次找食，都会把一点落叶和表土移开。同一片森林里这样的动作反复发生，就会改变落叶堆积的位置和表土松紧。研究人员在澳大利亚一片森林里，用能进入和不能进入琴鸟的地块比较了这种影响。'],
      sources: [diggingStudy, museum],
    },
    {
      key: 'survival', title: '森林大火为什么值得留意',
      paragraphs: ['档案采用 2018 年世界自然保护联盟（IUCN）的全球无危（LC）评估，记录的趋势为下降。严重火灾和森林退化会改变巢址和地面食物。火灾后留下的湿润林地，可能还有地方可供它生活。'],
      sources: [globalAssessment, fireStudy, fireHabitatStudy, handbook],
    },
  ],
  illustrations: [
    {
      image: './images/learning/superb-lyrebird/lyre-shaped-tail-feathers.webp',
      title: '张开的琴形尾羽',
      alt: 'AI 教学示意。左侧华丽琴鸟雄鸟的长尾自然后拖。右侧示意展开的尾羽，能看见两侧宽弯的羽毛和中间细丝状羽毛。',
      caption: '先看站立时的长尾，再看单独张开的尾羽。展开图用来对照羽形，实际展示动作可看图集中的姿态示意。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/superb-lyrebird/02-adult-male-field-marks.webp', './images/species/superb-lyrebird/03-inverted-tail-courtship-display.webp'],
    prompt: '找找雄鸟收拢时的尾尖，看看展示中尾羽转到了哪里。再看看蓝孔雀，比较两种鸟展开的羽毛。',
    note: '两张均为 AI 生成情景示意，能够对照站立和翻尾姿态。',
    questions: [
      { question: '哪一部分使成年雄鸟的尾巴看起来像琴？', answer: '尾巴两侧各有一根较宽、向外弯曲的羽毛，张开后形成琴形外缘。' },
      { question: '琴鸟为什么在地上翻动落叶？', answer: '它在找藏在落叶和表土里的昆虫、蚯蚓和其他小动物。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
