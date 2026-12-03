import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '儒艮是吃海草的海洋哺乳动物。它把嘴低到海底啃草，再游到水面用肺换气。',
  illustrations: [
    {
      image: './images/learning/dugong/grazing-muzzle-and-flukes.webp',
      title: '低头啃海草的儒艮',
      alt: '一只儒艮把向下弯的宽嘴贴近海草，嘴边有短触须，身后是水平分叉的尾鳍。',
      caption: '朝下的嘴便于贴近海底的海草。儒艮抬落尾鳍向前游，用身体前面的两片鳍来转向和平衡。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['儒艮的学名是 Dugong dugon，属于海牛目。它身体圆厚，头部圆，嘴朝下，尾巴在身体后方分成左右两叶。它和海牛是近亲，海牛属动物的尾巴更像一整块圆桨。'],
      sources: ['https://dugong.cms.int/species/dugong-facts', 'https://www.gbrmpa.gov.au/learn/animals/dugong'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '朝下的嘴', explanation: '宽而柔软的嘴唇贴近沙底，嘴边的硬触须帮助找到海草。' },
        { name: '前鳍肢', explanation: '身体前半部有两片短鳍，游泳时帮助转向，保持平衡。' },
        { name: '水平的尾鳍', explanation: '宽尾鳍分成两叶，上下摆动给身体向前的力量。' },
      ],
      images: ['./images/learning/dugong/grazing-muzzle-and-flukes.webp'],
      sources: ['https://www.gbrmpa.gov.au/learn/animals/dugong', 'https://www.dcceew.gov.au/environment/marine/marine-species/dugongs'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['从东非沿岸到西太平洋，儒艮出现在一些温暖的近岸海域。它常在浅海湾活动，那里波浪较小，海底有成片的海草。海草要靠阳光生长，也需要适合扎根的海底。'],
      images: ['./images/species/dugong/03-tropical-seagrass-habitat.webp'],
      sources: ['https://dugong.cms.int/species/dugong-facts', 'https://www.dcceew.gov.au/environment/marine/marine-species/dugongs'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['它用嘴边的触须感知海草，再用宽唇夹住草叶。有时连根拔起，就会在草地里留下浅浅的吃草痕迹。海草是有根、茎和叶的海洋植物。'],
      images: ['./images/species/dugong/02-downturned-muzzle-grazing.webp'],
      sources: ['https://www.gbrmpa.gov.au/learn/animals/dugong', 'https://www.qld.gov.au/environment/plants-animals/conservation/threatened-species/featured-projects/dugongs'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['儒艮在水下游动，隔一会儿会回到水面，把吻部上方的鼻孔露出来换气。有的儒艮长时间在一带活动，有的会游到另一个海湾找海草。'],
      images: ['./images/species/dugong/04-surface-breath.webp'],
      sources: ['https://www.dcceew.gov.au/environment/marine/marine-species/dugongs', 'https://doi.org/10.1016/j.jembe.2006.01.011'],
    },
    {
      key: 'growth',
      title: '幼仔怎样长大',
      paragraphs: ['母儒艮一胎通常生一只。幼仔会跟在母亲身边，在水下吃奶，逐渐开始吃海草。母亲常要照顾幼仔一到两年，两胎之间往往相隔好几年。'],
      images: ['./images/species/dugong/05-mother-and-calf.webp'],
      sources: ['https://www.dcceew.gov.au/environment/marine/marine-species/dugongs', 'https://www.gbrmpa.gov.au/learn/animals/dugong'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['同一片海草地能给儒艮提供食物，也能给小鱼提供藏身处。儒艮啃过的地方会留下空隙，有些海草在合适的条件下会从那里重新长起来。'],
      sources: ['https://www.qld.gov.au/environment/plants-animals/conservation/threatened-species/featured-projects/dugongs', 'https://www.gbrmpa.gov.au/learn/animals/dugong'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: [
        '世界自然保护联盟（IUCN）在 2015 年的全球评估中将儒艮列为“易危”（VU）。误入渔网、遭遇船撞和失去海草地都会影响它们。',
        '在中国大陆近岸，研究人员根据历史记录和两轮渔民访谈，判断当地已失去能长期繁殖的儒艮种群，称为“功能性灭绝”。即使偶尔出现个体，也要再调查能否形成稳定的繁殖种群。',
      ],
      sources: ['https://doi.org/10.2305/IUCN.UK.2015-4.RLTS.T6909A160756767.en', 'https://doi.org/10.1098/rsos.211994', 'https://doi.org/10.1098/rsos.250486'],
    },
  ],
  observation: {
    prompt: '看吃草图里嘴贴近哪里，再看换气图里哪部分露在水面上。',
    images: ['./images/species/dugong/02-downturned-muzzle-grazing.webp', './images/species/dugong/04-surface-breath.webp'],
    note: '两张都是 AI 生成的场景示意。它们可用来观察姿势，进食量和两次换气的间隔要靠实际观察。',
    questions: [
      { question: '儒艮为什么一会儿低头，一会儿浮到表面？', answer: '低头能把嘴贴到沙底取海草。浮起来露出鼻孔，才能让空气进入肺。' },
      { question: '挖掉海草对儒艮有什么影响？', answer: '它会失去熟悉的食物来源，可能得游到别处寻找有海草的浅海。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
