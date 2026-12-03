import type { SpeciesLearningProfile } from '../../types/species.js';

const sanbi = 'https://www.sanbi.org/animal-of-the-week/orycteropus-afer/';
const taxonomy = 'https://www.mammaldiversity.org/taxon/1000520/';
const diet = 'https://doi.org/10.1006/jare.2001.0854';
const activity = 'https://doi.org/10.1017/S0952836903004217';
const sharedBurrows = 'https://doi.org/10.1080/15627020.2011.11407509';
const redList = 'https://doi.org/10.2305/IUCN.UK.2015-2.RLTS.T41504A21286437.en';
const anatomy = './images/learning/aardvark/ears-and-tubular-snout.webp';
const body = './images/species/aardvark/02-full-body-diagnostic-profile.webp';
const dig = './images/species/aardvark/03-termite-mound-excavation.webp';
const tongue = './images/species/aardvark/04-sticky-tongue-termite-feeding.webp';
const young = './images/species/aardvark/05-mother-single-juvenile.webp';
const burrow = './images/species/aardvark/06-daytime-burrow-chamber-cutaway.webp';

export const learningProfile = {
  version: 1,
  introduction: '夜幕降临，土豚会低下头，嗅闻地面。它的鼻口向前伸得很长，头上还有一对显眼的长耳朵。',
  sections: [
    {
      key: 'identity', title: '认识它',
      paragraphs: ['土豚是撒哈拉以南非洲的一种哺乳动物。它的鼻尖有点儿像猪鼻，但在动物分类中，它属于管齿目，是这个目唯一还生活在地球上的物种。'],
      sources: [sanbi, taxonomy],
    },
    {
      key: 'body', title: '看看它的身体',
      paragraphs: ['从侧面看，土豚有长耳朵和向前伸出的长吻。它背部拱起，尾巴从根部到尖端逐渐变细。'],
      bodyParts: [
        { name: '长吻', explanation: '鼻子在长吻的前端，土豚靠嗅觉寻找蚂蚁和白蚁。' },
        { name: '强壮的前爪', explanation: '能刨开硬土找食物，也能把土挖开做洞穴。' },
      ],
      images: [anatomy],
      sources: [sanbi],
    },
    {
      key: 'habitat', title: '它的家在哪里',
      paragraphs: ['土豚生活在撒哈拉以南许多地区，从草地到有灌木或树的地方都可能遇到。它需要能找到猎物，也需要有可以挖出洞穴的土。'],
      images: [body],
      sources: [sanbi, redList],
    },
    {
      key: 'foraging', title: '它怎样找到和吃下食物',
      paragraphs: ['土豚主要吃蚂蚁和白蚁。闻到蚁巢后，它会用爪扒开小口，再让细长的舌头伸进缝隙，把虫带入口中。'],
      images: [dig, tongue],
      sources: [sanbi, diet],
    },
    {
      key: 'dailyLife', title: '它怎样生活',
      paragraphs: ['土豚通常独自活动，常在天黑之后出洞。白天，它多待在地下休息。研究者也记录到土豚在白天活动，出洞时间会随着季节或环境变化。'],
      images: [burrow],
      sources: [sanbi, activity, 'https://doi.org/10.3389/fphys.2020.00637'],
    },
    {
      key: 'growth', title: '幼兽怎样长大',
      paragraphs: ['母土豚通常生一只幼崽。小土豚早期住在洞中，靠母乳长大，过一段时间才跟着妈妈出洞，后来也会自己找蚂蚁和白蚁。'],
      images: [young],
      sources: [sanbi],
    },
    {
      key: 'ecology', title: '它和周围的生命有什么关系',
      paragraphs: ['土豚挖的洞也会被别的动物利用。研究者在南非的几个地点看到哺乳动物、鸟和爬行动物等进出土豚洞。洞里和地表冷热变化不同，有些动物可以进去避开地面的高温。'],
      sources: [sharedBurrows],
    },
    {
      key: 'survival', title: '它现在过得怎么样',
      paragraphs: ['世界自然保护联盟（IUCN）在 2014 年完成的全球评估中把土豚列为“无危”（LC），种群趋势还不清楚。不同地方的土豚可能受到捕猎或土地利用变化的影响。'],
      sources: [redList, sanbi],
    },
  ],
  observation: {
    images: [dig, tongue],
    prompt: '一张图画了土豚正在扒开蚁丘，另一张把嘴边放大。找找两张图里，前爪和细舌分别在哪里。',
    note: '这两张都是 AI 场景示意，用来对比挖土和伸舌两个动作。实际野外的蚁巢形状和开口位置有变化。',
    questions: [
      { question: '哪张图容易找到细舌？', answer: '第二张。舌头从长吻的末端伸出，朝着土上的缝。' },
      { question: '哪一处身体画出了刨土的动作？', answer: '第一张。前爪靠着蚁丘，脚边是被拨开的土。' },
    ],
  },
  illustrations: [
    {
      image: anatomy, title: '长耳朵和长吻',
      alt: 'AI 水彩示意中，一只土豚侧身走在沙地上，长耳朵竖起，鼻口向前伸，尾巴越到末端越细。',
      caption: '看土豚的头部，可以分辨两只竖起的长耳朵和鼻口向前伸出的长吻。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
