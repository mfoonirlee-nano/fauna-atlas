import type { SpeciesLearningProfile } from '../../types/species.js';

const museum = 'https://australian.museum/learn/animals/mammals/bare-nosed-wombat/';
const museumJournal = 'https://museum-publications.australian.museum/media/dd/Uploads/Documents/38160/ANH_vXX_09_lowres.46cbf61.pdf';
const burrows = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11285166/';
const redList = 'https://doi.org/10.2305/IUCN.UK.2025-1.RLTS.T40556A258654868.en';
const features = './images/learning/common-wombat/bare-nose-and-digging-claws.webp';
const entrance = './images/species/common-wombat/03-observation.webp';
const digging = './images/species/common-wombat/04-observation.webp';
const grazing = './images/species/common-wombat/05-observation.webp';
const rest = './images/species/common-wombat/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: '袋熊有圆滚滚的身体，也有强壮的短腿。它能用前爪扒开土，挖出地下休息的地方。',
  sections: [
    {
      key: 'identity', title: '认识它',
      paragraphs: ['这种袋熊也叫裸鼻袋熊，因为鼻尖有一大片没有毛的皮肤。它是澳大利亚的有袋类动物，和生活在树上的考拉是亲戚。'],
      sources: [museum],
    },
    {
      key: 'body', title: '看看它的身体',
      paragraphs: ['袋熊的身体敦实，耳朵短而圆。脸颊有粗毛，宽阔的鼻尖上能看见裸露的深色皮肤。'],
      bodyParts: [
        { name: '裸露的鼻尖', explanation: '鼻子前端没有毛，可以用它与鼻尖覆有细毛的其他袋熊区分。' },
        { name: '粗壮的前爪', explanation: '爪子和短而有力的前腿一起移动，把土刨松、拨开。' },
      ],
      images: [features],
      sources: [museum],
    },
    {
      key: 'habitat', title: '它的家在哪里',
      paragraphs: ['袋熊生活在澳大利亚东南部，也生活在塔斯马尼亚。它常在林地和有草可以吃的地方活动，休息时会用自己挖出的地下洞穴。'],
      images: [entrance],
      sources: [museum],
    },
    {
      key: 'foraging', title: '它怎样找到和吃下食物',
      paragraphs: ['袋熊主要吃草、莎草和其他植物。它用门牙咬下硬一点的草茎，再嚼碎吞下。牙齿在磨损的同时还会继续生长。'],
      images: [grazing],
      sources: [museum],
    },
    {
      key: 'dailyLife', title: '它怎样生活',
      paragraphs: ['袋熊常在傍晚或夜晚出洞觅食，白天多在洞中休息，天气凉快时有时也会在白天出来。它能在一片活动范围内利用多个洞穴。'],
      images: [rest],
      sources: [museum],
    },
    {
      key: 'growth', title: '幼兽怎样长大',
      paragraphs: ['小袋熊出生后在妈妈的育儿袋里吃奶。袋口朝着身体后方，母兽刨土时，土比较不容易从前面落进袋里。幼崽长大一些，离开袋子后还会在妈妈身边活动。'],
      sources: [museum, museumJournal],
    },
    {
      key: 'ecology', title: '它和周围的生命有什么关系',
      paragraphs: ['袋熊挖的洞也会影响附近的小动物。研究者在澳大利亚东南部的林地架设相机，发现有些小型哺乳动物和鸟在带洞口的地点活动得更频繁，例如丛林鼠。'],
      sources: [burrows],
    },
    {
      key: 'survival', title: '它现在过得怎么样',
      paragraphs: ['世界自然保护联盟（IUCN）在 2024 年完成、2025 年发布的全球评估中，将袋熊列为“无危”（LC）。有些地方的袋熊仍会受道路车辆和皮肤病影响。'],
      sources: [redList, museum],
    },
  ],
  observation: {
    images: [entrance, digging],
    prompt: '在第一张找袋熊身旁的洞口，在第二张看看前爪边上露出来的松土。',
    note: '两张都是分别生成的 AI 场景示意。能看到的是洞口、脚爪和地表泥土，地下形状要另外观察。',
    questions: [
      { question: '哪张图能看见洞口里面的阴影？', answer: '第一张，袋熊身旁有一处比外面暗的开口。' },
      { question: '哪部分身体最靠近翻开的土？', answer: '前脚和爪，趴低的袋熊把前脚伸到了土的边缘。' },
    ],
  },
  illustrations: [
    {
      image: features, title: '裸露的鼻尖和前爪',
      alt: 'AI 水彩示意，一只袋熊面向左侧，宽鼻尖没有毛，近侧前爪伸向沙土。',
      caption: '裸鼻袋熊的鼻尖露出深色皮肤，短腿和强壮的前爪能帮它把土扒开。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
