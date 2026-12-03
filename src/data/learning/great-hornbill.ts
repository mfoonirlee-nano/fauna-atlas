import type { SpeciesLearningProfile } from '../../types/species.js';

const group = 'https://iucnhornbills.org/great-hornbill/';
const iucn = 'https://doi.org/10.2305/IUCN.UK.2020-3.RLTS.T22682453A184603863.en';
const ecology = 'https://bli-prod-fd-dz-eu-bgf5eqfcf2bmgtdn.a02.azurefd.net/species/952/text';
const forestry = 'https://www.forestry.gov.cn/c/www/dw/362497.jhtml';
const cornell = 'https://doi.org/10.2173/bow.grehor1.01';

export const learningProfile = {
  version: 1,
  introduction: '双角犀鸟的长喙上叠着一块盔突。它常在林冠里吃果实，养育幼鸟时，还会把食物递进一条很窄的巢缝。',
  sections: [
    {
      key: 'identity',
      title: '认识双角犀鸟',
      paragraphs: ['双角犀鸟是一种大型森林鸟，身体以黑羽为主，翅和尾有醒目的白羽。大黄喙上方有盔突，在头部侧面尤其显眼。'],
      images: ['./images/species/great-hornbill/02-adult-sex-comparison.webp'],
      sources: [group, forestry],
    },
    {
      key: 'body',
      title: '盔突在喙的什么地方',
      paragraphs: ['从侧面看，喙能开合，盔突在喙的上方连成较宽的轮廓。成鸟的盔突表面和眼周可因性别而有差异。'],
      bodyParts: [
        { name: '长喙', explanation: '能从枝上摘果，把果子抛起后吞下。' },
        { name: '盔突', explanation: '从上喙的上面隆起，是成鸟头部很醒目的部分。' },
      ],
      images: ['./images/learning/great-hornbill/casque-above-the-bill.webp'],
      sources: [group, cornell],
    },
    {
      key: 'habitat',
      title: '森林要留下结果树和老树',
      paragraphs: ['双角犀鸟生活在南亚到东南亚的一些森林，也分布于中国南部少数地区。结果树让它能找到食物，长出天然空洞的大树可提供巢址。'],
      sources: [ecology, group, forestry],
    },
    {
      key: 'foraging',
      title: '在林冠中用长喙摘果',
      paragraphs: ['双角犀鸟喜欢吃无花果等果实，也能取食一些小动物。果子成熟的时间各不相同，它常飞到有熟果的树上。'],
      images: ['./images/species/great-hornbill/04-canopy-fig-toss.webp'],
      sources: [ecology, group],
    },
    {
      key: 'dailyLife',
      title: '展开宽翼，从一片树冠飞到另一片',
      paragraphs: ['双角犀鸟在林冠间活动，找果和休息时会在枝上停留。飞过空处时，能看到宽黑翼上的白羽带。'],
      images: ['./images/species/great-hornbill/05-full-wing-flight.webp'],
      sources: [group, ecology, cornell],
    },
    {
      key: 'growth',
      title: '树洞口只留下一条递食缝',
      paragraphs: ['繁殖时，雌鸟进树洞孵卵，巢口用材料封住大部分，只留下窄缝。雄鸟在外面寻找食物，再从缝里把食物递给洞里的鸟。'],
      images: ['./images/species/great-hornbill/03-sealed-cavity-feeding.webp'],
      sources: [group, forestry, cornell],
    },
    {
      key: 'ecology',
      title: '吃果子的鸟也能把种子带到别处',
      paragraphs: ['一些果实能被双角犀鸟整颗吞下。鸟飞到另一处后，部分没有消化的种子会随着粪便或吐出的东西落下，有些能发芽。'],
      sources: [ecology, group, forestry],
    },
    {
      key: 'survival',
      title: '既要保护巢树，也要保住周围的森林',
      paragraphs: ['世界自然保护联盟（IUCN）2020 年全球评估为易危（VU），评估指出数量在下降。对双角犀鸟来说，一棵巢树和周围能一直提供食物的森林都很重要。'],
      images: ['./images/species/great-hornbill/06-community-nest-guardians.webp'],
      sources: [iucn, ecology, group],
    },
  ],
  illustrations: [
    {
      image: './images/learning/great-hornbill/casque-above-the-bill.webp',
      title: '大喙上方的盔突',
      alt: 'AI 教学示意。左边双角犀鸟落在细枝上，右边放大头部，可以看见长喙上方的宽大黄色盔突。',
      caption: '先沿着嘴的开合缝找到长喙，再向上找盔突。图示成年雄鸟，头部放大不按比例。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/great-hornbill/03-sealed-cavity-feeding.webp', './images/species/great-hornbill/04-canopy-fig-toss.webp'],
    prompt: '找鸟怎样把果子靠近嘴，再找巢洞口的窄缝。也可以和巨嘴鸟比较它们喙的轮廓。',
    note: 'AI 生成情景示意。情景图帮助观察递食和摘果的位置，图中巢洞内部没有展开。',
    questions: [
      { question: '巢洞已经封了大部分，食物怎样进去？', answer: '巢口留了窄缝，亲鸟从窄缝把食物递给洞里的鸟。' },
      { question: '在果树上把果子夹起来时，它用什么部位？', answer: '用长喙。长喙能伸向枝上的果实。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
