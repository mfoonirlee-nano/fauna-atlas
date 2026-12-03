import type { SpeciesLearningProfile } from '../../types/species.js';

const zoo = 'https://nationalzoo.si.edu/animals/komodo-dragon';
const taxonomy = 'https://reptile-database.reptarium.cz/Varanus/komodoensis';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2021-2.RLTS.T22884A123633058.en';
const thermalBehaviour = 'https://doi.org/10.1155/2010/921371';

const tongue = './images/learning/komodo-dragon/forked-tongue-sensing.webp';
const dryIsland = './images/species/komodo-dragon/03-island-habitat-mosaic.webp';
const deer = './images/species/komodo-dragon/04-timor-deer-ambush.webp';
const juvenile = './images/species/komodo-dragon/05-arboreal-juvenile.webp';
const nest = './images/species/komodo-dragon/06-mound-nest-guarding.webp';

export const learningProfile = {
  version: 1,
  introduction: '科莫多巨蜥伸出细长的叉舌，在空气中寻找气味线索。它生活在印度尼西亚的几座岛上，是现生最大的蜥蜴。',
  illustrations: [
    {
      image: tongue,
      title: '科莫多巨蜥怎样用叉舌接触气味',
      alt: 'AI 绘制的科莫多巨蜥头部近景。浅黄色长舌从嘴前伸出，前端分成两个细尖。',
      caption: '图中，两根舌尖伸到空气里收集气味分子。接下来，舌头会把收集到的分子带回口腔顶部，让感受器接收这些线索。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: [
        '科莫多巨蜥属于爬行动物。成体身体粗壮，皮肤覆盖着粗糙鳞片，身后拖着一条长尾。幼体更细小，身上的斑带也比较鲜明。',
      ],
      sources: [zoo, taxonomy],
    },
    {
      key: 'body',
      title: '看看它的身体',
      lead: '顺着伸出来的浅黄色舌头向前看，末端分成两个尖。两个舌尖接触空气的位置稍有不同。',
      paragraphs: [
        '舌头缩回嘴里时，会把气味分子带到口腔顶部的感受器。不同舌尖带回的线索有强有弱，能帮助巨蜥判断往哪个方向找。',
      ],
      bodyParts: [
        { name: '分叉舌', explanation: '伸出舌头接触空气，再把收集到的气味分子带回嘴里。' },
        { name: '有爪的脚', explanation: '它用脚支撑身体。幼蜥还能用爪抓住树皮往上爬。' },
      ],
      images: [tongue],
      sources: [zoo],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: [
        '野生科莫多巨蜥只生活在印度尼西亚小巽他群岛的少数岛屿，例如科莫多岛、林卡岛和弗洛勒斯岛。草坡、疏林和有遮阴的溪谷可以在同一座岛上相邻出现。',
      ],
      images: [dryIsland],
      sources: [zoo, assessment],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: [
        '成年科莫多巨蜥会循气味寻找死去动物的肉，也会埋伏在鹿等动物常走的路旁，等到猎物靠近再扑过去。幼蜥多找昆虫和小蜥蜴等小猎物。',
      ],
      images: [deer],
      sources: [zoo],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: [
        '气温和日照会影响它去哪里活动。研究人员曾记录野外个体利用太阳照到的地方和阴凉处调节体温。幼蜥能上树活动，长大的巨蜥更多在地面活动。',
      ],
      sources: [zoo, thermalBehaviour],
    },
    {
      key: 'growth',
      title: '小巨蜥怎样长大',
      paragraphs: [
        '雌蜥会把卵产在挖好的穴里，有时也利用冢雉造过的土丘巢。在孵化期间，雌蜥有时会守在巢边。',
        '幼蜥出壳后能独自找食物。它们常爬到树上，那里有适合它们吃的小动物，也能降低碰到会捕食幼蜥的成年同类的机会。',
      ],
      images: [nest, juvenile],
      sources: [zoo],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: [
        '鹿等动物是成年巨蜥的食物来源。岛上的鹿减少时，巨蜥也可能更难找到食物。它还吃动物遗体，和活猎物、腐肉都有关。',
      ],
      sources: [zoo, assessment],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: [
        '世界自然保护联盟（IUCN）在 2019 年评估、2021 年发布，将科莫多巨蜥列为濒危。野生种群只分布在少数岛上，栖息地缩小、猎物减少会给它们带来压力。',
        '保护人员需要同时留住巨蜥的林地和草坡、保护它们的猎物。随向导观察时，应保持距离，避免喂食或靠近。',
      ],
      sources: [assessment, zoo],
    },
  ],
  observation: {
    images: [deer, juvenile],
    prompt: '看看两幅图里巨蜥分别在什么高度，一只接近地面，另一只在什么地方？',
    note: '两幅图是 AI 生成的场景示意。第一幅画到鹿与巨蜥同处一个场景，画面中没有发生捕猎。',
    questions: [
      { question: '树枝图中的幼蜥靠什么抓住树枝？', answer: '它用脚上的爪抓住树枝。' },
      { question: '幼蜥待在树上可能有哪些好处？', answer: '树上能找到小猎物，也比较容易避开可能捕食幼蜥的成年巨蜥。' },
      { question: '巨蜥伸舌时怎样找食物的方向？', answer: '舌尖接触空气后把气味分子带回嘴里。两侧线索的强弱能帮助它辨别方向。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
