import type { SpeciesLearningProfile } from '../../types/species.js';

const zoo = 'https://nationalzoo.si.edu/animals/meerkat';
const sentinel = 'https://doi.org/10.1126/science.284.5420.1640';
const alarm = 'https://doi.org/10.1098/rspb.2001.1773';
const teaching = 'https://pubmed.ncbi.nlm.nih.gov/16840701/';
const redList = 'https://doi.org/10.2305/IUCN.UK.2015-4.RLTS.T41624A45209377.en';
const outlook = './images/learning/meerkat/upright-lookout.webp';
const group = './images/species/meerkat/03-sentinel-above-foraging-group.webp';
const foraging = './images/species/meerkat/04-sand-foraging-dig.webp';
const pup = './images/species/meerkat/05-pup-provisioning.webp';
const burrow = './images/species/meerkat/06-morning-burrow-group.webp';

export const learningProfile = {
  version: 1,
  introduction: '几只狐獴低头挖虫，有一只站起来望向远处。同一群狐獴，有时会做着不同的事。',
  sections: [
    {
      key: 'identity', title: '认识它',
      paragraphs: ['狐獴是非洲南部的一种小型哺乳动物，属于獴科。它有深色眼斑，背上常有暗纹，一条细尾巴末端颜色较深。'],
      sources: [zoo],
    },
    {
      key: 'body', title: '看看它的身体',
      paragraphs: ['狐獴抬起上身时，两只后脚踩在地面，尾巴有时也会碰到地面，帮它站稳。'],
      bodyParts: [
        { name: '前爪', explanation: '细长而有力的爪可以刨开沙土，找里面的小动物，也能用来挖洞。' },
        { name: '细长的尾巴', explanation: '站起来往远处看时，它有时把尾巴撑在身后。' },
      ],
      images: [outlook],
      sources: [zoo, sentinel],
    },
    {
      key: 'habitat', title: '它的家在哪里',
      paragraphs: ['狐獴生活在非洲南部的干旱草地和灌丛。它们会利用地下洞穴休息和躲避危险。有的洞穴有好几个出入口，地面上只看得到洞口周围。'],
      images: [burrow],
      sources: [zoo, 'https://www.hkzbg.gov.hk/tc/animals/mammals/animals_12.html'],
    },
    {
      key: 'foraging', title: '它怎样找到和吃下食物',
      paragraphs: ['狐獴嗅闻沙土，再用爪把土扒开，寻找里面的昆虫或幼虫。有时它也吃蝎子或小蜥蜴。能找到什么食物，会随着地点和季节变化。'],
      images: [foraging],
      sources: [zoo, 'https://doi.org/10.1111/j.1469-7998.1996.tb05472.x'],
    },
    {
      key: 'dailyLife', title: '它怎样生活',
      paragraphs: ['狐獴多在白天成群活动。找食物时，有时一只会站到高处留意四周，其他狐獴继续找食物。不同的个体都可能站出来望风，研究者也记录到群体没有狐獴在高处警戒的时候。'],
      images: [group],
      sources: [zoo, sentinel],
    },
    {
      key: 'growth', title: '幼兽怎样长大',
      paragraphs: ['狐獴幼崽早期住在洞里，长大一些才跟着群体出门。群里年长的狐獴也会给幼崽带食物。研究者发现，它们会给年纪较小的幼崽提供较容易处理的猎物，幼崽长大后有机会练习捉活的猎物。'],
      images: [pup],
      sources: [zoo, teaching],
    },
    {
      key: 'ecology', title: '它和周围的生命有什么关系',
      paragraphs: ['猛禽会捕食狐獴，地面上的食肉动物也可能追捕它们。研究者发现在野外遇到空中和地面的危险时，狐獴的警报声有所不同。听到叫声，同伴可以根据情况调整动作。'],
      sources: [zoo, alarm],
    },
    {
      key: 'survival', title: '它现在过得怎么样',
      paragraphs: ['世界自然保护联盟（IUCN）在 2015 年把狐獴的全球等级列为“无危”（LC），当时记录的趋势是稳定。野外调查仍要继续观察不同地方的群体，了解它们待在哪里、幼崽能否顺利长大。'],
      sources: [redList],
    },
  ],
  observation: {
    images: [group, foraging],
    prompt: '先找出画里站在土堆上的狐獴，再看看低头的狐獴把脸和前爪朝向哪里。',
    note: '两张都是 AI 场景示意。狐獴站在较高处和低头刨土的样子可以对比，光靠一张图无法判断它们什么时候会换位置。',
    questions: [
      { question: '土堆上哪只狐獴的头抬得最高？', answer: '站在土堆上的那只。它的眼睛在低头找食物的同伴上方。' },
      { question: '哪张图更容易看清它怎样挖沙？', answer: '第二张近景。前爪伸向沙土，头也靠近地面。' },
    ],
  },
  illustrations: [
    {
      image: outlook, title: '用后脚站起来',
      alt: 'AI 水彩示意，一只狐獴用两只后脚站在沙地上，眼周深色，尾巴伸向身后并贴近地面。',
      caption: '狐獴可以抬起身体张望。这只狐獴的后脚落地，尾巴向身后伸出。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
