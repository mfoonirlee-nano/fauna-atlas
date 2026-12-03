import type { SpeciesLearningProfile } from '../../types/species.js';

const birdlife = 'https://www.birdlife.org/birds/shoebill/';
const zoo = 'https://animals.sandiegozoo.org/animals/shoebill';
const actionPlan = 'https://www.unep-aewa.org/sites/default/files/publication/ts51_ssap_shoebill_0.pdf';
const feedingStudy = 'https://doi.org/10.1080/00306525.1979.9634120';
const nestingStudy = 'https://doi.org/10.1675/063.038.0102';
const movementStudy = 'https://doi.org/10.1038/s41598-021-95093-5';
const globalAssessment = 'https://doi.org/10.2305/IUCN.UK.2018-2.RLTS.T22697583A133840708.en';

export const learningProfile = {
  version: 1,
  introduction: '鲸头鹳有一张像鞋子一样的宽喙。它能在沼泽里安静地等很久，看到鱼才突然向前扑。',
  sections: [
    {
      key: 'identity', title: '认识鲸头鹳',
      paragraphs: ['鲸头鹳是一种大型湿地鸟。灰色成鸟的头后有一小簇冠羽，宽厚的喙末端有短钩。它的名字里有“鹳”，在动物分类里属于鹈形目。'],
      images: ['./images/species/shoebill/02-full-body-diagnostic-profile.webp'],
      sources: [birdlife, zoo],
    },
    {
      key: 'body', title: '鞋形的嘴和张开的长脚趾',
      paragraphs: ['从侧面能看见大喙和向下弯的尖端。从斜前方再看，能发现整个喙也很宽。'],
      bodyParts: [
        { name: '宽厚的钩喙', explanation: '鲸头鹳能用它夹住从水面附近捉到的鱼。' },
        { name: '分开伸展的长趾', explanation: '脚趾接触的面积大，帮它站在湿软的地面和漂浮植物上。' },
      ],
      images: ['./images/learning/shoebill/shoe-shaped-bill.webp'],
      sources: [birdlife, zoo, actionPlan],
    },
    {
      key: 'habitat', title: '浅水与水草组成的家',
      paragraphs: ['鲸头鹳分布在非洲热带淡水湿地。从南苏丹、乌干达到赞比亚都能找到适合它的沼泽。它常选浅水与水生植物相间的地方，能在水草边站住，也能接近有鱼的水面。'],
      images: ['./images/species/shoebill/01-papyrus-wetland-adult-cover.webp'],
      sources: [birdlife, actionPlan],
    },
    {
      key: 'foraging', title: '等鱼靠近水面',
      paragraphs: ['鲸头鹳会站着等，也会慢慢走。发现猎物时，它突然把身体连同头和喙往前送，有时张开翅膀帮助保持平衡。它常吃鱼，也会捕食其他水边小动物。'],
      images: ['./images/species/shoebill/03-collapse-strike.webp'],
      sources: [feedingStudy, actionPlan, zoo],
    },
    {
      key: 'dailyLife', title: '安静站立也在找食',
      paragraphs: ['鲸头鹳常独自等候猎物。湿地水位变化时，它会寻找仍能站立、又接近鱼群的浅水区域。赞比亚一处湿地的追踪记录显示，成鸟和未成年鸟对水面变化的反应有差别。'],
      images: ['./images/species/shoebill/04-fish-prey.webp'],
      sources: [feedingStudy, movementStudy, actionPlan],
    },
    {
      key: 'growth', title: '亲鸟怎样帮雏鸟降温',
      paragraphs: ['鲸头鹳用植物在水边低处搭巢，巢像一个平台。刚孵出的雏鸟要由亲鸟照顾。赞比亚班韦乌卢湿地的研究记录到，天气炎热时，亲鸟会用大喙把水带回巢，为雏鸟降温。'],
      images: ['./images/species/shoebill/05-nest-cooling.webp'],
      sources: [zoo, nestingStudy, actionPlan],
    },
    {
      key: 'ecology', title: '鱼为什么会来到水面',
      paragraphs: ['有些鱼会到水面换气，例如非洲肺鱼。鲸头鹳守在水草间的通道边，有机会捕到靠近水面的鱼。不同湿地的鱼类不同，捕到的食物也会改变。'],
      sources: [feedingStudy, birdlife, actionPlan],
    },
    {
      key: 'survival', title: '为什么整片湿地都要保护',
      paragraphs: ['档案采用 2018 年世界自然保护联盟（IUCN）的全球易危（VU）评估，趋势为下降。约 3300 至 5300 只成熟个体是较早资料给出的估算。湿地排水、捕猎及打扰繁殖会带来压力，保护还包括留住浅水和巢区。'],
      images: ['./images/species/shoebill/06-distance-wetland-monitoring.webp'],
      sources: [globalAssessment, birdlife, actionPlan],
    },
  ],
  illustrations: [
    {
      image: './images/learning/shoebill/shoe-shaped-bill.webp',
      title: '鞋形宽喙和末端的小钩',
      alt: 'AI 教学示意。左侧是站立的灰色鲸头鹳，能看到鞋形喙和长趾。右侧放大头部，显示大喙的宽度和向下弯的尖端。',
      caption: '左侧看喙的侧面轮廓，右侧看宽喙的前方和末端小钩。头部放大图不按比例。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/shoebill/02-full-body-diagnostic-profile.webp', './images/species/shoebill/03-collapse-strike.webp'],
    prompt: '找鲸头鹳的宽嘴和长趾，对照站立和前倾时的翅膀。再看看白琵鹭的喙，比较两种鸟的喙端。',
    note: '两张是 AI 生成情景示意，用于观察外形和两种姿势。',
    questions: [
      { question: '鲸头鹳伸开的长趾有什么用？', answer: '脚趾能把体重分散到较大的面积，帮它站稳在湿软的地面或水草上。' },
      { question: '为什么它常在浅水边长时间站着？', answer: '它在那里等鱼等猎物靠近，再突然前倾，把喙伸向水面。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
