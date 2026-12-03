import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const museum = 'https://australian.museum/learn/animals/birds/laughing-kookaburra/';
const aus = 'https://birdlife.org.au/bird-profiles/laughing-kookaburra/';
const birdlife = {
  title: 'BirdLife DataZone：笑翠鸟的生态和保育',
  url: 'https://datazone.birdlife.org/species/factsheet/laughing-kookaburra-dacelo-novaeguineae',
  kind: 'general',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;
const iucn = {
  title: 'IUCN：笑翠鸟 2024 年 1 月 15 日全球评估',
  url: 'https://www.iucnredlist.org/species/22683189/253968941',
  kind: 'conservation',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;

export const learningSources = [birdlife, iucn];

export const learningProfile = {
  version: 1,
  introduction: '笑翠鸟的深色眼纹像一横，它的喙又宽又长。从枝上往下看时，它可以发现草地或落叶间的小动物。',
  sections: [
    {
      key: 'identity',
      title: '认识笑翠鸟',
      paragraphs: ['笑翠鸟是澳大利亚的一种大翠鸟，头大，背部和翅膀大多呈褐色，头颈和胸腹较浅。它发出的一串叫声听起来像响亮的笑。'],
      images: ['./images/species/laughing-kookaburra/02-observation.webp'],
      sources: [museum, aus, birdlife.url],
    },
    {
      key: 'body',
      title: '从粗长的喙找到眼纹',
      paragraphs: ['它的喙在脸前伸出很长一截，尖端收窄；从侧面看，深色细带经过眼睛并延伸到眼后。'],
      bodyParts: [
        { name: '深色眼纹', explanation: '褐色眼纹经过眼睛，向后延伸到颈侧。' },
        { name: '粗长喙', explanation: '可以快速叼住小动物。' },
      ],
      images: ['./images/learning/laughing-kookaburra/heavy-bill-and-eye-stripe.webp'],
      sources: [museum, aus],
    },
    {
      key: 'habitat',
      title: '树林旁要有空地，也常利用公园里的树',
      paragraphs: ['笑翠鸟主要来自澳大利亚东部。在有大树的疏林、林缘、农地与城镇绿地，它能找到停歇用的枝和可以观察的地面。'],
      images: ['./images/species/laughing-kookaburra/03-observation.webp'],
      sources: [museum, aus, birdlife.url],
    },
    {
      key: 'foraging',
      title: '从枝下扑向地面的小动物',
      paragraphs: ['笑翠鸟常先在枝头等待，再扑下抓昆虫和其他小动物。蠕虫、蜥蜴等也可能被捉到。'],
      images: ['./images/species/laughing-kookaburra/04-observation.webp'],
      sources: [museum, aus],
    },
    {
      key: 'dailyLife',
      title: '家族一起发出像笑的声音',
      paragraphs: ['几只笑翠鸟能在清晨或傍晚一起鸣叫。这种声音可以让邻近的鸟知道这片活动区域已有一个家族。'],
      images: ['./images/species/laughing-kookaburra/06-observation.webp'],
      sources: [museum, aus, birdlife.url],
    },
    {
      key: 'growth',
      title: '在树洞育雏，家族成员也能帮忙',
      paragraphs: ['笑翠鸟常用树洞繁殖，有时也会在树上的白蚁巢里营巢。留在家族里的较大幼鸟可以帮亲鸟照料或喂养下一窝幼鸟。'],
      images: ['./images/species/laughing-kookaburra/05-observation.webp'],
      sources: [museum, aus],
    },
    {
      key: 'ecology',
      title: '停歇的枝和有虫的地面都重要',
      paragraphs: ['枝头能让它先看清地面，草丛和落叶能给昆虫等小动物住。附近还需要足够的大树，才可能有适合的育雏洞穴。'],
      sources: [museum, aus, birdlife.url],
    },
    {
      key: 'survival',
      title: '留下树洞和周围的觅食地',
      paragraphs: ['世界自然保护联盟（IUCN）2024 年全球评估为无危（LC），评估指出数量在下降。留住有洞的大树和周围长有草的开阔地，能使它们继续利用这些环境。'],
      sources: [iucn.url, birdlife.url, aus],
    },
  ],
  illustrations: [
    {
      image: './images/learning/laughing-kookaburra/heavy-bill-and-eye-stripe.webp',
      title: '粗长喙和深色眼纹',
      alt: 'AI 教学示意。左边的成年笑翠鸟在枝上站立，右边放大头部，显示眼部向后的深色纹，以及上深下浅的粗长尖喙。',
      caption: '沿着眼睛两边找深棕色眼纹。头部放大图不按比例。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/laughing-kookaburra/02-observation.webp', './images/species/laughing-kookaburra/03-observation.webp'],
    prompt: '先看深色眼纹和喙的轮廓，再找枝上的鸟朝哪里看。也可以和普通翠鸟比较两种鸟喙的长短和粗细。',
    note: 'AI 生成情景示意。静态图能用来比较外形、停栖位置和视线方向。',
    questions: [
      { question: '从笑翠鸟的眼睛朝后看，可以找到什么颜色？', answer: '一条深棕色眼纹经过眼睛，伸到眼后。' },
      { question: '它停在高枝上，为什么经常朝下看？', answer: '它常等待时观察地面，发现小动物便会向下扑过去。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
