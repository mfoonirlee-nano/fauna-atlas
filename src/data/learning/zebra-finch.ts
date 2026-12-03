import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const australia = 'https://birdlife.org.au/bird-profiles/zebra-finch/';
const handbook = 'https://hanzab.birdlife.org.au/hanzab-index/';
export const assessmentSource = {
  title: 'BirdLife DataZone：澳大利亚斑胸草雀全球评估与种界',
  url: 'https://datazone.birdlife.org/species/factsheet/australian-zebra-finch-taeniopygia-castanotis',
  kind: 'conservation',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;

export const learningProfile = {
  version: 1,
  introduction: '斑胸草雀是澳大利亚的小鸟，常结群到地上找草籽。雄鸟的橙色脸颊和胸前细条纹很醒目。',
  sections: [
    {
      key: 'identity', title: '认识斑胸草雀',
      paragraphs: ['这里介绍澳大利亚的斑胸草雀。野外常见的成鸟有橙红色的短喙，眼下有深色细纹。旧资料曾把澳大利亚和帝汶附近的草雀放在同一个物种里，现在的分类把它们区分开。'],
      images: ['./images/species/zebra-finch/02-observation.webp'],
      sources: [australia, assessmentSource.url, handbook],
    },
    {
      key: 'body', title: '橙色脸颊、斑纹和短粗的喙',
      paragraphs: ['雄性成鸟的脸颊通常有橙色斑，胸前有横纹和一条黑带，体侧还能看到白点。雌性成鸟通常呈灰褐色，脸和胸部的花纹较简单。'],
      bodyParts: [
        { name: '短粗的锥形喙', explanation: '能挑起小草籽，咬开或处理种子外壳。' },
        { name: '纤细的脚趾', explanation: '停在枝上时，它的脚趾可以弯曲抓住细枝。' },
      ],
      images: ['./images/learning/zebra-finch/cheek-and-chest-patterns.webp'],
      sources: [australia, assessmentSource.url],
    },
    {
      key: 'habitat', title: '开阔地里要找得到水',
      paragraphs: ['斑胸草雀原生于澳大利亚。它能生活在干燥开阔的草地或灌丛边，那里需要有让它找到草籽的地面，也要有可以饮水的地方。'],
      images: ['./images/species/zebra-finch/05-observation.webp'],
      sources: [australia, assessmentSource.url],
    },
    {
      key: 'foraging', title: '小嘴怎样捡草籽',
      paragraphs: ['斑胸草雀常落到地上，用短粗的嘴一粒粒拾起草籽，也会吃些小昆虫。它找到什么食物，会随当地草本植物和季节改变。'],
      images: ['./images/species/zebra-finch/03-observation.webp'],
      sources: [australia, assessmentSource.url],
    },
    {
      key: 'dailyLife', title: '成群到地面和水边',
      paragraphs: ['斑胸草雀经常和同伴一起在地面觅食，或成群来到水边喝水。小群可以一起飞到别处，也会停在灌丛的枝条上休息。'],
      sources: [australia, assessmentSource.url],
    },
    {
      key: 'growth', title: '从一根根干草搭成的巢',
      paragraphs: ['雄鸟会衔来干草等材料，亲鸟用这些材料在灌木或其他隐蔽处搭巢。小鸟从卵中孵出后，双亲会照顾和喂食。小鸟的外形和成鸟有区别，长大后才逐渐换上成鸟的羽色。'],
      images: ['./images/species/zebra-finch/06-observation.webp'],
      sources: [australia, assessmentSource.url],
    },
    {
      key: 'ecology', title: '下雨之后，草籽和水有什么变化',
      paragraphs: ['在干燥的地方，下雨会改变水源，也给草生长、结籽的机会。斑胸草雀能利用出现的草籽和饮水地点。下雨后的食物条件也会影响它何时繁殖。'],
      sources: [australia, assessmentSource.url],
    },
    {
      key: 'survival', title: '观察它时把巢旁留安静',
      paragraphs: ['采用澳大利亚斑胸草雀这一物种范围，世界自然保护联盟（IUCN）2024 年全球评估为无危（LC）。原生植被、水源和安全巢址仍是它在当地生活所需。看见它聚集时，可以保持距离。'],
      sources: [assessmentSource.url, australia],
    },
  ],
  illustrations: [
    {
      image: './images/learning/zebra-finch/cheek-and-chest-patterns.webp',
      title: '看两只成鸟的脸和胸部',
      alt: 'AI 教学示意。左边雄性斑胸草雀有橙色脸颊斑、胸部细纹与黑带，右边雌鸟脸和胸较素，两只都有短粗橙喙。',
      caption: '比较同一种野生斑胸草雀的成鸟。左边看雄鸟橙色脸颊和胸部横斑，右边看雌鸟较素的脸和胸。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/zebra-finch/04-observation.webp', './images/species/zebra-finch/03-observation.webp'],
    prompt: '在两只鸟并排的图里比较脸颊、胸和喙，再在地面的图里找它可能正在拾起的草籽。',
    note: '两张为 AI 生成情景示意，用来辨认成鸟羽色和在地面觅食的姿态。',
    questions: [
      { question: '哪一些颜色和花纹比较容易帮助你认出野外常见的成年雄鸟？', answer: '橙色脸颊、胸前的细横纹和黑带是常见特征。' },
      { question: '短粗的嘴和小小的草籽有什么关系？', answer: '短粗的嘴能夹起草籽，也能处理一些草籽的外壳。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
