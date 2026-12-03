import type { SpeciesLearningProfile } from '../../types/species.js';

const duke = 'https://lemur.duke.edu/discover/meet-the-lemurs/ring-tailed-lemur/';
const adw = 'https://animaldiversity.org/accounts/Lemur_catta/';
const redList = 'https://www.lemurconservationnetwork.org/wordpress/wp-content/uploads/2021/04/IUCN-Red-List-Data-Lemurs.pdf';
const tail = './images/learning/ring-tailed-lemur/raised-ringed-tail.webp';
const body = './images/species/ring-tailed-lemur/02-body.webp';
const troop = './images/species/ring-tailed-lemur/04-troop.webp';
const feeding = './images/species/ring-tailed-lemur/05-feeding.webp';
const forest = './images/species/ring-tailed-lemur/06-habitat.webp';

export const learningProfile = {
  version: 1,
  introduction: '环尾狐猴在地上走动时，有时把黑白相间的长尾高高举起来。它在树上取食时，尾巴也常垂在枝条下方。',
  sections: [
    {
      key: 'identity', title: '认识它',
      paragraphs: ['环尾狐猴是灵长类动物，原生于马达加斯加。它的脸上有深色眼斑，最显眼的是长尾上一圈接一圈的黑白毛纹。'],
      sources: [duke],
    },
    {
      key: 'body', title: '看看它的身体',
      paragraphs: ['环尾狐猴背部多为灰褐色，身体下方较浅。它的长尾可以举过背部，群体移动时，这样更容易看见彼此。'],
      bodyParts: [
        { name: '黑白相间的长尾', explanation: '一群狐猴在地面走动时，有些个体会把尾巴抬起来，让同行的狐猴看见。' },
        { name: '深色眼斑', explanation: '左右眼睛周围各有一片暗色毛，和较浅的脸颊形成对比。' },
      ],
      images: [tail],
      sources: [duke, adw],
    },
    {
      key: 'habitat', title: '它的家在哪里',
      paragraphs: ['环尾狐猴主要生活在马达加斯加南部和西南部。它们能在较干的灌丛和林地生活，也常利用沿着河流生长的森林。'],
      images: [forest],
      sources: [duke],
    },
    {
      key: 'foraging', title: '它怎样找到和吃下食物',
      paragraphs: ['环尾狐猴吃果实、叶子和花，也偶尔吃昆虫等小动物。不同季节能找到的果实会变化，它们会利用当时找得到的食物。'],
      images: [feeding],
      sources: [duke, adw],
    },
    {
      key: 'dailyLife', title: '它怎样生活',
      paragraphs: ['环尾狐猴白天成群活动，会在树上攀爬，也常到地面走动。它们可以靠尾巴和叫声保持联系。休息时，还会替同伴梳理毛发。'],
      images: [troop],
      sources: [duke],
    },
    {
      key: 'growth', title: '幼兽怎样长大',
      paragraphs: ['野外的环尾狐猴通常一次生一只幼崽，有时也会生双胞胎。幼崽刚出生时抓住妈妈腹部的毛，长大一点会爬到她背上，之后才开始离开妈妈自己走动。'],
      sources: [duke],
    },
    {
      key: 'ecology', title: '它和周围的生命有什么关系',
      paragraphs: ['环尾狐猴吃下一些果实后，种子可能随着粪便落到别处。它自己也是其他动物的食物，马达加斯加的食肉动物马岛獴就会捕食它。'],
      sources: [adw],
    },
    {
      key: 'survival', title: '它现在过得怎么样',
      paragraphs: ['世界自然保护联盟（IUCN）在 2018 年完成、2020 年发布的全球评估中，把环尾狐猴列为“濒危”（EN）。有些林地被改成农田或被砍树烧炭，也有狐猴因宠物交易而被捕捉。马达加斯加南部的一些保护区为它们保留了家园。'],
      sources: [redList, duke],
    },
  ],
  observation: {
    images: [body, troop],
    prompt: '先找坐在石头上的狐猴的尾巴，再找沿着小路走动的狐猴的尾巴。哪一张图里的尾巴举过了背？',
    note: '这两张都是 AI 场景示意，画出了休息与走动时的两种姿势。要知道狐猴多久举一次尾巴，需要观察一段时间。',
    questions: [
      { question: '休息时，那条环纹尾巴靠着哪里？', answer: '尾巴弯在岩石上，挨着身体。' },
      { question: '走在队里的狐猴把尾巴抬高，可能有什么用？', answer: '走在后面的同伴比较容易在它背上方看到黑白相间的尾巴。' },
    ],
  },
  illustrations: [
    {
      image: tail, title: '举起黑白相间的长尾',
      alt: 'AI 水彩示意中，一只环尾狐猴四足走在地面，把有黑白环纹的长尾举过背部。',
      caption: '环尾狐猴在地面走动时，有时会把黑白相间的尾巴抬过背部。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
