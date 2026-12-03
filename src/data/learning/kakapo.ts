import type { SpeciesLearningProfile } from '../../types/species.js';

const nzBirds = 'https://www.nzbirdsonline.org.nz/species/kakapo';
const doc = 'https://www.doc.govt.nz/kakapo';
const behaviour = 'https://www.doc.govt.nz/nature/native-animals/birds/birds-a-z/kakapo/behaviour/';
const habitat = 'https://www.doc.govt.nz/nature/native-animals/birds/birds-a-z/kakapo/habitat-and-islands/';
const ecology = 'https://www.birdsnz.org.nz/publications/diet-of-kakapo-in-breeding-and-non-breeding-years-on-codfish-island-whenua-hou-and-stewart-island/';
const recovery = 'https://www.doc.govt.nz/our-work/kakapo-recovery/what-we-do/current-conservation/';
const datedCount = 'https://www.doc.govt.nz/news/media-releases/2026-media-releases/fast-dna-sex-test-game-changer-for-conservation/';
const globalAssessment = 'https://doi.org/10.2305/IUCN.UK.2018-2.RLTS.T22685245A129751169.en';

export const learningProfile = {
  version: 1,
  introduction: '鸮鹦鹉有一张像猫头鹰的圆脸。它是一种夜里活动、不会飞的鹦鹉，会走过林地，也会攀上树。',
  sections: [
    {
      key: 'identity', title: '认识鸮鹦鹉',
      paragraphs: ['鸮鹦鹉是新西兰的大型鹦鹉，羽毛呈苔绿色，带有较深的斑纹。浅色弯喙藏在柔软的面部羽毛之间，眼睛周围的羽毛排成近圆形。'],
      images: ['./images/species/kakapo/02-full-body-diagnostic-profile.webp'],
      sources: [nzBirds, doc],
    },
    {
      key: 'body', title: '像猫头鹰的脸，鹦鹉的弯喙',
      paragraphs: ['脸上围成一圈的羽毛叫面盘。对照全身图和头部放大图，眼睛、面盘和钩形的喙都可以用来辨认鸮鹦鹉。'],
      bodyParts: [
        { name: '结实的腿和脚', explanation: '鸮鹦鹉用脚走路、攀树，也能把植物抓在脚里。' },
        { name: '短圆的翅膀', explanation: '它的翅膀无法让身体持续飞起来，从高处下来时能帮助保持平衡。' },
        { name: '弯喙', explanation: '能夹住植物并处理坚韧的叶片。' },
      ],
      images: ['./images/learning/kakapo/facial-disc-and-hooked-bill.webp'],
      sources: [nzBirds, doc, behaviour],
    },
    {
      key: 'habitat', title: '它在新西兰的哪里生活',
      paragraphs: ['鸮鹦鹉过去在新西兰许多地方生活。现在，已知个体生活在受到管理的岛屿和有围栏的保护地，人们尽力阻止猫、鼠等外来动物进入。森林地面有路线可走，树上也有它能吃的植物。'],
      sources: [doc, habitat],
    },
    {
      key: 'foraging', title: '在林地和树上找植物',
      paragraphs: ['鸮鹦鹉吃果实、种子和叶等植物部位。它会爬上树取食，也会用嘴嚼压叶片，吃掉有汁液的部分，留下纤维团。不同季节和地方，能找到的食物各有不同。'],
      images: ['./images/species/kakapo/04-rimu-fruit-tree-foraging.webp'],
      sources: [nzBirds, behaviour, ecology],
    },
    {
      key: 'dailyLife', title: '夜里找食，繁殖季还有低沉的叫声',
      paragraphs: ['鸮鹦鹉多在夜里活动，白天常在隐蔽处休息。到了繁殖季，雄鸟会走到浅浅的碗形凹处，发出低沉的叫声，附近的雌鸟能听见。'],
      images: ['./images/species/kakapo/03-male-track-and-bowl-booming.webp'],
      sources: [nzBirds, behaviour],
    },
    {
      key: 'growth', title: '妈妈在隐蔽的巢里育幼',
      paragraphs: ['雌鸟会在天然洞穴等隐蔽地点产卵，独自孵卵和喂养幼鸟。母鸟夜里有时须离开巢去找食物。幼鸟离巢后还要逐渐练会自己找食。'],
      images: ['./images/species/kakapo/05-female-ground-cavity-two-eggs.webp'],
      sources: [nzBirds, behaviour],
    },
    {
      key: 'ecology', title: '果实丰年和育幼有关',
      paragraphs: ['新西兰南部一些保护地有一种叫陆均松的树。它有些年份会结出许多果实。在这些地点，陆均松结果丰的年份，鸮鹦鹉更常繁殖。树的结果变化也关系到亲鸟能为幼鸟找到多少食物。'],
      sources: [behaviour, habitat, ecology],
    },
    {
      key: 'survival', title: '保育让鸮鹦鹉有了安全的家',
      paragraphs: ['档案采用 2018 年世界自然保护联盟（IUCN）的全球评估，等级是极危（CR）。新西兰保育部门在 2026 年 4 月报告了 235 只在世鸮鹦鹉，统计包括各年龄。这个数会随繁殖和死亡变化，也与旧评估里的成熟个体数口径不同。', '保育人员管理栖息地、监测鸟和巢，减少外来捕食动物带来的风险。'],
      images: ['./images/species/kakapo/06-radio-telemetry-island-monitoring.webp'],
      sources: [globalAssessment, datedCount, recovery, doc],
    },
  ],
  illustrations: [
    {
      image: './images/learning/kakapo/facial-disc-and-hooked-bill.webp',
      title: '圆圆的面盘和弯喙',
      alt: 'AI 教学示意。左侧鸮鹦鹉有苔绿斑羽、短翼和结实的腿。右侧头部放大图显示面盘的细羽和浅色钩形喙。',
      caption: '看全身的苔绿色斑羽和折起的短翅，再找找圆形面盘中间的弯喙。头部放大图不按比例。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/kakapo/02-full-body-diagnostic-profile.webp', './images/species/kakapo/04-rimu-fruit-tree-foraging.webp'],
    prompt: '找找两张图里的弯喙和绿色斑羽。它一张站在地上，一张停在什么地方？再看看啄羊鹦鹉的档案，比较两种新西兰鹦鹉的脸和翅膀。',
    note: '两张都是 AI 生成情景示意，用来对照外形和活动环境。',
    questions: [
      { question: '鸮鹦鹉不会飞，又怎样到树枝上？', answer: '它可以用结实的脚抓牢树干和树枝，一步一步爬上去。' },
      { question: '为什么保育报告的 235 只不能直接和旧评估的成熟个体数相减？', answer: '报告把幼鸟和成鸟都计入，成熟个体数只计算已达到繁殖年龄的鸟。两次统计的时间也不一样。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
