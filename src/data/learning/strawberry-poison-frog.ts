import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const account = 'https://animaldiversity.org/accounts/Oophaga_pumilio/';
const taxonomy = 'https://amphibiansoftheworld.amnh.org/Amphibia/Anura/Dendrobatoidea/Dendrobatidae/Dendrobatinae/Oophaga/Oophaga-pumilio';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2015-4.RLTS.T55196A3025630.en';

const diagram = './images/learning/strawberry-poison-frog/red-body-blue-legs.webp';
const red = './images/species/strawberry-poison-frog/02-observation.webp';
const litter = './images/species/strawberry-poison-frog/03-observation.webp';
const nursery = './images/species/strawberry-poison-frog/05-observation.webp';

export const learningSources = [
  { title: 'IUCN Red List — Oophaga pumilio', url: assessment, kind: 'conservation', accessedAt: '2026-12-03' },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '有些草莓箭毒蛙身子红、腿是蓝色的。小蝌蚪可以在叶子之间的一小汪水里长大。',
  illustrations: [
    {
      image: diagram,
      title: '红身体、蓝腿的一种草莓箭毒蛙',
      alt: 'AI 绘制的草莓箭毒蛙停在绿叶上，头和背呈红色，有少量深色小点，腿下半段和脚呈深蓝色。',
      caption: '图里是红身体、蓝腿的一种草莓箭毒蛙。这种蛙还有许多体色组合，可以比较身体和腿的颜色。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['草莓箭毒蛙是中美洲的一种小蛙。不同地方的个体可以有很不一样的颜色。有些是红色的，也有绿色、黄色或蓝色的个体。'],
      sources: [account, taxonomy],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: ['图中的小蛙有鲜红的背和深蓝的腿，也能在背上找到一些深色小斑。不同个体的背、腿和斑点会有不同的配色。'],
      bodyParts: [
        { name: '背部', explanation: '有些个体的背带斑点，有些的颜色更均匀。' },
        { name: '腿和脚', explanation: '这一种外形的腿和脚有明显的蓝色，另一些个体的腿可以偏红或偏褐。' },
      ],
      images: [diagram],
      sources: [account],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['草莓箭毒蛙原生分布于尼加拉瓜、哥斯达黎加和巴拿马的部分湿润地区。林地上的落叶可以藏身，能积水的植物也给蝌蚪提供了住处。'],
      images: [litter],
      sources: [account, taxonomy],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['成蛙常在落叶间找吃的，用舌头捉住蚂蚁和螨等小动物。蝌蚪在小水池里会吃雌蛙送来的、不会发育成蝌蚪的卵。'],
      sources: [account],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['草莓箭毒蛙常在白天活动。它可以在落叶上走动，也能爬到倒木和植物上。雄蛙会鸣叫并守着自己常活动的地方。'],
      images: [red],
      sources: [account],
    },
    {
      key: 'growth',
      title: '小草莓箭毒蛙怎样长大',
      paragraphs: ['雌蛙在潮湿的地面产下卵。卵孵化后，雌蛙能把蝌蚪背到积水的叶片之间，常把它们分别放进小水池。蝌蚪在那里发育成小蛙。'],
      images: [nursery],
      sources: [account],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['有些凤梨科植物的叶子基部抱在一起，雨水会留在叶片之间。草莓箭毒蛙可以利用这些小水池养蝌蚪。成蛙的鲜艳体色也可能让会捕食它们的动物避开。'],
      sources: [account],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['世界自然保护联盟在 2014 年评估草莓箭毒蛙，2015 年发布的名录把它列为全球无危。名录已标记这份评估需要更新。评估提到，一些地方的栖息地正在减少。'],
      sources: [assessment],
    },
  ],
  observation: {
    images: [red, nursery],
    prompt: '在第一幅图找蛙背上的颜色和斑点，再在第二幅图找叶片之间亮亮的积水。',
    note: '两幅都是 AI 生成的科学场景示意。画中的蛙只代表部分体色，叶间水用来观察一种蝌蚪的生长环境。',
    questions: [
      { question: '第一幅图里的蛙背主要是什么颜色？', answer: '红橙色，带着一些深色斑点。' },
      { question: '第二幅图的小水池在哪里？', answer: '在几片叶子靠近茎、互相围住的地方。' },
      { question: '雌蛙可以怎样把蝌蚪带到小水池？', answer: '用背把蝌蚪带过去。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
