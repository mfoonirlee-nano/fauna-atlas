import type { SpeciesLearningProfile } from '../../types/species.js';

const taxonomy = 'https://wsc.nmbe.ch/spec-data/29076';
const webs = 'https://doi.org/10.1111/j.1439-0310.2007.01318.x';
const sizes = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12235347/';
const diet = 'https://lkcnhm.nus.edu.sg/app/uploads/2017/04/sbr2016-013.pdf';
const eggs = 'https://australian.museum/learn/animals/spiders/egg-sacs-spiderlings-and-dispersal/';
const habitats = 'https://www.jcu.edu.au/discover-nature-at-jcu/animals/miscellaneous-fauna/nephila-spp.';
const singapore = 'https://www.nparks.gov.sg/nature/species-list/arachnida-spiders';
const diagram = './images/learning/giant-golden-orb-weaver/round-web-radii-and-spiral.webp';
const oldWeb = './images/species/giant-golden-orb-weaver/02-observation.webp';
const pair = './images/species/giant-golden-orb-weaver/04-observation.webp';
const rain = './images/species/giant-golden-orb-weaver/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: '人面金蛛把细丝织成一张大网。你可以从网心往外找像车轮辐条的丝，再找绕着网心弯过去的丝。',
  sections: [
    { key: 'identity', title: '认识人面金蛛', paragraphs: [
      '人面金蛛是一种会织圆网的蜘蛛，学名是 Nephila pilipes。成年雌蛛的腿细长，腹部狭长，体表有黑色和黄色的花纹。它织出的蛛丝在某些光线下泛金色。',
    ], images: ['./images/species/giant-golden-orb-weaver/03-observation.webp'], sources: [taxonomy, habitats, sizes] },
    { key: 'body', title: '细丝怎样织成一张网', paragraphs: [
      '蛛丝从腹部末端的吐丝器出来。网里有从网心向外伸的放射丝，也有一圈圈从这些丝上绕过的捕虫丝。网心常偏上，下面的网面可以比上面大得多。',
    ], images: [diagram], sources: [webs, habitats] },
    { key: 'habitat', title: '蛛网能挂在哪里', paragraphs: [
      '它见于亚洲南部、东南亚和澳大利亚北部等地。灌木、树枝之间有空隙，也有能拴住蛛丝的地方。蜘蛛会借这些支撑点把网张开。',
    ], images: [rain], sources: [taxonomy, habitats] },
    { key: 'foraging', title: '飞虫碰上网时会怎样', paragraphs: [
      '昆虫碰上黏丝可能会被留在网上。挣动时，蛛丝会振动，蜘蛛能顺着网找到动静传来的位置。野外观察记录了人面金蛛处理网上捕到的猎物。',
    ], images: [oldWeb], sources: [webs, diet] },
    { key: 'dailyLife', title: '雌蛛和雄蛛能差多大', paragraphs: [
      '成年雄蛛比雌蛛小很多。有时一张雌蛛的网上也能看到雄蛛。比较时可以先看它们的身体，再看腿伸展开的样子。',
    ], images: [pair], sources: [sizes, habitats] },
    { key: 'growth', title: '卵装在丝做的袋子里', paragraphs: [
      '雌蛛会用丝包住卵，形成卵囊。有记录描述人面金蛛把卵囊浅埋在土里。小蜘蛛从卵中孵出后，经历几次蜕皮，身体逐渐长大。',
    ], sources: [eggs, sizes] },
    { key: 'ecology', title: '蛛网连着空中的食物', paragraphs: [
      '人面金蛛利用树枝之间的空间拦住飞经的昆虫。网的丝要能张开，也要能在飞虫撞上时有所伸展。不同网的大小、丝的间隔和挂网地点，都能影响它拦到哪些昆虫。',
    ], sources: [webs, diet, habitats] },
    { key: 'survival', title: '一地的记录能告诉我们什么', paragraphs: [
      '新加坡的资料把人面金蛛列为当地无危。项目档案的全球 IUCN 栏仍记为未评估。当地调查能告诉我们它在那里生活的情况，其他分布地还要看各自的调查。',
    ], sources: [singapore, taxonomy] },
  ],
  observation: {
    images: [oldWeb, pair],
    prompt: '先在织网图里沿着直一些的丝找到网心，再到双蛛图比较两只蜘蛛的大小。',
    note: '两张均为 AI 科学情景示意。蛛丝和体型适合做观察比较，大小比例以实际测量为准。',
    questions: [
      { question: '放射丝朝着网的哪个位置汇拢？', answer: '许多放射丝从四周朝网心汇拢。' },
      { question: '双蛛图中哪一只身体大？', answer: '腿伸得更开、腹部更长的是雌蛛，身体比雄蛛大。' },
    ],
  },
  illustrations: [{
    image: diagram, title: '圆网的放射丝和弯曲捕虫丝',
    alt: '人面金蛛停在圆网靠上的中心，金色细丝向外放射，另一些丝绕着中心弯曲。',
    caption: '先找从网心放射出去的丝，再找绕着网心弯曲的捕虫丝。网的下部比上部宽。',
    credit: 'Fauna Atlas · AI 生成解说示意图',
  }],
} as const satisfies SpeciesLearningProfile;
