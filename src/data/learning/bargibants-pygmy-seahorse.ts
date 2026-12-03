import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '皇冠海马很小，常用卷起的尾巴抓住海扇。它身上的小圆突起，看起来很像海扇枝上的珊瑚小突起。',
  illustrations: [
    {
      image: './images/learning/bargibants-pygmy-seahorse/tubercles-and-sea-fan.webp',
      title: '海扇枝上的小海马',
      alt: '一只粉灰色皇冠海马卷住一根海扇枝，短吻清楚，身体和旁边的珊瑚都有圆形小突起。',
      caption: '先找眼睛和短吻，顺着鱼身往下就能看到卷尾。鱼身和海扇各有自己的圆突起。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['皇冠海马的学名是 Hippocampus bargibanti，是一种很小的海马。它的吻短，身体有圆突起，常住在颜色和形状都和自己相似的海扇上。'],
      sources: ['https://fishesofaustralia.net.au/home/species/1540', 'https://australian.museum/learn/animals/fishes/pygmy-seahorse-hippocampus-bargibanti-whitley-1970/'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '圆突起', explanation: '鱼身上的一颗颗圆突起跟海扇上的小珊瑚样子相像，能帮助它藏身。' },
        { name: '卷尾', explanation: '尾巴可以抓住海扇枝条，让它在水流里留在枝条附近。' },
        { name: '短吻', explanation: '位于眼睛前方，是它从水里吸取微小食物的口部。' },
      ],
      images: ['./images/learning/bargibants-pygmy-seahorse/tubercles-and-sea-fan.webp'],
      sources: ['https://fishesofaustralia.net.au/home/species/1540', 'https://australian.museum/learn/animals/fishes/pygmy-seahorse-hippocampus-bargibanti-whitley-1970/'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['皇冠海马见于西太平洋一些热带珊瑚礁。它常停在一种叫 Muricella 的海扇上。海扇是有许多分枝的珊瑚，枝条上长着许多小珊瑚虫。'],
      images: ['./images/species/bargibants-pygmy-seahorse/04-observation.webp'],
      sources: ['https://fishesofaustralia.net.au/home/species/1540', 'https://australian.museum/learn/animals/fishes/pygmy-seahorse-hippocampus-bargibanti-whitley-1970/'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['皇冠海马通过短吻吸入微小食物。资料推测它可能吃很小的浮游甲壳动物，但它具体在野外吃哪些食物，仍缺少足够的直接观察。'],
      sources: ['https://fishesofaustralia.net.au/home/species/1540', 'https://doi.org/10.2305/IUCN.UK.2024-2.RLTS.T10060A250508253.en'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['它能用尾巴抓住海扇，也能用小鳍在附近移动。颜色较接近海扇的个体停在枝条前，外形和枝上的小珊瑚会混得很像。'],
      images: ['./images/species/bargibants-pygmy-seahorse/06-observation.webp'],
      sources: ['https://fishesofaustralia.net.au/home/species/1540', 'https://australian.museum/learn/animals/fishes/pygmy-seahorse-hippocampus-bargibanti-whitley-1970/'],
    },
    {
      key: 'growth',
      title: '小海马怎样长大',
      paragraphs: ['雌鱼把卵送进雄鱼的育儿袋，幼鱼在里面发育。小海马出生后能独立游动，身体长出典型的小圆突起要等到长大一些。'],
      sources: ['https://fishesofaustralia.net.au/home/species/1540', 'https://doi.org/10.2305/IUCN.UK.2024-2.RLTS.T10060A250508253.en'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['皇冠海马依赖海扇提供可以抓住的枝条。研究者记录过粉灰色海马待在带粉红突起的海扇上，也记录过黄色个体待在接近它体色的海扇上。'],
      images: ['./images/species/bargibants-pygmy-seahorse/05-observation.webp'],
      sources: ['https://fishesofaustralia.net.au/home/species/1540', 'https://australian.museum/learn/animals/fishes/pygmy-seahorse-hippocampus-bargibanti-whitley-1970/'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）于 2023 年完成全球评估，将皇冠海马列为“无危”（LC），评估在 2024 年发布。它仍需要有合适的海扇。礁区调查能帮人们了解海扇和海马是否还在原来的地点。'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2024-2.RLTS.T10060A250508253.en', 'https://fishesofaustralia.net.au/home/species/1540'],
    },
  ],
  observation: {
    prompt: '先找海马的眼和短吻，再沿身体往下看卷尾。分一分哪些圆突起在鱼身上，哪些在海扇枝条上。',
    images: ['./images/species/bargibants-pygmy-seahorse/02-observation.webp', './images/species/bargibants-pygmy-seahorse/03-observation.webp'],
    note: '两张都是 AI 生成的放大示意，没有真实比例尺。能比较尾的抓握姿势和体表外形。',
    questions: [
      { question: '小海马用什么部位抓住海扇枝条？', answer: '用能卷起来的尾巴，把尾端绕在枝条上。' },
      { question: '为什么海扇里的小海马有时很难找？', answer: '鱼身的颜色和圆突起跟周围海扇很像，轮廓容易混在一起。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
