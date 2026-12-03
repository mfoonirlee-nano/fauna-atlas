import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const trust = 'https://www.keaconservation.co.nz/kea-information/kea-facts/';
const doc = 'https://www.doc.govt.nz/kea';
const field = {
  title: '新西兰鸟类在线图鉴：啄羊鹦鹉的翼下羽色、繁殖和食性',
  url: 'https://www.nzbirdsonline.org.nz/species/kea',
  kind: 'general',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;
const iucn = {
  title: 'IUCN：啄羊鹦鹉 2017 年 10 月 1 日全球评估',
  url: 'https://www.iucnredlist.org/species/22684831/119243358',
  kind: 'conservation',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;

export const learningSources = [field, iucn];

export const learningProfile = {
  version: 1,
  introduction: '啄羊鹦鹉收好翅膀时主要是橄榄绿。它一飞起来，翅膀下面就露出一片橙红色。',
  sections: [
    {
      key: 'identity',
      title: '认识啄羊鹦鹉',
      paragraphs: ['啄羊鹦鹉是新西兰一种大型鹦鹉。它有偏橄榄绿的羽毛和向下弯的深色上喙，飞行时露出的翼下羽毛又是另一种颜色。'],
      images: ['./images/species/kea/04-observation.webp'],
      sources: [trust, field.url, doc],
    },
    {
      key: 'body',
      title: '橙红色羽毛藏在翅下',
      paragraphs: ['站着时，折叠起来的两翼把橙红色翼下羽毛盖住了。它飞到空中，从下面看张开的翅，就能找见靠近身体和翅膀中央的那片颜色。'],
      bodyParts: [
        { name: '橄榄绿色的上面', explanation: '站立时最容易看见背部和叠起来的翼面。' },
        { name: '向下弯的喙', explanation: '能拨开或咬住一些植物，也会用来探索周围的物件。' },
      ],
      images: ['./images/learning/kea/olive-back-orange-underwing.webp'],
      sources: [field.url, trust],
    },
    {
      key: 'habitat',
      title: '在南岛的山林和岩坡落脚',
      paragraphs: ['啄羊鹦鹉在新西兰南岛生活，从高山的草坡、岩地到山地森林，部分地势较低的林地也能见到。'],
      images: ['./images/species/kea/06-observation.webp'],
      sources: [doc, field.url],
    },
    {
      key: 'foraging',
      title: '喙和脚配合着找食物',
      paragraphs: ['它能在地面翻找植物嫩部、种子、果实和昆虫，也会吃腐肉。用脚按住东西时，弯喙可以拨开外层，接着找里面能吃的部分。'],
      images: ['./images/species/kea/05-observation.webp'],
      sources: [field.url, trust, doc],
    },
    {
      key: 'dailyLife',
      title: '同伴会一起探索',
      paragraphs: ['啄羊鹦鹉有时成群，能用喙、脚探索地上的枝条、石块周围和别的物件。幼鸟和成鸟在一个地方时，可以看到它们走动、停歇和发出叫声。'],
      images: ['./images/species/kea/02-observation.webp'],
      sources: [doc, field.url, trust],
    },
    {
      key: 'growth',
      title: '雌鸟在地面的洞里孵卵',
      paragraphs: ['啄羊鹦鹉常在林线以下利用石缝、树根下的空隙等处筑巢。雌鸟孵卵期间，雄鸟可带回食物，后来小鸟在洞里长出羽毛。'],
      sources: [field.url, doc],
    },
    {
      key: 'ecology',
      title: '山林为它提供不同食物',
      paragraphs: ['高山草地、灌丛和林地能提供不同的植物食物以及藏在落叶和石下的小动物。季节和积雪变化时，它也会换地方觅食。'],
      sources: [field.url, doc, trust],
    },
    {
      key: 'survival',
      title: '让地面的鸟巢更安全',
      paragraphs: ['世界自然保护联盟（IUCN）2017 年的全球评估为濒危（EN），评估指出数量在下降。地面的鸟巢容易被外来捕食动物找到，保育人员会控制这些动物。'],
      sources: [iucn.url, doc, trust],
    },
  ],
  illustrations: [
    {
      image: './images/learning/kea/olive-back-orange-underwing.webp',
      title: '橄榄绿翼面和橙红翼下',
      alt: 'AI 教学示意。左边的啄羊鹦鹉立在岩石上，合拢的翼面以橄榄绿为主；右边的鸟展开双翼，露出橙红翼下和深色的长飞羽。',
      caption: '对照收拢和展开的翅，找橙红色的位置。翅尖外侧的羽毛仍是较深的颜色。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/kea/02-observation.webp', './images/species/kea/03-observation.webp'],
    prompt: '先找停着时能看到的橄榄绿，再看飞行图里哪块翅羽露出橙红色。也可以和鸮鹦鹉比较两种新西兰鹦鹉的喙和翅。',
    note: 'AI 生成情景示意。飞翔和停歇场景用来比较翼羽，单凭姿势不判断年龄。',
    questions: [
      { question: '站在枝旁的鸟为何更难看见橙红翅羽？', answer: '这片羽毛在翼的下面，翅合起来时多被盖住。' },
      { question: '飞行图里，只有靠近身体的橙红部分能看到吗？', answer: '也能看到更靠外的深色长飞羽。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
