import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const nz = 'https://www.nzbirdsonline.org.nz/species/little-penguin';
const doc = 'https://www.doc.govt.nz/korora';
const taxonomy = 'https://www.birdsnz.org.nz/society-publications/checklist/sphenisciformes-penguins/';
const birdlife = {
  title: 'BirdLife DataZone：广义小蓝企鹅的分类、分布和生活史',
  url: 'https://datazone.birdlife.org/species/factsheet/little-penguin-eudyptula-minor',
  kind: 'general',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;
const iucn = {
  title: 'IUCN：广义小蓝企鹅 2020 年 9 月 10 日全球评估（2021 年刊发修订）',
  url: 'https://www.iucnredlist.org/species/22697805/202126091',
  kind: 'conservation',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;

export const learningSources = [birdlife, iucn];

export const learningProfile = {
  version: 1,
  introduction: '小蓝企鹅的背像蓝灰色的海面，肚子却接近白色。它用短而扁的翅膀潜水，也会在天暗后走回岸上。',
  sections: [
    {
      key: 'identity',
      title: '认识小蓝企鹅',
      paragraphs: ['小蓝企鹅是体型最小的企鹅。成鸟的背、头顶和翅膀的外侧偏蓝灰，胸腹白色，粉灰色的脚趾之间有蹼。'],
      images: ['./images/species/little-blue-penguin/02-observation.webp'],
      sources: [nz, doc, birdlife.url],
    },
    {
      key: 'body',
      title: '换个角度看到背与肚子的不同颜色',
      paragraphs: ['从前面能看见大片白色胸腹。绕到背面时，看到的主要是蓝灰色羽毛。鳍状翅在岸上贴着身体，在水里则会张开划水。'],
      bodyParts: [
        { name: '鳍状翅', explanation: '从两侧划水，让它在海里前进。' },
        { name: '蹼足', explanation: '脚趾之间的蹼在水下有助于调整方向。' },
      ],
      images: ['./images/learning/little-blue-penguin/slate-blue-back-white-belly.webp'],
      sources: [nz, birdlife.url],
    },
    {
      key: 'habitat',
      title: '从温带海岸往返大海',
      paragraphs: ['广义小蓝企鹅生活在澳大利亚南部和新西兰周围的近岸海域。它在海里觅食，上岸用地洞、岩缝或植被遮盖的地方休息和筑巢。'],
      sources: [nz, doc, birdlife.url],
    },
    {
      key: 'foraging',
      title: '潜进海里追小鱼',
      paragraphs: ['小蓝企鹅潜下去追一些成群活动的小鱼，也会吃小型鱿鱼和甲壳动物。它一次次回到水面换气，再潜下去觅食。'],
      images: ['./images/species/little-blue-penguin/04-observation.webp'],
      sources: [nz, doc, birdlife.url],
    },
    {
      key: 'dailyLife',
      title: '天暗之后回到岸上',
      paragraphs: ['小蓝企鹅常在海里活动一天，到了昏暗时才从海边上岸。不同地方和时节的归岸规律会有差异。'],
      images: ['./images/species/little-blue-penguin/05-observation.webp'],
      sources: [nz, doc],
    },
    {
      key: 'growth',
      title: '地洞里的幼鸟等亲鸟回来',
      paragraphs: ['小蓝企鹅会利用地洞、岩缝等隐蔽位置做巢。双亲分担孵卵和照料；亲鸟外出在水里找食物，再返回巢边喂幼鸟。'],
      images: ['./images/species/little-blue-penguin/06-observation.webp'],
      sources: [nz, doc, birdlife.url],
    },
    {
      key: 'ecology',
      title: '海里的食物影响岸上的繁殖',
      paragraphs: ['小蓝企鹅育雏需要岸上的安全洞穴，也需要海里容易找到的小鱼。附近海水条件改变时，整片海域里的食物可能换了位置，亲鸟得改变寻找食物的路线。'],
      sources: [nz, birdlife.url],
    },
    {
      key: 'survival',
      title: '先看评估包括了哪些小蓝企鹅',
      paragraphs: ['世界自然保护联盟（IUCN）2020 年评估广义小蓝企鹅为无危（LC），2021 年刊发修订。这个评估把澳大利亚和新西兰的小蓝企鹅算作同一物种。另一些分类把澳大利亚和新西兰部分地区的种群另列为一个物种。新西兰的地区评估也有自己的范围。'],
      sources: [iucn.url, birdlife.url, taxonomy, doc],
    },
  ],
  illustrations: [
    {
      image: './images/learning/little-blue-penguin/slate-blue-back-white-belly.webp',
      title: '从正面和后侧观察小蓝企鹅',
      alt: 'AI 教学示意。左边的小蓝企鹅露出白色胸腹，右边的小蓝企鹅让人看到蓝灰色背部。两只均为成鸟。',
      caption: '比较同一种企鹅从两个方向看到的颜色，找找贴在身体旁的鳍状翅。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/little-blue-penguin/03-observation.webp', './images/species/little-blue-penguin/04-observation.webp'],
    prompt: '先找岸上小蓝企鹅的背和肚子，再找水下张开的鳍状翅。可以和王企鹅比较颈侧羽色与体形。',
    note: 'AI 生成情景示意。原图集用于观察外形与游泳姿势，颜色受光线和观察角度影响。',
    questions: [
      { question: '从前面和从后面看，最大的颜色区别是什么？', answer: '前面的胸腹偏白，背面主要是蓝灰色。' },
      { question: '它用身体哪一部分在海里划水？', answer: '主要用一对鳍状翅。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
