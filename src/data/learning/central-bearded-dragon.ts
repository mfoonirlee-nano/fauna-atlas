import type { SpeciesLearningProfile } from '../../types/species.js';

const museum = 'https://australian.museum/learn/animals/reptiles/central-bearded-dragon/';
const account = 'https://animaldiversity.org/accounts/Pogona_vitticeps/';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2018-1.RLTS.T83494364A83494440.en';

const diagram = './images/learning/central-bearded-dragon/beard-scales.webp';
const log = './images/species/central-bearded-dragon/02-body.webp';
const beard = './images/species/central-bearded-dragon/03-detail.webp';
const leaves = './images/species/central-bearded-dragon/05-life.webp';
const scrub = './images/species/central-bearded-dragon/06-habitat.webp';

export const learningProfile = {
  version: 1,
  introduction: '中部鬃狮蜥的下巴长着一片尖尖的鳞，张开时像一把小扇子。有时，这片“胡子”还会变黑。',
  illustrations: [
    {
      image: diagram,
      title: '下巴下方的尖鳞',
      alt: 'AI 绘制的中部鬃狮蜥头颈侧面，橙褐色头部下方有一片深色的喉部尖鳞，眼睛后方有小耳孔。',
      caption: '尖尖的鳞长在下颌两侧和喉部。喉部鼓起时，带鳞的皮肤会向下和两侧展开。图里画的是喉部颜色加深的样子。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['中部鬃狮蜥是一种生活在澳大利亚内陆的蜥蜴。它有三角形的头、扁宽的身子和长尾巴，身体可能呈沙黄、褐色或偏红。'],
      sources: [museum],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: ['喉部鼓起来时，下巴下方的尖鳞会显得更醒目。它受到惊扰，或成年雄蜥向同类展示时，都可能露出这片“胡子”。'],
      bodyParts: [
        { name: '喉部尖鳞', explanation: '长在下颌和喉部，随周围的皮肤一起鼓起。成年雄蜥展示时，喉部常会变黑。' },
        { name: '体侧尖鳞', explanation: '身体两侧也有尖鳞，可以在肩部后方沿着体侧找。' },
      ],
      images: [diagram],
      sources: [museum],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['它生活在澳大利亚内陆的一些干旱和半干旱地区。稀疏的树林、灌丛和有零星树木的草地，都可以是它的家。'],
      images: [scrub],
      sources: [museum, assessment],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['它能吃叶子、果实，也会捉甲虫等小动物。找到食物后，它可以很快地伸出舌头，把食物带回嘴里。'],
      images: [leaves],
      sources: [museum],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['中部鬃狮蜥多在白天活动。它会爬上倒木、树桩或石头晒太阳，让身体暖和起来。天气很热时，常在早晨和傍晚较凉快的时候外出活动。'],
      images: [log],
      sources: [museum],
    },
    {
      key: 'growth',
      title: '小鬃狮蜥怎样长大',
      paragraphs: ['雌蜥会挖洞，把卵产在洞里，再用土盖住洞口。小蜥蜴在卵里发育，出壳后就得自己找食物。'],
      sources: [museum, account],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['灌木给中部鬃狮蜥提供植物食物，空地上的小虫也是它的食物。它自己也会成为别的动物的食物，例如澳大利亚的一些猛禽和巨蜥。'],
      sources: [museum],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['世界自然保护联盟在 2017 年评估中部鬃狮蜥，2018 年发布的名录把它列为全球无危。在澳大利亚，野生中部鬃狮蜥受保护。'],
      sources: [assessment, museum],
    },
  ],
  observation: {
    images: [log, beard],
    prompt: '从两幅图的下巴往下看，比较它们的喉部颜色和轮廓。哪一幅的“胡子”更明显？',
    note: '两幅都是 AI 生成的科学场景示意。可以比较喉部外形和颜色，同一个体也可能改变喉部的颜色和形状。',
    questions: [
      { question: '图中的“胡子”是身体的哪一部分？', answer: '是下颌周围和喉部带尖鳞的皮肤。' },
      { question: '哪一幅图里的喉部更深、更鼓？', answer: '第二幅图里的喉部更深、更鼓。' },
      { question: '第一幅图里的鬃狮蜥站在哪里？', answer: '它站在一段倒木上。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
