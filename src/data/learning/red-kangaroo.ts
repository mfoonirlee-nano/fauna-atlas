import type { SpeciesLearningProfile } from '../../types/species.js';

const museum = 'https://australian.museum/learn/animals/mammals/red-kangaroo/';
const tailStudy = 'https://doi.org/10.1098/rsbl.2014.0381';
const shade = 'https://doi.org/10.1080/23328940.2016.1163452';
const rainfall = 'https://doi.org/10.1111/j.1365-2656.2009.01601.x';
const redList = 'https://doi.org/10.2305/IUCN.UK.2016-2.RLTS.T40567A21953534.en';
const hindLegs = './images/learning/red-kangaroo/hind-legs-and-tail.webp';
const feeding = './images/species/red-kangaroo/02-rainfall-grazing.webp';
const grassland = './images/species/red-kangaroo/03-inland-rangeland-habitat.webp';
const hop = './images/species/red-kangaroo/04-airborne-hopping.webp';
const pouch = './images/species/red-kangaroo/05-female-and-pouch-joey.webp';

export const learningProfile = {
  version: 1,
  introduction: '红袋鼠用两条强壮的后腿跳着前进。慢慢走时，它还能把粗长的尾巴撑在地上，借尾巴的力往前移动。',
  sections: [
    {
      key: 'identity', title: '认识它',
      paragraphs: ['红袋鼠是澳大利亚的一种有袋哺乳动物。成年雄性的毛经常偏红棕色，雌性则常偏蓝灰色。两者都有细长的耳朵、较短的前肢、强壮的后腿和长尾。'],
      sources: [museum, tailStudy],
    },
    {
      key: 'body', title: '看看它的身体',
      paragraphs: ['向前跳时，红袋鼠的两条后腿一起蹬地。改成慢步移动时，它会先让前脚着地，再用尾巴撑地，把两只后脚移向前。'],
      bodyParts: [
        { name: '强壮的后腿', explanation: '蹬地时提供向前跳的力量，落地时弯曲。' },
        { name: '粗长的尾巴', explanation: '跳跃时帮助保持平衡，慢步时也能撑地并把身体往前推。' },
      ],
      images: [hindLegs],
      sources: [museum, tailStudy],
    },
    {
      key: 'habitat', title: '它的家在哪里',
      paragraphs: ['红袋鼠生活在澳大利亚大陆干旱或半干旱的地方。它常出现在开阔的草地、灌丛间或树木稀疏的平原，有些地方很久才下一场雨。'],
      images: [grassland],
      sources: [museum, redList],
    },
    {
      key: 'foraging', title: '它怎样找到和吃下食物',
      paragraphs: ['草是红袋鼠的主要食物，它也会吃一些草本植物和灌木叶。取食时它缓慢移动，低头用嘴咬取植物。草叶里的水分也是它能得到的水的一部分。'],
      images: [feeding],
      sources: [museum, tailStudy],
    },
    {
      key: 'dailyLife', title: '它怎样生活',
      paragraphs: ['红袋鼠在天气较凉的时候能到开阔地活动。日照很强、天气炎热时，它会利用树和灌木下的阴凉处。什么时候出来吃草，也会随天气和当地有没有阴凉处改变。'],
      sources: [shade, museum],
    },
    {
      key: 'growth', title: '幼袋鼠怎样长大',
      paragraphs: ['小袋鼠出生时很小，会爬进母亲腹部的育儿袋，在里面喝奶、继续长大。长到可以把头伸出口袋时，它会开始短暂出袋，有时遇到惊扰又跳回去。后来它离开育儿袋，仍会有一段时间找母亲吃奶。'],
      images: [pouch],
      sources: [museum],
    },
    {
      key: 'ecology', title: '它和周围的生命有什么关系',
      paragraphs: ['红袋鼠的食物和降雨有关系。雨后，一些草和其他植物会长出新叶。持续干旱时，可吃的草变少，红袋鼠的存活和繁殖也可能受影响。'],
      sources: [museum, rainfall],
    },
    {
      key: 'survival', title: '它现在过得怎么样',
      paragraphs: ['世界自然保护联盟（IUCN）在 2015 年完成、2016 年发布的全球评估中，将红袋鼠列为“无危”（LC）。这个等级覆盖整个物种。不同年份的雨水和草量不一样，一些地区仍需要监测红袋鼠数量的变化。'],
      sources: [redList, rainfall],
    },
  ],
  observation: {
    images: [hop, feeding],
    prompt: '比较跳起来的红袋鼠和低头吃草的红袋鼠。你能指出两张图里尾巴的位置，以及哪些脚正贴着地吗？',
    note: '两张图都是 AI 生成的场景示意，适合比较姿势。推地的力量要靠测量，无法从静止画面得出。',
    questions: [
      { question: '尾巴只会在跳跃时帮红袋鼠保持平衡吗？', answer: '慢步移动时，尾巴也能撑在地上，把身体往前推。' },
      { question: '小袋鼠第一次出育儿袋，就完全独立了吗？', answer: '它最初还会回到袋里。永久离开育儿袋后，它也可以再喝一段时间的母乳。' },
    ],
  },
  illustrations: [
    {
      image: hindLegs, title: '长后腿和粗尾巴',
      alt: 'AI 水彩示意中，一只红袋鼠侧身停在地面，短前肢收在胸前，强壮的后腿下接长脚，粗尾伸向身体后方。',
      caption: '从侧面可以比较前肢和后腿的长度，也能看清尾巴从粗尾根向末端变细。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
