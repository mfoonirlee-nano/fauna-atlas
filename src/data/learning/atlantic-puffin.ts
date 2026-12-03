import type { SpeciesLearningProfile } from '../../types/species.js';

const birdlife = 'https://www.birdlife.org/news/2022/04/06/seabird-of-the-month-atlantic-puffin-fratercula-arctica/';
const rspb = 'https://www.rspb.org.uk/birds-and-wildlife/puffin';
const account = 'https://animaldiversity.org/accounts/Fratercula_arctica/';

export const learningProfile = {
  version: 1,
  introduction: '繁殖季的大西洋海鹦有一张像彩色小三角的嘴。它在海岛上育雏，还会用短翼在水里追鱼。',
  sections: [
    {
      key: 'identity', title: '认识大西洋海鹦',
      paragraphs: ['大西洋海鹦是海雀科的鸟。它有黑背、白腹和带蹼的脚。繁殖季成鸟的喙从侧面看像个宽三角，上面有橙红色、浅黄色和偏灰的区域。'],
      images: ['./images/species/atlantic-puffin/02-observation.webp'],
      sources: [birdlife, rspb],
    },
    {
      key: 'body', title: '彩色的喙和会划水的翼',
      paragraphs: ['繁殖季的成鸟喙色和脚色较鲜艳，到了冬季往往会变暗。幼鸟的嘴也通常没有繁殖成鸟这样大而鲜艳。'],
      bodyParts: [
        { name: '扁厚的喙', explanation: '成鸟能用喙夹住好几条小鱼，把它们一起带回巢。' },
        { name: '短翼与蹼足', explanation: '海鹦能拍翅飞行，在水下也用翅膀推进，用带蹼的脚调整方向。' },
      ],
      images: ['./images/learning/atlantic-puffin/breeding-bill-and-webbed-feet.webp'],
      sources: [birdlife, rspb, account],
    },
    {
      key: 'habitat', title: '在海岛繁殖，在海上越冬',
      paragraphs: ['大西洋海鹦分布在北大西洋。繁殖时，它会回到海岛、草坡和崖壁周围。离开繁殖地后，许多个体会在开阔海面生活很长一段时间。'],
      images: ['./images/species/atlantic-puffin/04-observation.webp'],
      sources: [birdlife, rspb, account],
    },
    {
      key: 'foraging', title: '潜到水下追小鱼',
      paragraphs: ['海鹦从海面钻入水下，拍动双翼追鱼。它常吃小鱼，比如玉筋鱼，也会吃其他小型海洋动物。短翼在空中要快速拍动，在水里也能推着身体前进。'],
      sources: [birdlife, account],
    },
    {
      key: 'dailyLife', title: '海面休息，飞回岛上喂食',
      paragraphs: ['海鹦可以浮在海面上，也能从海上飞回岛。繁殖期的亲鸟要反复往返，在海里捕食，把小鱼送到巢洞。非繁殖季它们通常远离岛上的巢。'],
      images: ['./images/species/atlantic-puffin/05-observation.webp'],
      sources: [birdlife, rspb, account],
    },
    {
      key: 'growth', title: '雏鸟住在草坡的洞里',
      paragraphs: ['海鹦常在海岛泥土中挖巢洞，也会用岩缝。通常一窝只有一枚卵，由双亲轮流照看。幼鸟孵出后，亲鸟会送鱼进洞，等它长大到能够离开。'],
      images: ['./images/species/atlantic-puffin/06-observation.webp'],
      sources: [birdlife, rspb, account],
    },
    {
      key: 'ecology', title: '海里的小鱼和巢里的幼鸟',
      paragraphs: ['成鸟靠近岸或到更远的海域追小鱼，巢里的幼鸟也以亲鸟送来的鱼为食。小鱼出现的时间和数量变了，亲鸟能送回巢的食物也可能改变。'],
      sources: [birdlife, account],
    },
    {
      key: 'survival', title: '海里的食物和岛上的巢都要保护',
      paragraphs: ['BirdLife 在 2022 年发布的物种资料把全球 IUCN 等级列为易危（VU），欧洲范围的等级则为濒危（EN）。海洋变暖可能改变小鱼的供应，外来捕食动物也会影响海岛巢区。'],
      sources: [birdlife, rspb],
    },
  ],
  illustrations: [
    {
      image: './images/learning/atlantic-puffin/breeding-bill-and-webbed-feet.webp',
      title: '繁殖季的大喙和橙色脚',
      alt: 'AI 教学示意。左侧大西洋海鹦有黑背、白腹和橙色蹼足，右侧放大的侧脸可见橙红、浅黄和偏灰的喙色。',
      caption: '这幅图展示繁殖季的成鸟。找找喙的三个颜色区域和脚趾间的蹼，头部放大图不按比例。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/atlantic-puffin/03-observation.webp', './images/species/atlantic-puffin/05-observation.webp'],
    prompt: '先看喙的颜色，再到飞行图里找翅膀和蹼足。去看看大海雀的档案，比较两种海雀科鸟的喙。',
    note: '两张均为 AI 生成情景示意，喙色采用繁殖季成鸟的外观。',
    questions: [
      { question: '冬季的大西洋海鹦还有一样鲜艳的嘴吗？', answer: '喙到了冬季颜色往往变暗。插图采用的是繁殖季的成鸟外观。' },
      { question: '海鹦在水下主要用什么推进身体？', answer: '它用两只翅膀拍水前进，脚也能帮它调整方向。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
