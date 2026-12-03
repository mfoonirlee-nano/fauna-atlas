import type { SpeciesLearningProfile } from '../../types/species.js';

const mdd = 'https://www.mammaldiversity.org/taxon/1006285/';
const adw = 'https://animaldiversity.org/accounts/Alces_alces/';
const redList = 'https://doi.org/10.2305/IUCN.UK.2016-1.RLTS.T56003281A22157381.en';
const antlers = './images/learning/moose/antlers-and-long-legs.webp';
const head = './images/species/moose/02-observation.webp';
const browsing = './images/species/moose/03-observation.webp';
const wading = './images/species/moose/04-observation.webp';
const calf = './images/species/moose/05-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: '驼鹿用长腿涉过浅水，也会站在岸边伸头去吃嫩枝。许多成年雄鹿还长着一对宽大的角。',
  sections: [
    {
      key: 'identity', title: '认识它',
      paragraphs: ['驼鹿是鹿科中体型最大的现生动物。它的四肢修长，鼻口向前伸出。欧亚大陆北部和北美洲北部都有驼鹿。'],
      sources: [mdd, adw],
    },
    {
      key: 'body', title: '看看它的身体',
      paragraphs: ['成年雄鹿的角常会长出像手掌一样宽的部分，边缘还有突出的角枝。角的形状会因年龄和地方而变化。'],
      bodyParts: [
        { name: '能重新长出来的角', explanation: '雄鹿的角会按季节掉落，以后再长出新的角。雌鹿通常没有角。' },
        { name: '长腿和宽蹄', explanation: '长腿可以跨过浅水，较宽的蹄帮助它踩稳水边的软地。' },
      ],
      images: [antlers],
      sources: [adw],
    },
    {
      key: 'habitat', title: '它的家在哪里',
      paragraphs: ['驼鹿常生活在北方森林和湖泊、湿地的边缘。那里有能吃的枝叶，浅水里也长着它能取食的植物。'],
      images: [wading],
      sources: [mdd, adw],
    },
    {
      key: 'foraging', title: '它怎样找到和吃下食物',
      paragraphs: ['春夏时，驼鹿会吃新叶和水生植物。冬天落叶后，它也能啃枝条和树皮。岸边的雌鹿图画出了它伸头取食枝叶的动作。'],
      images: [browsing],
      sources: [adw],
    },
    {
      key: 'dailyLife', title: '它怎样生活',
      paragraphs: ['驼鹿多独自活动，母鹿和幼鹿常待在一起。繁殖季，成年雄鹿之间有时会用角推抵对方。等到角自然脱落后，同一只雄鹿看起来也会没有角。'],
      sources: [adw],
    },
    {
      key: 'growth', title: '幼兽怎样长大',
      paragraphs: ['小驼鹿出生后靠母乳长大，早期跟在母鹿身旁。慢慢地，它也会尝试吃叶和嫩枝。它的长腿在很小的时候就已经显出来。'],
      images: [calf],
      sources: [adw],
    },
    {
      key: 'ecology', title: '它和周围的生命有什么关系',
      paragraphs: ['驼鹿常啃低处的嫩枝，反复取食会影响有些树和灌木的新枝生长。狼和熊也会捕食驼鹿，幼鹿可能更容易被捕到。'],
      sources: [adw],
    },
    {
      key: 'survival', title: '它现在过得怎么样',
      paragraphs: ['世界自然保护联盟（IUCN）在 2015 年完成、2016 年发布的全球评估中，将驼鹿列为“无危”（LC）。这份评估已标记为需要更新。调查各地的林地、湿地和鹿群，能帮助人们了解它们现在的情况。'],
      sources: [redList, mdd],
    },
  ],
  observation: {
    images: [head, wading],
    prompt: '先看第一张图里驼鹿角上较宽和较尖的地方，再看第二张图里露出水面的长腿。',
    note: '两张都是 AI 场景示意。可以比较角和腿的形状，判断真实驼鹿的性别或年龄还需要更多线索。',
    questions: [
      { question: '第一张图的鹿角哪里像张开的手掌？', answer: '角伸出去后有较宽的部分，边缘还有尖尖的角枝。' },
      { question: '第二张图里，水面到了身体还是腿的下段？', answer: '到了腿的下段，身体和腿的大部分都留在水面上方。' },
    ],
  },
  illustrations: [
    {
      image: antlers, title: '掌状角和长腿',
      alt: 'AI 水彩示意，一只雄驼鹿站在浅水中，宽大的角边缘有尖角枝，身体由长腿撑在水面上方。',
      caption: '图中雄驼鹿长着较宽的掌状角，站在浅水里，身体由长腿撑在水面上方。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
