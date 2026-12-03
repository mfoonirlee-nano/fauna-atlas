import type { SpeciesLearningProfile } from '../../types/species.js';

const noaa = 'https://www.fisheries.noaa.gov/species/leatherback-turtle';
const wildlifeService = 'https://www.fws.gov/species/leatherback-sea-turtle-dermochelys-coriacea';
const globalAssessment = 'https://doi.org/10.2305/IUCN.UK.2013-2.RLTS.T6494A43526147.en';
const regionalAssessment = 'https://doi.org/10.2305/IUCN.UK.2019-2.RLTS.T46967827A184748440.en';
const recordedDives = 'https://doi.org/10.1242/jeb.020065';
const jellyfishStudy = 'https://doi.org/10.1371/journal.pone.0033259';

const anatomy = './images/learning/leatherback-turtle/seven-ridges-and-flippers.webp';
const ridges = './images/species/leatherback-turtle/02-seven-ridges-clawless-flippers.webp';
const feeding = './images/species/leatherback-turtle/03-jellyfish-foraging.webp';
const diving = './images/species/leatherback-turtle/04-deep-transit-dive.webp';
const nesting = './images/species/leatherback-turtle/05-night-nest-digging.webp';
const hatchlings = './images/species/leatherback-turtle/06-striped-hatchlings-dark-beach.webp';

export const learningProfile = {
  version: 1,
  introduction: '棱皮龟背上的七条纵棱一直伸向尾端。它摆动长长的前鳍肢游过大洋，到不同的海域找水母。',
  illustrations: [
    {
      image: anatomy,
      title: '从上往下看棱皮龟的七条纵棱',
      alt: 'AI 绘制的棱皮龟背面，深色皮质背甲有七条从前往后延伸的隆起，两只长前鳍肢与两只较短的后鳍肢朝两侧伸出。',
      caption: '在背甲中段数一数，中间一条，两侧各三条。身体外缘不算一条棱。背甲表面是一整层皮肤，鳍肢末端没有爪。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: [
        '棱皮龟是一种海洋爬行动物，在现生的龟中体型最大。它的背部向后收窄，深色皮肤上常有浅色斑点。顺着背上的隆起从前往后看，就是名字里的“棱”。',
      ],
      sources: [noaa, wildlifeService],
    },
    {
      key: 'body',
      title: '看看它的身体',
      lead: '先在俯视图里找到背甲中间那条隆起，再往左右看。纵棱是沿着身体前后方向伸长的凸起。',
      paragraphs: ['许多海龟背上有一块块硬盾片。棱皮龟的背甲外面是一层坚韧、有弹性的皮肤，皮肤底下排着许多小骨片。俯视图里能看到皮肤和纵棱。'],
      bodyParts: [
        { name: '带棱的背甲', explanation: '七条纵棱从背部前端伸向后端，背甲向尾端收窄。' },
        { name: '又长又宽的前鳍肢', explanation: '前鳍肢像两把长桨，帮助它在海里游动。后鳍肢短一些，四只鳍肢都没有爪。' },
        { name: '嘴和喉咙', explanation: '颌缘有尖突，嘴里和喉咙里还有朝后的突起，帮助留住软滑的猎物。' },
      ],
      images: [anatomy],
      sources: [noaa, wildlifeService],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: [
        '棱皮龟分布在大西洋、太平洋和印度洋等海域。雌龟多在温暖海域的沙滩上产卵。棱皮龟也会游到水温低得多的海域找食物，有些会到加拿大附近的海里。',
        '海上的觅食区和产卵的海滩可能相距很远，龟需要在不同季节往返。它们的路线会随出发地点和去向变化。',
      ],
      sources: [noaa, jellyfishStudy],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: [
        '棱皮龟在海中游动，寻找水母和樽海鞘。樽海鞘是透明、软软的海洋动物，看起来有点像小筒。棱皮龟靠近猎物后，用嘴衔住并吞下去。',
        '嘴和喉咙里的突起朝向里面，能帮助卡住滑溜的猎物。研究人员在加拿大东部用小摄像机拍到过棱皮龟靠近并吞食狮鬃水母。',
      ],
      images: [feeding],
      sources: [noaa, jellyfishStudy],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: [
        '棱皮龟大部分时间在海里度过。它会下潜，也需要回到海面呼吸空气。研究人员用记录仪观察过北大西洋的成年棱皮龟，其中记录到的多数潜水比 300 米浅。',
      ],
      curiosity: '同一项研究里的最深记录达到 1,250 米。记录仪量出了那一次的深度，单凭一幅潜水示意图无法量出离海面多远。',
      images: [diving],
      sources: [noaa, recordedDives],
    },
    {
      key: 'growth',
      title: '小棱皮龟怎样长大',
      paragraphs: [
        '雌龟多在夜里爬上沙滩，用后鳍肢挖出卵室。产卵后，它把沙盖回去，然后回到海里。卵通常在沙里过约两个月才孵化。',
        '小龟破壳后自己爬向海里，幼时的背棱和鳍肢边缘常有浅色。海滩边太亮的灯光会扰乱它们找海的方向。',
      ],
      images: [nesting, hatchlings],
      sources: [noaa, wildlifeService],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: [
        '对棱皮龟来说，水母是一份重要的食物。加拿大附近的摄像研究记录到，一些龟在猎物密集的水域接连吞下许多水母。那次观察只覆盖一处海域和几个时段，各地的龟能遇到的猎物会不同。',
        '能找到食物的水域和能孵出幼龟的沙滩都很重要。保护栖息地时，需要照顾这两个相距很远的地方。',
      ],
      sources: [jellyfishStudy, noaa],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: [
        '世界自然保护联盟（IUCN）2013 年发布的全球评估把棱皮龟列为易危。这个全球条目注明需要更新。分地区的情况也不一样，西北大西洋种群在 2019 年单独被评为濒危。',
        '棱皮龟会被捕鱼的网或者绳线缠住，有时也会误吞海里的塑料。减少渔具误捕、留住能产卵的海滩，都能帮助它们。如果跟着大人到海边观察，和海龟保持距离，夜里避开可能打扰海龟的光照。',
      ],
      sources: [globalAssessment, regionalAssessment, noaa],
    },
  ],
  observation: {
    images: [ridges, nesting],
    prompt: '在游动图里比较前后鳍肢的长短。再看沙滩图，雌龟挖的巢靠近头部还是尾部？',
    note: '这两幅是 AI 生成的生活场景。它们表现可见的姿态和部位，精确的棱数可在俯视解说图中观察。',
    questions: [
      { question: '游动图里靠近头部的鳍肢和后鳍肢，哪一对更长？', answer: '靠近头部的前鳍肢更长，划水时像长桨。' },
      { question: '沙滩图里，雌龟用哪一对鳍肢挖卵室？', answer: '用靠近尾部的后鳍肢。卵室就在身后。' },
      { question: '一次潜到很深，就表示棱皮龟经常在那么深的水里活动吗？', answer: '北大西洋那项研究中，绝大多数潜水不到 300 米，极深的记录很少。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
