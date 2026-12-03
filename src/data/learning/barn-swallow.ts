import type { SpeciesLearningProfile } from '../../types/species.js';

const account = 'https://animaldiversity.org/accounts/Hirundo_rustica/';
const cornell = 'https://www.allaboutbirds.org/guide/Barn_Swallow/lifehistory';
const assessment = 'https://bli-prod-fd-dz-eu-bgf5eqfcf2bmgtdn.a02.azurefd.net/species/7116';
const assessmentHistory = 'https://bli-prod-fd-dz-eu-bgf5eqfcf2bmgtdn.a02.azurefd.net/species/7116/history';

export const learningProfile = {
  version: 1,
  introduction: '家燕有一条分叉很深的尾巴。它飞着捉小虫，还会把泥一点点衔到屋檐下做窝。',
  sections: [
    {
      key: 'identity', title: '认识家燕',
      paragraphs: ['家燕是燕科的小鸟。有光泽的蓝黑色背羽、偏红的额头和喉部，以及分叉的长尾都能帮助辨认家燕。不同种群和年龄的家燕，肚子颜色和尾长会有差别。'],
      images: ['./images/species/barn-swallow/02-body.webp'],
      sources: [account, cornell],
    },
    {
      key: 'body', title: '深叉尾的两边为什么特别长',
      paragraphs: ['家燕外侧尾羽比中间的长。从下面看张开的尾巴，尾羽两侧各向后伸出一条长尖，像一个深深的叉。'],
      bodyParts: [
        { name: '尖长的翅膀', explanation: '适合在空中快速飞动和转弯，帮助它追小虫。' },
        { name: '短喙和能张开的嘴', explanation: '喙虽短，张嘴时能截住飞行中的小昆虫。' },
      ],
      images: ['./images/learning/barn-swallow/deeply-forked-tail.webp'],
      sources: [cornell, account],
    },
    {
      key: 'habitat', title: '哪里能飞着找虫，又能筑巢',
      paragraphs: ['家燕常在草地、农田和水边开阔处飞行，繁殖时会选择有支撑的位置筑巢，例如屋檐或横梁。家燕分布范围很广，不同地方的种群利用的环境有所不同。'],
      images: ['./images/species/barn-swallow/06-habitat.webp'],
      sources: [cornell, account, assessment],
    },
    {
      key: 'foraging', title: '怎样在飞行中捉虫',
      paragraphs: ['家燕在草地和水面上方找飞动的小虫。在空中发现小虫后，它会调整姿势追过去，张嘴把虫接住。家燕还可以低飞掠过水面，用喙触水饮水。'],
      images: ['./images/species/barn-swallow/03-detail.webp'],
      sources: [cornell, account],
    },
    {
      key: 'dailyLife', title: '飞远之前还会一起休息',
      paragraphs: ['家燕白天捕食。迁飞季有些家燕会聚集，在电线或草丛里停歇。许多种群离开繁殖地后会到较温暖的区域，迁飞方向和距离随繁殖地点而变。'],
      sources: [cornell, account, assessment],
    },
    {
      key: 'growth', title: '泥做的开口小杯',
      paragraphs: ['两只亲鸟衔来泥团和草茎，把巢固定在有支撑的地方。巢顶留着开口。幼鸟从卵里孵出来后，亲鸟会一次次带回昆虫，幼鸟离巢后有时仍会受到照顾。'],
      images: ['./images/species/barn-swallow/05-life.webp'],
      sources: [cornell, account],
    },
    {
      key: 'ecology', title: '水边小虫与房檐下的巢',
      paragraphs: ['家燕在不同地方找到生活所需。水边和草地上空有飞虫，有些建筑遮雨的角落可以放巢，湿泥又是筑巢材料。这些地方离得近，亲鸟就能在巢和觅食点间往返。'],
      images: ['./images/species/barn-swallow/04-behavior.webp'],
      sources: [cornell, account],
    },
    {
      key: 'survival', title: '怎样给屋檐下的家燕留空间',
      paragraphs: ['档案采用 2019 年世界自然保护联盟（IUCN）的全球无危（LC）评估，记录的趋势下降。能安全筑巢的地方和有飞虫的环境对家燕都很重要。在屋檐下看到巢时，可以留出安静的距离。'],
      sources: [assessment, assessmentHistory, cornell],
    },
  ],
  illustrations: [
    {
      image: './images/learning/barn-swallow/deeply-forked-tail.webp',
      title: '张开尾巴看两条长尖',
      alt: 'AI 教学示意。左侧家燕站在细枝上，右侧家燕飞行时张开尖翼和尾巴，两根外侧尾羽特别长。',
      caption: '对照停在枝上和飞行时的尾巴。尾巴外侧两根羽毛较长，张开时中间露出一个深叉。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/barn-swallow/02-body.webp', './images/species/barn-swallow/05-life.webp'],
    prompt: '第一张图看家燕收拢的尾羽，第二张找杯状巢的开口。再看看北极燕鸥的档案，对照两种鸟的叉形尾。',
    note: '两张图片为 AI 生成情景示意，用来辨认外形和泥巢。',
    questions: [
      { question: '泥巢的上面为什么能看到开口？', answer: '家燕把泥垒成开口的杯，亲鸟和幼鸟可以从上方进出。' },
      { question: '家燕在哪儿捉许多小昆虫？', answer: '它常在农田、草地或水面上方飞行，在空中追捉小虫。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
