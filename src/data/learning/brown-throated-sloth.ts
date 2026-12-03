import type { SpeciesLearningProfile } from '../../types/species.js';

const specialistGroup = 'https://xenarthrans.org/species/sloths/brown-throated-three-toed-sloth/';
const anatomy = 'https://doi.org/10.1111/joa.13626';
const speciesAccount = 'https://doi.org/10.1644/850.1';
const activity = 'https://doi.org/10.7717/peerj.15430';
const algae = 'https://doi.org/10.1186/1471-2148-10-86';
const redList = 'https://doi.org/10.2305/IUCN.UK.2022-2.RLTS.T3038A210442893.en';
const grip = './images/learning/brown-throated-sloth/three-claw-branch-grip.webp';
const clawsPhoto = './images/species/brown-throated-sloth/02-three-clawed-anatomy.webp';
const forest = './images/species/brown-throated-sloth/03-lowland-forest-habitat.webp';
const leaves = './images/species/brown-throated-sloth/04-selective-leaf-feeding.webp';
const infant = './images/species/brown-throated-sloth/05-mother-and-infant.webp';

export const learningProfile = {
  version: 1,
  introduction: '褐喉树懒的每只脚上有三枚长弯爪，像三个钩子，能让它抓住树枝。',
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: [
        '褐喉树懒是三趾树懒的一种。它有圆圆的头、灰褐色的粗毛，眼睛旁有深色的条纹，喉部带褐色。再看看它长长的前肢，前肢比后肢长。',
      ],
      sources: [specialistGroup, speciesAccount],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [
        '褐喉树懒可以待在树枝下方，身体悬在空中。肢体的肌肉帮助它弯曲四肢、保持姿势，长弯爪则沿着枝条的外侧钩过去。',
      ],
      bodyParts: [
        { name: '三枚弯爪', explanation: '每只脚有三枚长弯爪。爪尖能越过树枝边缘，让它握住枝条。' },
        { name: '细长的前肢', explanation: '可以伸向别的枝条，让它在树冠里缓慢移动。' },
      ],
      images: [grip],
      sources: [speciesAccount, anatomy],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: [
        '从中美洲到南美洲，褐喉树懒生活在多种森林里，包括湿润的低地雨林。相连的树冠让它可以靠枝条往来，找树叶吃、在枝头休息。一些保留高大树木的地方也能给它提供这些条件。',
      ],
      images: [forest],
      sources: [specialistGroup, redList],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: [
        '褐喉树懒主要吃树叶，常挑较嫩的叶子。它抓着树枝，够到身边的叶子再咬下来。它能吃多种植物，喜欢哪些树，在不同林地和不同个体之间可以有差别。',
      ],
      images: [leaves],
      sources: [specialistGroup, redList],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: [
        '褐喉树懒常独自在树上休息。活动时，它能用弯爪抓住枝条，从一根枝条挪到另一根。野外记录显示，有些个体白天活动较多，有些夜间更活跃，同一只在不同日子也会有变化。',
      ],
      sources: [specialistGroup, anatomy, activity],
    },
    {
      key: 'growth',
      title: '幼仔怎样长大',
      paragraphs: [
        '母树懒通常一次生一只幼仔。起初，幼仔会抓着妈妈腹部的毛，靠母亲喂养，并跟着母亲在树上活动。小树懒长大后，才开始独自在枝条间移动。',
      ],
      images: [infant],
      sources: [specialistGroup, redList],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: [
        '研究者从褐喉树懒的粗毛里发现了绿藻。这些细小生物能长在毛上，有时让毛看起来带点绿。绿色是否真的能让树懒更难被天敌看见，还缺少可以直接回答这个问题的观察。',
      ],
      sources: [algae],
    },
    {
      key: 'survival',
      title: '它现在过得怎么样',
      paragraphs: [
        '世界自然保护联盟（IUCN）在 2022 年把褐喉树懒评为“无危”（LC），当时同时记录了种群下降的趋势。虽然它的分布范围大，森林被砍掉或被道路隔开时，当地的树懒仍会失去食物树和移动的通道。',
        '保护林地、连接相隔的树冠，可以帮助树懒在不同树之间活动。遇到野生树懒，可以在远处观察，让它留在自己的枝头。',
      ],
      sources: [redList, specialistGroup],
    },
  ],
  observation: {
    images: [clawsPhoto, leaves],
    prompt: '在靠近镜头的那只脚上找三枚长弯爪，再看取食图中树懒身体和树枝的位置。它的哪一只脚最容易看清？',
    note: '这些是 AI 生成的场景图。沿着看得清楚的一只脚观察，其余爪有的被枝条和身体遮住。',
    questions: [
      { question: '弯爪怎样帮助褐喉树懒在枝条下活动？', answer: '弯爪像钩子一样绕住枝条。它用这些爪和四肢的力量保持悬垂，也能抓向下一根枝条。' },
      { question: '看到毛发有些发绿，可以确定树懒更不容易被天敌发现吗？', answer: '目前能确认有绿藻长在毛上，并使毛带点绿色。还需要研究这种颜色是否真的让天敌更难发现树懒。' },
    ],
  },
  illustrations: [
    {
      image: grip,
      title: '三枚弯爪钩住树枝',
      alt: 'AI 水彩示意中，褐喉树懒悬在树枝下，近侧前脚的三枚浅色弯爪沿树枝外缘钩住枝条。',
      caption: '褐喉树懒的弯爪像钩子。图中可以看清靠近视点的三枚爪，其他爪有些被树枝遮住。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
