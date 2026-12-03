import type { SpeciesLearningProfile } from '../../types/species.js';

const smithsonian = 'https://www.si.edu/spotlight/passenger-pigeon';
const martha = 'https://naturalhistory.si.edu/research/vertebrate-zoology/birds/collections-overview/martha-last-passenger-pigeon';
const museum = 'https://www.nhm.ac.uk/discover/passenger-pigeon-how-the-worlds-most-common-bird-went-extinct.html';
const globalAssessment = 'https://doi.org/10.2305/IUCN.UK.2016-3.RLTS.T22690733A93285636.en';

export const learningProfile = {
  version: 1,
  introduction: '旅鸽曾经成群飞过北美洲的森林。现在，人们只能从标本、画作和文字里认识它。',
  sections: [
    {
      key: 'identity', title: '认识旅鸽',
      paragraphs: ['旅鸽是已经灭绝的鸠鸽科鸟类。它身体修长，有尖翅和很长的尖尾。成年雄鸟常有蓝灰色的头背和红褐色的胸，成年雌鸟的胸和背多偏灰褐色。'],
      images: ['./images/species/passenger-pigeon/02-observation.webp'],
      sources: [smithsonian, museum],
    },
    {
      key: 'body', title: '从头看到长尾',
      paragraphs: ['旅鸽的两种成鸟羽色可以从博物馆保存的标本辨认。标本留下了尾羽形状和羽色的线索。年轻个体的外观也会与成鸟有区别。'],
      bodyParts: [
        { name: '长而尖的尾羽', explanation: '几根居中的尾羽向后伸出，形成修长的尖尾轮廓。' },
        { name: '长尖的翅膀', explanation: '和尖尾一起形成旅鸽修长的外形，适合持续飞行。' },
      ],
      images: ['./images/learning/passenger-pigeon/adult-plumage-and-pointed-tails.webp'],
      sources: [smithsonian, martha],
    },
    {
      key: 'habitat', title: '它以前住在哪些地方',
      paragraphs: ['旅鸽曾生活在北美洲东部，范围包括今天的美国和加拿大。它利用森林寻找食物，也在树上睡觉和筑巢。鸟群会随季节和食物的变化换地方。'],
      images: ['./images/species/passenger-pigeon/05-observation.webp'],
      sources: [smithsonian, museum],
    },
    {
      key: 'foraging', title: '跟着坚果和种子找食物',
      paragraphs: ['橡树的橡实和山毛榉的坚果都是旅鸽的食物。它会在林地上拾取种子和果实，也会吃一些昆虫。树林里的食物多少，会影响鸟群去哪里觅食。'],
      sources: [smithsonian, museum],
    },
    {
      key: 'dailyLife', title: '为什么常有人看到大群旅鸽',
      paragraphs: ['早期目击者看到过许多旅鸽一起飞行、在树林里过夜。历史记载和估计都说明它一度数量很大。数百年前没有完整的普查，具体数字要按估计来理解。'],
      sources: [smithsonian, museum],
    },
    {
      key: 'growth', title: '树枝上的小巢',
      paragraphs: ['繁殖时，许多旅鸽会在同一片树林里筑巢。它们用小树枝在树上搭起浅巢，一窝通常有一枚卵。亲鸟共同孵卵，也都会喂养幼鸽。'],
      sources: [smithsonian],
    },
    {
      key: 'ecology', title: '森林的种子和旅鸽',
      paragraphs: ['旅鸽成群取食树木落下的坚果，也会利用同一片森林过夜和筑巢。树林、水和食物缺一处，鸟群都要寻找合适的地方。'],
      sources: [smithsonian, museum],
    },
    {
      key: 'survival', title: '玛莎留下了怎样的记录',
      paragraphs: ['大量捕猎和森林减少给旅鸽带来压力。最后已知的圈养旅鸽叫玛莎（Martha），是一只雌鸟。她于 1914 年 9 月 1 日死在辛辛那提动物园。她的标本由史密森学会保存，野外鸟群消失的过程要看其他历史记录。', '档案采用 2016 年世界自然保护联盟（IUCN）的全球“已灭绝”（EX）评估。这个年份记录的是评估，玛莎的死亡日期来自动物园和博物馆的记录。'],
      images: ['./images/species/passenger-pigeon/04-observation.webp'],
      sources: [martha, museum, globalAssessment],
    },
  ],
  illustrations: [
    {
      image: './images/learning/passenger-pigeon/adult-plumage-and-pointed-tails.webp',
      title: '成鸟羽色和尖长尾羽',
      alt: 'AI 科学复原示意。左侧雄鸟头背蓝灰、胸部红褐，右侧雌鸟头背和胸部偏灰褐，两只都具有尖长的尾羽。',
      caption: '左侧是成雄鸟羽色示意，右侧是成雌鸟羽色示意。对照胸部颜色，再看两边尾羽如何收成尖形。插图参考馆藏资料，颜色可有个体差异。',
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
  observation: {
    images: ['./images/species/passenger-pigeon/02-observation.webp', './images/species/passenger-pigeon/06-observation.webp'],
    prompt: '找找旅鸽侧面向后伸出的尖尾。再翻到原鸽的档案，比一比两种鸽子站立时的尾羽轮廓。',
    note: '两张图均为 AI 科学复原示意，图库采用雄鸟外观。玛莎是雌鸟，她的标本可在馆藏资料中查看。',
    questions: [
      { question: '哪一个特征在这两张图里都容易看到？', answer: '尾羽很长，向后渐渐收成尖形。' },
      { question: '玛莎的记录能告诉我们野外最后一只旅鸽何时消失吗？', answer: '这份资料记录玛莎在动物园的死亡时间。要追查野外鸟群消失的过程，还需要其他历史记录。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
