import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const account = 'https://animaldiversity.org/accounts/Bombina_orientalis/';
const taxonomy = 'https://amphibiansoftheworld.amnh.org/Amphibia/Anura/Bombinatoridae/Bombina/Bombina-orientalis';
const zoo = 'https://senecaparkzoo.org/fire-bellied-toad/';
const assessment = 'https://www.iucnredlist.org/species/54449/63850146';

const diagram = './images/learning/oriental-fire-bellied-toad/ventral-color-pattern.webp';
const back = './images/species/oriental-fire-bellied-toad/02-body.webp';
const display = './images/species/oriental-fire-bellied-toad/03-detail.webp';
const shallows = './images/species/oriental-fire-bellied-toad/04-behavior.webp';
const tadpole = './images/species/oriental-fire-bellied-toad/05-life.webp';
const pond = './images/species/oriental-fire-bellied-toad/06-habitat.webp';

export const learningSources = [
  { title: 'IUCN Red List — Bombina orientalis', url: assessment, kind: 'conservation', accessedAt: '2026-12-03' },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '东方铃蟾的背上常有深色斑点，肚皮却可以有鲜亮的红橙色。从两个方向看，颜色很不一样。',
  illustrations: [
    {
      image: diagram,
      title: '从下面看东方铃蟾的肚皮',
      alt: 'AI 绘制的东方铃蟾腹面，喉部、肚皮和腿的内侧有鲜亮的红橙色和深色相间的斑纹。',
      caption: '从身体下方看，红橙色和深色斑纹从喉部延伸到肚皮和腿内侧。图里是一种常见配色。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['东方铃蟾是东亚的一种小型两栖动物。成体常在浅水和潮湿的岸边活动，背部颜色可以偏绿或偏褐，肚皮常有鲜艳的花纹。'],
      sources: [account, taxonomy, zoo],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: ['东方铃蟾的背上有小突起，颜色常接近苔藓或泥土。肚皮可以呈鲜亮的红橙色，和一块块深色斑纹交错。'],
      bodyParts: [
        { name: '背部', explanation: '从上面看，常能看到较暗的斑点和像小疙瘩的皮肤突起。' },
        { name: '腹面', explanation: '从下面看，肚皮和部分腿内侧能看到明亮的色块。' },
      ],
      images: [diagram],
      sources: [account],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['东方铃蟾生活在中国东北等地、朝鲜半岛和俄罗斯远东南部。树林、谷地或湿地里有浅水的地方，都可能有它们活动。'],
      images: [pond],
      sources: [taxonomy, zoo],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['成年铃蟾会吃昆虫、小蠕虫等动物，常等猎物动起来或靠近再去捕捉。水里的蝌蚪可以吃藻类和细小的植物材料。'],
      sources: [account, zoo],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['东方铃蟾可以停在浅水中露出头，也会到潮湿的岸边活动。天气冷下来后，它可以在枯木或石缝等处越冬。'],
      images: [shallows],
      sources: [account, zoo],
    },
    {
      key: 'growth',
      title: '小东方铃蟾怎样长大',
      paragraphs: ['雌蟾常把卵产在水边没入水中的植物上。蝌蚪孵化后在水里游动，后来长出腿，尾巴渐渐消失，变成小铃蟾。'],
      images: [tadpole],
      sources: [account],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['东方铃蟾遇到危险时有时会弓起身体，露出一部分亮色腹面。露出来的鲜艳颜色是一种警告，可以让一些想捕食它的动物避开。'],
      images: [display],
      sources: [account, zoo],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['世界自然保护联盟在 2019 年评估东方铃蟾，2020 年发布的名录把它列为全球无危。一些地方的新建筑和水污染会影响它生活的浅水与湿润岸地。'],
      sources: [assessment, account],
    },
  ],
  observation: {
    images: [back, display],
    prompt: '看第一幅图的背部，再看看第二幅露出的脚底和身体边缘。在哪一幅能找到更多红橙色？',
    note: '两幅都是 AI 生成的科学场景示意。可以用它们找颜色在身体上的位置，斑纹会因个体而异。',
    questions: [
      { question: '第一幅图的背部主要是什么颜色？', answer: '绿色和偏褐的颜色，中间散着不少深色斑。' },
      { question: '第二幅图里，哪两个位置能看到更多红橙色？', answer: '抬起的后脚底和肚皮边缘。' },
      { question: '亮色为什么可能让捕食它的动物避开？', answer: '亮色可以给那些动物发出警告。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
