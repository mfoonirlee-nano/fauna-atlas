import type { SpeciesLearningProfile } from '../../types/species.js';

const museum = 'https://www.nhm.ac.uk/discover/worlds-collide-great-auk.html';
const speciesAccount = 'https://animaldiversity.org/accounts/Pinguinus_impennis/';
const classification = 'https://www.gbif.org/species/5229273';
const redList = 'https://doi.org/10.2305/IUCN.UK.2016-3.RLTS.T22694856A93472944.en';

export const learningProfile = {
  version: 1,
  introduction: '大海雀是已经灭绝的北大西洋海鸟。它站起来有点像企鹅，入水后也会用短翅游动。',
  sections: [
    {
      key: 'identity',
      title: '认识大海雀',
      paragraphs: [
        '大海雀是一种不会飞的海雀科鸟类。它有黑背、白腹和粗大的喙，繁殖季的成鸟眼前还有一块醒目的白斑。企鹅也能用翅膀游泳，不过企鹅属于企鹅目，大海雀属于鸻形目。',
      ],
      images: ['./images/species/great-auk/02-observation.webp'],
      sources: [museum, speciesAccount, classification],
    },
    {
      key: 'body',
      title: '看看短翅和有沟纹的喙',
      paragraphs: [
        '保存在博物馆的标本给我们留下了喙形、羽色和翅膀大小的线索。大海雀的头部羽色会随季节变化，这幅图画的是繁殖羽。',
      ],
      bodyParts: [
        { name: '短翅', explanation: '翅膀短小，能在水下划动并推动身体。' },
        { name: '有沟纹的粗喙', explanation: '侧面能看到深色大喙上有几道沟纹，眼前白斑在喙的后方。' },
        { name: '蹼足', explanation: '脚趾间有皮膜。脚在身体后下方，站在岸上时身体常显得直立。' },
      ],
      images: ['./images/learning/great-auk/bill-and-wing.webp'],
      sources: [museum, speciesAccount],
    },
    {
      key: 'habitat',
      title: '大海和岩岛都是它的家',
      paragraphs: [
        '大海雀曾生活在北大西洋。历史资料记录了纽芬兰、冰岛等地附近的繁殖岛。它在海里活动，也会从能走上去的海岸登上岩岛繁殖。',
      ],
      images: ['./images/species/great-auk/05-observation.webp'],
      sources: [museum, speciesAccount],
    },
    {
      key: 'foraging',
      title: '用短翅潜水捉鱼',
      paragraphs: [
        '大海雀入水后靠短翅推动身体，在水里追捕鱼类。学者用历史记录和遗存了解它可能吃过哪些鱼。潜到多深、游得多快，留下的证据很有限。',
      ],
      sources: [museum, speciesAccount],
    },
    {
      key: 'dailyLife',
      title: '什么时候上岸',
      paragraphs: [
        '大海雀很可能在非繁殖期把大部分时间花在海上。到了繁殖季，多只大海雀会聚在离岸的岩岛上。历史记录描述了它们在岸上移动的样子，海上一整天的活动则很难还原。',
      ],
      images: ['./images/species/great-auk/06-observation.webp'],
      sources: [museum, speciesAccount],
    },
    {
      key: 'growth',
      title: '从一枚蛋开始',
      paragraphs: [
        '大海雀在岛上的地面繁殖，一窝通常只有一枚蛋。馆藏鸟蛋和早期记录为繁殖留下了线索。幼鸟怎样离开繁殖岛、亲鸟在海上照顾它多久，资料还不够完整。',
      ],
      sources: [museum, speciesAccount],
    },
    {
      key: 'ecology',
      title: '海鱼和繁殖岛都很重要',
      paragraphs: [
        '海里的鱼为大海雀提供食物，能从海上走过去的岩岛提供繁殖地点。它的生活与这两处环境都有关。记录还很难说明它和同岛其他海鸟如何分享食物。',
      ],
      sources: [museum, speciesAccount],
    },
    {
      key: 'survival',
      title: '大海雀怎样消失',
      paragraphs: [
        '人们为取得羽毛、肉和油脂捕杀大海雀，也有人为收藏拿走鸟蛋或捕捉成鸟。1844 年，最后一对有记录的繁殖鸟在冰岛附近被捕杀。伦敦自然史博物馆还记载了 1852 年的一次目击。',
        '大海雀在 19 世纪灭绝，最后一只死亡的日期仍不清楚。档案采用 2016 年世界自然保护联盟（IUCN）全球评估的“已灭绝”（EX）等级，历史日期来自人们留下的记录。',
      ],
      sources: [museum, speciesAccount, redList],
    },
  ],
  illustrations: [
    {
      image: './images/learning/great-auk/bill-and-wing.webp',
      title: '眼前白斑、有沟纹的喙和短翅',
      alt: 'AI 科学复原示意。左侧大海雀黑背白腹，贴身的翅膀短小，右侧头部放大图突出眼前白斑和粗喙上的沟纹。',
      caption: '左图可以观察短翅，右图放大了繁殖季成鸟眼前的白斑和喙上的沟纹。放大图不按比例。',
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
  observation: {
    images: ['./images/species/great-auk/02-observation.webp', './images/species/great-auk/04-observation.webp'],
    prompt: '在两张图上找找眼前白斑、短翅和蹼足。再看看帝企鹅的档案，比较两种鸟的嘴和翅膀。',
    note: '两张图都是 AI 生成的科学复原示意。底座上的大海雀是画出的模型，馆藏标本和鸟蛋可在资料链接中查阅。',
    questions: [
      { question: '大海雀的短翅能帮助它怎样移动？', answer: '它会在水下划动短翅，让身体向前游。' },
      { question: '1844 年的记录和 1852 年的记录，各告诉了我们什么？', answer: '1844 年记下最后一对有记录的繁殖鸟遭捕杀，1852 年则留下了更晚的目击记录。最后一只死亡的日期仍未知。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
