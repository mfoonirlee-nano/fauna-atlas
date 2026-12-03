import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '中华鲟小时候顺长江向海游，长成后会回到江里繁殖。它能用嘴前的四根短须在水底找食物。',
  illustrations: [
    {
      image: './images/learning/chinese-sturgeon/barbels-and-scutes.webp',
      title: '下方的嘴和前面的四根须',
      alt: '中华鲟侧身图，吻部下方的嘴前垂着四根细须，体侧有一列硬骨板，尾鳍上叶较长。',
      caption: '四根触须长在嘴的前方，帮中华鲟感知水底的食物。嘴开在吻部下方，可以向外伸。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['中华鲟的学名是 Acipenser sinensis。它身形细长，身体上有成排突出的骨板，尾鳍上下不等长。长江里还有其他鲟鱼，种类要结合标本、来源等线索来辨认。'],
      sources: ['https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=9762', 'https://www.fisheries.noaa.gov/species/chinese-sturgeon'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '四根触须', explanation: '垂在吻部下方，找食物时能感知近处的东西。' },
        { name: '朝下的嘴', explanation: '靠近江底或海底时，可以伸嘴把小动物吸进去。' },
        { name: '骨板和尾鳍', explanation: '沿背上和身体两侧可以看到一排排坚硬的骨板。尾鳍的上叶比下叶长，摆动尾鳍能向前游。' },
      ],
      images: ['./images/learning/chinese-sturgeon/barbels-and-scutes.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/chinese-sturgeon', 'https://cites.org/sites/default/files/vc-files/files/CAN-CITES_Sturgeons_Guide.pdf'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['中华鲟会在黄海、东海等近岸海域长大。它也需要长江的淡水、河口和适合产卵的江底。不同年龄用到的环境不同，河道和入海口需要能让鱼通过。'],
      images: ['./images/species/chinese-sturgeon/03-deep-river-spawning-habitat.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/chinese-sturgeon', 'https://jlakes.alljournals.cn/html/2020/5/20200506.html'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['中华鲟在水底附近找食物，吃甲壳类、贝类和小鱼等。头朝向底部时，嘴前的触须能接近沙泥，发现猎物后，嘴可伸到更靠近猎物的地方。'],
      images: ['./images/species/chinese-sturgeon/04-estuary-juvenile-foraging.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/chinese-sturgeon', 'https://doi.org/10.1111/jai.13835'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['成年的中华鲟可以从海里进入长江，向上游动，在江里等待合适的繁殖条件。这样在河流与海洋之间移动叫洄游，需要有连通的水道。'],
      images: ['./images/species/chinese-sturgeon/05-gravel-bed-spawning-run.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/chinese-sturgeon', 'https://doi.org/10.1111/j.1095-8649.2012.03365.x'],
    },
    {
      key: 'growth',
      title: '小鲟鱼怎样长大',
      paragraphs: ['中华鲟在江里的淡水产卵。小鱼孵化后，会顺流向下游和河口移动，再逐渐进入沿海生活。要长到能回江繁殖，通常需要许多年。'],
      sources: ['https://www.fisheries.noaa.gov/species/chinese-sturgeon', 'https://pubmed.ncbi.nlm.nih.gov/17763749/'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['小中华鲟在河口能找到小型水生动物。成年鱼在近海找食物，返回淡水繁殖。河口既连接幼鱼的两段旅程，也提供成长途中会用到的觅食水域。'],
      sources: ['https://doi.org/10.1111/jai.13835', 'https://www.fisheries.noaa.gov/species/chinese-sturgeon'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）于 2019 年完成的全球评估将中华鲟列为“极危”（CR）。水坝减少了它能到达的产卵水域，也会改变那里的水流、水温和江底条件。', '人工培育的小鱼可以放归长江。判断种群能否恢复，还得追踪它们是否到海里长大、返回并留下能继续生活的后代。'],
      images: ['./images/species/chinese-sturgeon/06-edna-water-monitoring.webp'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2022-2.RLTS.T236A219152605.en', 'https://www.fisheries.noaa.gov/species/chinese-sturgeon'],
    },
  ],
  observation: {
    prompt: '找找侧身图里嘴和触须的位置，再看在河口觅食的小鱼，观察它的头靠近水底还是水面。',
    images: ['./images/species/chinese-sturgeon/02-scuted-body-and-barbels.webp', './images/species/chinese-sturgeon/04-estuary-juvenile-foraging.webp'],
    note: '两张都是 AI 生成示意，用来观察位置和姿势。图中的小动物和鱼不能替代野外标本，也不能证明发生过捕食。',
    questions: [
      { question: '嘴长在下方有什么用？', answer: '鱼贴近水底时，可以先用触须寻找食物，再把可伸出的嘴靠近水底吸取食物。' },
      { question: '中华鲟为什么需要河口能和长江、海相连？', answer: '从江里孵出的小鱼需要经过河口到海里，长成的鱼也需要从海里经过河口回江繁殖。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
