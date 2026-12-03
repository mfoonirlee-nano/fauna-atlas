import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const rspb = 'https://www.rspb.org.uk/birds-and-wildlife/hoopoe';
const bto = 'https://www.bto.org/learn/about-birds/birdfacts/hoopoe';
const life = 'https://www.oiseaux.net/en/oiseaux/eurasian.hoopoe.html';
const birdlife = {
  title: 'BirdLife DataZone：戴胜的全球评估与栖地',
  url: 'https://datazone.birdlife.org/species/factsheet/common-hoopoe-upupa-epops',
  kind: 'conservation',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;

const assessment = {
  title: 'IUCN：戴胜 2020 年 8 月 14 日全球评估',
  url: 'https://www.iucnredlist.org/species/22682655/181836360',
  kind: 'conservation',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;

export const learningSources = [birdlife, assessment];

export const learningProfile = {
  version: 1,
  introduction: '戴胜头上的橙褐色羽冠可以竖成一把扇子。它也可以收拢羽冠，沿短草地用长喙探找昆虫。',
  sections: [
    {
      key: 'identity',
      title: '认识戴胜',
      paragraphs: ['戴胜有棕粉色的头和胸、细长向下弯的喙，翅和尾有醒目的黑白色。头顶羽冠展开时，很容易看见每根冠羽末端的深色。'],
      images: ['./images/species/eurasian-hoopoe/02-observation.webp'],
      sources: [rspb, life],
    },
    {
      key: 'body',
      title: '同一顶羽冠可以打开或收起来',
      paragraphs: ['冠羽竖起像一把扇子，收拢后沿着后脑向后贴下。不论头顶是什么样子，细长弯喙和黑白翼纹都还在。'],
      bodyParts: [
        { name: '羽冠', explanation: '许多根末端有深色的羽毛长在头顶。' },
        { name: '细长弯喙', explanation: '喙能伸进软土、缝隙和稀疏的草丛找食物。' },
      ],
      images: ['./images/learning/eurasian-hoopoe/crest-raised-and-folded.webp'],
      sources: [rspb, life],
    },
    {
      key: 'habitat',
      title: '短草地附近也要有洞',
      paragraphs: ['戴胜在欧亚和非洲的许多开阔或半开阔区域生活。短草地、果园和疏林边缘让它能够在地面找吃的，树洞或其他洞穴可以筑巢。'],
      images: ['./images/species/eurasian-hoopoe/06-observation.webp'],
      sources: [rspb, life, birdlife.url],
    },
    {
      key: 'foraging',
      title: '长喙伸向虫子藏的地方',
      paragraphs: ['戴胜步行时会把喙探进软土，寻找昆虫和幼虫，也会拾取裸地上的小动物。松的泥土和短一些的草让地面更容易探找。'],
      images: ['./images/species/eurasian-hoopoe/03-observation.webp'],
      sources: [rspb, life],
    },
    {
      key: 'dailyLife',
      title: '飞过果园时露出黑白翅',
      paragraphs: ['戴胜飞起来时，圆些的翅膀打开，黑白条纹会比收翼时更明显。部分种群会随季节长距离迁移，也有种群一年中较少移动。'],
      images: ['./images/species/eurasian-hoopoe/04-observation.webp'],
      sources: [rspb, bto, life],
    },
    {
      key: 'growth',
      title: '亲鸟把带回的食物送进洞',
      paragraphs: ['亲鸟在树洞、石缝或墙洞等地方育雏。巢里有幼鸟时，能见到亲鸟衔着昆虫回到洞口。'],
      images: ['./images/species/eurasian-hoopoe/05-observation.webp'],
      sources: [life, rspb],
    },
    {
      key: 'ecology',
      title: '老树旁的地面和洞穴都重要',
      paragraphs: ['开阔地面让戴胜接近昆虫，老树或墙洞能提供藏身的巢位。只有洞口而附近没有适合觅食的地面时，亲鸟就需要到更远处找虫。'],
      sources: [life, rspb],
    },
    {
      key: 'survival',
      title: '留下短草、老树和昆虫',
      paragraphs: ['世界自然保护联盟（IUCN）2020 年全球评估为无危（LC），评估指出数量在下降。保留能让它找虫的短草地和安全的筑巢洞穴，有助于它在这些地点繁殖。'],
      sources: [assessment.url, birdlife.url, bto, life],
    },
  ],
  illustrations: [
    {
      image: './images/learning/eurasian-hoopoe/crest-raised-and-folded.webp',
      title: '冠羽展开与收拢',
      alt: 'AI 教学示意。左边戴胜竖起橙褐色、黑尖的扇形冠羽，右边戴胜把冠羽压向脑后。两只鸟都保留弯长喙和黑白翼纹。',
      caption: '沿着头顶找冠羽的黑尖。一个姿势张开，另一个姿势贴向后脑。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/eurasian-hoopoe/02-observation.webp', './images/species/eurasian-hoopoe/03-observation.webp'],
    prompt: '看看头顶张开与收拢有什么不同，再找两幅图都保留的长喙。也可以看看凤冠鸠，比较它们冠羽末端的形状。',
    note: 'AI 生成情景示意。羽冠和探土姿势是观察重点，图中没有显示地下的小虫。',
    questions: [
      { question: '两张图头顶看起来不一样，哪一处形状仍然相同？', answer: '两幅图都能看到细长、略向下弯的喙。' },
      { question: '把喙伸到软土里，它可能找到什么？', answer: '昆虫和幼虫等小动物。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
