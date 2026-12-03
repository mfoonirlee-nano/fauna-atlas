import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '狐形长尾鲨有一条很容易辨认的尾巴。尾鳍上半片长长地伸出去，像一把弯弯的长叶片。',
  illustrations: [
    {
      image: './images/learning/common-thresher-shark/elongated-upper-tail.webp',
      title: '尾鳍长长的上叶',
      alt: '狐形长尾鲨侧身游动，尾部上下两片明显不等长，上叶细长弯曲，下叶短。',
      caption: '顺着身体找到尾鳍分开的位置，再比较它向上和向下的两片。上叶长得多。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['狐形长尾鲨的学名是 Alopias vulpinus，属于长尾鲨科。几种长尾鲨都有特别长的上尾叶，辨认时还可以比较眼睛、胸鳍和体色。'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/thresher-shark/', 'https://fishesofaustralia.net.au/home/species/1850'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '上尾叶', explanation: '尾鳍上叶可以接近头加躯干的长度。跟游动、捕食时的动作有关。' },
        { name: '短一些的下尾叶', explanation: '长在尾部下方，从尾鳍的同一个基部伸出。' },
        { name: '胸鳍', explanation: '这对鳍长在头后，能帮助鲨鱼在游动中调整姿势。' },
      ],
      images: ['./images/learning/common-thresher-shark/elongated-upper-tail.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/thresher-shark/', 'https://fishesofaustralia.net.au/home/species/1850'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['狐形长尾鲨在多片温带和较暖的海域有记录。成鲨常到较远的海域游动，一些幼鲨常待在近岸海湾。'],
      images: ['./images/species/common-thresher-shark/06-observation.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/thresher-shark/', 'https://fishesofaustralia.net.au/home/species/1850'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['它主要吃成群的小鱼，也会吃鱿鱼。有时狐形长尾鲨会用长尾拍过鱼群，随后取食。'],
      images: ['./images/species/common-thresher-shark/04-observation.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/thresher-shark/', 'https://fishesofaustralia.net.au/home/species/1850'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['狐形长尾鲨会在外海和近岸之间移动，也能潜入较深的水里。它有时靠近海面，寻找聚集在那里的小鱼。'],
      images: ['./images/species/common-thresher-shark/02-observation.webp'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/thresher-shark/', 'https://fishesofaustralia.net.au/home/species/1850'],
    },
    {
      key: 'growth',
      title: '小鲨鱼怎样长大',
      paragraphs: ['幼鲨在母体内发育，出生时已经能游。在有些地区，雌鲨会游回离岸较近的水域生幼鲨。小鲨鱼在那里再长大一些才到外海。'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/thresher-shark/', 'https://fishesofaustralia.net.au/home/species/1850'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['鲱鱼和鲭鱼等群游小鱼是狐形长尾鲨的食物。体形更大的鲨鱼也可能捕食幼鲨。外海和近岸给不同年龄的长尾鲨提供的食物会变化。'],
      sources: ['https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/thresher-shark/', 'https://fishesofaustralia.net.au/home/species/1850'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）于 2018 年完成全球评估，将狐形长尾鲨列为“易危”（VU），2022 年发布修订版。渔具误捕和专门捕捞都可能给鱼群带来压力。'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2022-1.RLTS.T39339A212641186.en', 'https://fishesofaustralia.net.au/home/species/1850'],
    },
  ],
  observation: {
    prompt: '先在侧身图找尾鳍分成两片的地方，再到全身轮廓图沿着最长的一片看到尾尖。',
    images: ['./images/species/common-thresher-shark/02-observation.webp', './images/species/common-thresher-shark/06-observation.webp'],
    note: '两张都是 AI 生成示意。适合比较尾叶长短和轮廓，图上的比例和弯曲角度供观察参考。',
    questions: [
      { question: '尾鳍哪边比较长？', answer: '分叉处向上伸出的那一片，也就是上尾叶。' },
      { question: '长尾在捕食时能做什么？', answer: '鲨鱼有时会用它拍过鱼群，随后取食。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
