import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const china = 'https://amphibiachina.org/species/306';
const taxonomy = 'https://amphibiansoftheworld.amnh.org/Amphibia/Anura/Hylidae/Hyla/Hyla-chinensis';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2004.RLTS.T55445A11312541.en';

const diagram = './images/learning/chinese-tree-frog/round-toe-pads-on-a-stem.webp';
const pads = './images/species/chinese-tree-frog/02-observation.webp';
const stem = './images/species/chinese-tree-frog/04-observation.webp';
const dusk = './images/species/chinese-tree-frog/05-observation.webp';
const pond = './images/species/chinese-tree-frog/06-observation.webp';

export const learningSources = [
  { title: 'IUCN Red List — Hyla chinensis', url: assessment, kind: 'conservation', accessedAt: '2026-12-03' },
] as const satisfies readonly SpeciesSource[];

export const learningProfile = {
  version: 1,
  introduction: '中国雨蛙能攀住池塘边的细茎。看看它圆圆的趾尖，那些小圆垫能帮助它贴住植物。',
  illustrations: [
    {
      image: diagram,
      title: '贴住细茎的圆趾垫',
      alt: 'AI 绘制的画面中的中国雨蛙停在一根细植物茎上，浅绿色脚趾末端变宽呈圆垫，贴在茎的表面。',
      caption: '每个趾尖的小圆垫都比趾中间宽。它贴住细茎时，可以从侧面找到几枚圆趾垫。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['中国雨蛙是一种小型两栖动物。它背部常是绿色，侧面和肚皮较浅，眼睛附近能找到细细的深棕线。'],
      sources: [china, taxonomy],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: ['它的指尖和趾尖末端有圆垫。攀上叶子和细茎的时候，圆垫能帮它贴住植物。'],
      bodyParts: [
        { name: '趾垫', explanation: '在每根趾的末端变宽，贴住植物时能帮助它稳住。' },
        { name: '后腿', explanation: '停住时会折在身体旁，伸出去时可以帮它跳离原来的位置。' },
      ],
      images: [diagram],
      sources: [china],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['中国雨蛙常在湿润的低山和水域附近活动。在中国东部、南部的部分地区以及台湾，能在灌丛、芦苇和池塘边找到它。'],
      images: [pond],
      sources: [china, taxonomy],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['中国雨蛙会吃蝽、甲虫和蚂蚁等小动物。池塘边和潮湿草丛里的叶面，是它经常活动的地方。'],
      sources: [china],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['白天，中国雨蛙可以藏在灌丛、草叶或石缝里。天黑后雄蛙常停在叶片上鸣叫，有时朝向下方的水面。'],
      images: [dusk],
      sources: [china],
    },
    {
      key: 'growth',
      title: '中国雨蛙怎样长大',
      paragraphs: ['中国雨蛙把卵产在水边或水中能附着的地方，例如水草和池边石块。蝌蚪在水里发育，后来长腿、失去尾巴，变成小雨蛙。'],
      sources: [china],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['小雨蛙要在水里度过蝌蚪阶段，成蛙会利用水边的植物藏身和鸣叫。能攀住的细茎和能够发育的水域，都是它用得上的环境。'],
      images: [stem],
      sources: [china],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['世界自然保护联盟在 2004 年公布的全球评估里，把中国雨蛙列为无危。红色名录标记了这份较早的评估需要更新。'],
      sources: [assessment],
    },
  ],
  observation: {
    images: [pads, stem],
    prompt: '在两幅图里找到脚趾的末端，比较贴在叶面与抱住细茎时圆垫的位置。',
    note: '两幅都是 AI 生成的场景示意，帮助观察趾端和植物怎样接触。细节大小和姿势仅供示意。',
    questions: [
      { question: '第一幅图，趾尖比趾的中间宽还是窄？', answer: '趾尖较宽，变成一个小圆垫。' },
      { question: '第二幅图的蛙用什么部位贴着细茎？', answer: '它的脚趾和趾垫。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
