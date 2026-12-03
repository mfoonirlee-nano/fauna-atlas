import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const zoo = 'https://nationalzoo.si.edu/animals/american-alligator';
const account = 'https://animaldiversity.org/accounts/Alligator_mississippiensis/';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2019-2.RLTS.T46583A3009637.en';

const diagram = './images/learning/american-alligator/rounded-snout.webp';
const waterline = './images/species/american-alligator/02-observation.webp';
const bank = './images/species/american-alligator/03-observation.webp';
const tail = './images/species/american-alligator/04-observation.webp';
const young = './images/species/american-alligator/06-observation.webp';

export const learningSources = [
  { title: 'IUCN Red List — Alligator mississippiensis', url: assessment, kind: 'conservation', accessedAt: '2026-12-03' },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '从上面看，美洲短吻鳄的嘴前端宽宽圆圆。到了水里，它会用粗长的尾巴推着自己向前。',
  illustrations: [
    {
      image: diagram,
      title: '从上面看宽圆的吻',
      alt: 'AI 绘制的美洲短吻鳄头部俯视图，鼻孔靠近宽圆的吻端，两只眼睛在更靠后的头部。',
      caption: '吻是嘴和鼻所在的头部前段。从上面看，这只鳄的吻端宽而圆，两个鼻孔就在吻端附近。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['美洲短吻鳄是一种体形很大的爬行动物。成鳄通常颜色较深，背上长着硬硬的鳞甲。'],
      sources: [zoo, account],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: ['它的吻宽而圆，鼻孔靠近吻端上方，眼睛在更靠后的头顶部。这样，它可以把大部分身体留在水下，同时从水面上呼吸、看周围。'],
      bodyParts: [
        { name: '吻部', explanation: '头部靠前、包括嘴和鼻的这一段。从上面看，前端呈宽圆形。' },
        { name: '鼻孔', explanation: '一对鼻孔在吻端的上方，露出水面时可以用来呼吸。' },
      ],
      images: [diagram],
      sources: [zoo, account],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['美洲短吻鳄住在美国东南部，常在沼泽、池塘、湖泊和水流较慢的河里活动。岸边可以休息，水里可以游动和找食物。'],
      images: [bank],
      sources: [zoo, account],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['小鳄能吃昆虫、蜗牛和小鱼。成鳄能捕捉更大的鱼，也会吃龟等动物。它的嘴能牢牢咬住食物。'],
      sources: [zoo, account],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['在水里，短吻鳄靠长尾巴左右摆动来前进。它也会上岸晒太阳暖身，或在热的时候回到水里。'],
      images: [tail],
      sources: [zoo, account],
    },
    {
      key: 'growth',
      title: '小短吻鳄怎样长大',
      paragraphs: ['母鳄会用植物材料和泥土筑成隆起的巢，在巢里产卵。小鳄要出壳时会叫，母鳄可以帮它们从巢里出来，并留在附近保护它们。小鳄身上常有浅色条纹，长大后条纹渐渐变淡。'],
      images: [young],
      sources: [zoo, account],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['短吻鳄挖出的低洼处能蓄水。它离开以后，其他一些湿地动物也可以利用这样的水洼。'],
      sources: [zoo, account],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['美洲短吻鳄曾因大量捕猎而减少，受到保护后，许多地方的数量恢复了。世界自然保护联盟在 2018 年作出评估，2019 年发布的名录把它列为全球无危。'],
      sources: [assessment],
    },
  ],
  observation: {
    images: [waterline, young],
    prompt: '第一幅里找水面上的眼睛和鼻孔。第二幅里找小鳄背部和尾巴上的浅色条纹。',
    note: '两幅都是 AI 生成的示意图。画面供观察身体部位和常见条纹，姿势与颜色会随个体和环境变化。',
    questions: [
      { question: '第一幅图里，鼻孔更靠近吻端还是眼睛后方？', answer: '鼻孔位于吻端上方。' },
      { question: '第二幅图的小鳄身上有没有浅色条纹？', answer: '有，背部和尾巴可见浅色的条纹。' },
      { question: '会在水里左右摆动、推着鳄向前的是哪个部位？', answer: '粗长的尾巴。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
