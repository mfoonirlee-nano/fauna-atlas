import type { SpeciesLearningProfile } from '../../types/species.js';

const zoo = 'https://www.bjwildlifepark.com/en/dwdaInfo_d5af4aaf75c543c594dec8cfc332e195.html';
const university = 'https://cps.nwu.edu.cn/info/1118/1670.htm';
const redList = 'https://doi.org/10.2305/IUCN.UK.2021-1.RLTS.T19596A196491153.en';
const feeding = 'https://doi.org/10.1038/s41598-018-34311-z';
const qinling = 'https://doi.org/10.1007/s10329-007-0048-z';
const groups = 'https://doi.org/10.1038/ncomms6296';
const nursing = 'https://doi.org/10.1126/sciadv.aav0499';
const face = './images/learning/golden-snub-nosed-monkey/blue-face-and-nostrils.webp';
const male = './images/species/golden-snub-nosed-monkey/02-adult-male-morphology.webp';
const forest = './images/species/golden-snub-nosed-monkey/03-montane-forest-habitat.webp';
const forage = './images/species/golden-snub-nosed-monkey/04-winter-lichen-foraging.webp';
const troop = './images/species/golden-snub-nosed-monkey/05-one-male-unit.webp';

export const learningProfile = {
  version: 1,
  introduction: '川金丝猴有一张浅蓝灰色的脸，短短的鼻子向上翘，金橙色长毛围在脸和肩膀周围。',
  sections: [
    {
      key: 'identity', title: '认识它',
      paragraphs: ['川金丝猴是中国特有的猴类。它的脸有一片裸露皮肤，眼睛周围常呈浅蓝灰色。一些成年雄猴肩背的长毛呈金色，和背上的深色毛混在一起。'],
      sources: [university, zoo],
    },
    {
      key: 'body', title: '看看它的身体',
      paragraphs: ['川金丝猴的鼻梁较平，鼻尖短而上翘。对着它的脸看，可以看到两个朝前上方的鼻孔。'],
      bodyParts: [
        { name: '细长的手指', explanation: '能抓住树枝，换枝条时也能找到下一处落手的位置。' },
        { name: '浓密的毛', explanation: '盖住身体大部，帮助它在寒冷的山林里保暖。' },
      ],
      images: [face],
      sources: [university, zoo],
    },
    {
      key: 'habitat', title: '它的家在哪里',
      paragraphs: ['川金丝猴生活在中国部分山区的森林，包括四川、甘肃、陕西和湖北。它们能在树上移动、取食，也会用到林下的地面。山林里有落叶树和常绿树，有些地方冬天会下雪。'],
      images: [forest],
      sources: [university, redList, feeding],
    },
    {
      key: 'foraging', title: '它怎样找到和吃下食物',
      paragraphs: ['它会攀上枝条，用手拨取叶片、树芽、果实等食物。天气冷了，树上的嫩叶少了，一些地方的猴群会多吃树皮、芽或地衣。地衣可以在老树枝和树干表面形成一层薄薄的斑块。'],
      images: [forage],
      sources: [feeding, qinling],
    },
    {
      key: 'dailyLife', title: '它怎样生活',
      paragraphs: ['川金丝猴常组成小群，其中一种小群有一只成年雄猴、几只雌猴和幼猴。多个小群能聚成更大的队伍，一起移动、找食物或休息。'],
      images: [troop],
      sources: [groups, feeding],
    },
    {
      key: 'growth', title: '幼猴怎样长大',
      paragraphs: ['幼猴起初跟在母猴身边，喝奶长大。研究者在神农架观察到，有些正在哺乳的雌猴也会给别的雌猴的幼崽喂奶。这是该地被跟踪猴群中的观察，其他地点还需要自己的记录。'],
      sources: [nursing],
    },
    {
      key: 'ecology', title: '它和周围的生命有什么关系',
      paragraphs: ['森林里的树既是猴群的道路，也是食物来源。研究者在四川老河沟观察到，那里的猴群在春季常吃几种树的叶和芽。到了其他山林，哪些树能提供食物，要看当地植物和季节。'],
      sources: [feeding, qinling],
    },
    {
      key: 'survival', title: '它现在过得怎么样',
      paragraphs: ['世界自然保护联盟（IUCN）在 2015 年完成、2021 年发布的全球评估中，将川金丝猴列为“濒危”（EN）。山林被切成彼此分开的几块后，猴群更难在熟悉的林地之间移动。保留和恢复相连的森林，能给它们留下更多觅食和活动的地方。'],
      sources: [redList, university],
    },
  ],
  observation: {
    images: [male, troop],
    prompt: '先看枝头成年猴的脸，找鼻尖和嘴唇，再看看猴群图里不同个体肩背毛的颜色和长短。',
    note: '这些是 AI 生成的场景图。可以看见毛和皮肤颜色，个体的年龄、性别和关系需要连续观察。',
    questions: [
      { question: '从正面看，川金丝猴的鼻孔朝哪里？', answer: '鼻子短而上翘，能看见朝前上方的鼻孔。' },
      { question: '为什么冬季叶片变少后，保护多种树木仍然重要？', answer: '不同的树可能留有可吃的芽、树皮或地衣，猴群可以随季节换食物。' },
    ],
  },
  illustrations: [
    {
      image: face, title: '浅蓝灰色的脸和上翘的鼻子',
      alt: 'AI 水彩示意中，一只川金丝猴的浅蓝灰色面部露出短平的鼻子和朝前上方的鼻孔，周围是金橙色长毛。',
      caption: '观察鼻尖和鼻孔所在的位置，再看眼周的裸露皮肤怎样与金色被毛衔接。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
