import type { SpeciesLearningProfile } from '../../types/species.js';

const antarcticProgram = 'https://www.antarctica.gov.au/about-antarctica/animals/flying-birds/wandering-albatross/';
const museum = 'https://australian.museum/learn/animals/birds/wandering-albatross/';
const speciesSheet = 'https://www.acap.aq/acap-species/304-wandering-albatross/file';
const windStudy = 'https://doi.org/10.1242/jeb.085209';
const fisheryAdvice = 'https://acap.aq/resources/bycatch-mitigation/mitigation-advice/5296-acap-pelagic-ll-summary-bpa/file';
const globalAssessment = 'https://doi.org/10.2305/IUCN.UK.2018-2.RLTS.T22698305A132640680.en';

export const learningProfile = {
  version: 1,
  introduction: '漂泊信天翁展开一对又长又窄的翅膀，沿着南大洋的风飞过海浪。它会回到少数岛屿上养育幼鸟。',
  sections: [
    {
      key: 'identity', title: '认识漂泊信天翁',
      paragraphs: ['漂泊信天翁是一种大型海鸟。许多成年鸟以白羽为主，翅膀外围有深色。它的喙厚而长，通常偏浅粉色，尖端稍向下钩。较年轻的鸟常有更多深色羽毛。'],
      images: ['./images/species/wandering-albatross/01-southern-ocean-glide.webp'],
      sources: [museum, antarcticProgram, speciesSheet],
    },
    {
      key: 'body', title: '又长又窄的翼和末端弯曲的喙',
      paragraphs: ['漂泊信天翁展翼时，两侧翼尖离身体很远。这样的翼形适合沿风滑翔，鸟可以飞一段路再拍翅。'],
      bodyParts: [
        { name: '狭长的翅膀', explanation: '让它在海面上方保持滑翔，并利用不同高度吹过来的风。' },
        { name: '粗厚的喙', explanation: '可以从海面附近夹住鱿鱼和鱼，喙尖微微弯下。' },
      ],
      images: ['./images/learning/wandering-albatross/long-wings-and-hooked-bill.webp'],
      sources: [antarcticProgram, museum, windStudy],
    },
    {
      key: 'habitat', title: '在大洋上生活，在岛上筑巢',
      paragraphs: ['漂泊信天翁在南大洋和附近海域活动，繁殖时回到南乔治亚、克罗泽等岛屿。在大洋上它飞得很远，筑巢则需要岛上的地面。'],
      images: ['./images/species/wandering-albatross/03-subantarctic-breeding-habitat.webp'],
      sources: [antarcticProgram, speciesSheet],
    },
    {
      key: 'foraging', title: '在海面上取食',
      paragraphs: ['漂泊信天翁常从海面附近取食鱼和鱿鱼等。有时它浮在水面夹食，也会跟随渔船吃海面上的弃置物。海况、季节和地点都会改变它能遇到的食物。'],
      images: ['./images/species/wandering-albatross/02-natural-surface-seizing.webp'],
      sources: [antarcticProgram, museum, speciesSheet],
    },
    {
      key: 'dailyLife', title: '它怎样利用海上的风',
      paragraphs: ['紧靠海面的风通常比稍高处慢。飞行中的信天翁能反复往上飞、转弯，再下降到低处。研究人员用追踪仪记录了这些动作，它能利用两层风速的差别省一些拍翼的力气。'],
      images: ['./images/species/wandering-albatross/04-low-wave-dynamic-soaring.webp'],
      sources: [windStudy, antarcticProgram],
    },
    {
      key: 'growth', title: '一枚卵和漫长的育幼时间',
      paragraphs: ['每次繁殖通常只有一枚卵，两只亲鸟轮流孵。雏鸟孵出后在巢里待许多个月，亲鸟远飞到海上找食、再回来喂它。成功育幼后，亲鸟往往要隔一年才再繁殖。'],
      images: ['./images/species/wandering-albatross/05-post-guard-chick.webp'],
      sources: [antarcticProgram, speciesSheet],
    },
    {
      key: 'ecology', title: '海上食物怎样送到岛上',
      paragraphs: ['留在岛上的雏鸟吃不到海里的鱼。亲鸟可以从巢边飞到远处的海面取食，回来喂雏鸟。巢周围的陆地和远处的海域，都是这一家鸟需要的地方。'],
      sources: [antarcticProgram, speciesSheet],
    },
    {
      key: 'survival', title: '怎样减少鱼钩伤害',
      paragraphs: ['档案采用 2018 年世界自然保护联盟（IUCN）的全球易危（VU）评估，当时判断数量在下降。鸟可能把鱼钩上的饵当食物。让带饵鱼钩更快沉到鸟够不到的水层，是渔业减少误钩的办法之一。'],
      sources: [globalAssessment, fisheryAdvice, speciesSheet],
    },
  ],
  illustrations: [
    {
      image: './images/learning/wandering-albatross/long-wings-and-hooked-bill.webp',
      title: '滑翔时的长翼和微弯的喙尖',
      alt: 'AI 教学示意。漂泊信天翁展开两侧狭长的翅膀滑翔，另一处是浅粉色粗喙的头部放大图。',
      caption: '先看两边翅膀从身体伸到多远，再在放大图找下弯的喙尖。两幅示意用来认识形状，比例不同。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/wandering-albatross/01-southern-ocean-glide.webp', './images/species/wandering-albatross/04-low-wave-dynamic-soaring.webp'],
    prompt: '在两张飞行图中找翼尖和尾巴，比较它们的位置。再看看北极燕鸥，比较两种海鸟伸开翼的轮廓。',
    note: '两张是 AI 生成的情景示意，提供不同飞行角度。',
    questions: [
      { question: '为什么它飞行时有时拍翅很少？', answer: '它能用很长的窄翼滑翔，并利用海面不同高度的风速差。' },
      { question: '漂泊信天翁为什么还要飞回岛上？', answer: '它在海上找食，在岛上筑巢、孵卵和喂养不能飞的雏鸟。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
