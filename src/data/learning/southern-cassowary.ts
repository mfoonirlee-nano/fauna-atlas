import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const birdlife = 'https://birdlife.org.au/bird-profiles/southern-cassowary/';
const museum = 'https://australian.museum/learn/animals/birds/southern-cassowary/';
const queensland = 'https://www.qld.gov.au/environment/plants-animals/conservation/threatened-species/featured-projects/southern-cassowary';
export const assessmentSource = {
  title: 'IUCN：双垂鹤鸵 2018 年全球评估',
  url: 'https://doi.org/10.2305/IUCN.UK.2018-2.RLTS.T22678108A131902050.en',
  kind: 'conservation',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;

export const learningProfile = {
  version: 1,
  introduction: '双垂鹤鸵头上有一顶角盔，喉咙下面垂着两条红色皮肤。它不会飞，却能在雨林里走动，寻找落到地面的果实。',
  sections: [
    {
      key: 'identity', title: '认识双垂鹤鸵',
      paragraphs: ['双垂鹤鸵是一种大型不会飞的鸟。成鸟身上的黑羽看起来像粗毛，头颈有蓝色裸皮，喉下有两条红色肉垂。肉垂是从皮肤垂下来的部分。'],
      images: ['./images/species/southern-cassowary/02-observation.webp'],
      sources: [birdlife, museum],
    },
    {
      key: 'body', title: '角盔、肉垂和用来走路的大脚',
      paragraphs: ['头顶突起的部分叫角盔，外表有坚硬的角质。红色肉垂挂在颈前，从侧面看有时会互相遮住一部分。'],
      bodyParts: [
        { name: '角盔', explanation: '外面是角质，里面还有其他组织。角盔会随生长变大，形状也会有个体差异。' },
        { name: '强壮的腿与脚趾', explanation: '腿支撑身体，让它在林地上走动。每只脚有三根向前的趾，内侧趾爪较长。' },
      ],
      images: ['./images/learning/southern-cassowary/casque-and-two-wattles.webp'],
      sources: [birdlife, museum, queensland],
    },
    {
      key: 'habitat', title: '在热带森林的地面生活',
      paragraphs: ['双垂鹤鸵生活在新几内亚、澳大利亚东北部和附近一些岛屿。潮湿的森林里有不同的果树，地面还有落叶和植物，能让它在林中寻找食物和筑巢。'],
      images: ['./images/species/southern-cassowary/04-observation.webp'],
      sources: [birdlife, queensland],
    },
    {
      key: 'foraging', title: '在落叶间找熟透的果子',
      paragraphs: ['双垂鹤鸵常低头捡起掉落的果实，把许多果子整颗吞下。它也会吃蜗牛等小动物。不同果树在不同时间结果，它能沿着地面的路线换地方找食。'],
      images: ['./images/species/southern-cassowary/03-observation.webp'],
      sources: [birdlife, museum, queensland],
    },
    {
      key: 'dailyLife', title: '白天在林地上活动',
      paragraphs: ['双垂鹤鸵常在白天寻找落果。成年鸟许多时候独自活动，遇到繁殖或带雏鸟时，才容易看到多只一起。成鸟移动时离不开地面的通道。'],
      sources: [birdlife, queensland],
    },
    {
      key: 'growth', title: '雄鸟留下来孵绿色的卵',
      paragraphs: ['雌鸟把绿色的卵产在铺有植物材料的地面巢里，雄鸟孵卵。小鸟孵出后，雄鸟还会带着它们在林地觅食。小鸟身上有浅深相间的纵纹，头部颜色和角盔也会随成长改变。'],
      images: ['./images/species/southern-cassowary/05-observation.webp'],
      sources: [birdlife, museum],
    },
    {
      key: 'ecology', title: '果实里的种子去了哪里',
      paragraphs: ['有些种子和果肉一起被吞下，后来随粪便到了别处。双垂鹤鸵走到不同地点，就能帮助一些森林植物把种子带离原来的树。种子在合适的地方才有机会发芽。'],
      sources: [birdlife, queensland],
    },
    {
      key: 'survival', title: '林地之间为什么需要通道',
      paragraphs: ['世界自然保护联盟（IUCN）2018 年全球评估为无危（LC）。澳大利亚的一些种群仍受森林减少、车辆和犬只影响。保留相连的林地，给它留下到各处寻找食物的通道。遇见野生鹤鸵时应保持距离。'],
      sources: [assessmentSource.url, queensland, birdlife],
    },
  ],
  illustrations: [
    {
      image: './images/learning/southern-cassowary/casque-and-two-wattles.webp',
      title: '角盔和两条红肉垂',
      alt: 'AI 教学示意。左侧黑羽双垂鹤鸵站立，右侧放大头颈，显示头顶的角盔、蓝色裸皮和两条向下垂的红色肉垂。',
      caption: '比较角盔和肉垂的位置。头部放大图不按比例，不同成鸟的角盔形状与头颈颜色会有差异。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/southern-cassowary/02-observation.webp', './images/species/southern-cassowary/05-observation.webp'],
    prompt: '找成鸟头上的角盔和喉下肉垂，再找小鸟背上的纵纹。也可以看看非洲鸵鸟，比较两种不会飞的鸟的头和腿。',
    note: '两张是 AI 生成情景示意，用于观察可见外形和成鸟与幼鸟的差别。',
    questions: [
      { question: '双垂鹤鸵的“双垂”可以在身体哪里找到？', answer: '在喉咙下面，两条红色的肉垂挂在颈前。' },
      { question: '鹤鸵吃果子后怎样帮助有些种子换个地方？', answer: '有些种子被它整颗吞下，跟着鸟移动，再随粪便散落到别处。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
