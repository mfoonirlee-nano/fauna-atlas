import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const account = 'https://animaldiversity.org/accounts/Anolis_carolinensis/';
const taxonomy = 'https://reptile-database.reptarium.cz/Anolis/carolinensis';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2020-3.RLTS.T64188A18972474.en';

const diagram = './images/learning/green-anole/pink-dewlap-below-the-chin.webp';
const fan = './images/species/green-anole/02-observation.webp';
const toes = './images/species/green-anole/03-observation.webp';
const brown = './images/species/green-anole/04-observation.webp';
const food = './images/species/green-anole/05-observation.webp';

export const learningSources = [
  { title: 'IUCN Red List — Anolis carolinensis', url: assessment, kind: 'conservation', accessedAt: '2026-12-03' },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '绿安乐蜥有时呈鲜绿，有时变成褐色。雄蜥可以在下巴下方伸开一片明显的粉色喉扇。',
  illustrations: [
    {
      image: diagram,
      title: '下巴下方展开的粉色喉扇',
      alt: 'AI 绘制的雄性绿安乐蜥的侧面，头朝左，鲜绿的下巴下方展开一片薄薄的粉红色皮褶。',
      caption: '喉扇是下巴和脖子下面的一片皮肤。雄蜥可以把它张开，喉扇展开时常呈粉红色。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['绿安乐蜥是一种原生于美国东南部等地的小蜥蜴，头部和尾巴都较细长。它也能呈褐色或灰褐色。'],
      sources: [account, taxonomy],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: ['绿安乐蜥可以展开下巴下方的一片皮肤，叫作喉扇。雄性展示时常伸出粉色喉扇，有时还会点头。'],
      bodyParts: [
        { name: '喉扇', explanation: '长在头颈下方，雄性的通常较大，展开时颜色醒目。' },
        { name: '趾端', explanation: '可以贴在枝条等表面，帮助它攀爬。' },
      ],
      images: [diagram],
      sources: [account],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['它常在树木、灌丛和高草间活动，也可以利用有植被的庭院和树林边缘。枝叶提供了很多可以停下来的地方。'],
      images: [toes],
      sources: [account, assessment],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['绿安乐蜥会吃甲虫等小昆虫，也会吃小蜘蛛。它可以在枝叶上等小动物靠近，再朝它们移动。'],
      images: [food],
      sources: [account],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['绿安乐蜥主要在白天出来活动。它能在不同高度的枝叶间攀爬，表面的颜色也能在绿色和褐色之间变化。'],
      images: [brown],
      sources: [account],
    },
    {
      key: 'growth',
      title: '绿安乐蜥怎样长大',
      paragraphs: ['雌蜥会把卵产在湿润、能遮住卵的地方。小蜥蜴出壳时外形像小号的成体，出生后开始自己找食物。'],
      sources: [account],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['枝叶能给绿安乐蜥提供藏身处和寻找小昆虫的位置。有些鸟和蛇也会捕捉绿安乐蜥。'],
      sources: [account],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['世界自然保护联盟在 2015 年完成评估，2020 年发布的名录把绿安乐蜥列为全球无危。红色名录已标记这份评估需要更新。'],
      sources: [assessment],
    },
  ],
  observation: {
    images: [fan, brown],
    prompt: '在第一幅找下巴下面展开的皮肤，再看第二幅个体的背部颜色。',
    note: '两幅都是 AI 生成的场景示意，分别呈现喉扇张开和体色偏褐的情形，每只蜥蜴的颜色也会随情况改变。',
    questions: [
      { question: '第一幅的粉色喉扇在身体的什么部位？', answer: '在下巴和脖子下面。' },
      { question: '第二幅的背部较绿还是较褐？', answer: '第二幅整体较褐。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
