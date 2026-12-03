import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const ADW = 'https://animaldiversity.org/accounts/Asterias_rubens/';
const MARLIN = 'https://www.marlin.ac.uk/species/detail/1194';
const MCS = 'https://www.mcsuk.org/ocean-learning/wildlife-a-z/common-starfish/';
const TUBE_FEET = './images/learning/common-starfish/arms-and-tube-feet.webp';

export const learningProfile = {
  version: 1,
  introduction: '普通海星通常从身体中央伸出五条腕。腕下面藏着许多小小的管足，能贴住岩石，也能抓住贻贝的壳。',
  illustrations: [
    {
      image: TUBE_FEET,
      title: '五条腕和腕下的管足',
      alt: 'AI 解说示意。左边是普通海星的五腕背面，右边放大一条腕的下面，可见细管状的足和扁圆足端。',
      caption: '左边从身体中央往外数五条腕。右边放大一条腕的下侧，带小圆盘的细管就是管足。管足附着在岩面上，帮海星移动。示意不按比例。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: [
        '普通海星是棘皮动物，学名是 Asterias rubens。它通常有五条腕，每条都从身体中央伸出去。仔细看，背面还布满细小的突起。',
        '有的普通海星偏橙，有的偏紫或偏浅褐。受伤后正在重新长腕的个体，腕的数量和长短也可能和图里不同。',
      ],
      images: ['./images/species/common-starfish/02-observation.webp', './images/species/common-starfish/05-observation.webp'],
      sources: [MARLIN, ADW],
    },
    {
      key: 'body',
      title: '看看它的身体',
      bodyParts: [
        { name: '腕', explanation: '从身体中央伸出，可以弯曲，下面排着许多管足。' },
        { name: '管足', explanation: '像能伸缩的小软管，末端可以贴住岩石或贝壳。许多管足一起活动，就能带动身体。' },
        { name: '嘴', explanation: '长在身体下面的中央。海星盖在贝壳上时，嘴正好朝向食物。' },
      ],
      paragraphs: ['从背面最容易数腕。想找管足，可以看右边一条腕下侧的放大图。'],
      images: [TUBE_FEET],
      sources: [ADW, MARLIN],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: [
        '英国、爱尔兰和挪威等地的东北大西洋沿岸都见得到普通海星。它在海底生活，岩石、砂砾和贻贝聚集的贝床都是可能遇见它的地方。',
        '退潮后，有些海水留在岩石间，形成潮池。靠岸的潮池和仍被海水覆盖的岩礁，都有普通海星的记录。',
      ],
      sources: [MARLIN, MCS],
    },
    {
      key: 'foraging',
      title: '它怎样吃到贻贝',
      paragraphs: [
        '贻贝的两片壳能紧紧合拢。普通海星用管足抓住两片壳，持续向两侧拉。只要拉出一点缝，它就能把胃的一部分从嘴里伸出来，接触壳里柔软的食物并开始消化。',
        '它也吃其他小型海底动物。图中可以看到腕伏在贝壳上，消化过程发生在海星身体和贝壳之间。',
      ],
      images: ['./images/species/common-starfish/04-observation.webp'],
      sources: [MARLIN, ADW],
    },
    {
      key: 'dailyLife',
      title: '沿着岩石慢慢爬',
      paragraphs: [
        '普通海星在海底活动时，腕下面的管足会伸出去附着，再收缩，把身体往前带。小小的管足轮流工作，腕也能顺着起伏的岩面弯曲。',
        '实验发现，它可以沿着水中来自食物的化学线索改变前进方向。',
      ],
      images: ['./images/species/common-starfish/06-observation.webp'],
      sources: [MARLIN, ADW],
    },
    {
      key: 'growth',
      title: '小海星从哪里来',
      paragraphs: [
        '繁殖时，雌海星把卵放出，雄海星也把精子释放到水中，精子和卵在水中结合。孵出的幼体先在水中游动，样子和海底的五腕成体很不一样。',
        '后来，幼体会在合适的位置附着，逐渐变成小海星的样子。幼体长成外形很不同的新阶段，这种变化叫变态。',
      ],
      sources: [MARLIN, ADW],
    },
    {
      key: 'ecology',
      title: '它和贻贝床的关系',
      paragraphs: [
        '贻贝从水中过滤微小食物，普通海星又吃贻贝。贻贝多的地方有时会聚来许多海星。英国部分海岸的调查发现，海星的捕食会影响贻贝在哪些地方留下来。',
        '海水流动、天气和贝类数量也可能影响局部的情况，各地的贻贝床各有自己的条件。',
      ],
      sources: [MARLIN],
    },
    {
      key: 'survival',
      title: '它现在过得怎么样',
      paragraphs: [
        '普通海星在一些近岸海域仍很常见。英国海洋保护协会的资料把它的全球保护状态列为“未评估”（NE），这个记号本身无法判断野外灭绝风险。',
        '在潮池遇见普通海星时，可以看看它有几条腕、躲在哪块石头旁，然后让它留在水里。',
      ],
      sources: [MCS, MARLIN],
    },
  ],
  observation: {
    prompt: '先沿着橙色海星的轮廓数腕，再从侧面图找腕下面伸出的小管足。',
    note: '这两幅场景是 AI 生成的观察示意，可以对照身体结构和海底环境。',
    images: ['./images/species/common-starfish/02-observation.webp', './images/species/common-starfish/03-observation.webp'],
    questions: [
      { question: '为什么从正上方容易数腕，却很难看清管足？', answer: '腕从中央向四周伸出，管足长在腕的下侧。海星贴着海底时，腕挡住了它们。' },
      { question: '普通海星遇到紧闭的贻贝，会用什么部位先拉动贝壳？', answer: '它用腕下面的管足抓住并拉开贝壳。出现细缝后，胃才伸到贝壳里面。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;

export const learningSources = [
  { title: '英国海洋保护协会 — 普通海星的观察与保护状态', url: MCS, kind: 'conservation', accessedAt: '2026-12-03' },
] as const satisfies readonly SpeciesSource[];
