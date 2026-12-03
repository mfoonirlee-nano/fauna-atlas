import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const museum = 'https://www.nhm.ac.uk/our-science/services/collections/palaeontology/fossil-birds.html';
const londonSpecimen = 'https://data.nhm.ac.uk/dataset/collection-specimens/resource/05ff2255-c38a-40c9-b657-4ccb55ab2feb/record/734808/1791363741884';
const fossilDatabase = 'https://paleobiodb.org/classic/checkTaxonInfo?taxon_no=55487';
const ctSpecimen = 'https://www2.geo.utexas.edu/specimens/Archaeopteryx_lithographica/';
const chicagoSpecimen = {
  title: '菲尔德博物馆：芝加哥始祖鸟化石',
  url: 'https://www.fieldmuseum.org/exhibition/halls-and-galleries/meet-the-chicago-archaeopteryx',
  kind: 'general',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;
const flightStudy = {
  title: 'Voeten 等：始祖鸟翼骨与空中运动的证据',
  url: 'https://www.nature.com/articles/s41467-018-03296-8',
  kind: 'ecology',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;
const growthStudy = {
  title: 'Erickson 等：始祖鸟长骨的组织与生长证据',
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2756958/',
  kind: 'ecology',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;

export const learningSources = [chicagoSpecimen, flightStudy, growthStudy];

export const learningProfile = {
  version: 1,
  introduction: '始祖鸟的化石把翅羽和尾羽的形状留在了石头里。它尾巴中间还有一长串骨头。',
  sections: [
    {
      key: 'identity', title: '认识始祖鸟',
      paragraphs: ['始祖鸟生活在晚侏罗世。它身上有羽毛、两只带羽毛的翼，也有小牙、带爪的手指和很长的骨尾。不同标本保留的身体部位不完全相同。'],
      images: ['./images/species/archaeopteryx-lithographica/02-observation.webp'],
      sources: [museum, ctSpecimen, chicagoSpecimen.url],
    },
    {
      key: 'body', title: '尾巴的骨头和羽毛怎样排列',
      paragraphs: ['许多小骨头一块接一块，组成尾巴中间的长骨轴。尾羽沿着两侧排开。化石里的骨骼和羽毛印痕能帮助研究者把这个形状画出来。'],
      bodyParts: [
        { name: '长骨尾', explanation: '尾羽沿长长的尾部分布。活着时羽毛长在尾部的软组织里。' },
        { name: '翼羽', explanation: '翅膀上排列着较长的羽毛，化石保留了其中一些羽毛的形状。' },
      ],
      images: ['./images/learning/archaeopteryx-lithographica/bony-tail-and-feather-rows.webp'],
      sources: [museum, ctSpecimen, chicagoSpecimen.url],
    },
    {
      key: 'habitat', title: '化石在哪里被发现',
      paragraphs: ['英国伦敦自然史博物馆收藏的一件标本来自现在德国巴伐利亚的石灰岩。石灰岩记录了古代岛屿和潟湖附近的沉积环境。那里是遗体留下化石的地方，动物活动的范围可以更大。'],
      images: ['./images/species/archaeopteryx-lithographica/05-observation.webp'],
      sources: [museum, londonSpecimen, fossilDatabase],
    },
    {
      key: 'foraging', title: '从小牙猜食物',
      paragraphs: ['化石颌骨上留有小牙，它们支持始祖鸟可能取食小型动物的解释。牙齿形状能提供线索，具体吃过哪些动物、怎样捕到它们，仍需其他证据。'],
      sources: [ctSpecimen, chicagoSpecimen.url],
    },
    {
      key: 'dailyLife', title: '翅膀能告诉我们它怎样飞吗',
      paragraphs: ['研究人员比较羽毛和翼骨，认为始祖鸟有用翅参与飞行的能力。站在哪儿起飞、怎样拍翅，以及一次能飞多远，化石还无法完整回答。'],
      images: ['./images/species/archaeopteryx-lithographica/06-observation.webp'],
      sources: [ctSpecimen, flightStudy.url, chicagoSpecimen.url],
    },
    {
      key: 'growth', title: '化石能留下成长线索吗',
      paragraphs: ['研究者用显微镜观察过始祖鸟属一个较年轻标本的长骨组织，尝试判断它长得有多快。骨头里能找到生长线索，孵化、离巢和亲鸟照顾的经过仍难还原。那些标本也可能属于始祖鸟属中不同的种。'],
      sources: [growthStudy.url, museum],
    },
    {
      key: 'ecology', title: '它生活在怎样的古代环境里',
      paragraphs: ['同一地区的石灰岩里还保留了许多其他古生物，其中有水中的动物和能在空中活动的古生物。把不同化石和岩层放在一起研究，可以了解当时的小岛与水域。发现两种化石的位置相近，还需要更多线索才能知道它们是否曾相遇。'],
      sources: [museum, fossilDatabase, chicagoSpecimen.url],
    },
    {
      key: 'survival', title: '始祖鸟在什么时候消失',
      paragraphs: ['始祖鸟已经灭绝，现有证据来自晚侏罗世的骨骼和羽毛印痕。岩石里发现的化石有大概年代，最后一个个体什么时候死亡，今天还没有确切记录。'],
      sources: [museum, londonSpecimen, fossilDatabase],
    },
  ],
  illustrations: [
    {
      image: './images/learning/archaeopteryx-lithographica/bony-tail-and-feather-rows.webp',
      title: '长骨尾和两侧的尾羽',
      alt: 'AI 科学复原示意。左侧始祖鸟展开一些翅羽，露出具两侧尾羽的长骨尾。右侧用简化线描展示一列尾椎和两侧羽毛的位置。',
      caption: '看右侧一节节排列的尾椎和两侧的尾羽。示意不按比例，尾椎和羽毛的绘制数量只用于解释排列。羽色来自复原选择。',
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
  observation: {
    images: ['./images/species/archaeopteryx-lithographica/02-observation.webp', './images/species/archaeopteryx-lithographica/06-observation.webp'],
    prompt: '在两幅图中找到翅膀和长尾，看看尾羽怎样排列。再看看家鸡侧面的图片，比较两种动物尾巴的轮廓。',
    note: '两幅为 AI 科学复原示意。化石中的骨骼和羽毛印痕是复原依据，姿势和颜色包含绘制选择。',
    questions: [
      { question: '始祖鸟尾巴中间有哪些结构？', answer: '中间有由一节节尾椎组成的长骨尾，尾羽沿长尾的两侧排列。' },
      { question: '看到复原图里的展开翅膀，能测量始祖鸟实际飞了多远吗？', answer: '这张图帮助我们辨认翅羽。要了解飞行能力，还需研究化石、进行测量并和其他动物比较。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
