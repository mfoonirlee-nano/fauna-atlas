import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const museum = 'https://www.nhm.ac.uk/discover/shrinking-galapagos-marine-iguanas.html';
const taxonomy = 'https://reptile-database.reptarium.cz/Amblyrhynchus/cristatus';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2020-2.RLTS.T1086A177552193.en';
const park = 'https://galapagos.gob.ec/iguanas-marinas-de-galapagos-iniciaron-su-proceso-de-anidacion/';
const feedingStudy = 'https://doi.org/10.1163/156853994X00280';
const temperatureStudy = 'https://library.iucn-isg.org/documents/1966/Bartholomew_1966_Copeia.pdf';

const tail = './images/learning/marine-iguana/swimming-tail.webp';
const swimming = './images/species/marine-iguana/02-flattened-tail-swimming.webp';
const rocks = './images/species/marine-iguana/03-volcanic-intertidal-habitat.webp';
const algae = './images/species/marine-iguana/04-underwater-algae-grazing.webp';
const nest = './images/species/marine-iguana/05-sandy-nest-burrow-female.webp';

export const learningSources = [
  {
    title: 'Natural History Museum — Marine iguanas of the Galápagos',
    url: museum,
    kind: 'general',
    accessedAt: '2026-12-03',
  },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '海鬣蜥在海边的岩石上晒太阳，也到海里啃藻。游泳时，它把脚收在身侧，左右摆动长尾来向前游。',
  illustrations: [
    {
      image: tail,
      title: '用侧扁的长尾在水中前进',
      alt: 'AI 绘制的深色海鬣蜥游泳侧影。它的脚收在身旁，尾巴从后腿附近伸出，向尾尖逐渐收细。',
      caption: '游泳时，海鬣蜥左右摆动侧扁的长尾。水下图展示一个姿势，可以用来比较尾巴的形状和脚的位置。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: [
        '海鬣蜥是生活在加拉帕戈斯群岛的爬行动物。许多个体身体是深灰色或黑色，背上有一列棘状鳞片。它是已知唯一经常在海里找食物的蜥蜴。',
      ],
      sources: [taxonomy, museum],
    },
    {
      key: 'body',
      title: '看看它的身体',
      lead: '从侧面看，海鬣蜥的尾巴很长。它的尾巴两侧扁平，左右摆时能推水。',
      paragraphs: [
        '啃海藻时，它也会吃进盐分。头部的盐腺能把多余的盐分排入鼻腔，它再从鼻孔喷出带盐的液滴。',
      ],
      bodyParts: [
        { name: '侧扁长尾', explanation: '尾巴两侧较扁，从上往下看显得窄。它左右摆动时能把水往后推。' },
        { name: '脚上的长爪', explanation: '在水下取食或浪打上岸时，长爪能扣住岩石。' },
        { name: '短钝的嘴', explanation: '头能贴近岩面，用牙齿啃掉附着的藻。' },
      ],
      images: [tail],
      sources: [museum, feedingStudy],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: [
        '这种蜥蜴只在厄瓜多尔的加拉帕戈斯群岛自然分布。那里有黑色的熔岩海岸。海水涨落时，一些岩面会露出来，旁边常留着浅浅的水洼。',
      ],
      images: [rocks],
      sources: [assessment, museum, feedingStudy],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: [
        '海鬣蜥常吃红藻和绿藻。小个体多在退潮后到刚露出的岩石上啃藻。一些较大的个体会游入水中，用长爪固定身体，再低头啃食水下岩面的藻。',
      ],
      images: [algae],
      sources: [museum, feedingStudy],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: [
        '在较冷的水里找食物会让身体降温。上岸后，海鬣蜥常伏在有阳光的岩面晒暖。合适的潮位能让它接触到食物，晴天又给它提供晒暖的机会。',
      ],
      sources: [temperatureStudy, feedingStudy, museum],
    },
    {
      key: 'growth',
      title: '小海鬣蜥怎样长大',
      paragraphs: [
        '雌蜥会离开平时休息的岩面，到能挖洞的沙土里产卵，再把巢口覆上。小蜥蜴从卵中出来后开始自己活动。',
        '小海鬣蜥取食时多利用近岸浅处。它们长大后，部分个体才会到离岸更远的水下啃藻。',
      ],
      images: [nest],
      sources: [park, feedingStudy],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: [
        '海鬣蜥会挑选岩上的藻。厄尔尼诺是一种会让这一带海水变暖的气候现象，强事件期间，它爱吃的红藻和绿藻有时会减少。这样一来，就算海岸仍有藻，海鬣蜥也可能更难找到够吃的食物。',
      ],
      sources: [museum, feedingStudy],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: [
        '世界自然保护联盟（IUCN）在 2019 年评估、2020 年发布，将整个海鬣蜥物种列为易危。不同岛屿的种群处境不一样。强烈海温变化带来的食物减少、引入的猫狗等动物，以及巢地受扰，都可能影响它们。',
        '国家公园在产卵季作出提示，提醒人们避开巢区，别踩塌沙里的巢穴。到岛上观察时可以沿指定步道走，和蜥蜴保持距离。',
      ],
      sources: [assessment, park, museum],
    },
  ],
  observation: {
    images: [swimming, algae],
    prompt: '看游泳图和啃藻图。第一幅里脚放在哪儿？第二幅里嘴离岩面有多近？',
    note: '两幅图是 AI 生成的场景示意。可以对比姿势，看不出实际游速或潜水深度。',
    questions: [
      { question: '海鬣蜥游泳时主要靠哪个部位推水？', answer: '它左右摆动长而侧扁的尾巴，脚通常收在身体旁。' },
      { question: '啃藻时，海鬣蜥为什么要靠近岩面？', answer: '海藻长在岩面上，海鬣蜥得低头贴近它才能用嘴取食。' },
      { question: '下海找食物后，为什么还会回岩石上待一阵？', answer: '海水会带走一些热量，回到有阳光的岩石上能帮助它把身体晒暖。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
