import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '海月水母的透明伞下常能看见四个马蹄形的环。它会一收一张地游泳，小时候还会附着在水下。',
  illustrations: [
    {
      image: './images/learning/moon-jelly/bell-and-tentacles.webp',
      title: '伞下的口腕和伞边的触手',
      alt: '从斜下方看海月水母。透明圆伞下有四枚粉色马蹄形性腺，嘴边的口腕有褶皱，细短的触手密布在伞的边沿。',
      caption: '中央有四枚马蹄形性腺。靠近嘴的褶皱部分是口腕，圆伞边上一圈细线是触手。几种近亲也长着相似的马蹄形环。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: [
        '海月水母属于刺胞动物，学名是 Aurelia aurita。它是海月水母属里的一个物种，成年时像一把扁圆的透明小伞。',
        '好几种近亲也有这样的圆伞和四个马蹄形的环。要确认是哪一种，研究者常会记录采集地点，再检查标本并比对遗传信息，也就是 DNA。',
      ],
      sources: [
        'https://www.marinespecies.org/aphia.php?p=taxdetails&id=135306',
        'https://doi.org/10.7717/peerj.11954',
      ],
    },
    {
      key: 'body',
      title: '看看它的身体',
      lead: '从伞的中央往外看，褶皱明显的口腕靠近中央，细触手长在边上。',
      paragraphs: [],
      bodyParts: [
        { name: '圆伞', explanation: '柔软透明，边缘较薄。伞一收一张，就能推动水母游动。' },
        { name: '马蹄形的环', explanation: '透过伞常能看见四个环。这些器官叫性腺，和繁殖有关。' },
        { name: '口腕和触手', explanation: '短而细的触手围在伞边，帮助抓住小猎物。靠近嘴的口腕有褶皱，会把食物送到嘴边。' },
      ],
      images: ['./images/learning/moon-jelly/bell-and-tentacles.webp'],
      sources: [
        'https://ns-crustacea.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/nsr_taxon.php?cat=TAB_DESCRIPTION&epi=210&id=131594',
        'https://doi.org/10.1073/pnas.1306983110',
        'https://www.nature.com/articles/110178a0',
        'https://doi.org/10.7717/peerj.11954',
      ],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: [
        '研究者在北大西洋沿岸、北海和波罗的海等水域确认过这种海月水母。成体可在沿岸的上层水里游泳。',
        '它的一生还需要水下能附着的地方。研究者在北海附近的码头浮体和沉船等硬表面上，找到过很小的水螅体。水螅体是海月水母一生中固定在水下的一个阶段。',
      ],
      images: ['./images/species/moon-jelly/03-sheltered-bay-habitat.webp'],
      sources: [
        'https://doi.org/10.7717/peerj.11954',
        'https://doi.org/10.1007/s00227-016-2945-4',
        'https://doi.org/10.1007/s00227-005-1572-2',
      ],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: [
        '海月水母吃在水里漂浮的小动物，例如一些小甲壳动物和贝类幼体。圆伞收缩时，水流会把猎物带到伞边的触手附近。',
        '触手能抓住小动物，伞上黏黏的表面也能留住一些小食物。口腕再把收集到的食物送向中央的嘴。',
      ],
      images: ['./images/species/moon-jelly/04-plankton-capture-feeding.webp'],
      sources: [
        'https://doi.org/10.1007/s00227-005-1572-2',
        'https://docs.rwu.edu/fcas_fp/106/',
        'https://www.nature.com/articles/110178a0',
      ],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: [
        '水母的圆伞收紧时会把水推开，接着舒展开来，准备下一次收缩。水母可以这样游动，也会被水流带着走。',
        '伞边的小感觉器官和分散的神经网络一起协调游泳动作。有些器官太小，生活场景图看不清。',
      ],
      sources: [
        'https://doi.org/10.1073/pnas.1306983110',
        'https://doi.org/10.7554/eLife.50084',
        'https://doi.org/10.1007/s00227-005-1572-2',
      ],
    },
    {
      key: 'growth',
      title: '小水母怎样长大',
      paragraphs: [
        '受精卵先发育成能游动的小幼体。它找到合适的硬表面，贴住后长成细小的水螅体，顶端有一圈触手。',
        '有些水螅体会变成像一摞小碟子的形状，小碟子逐个离开，成为能游泳的碟状幼体。碟状幼体继续长大，伞边的缺口逐渐长合，变成我们熟悉的圆伞。',
      ],
      images: ['./images/species/moon-jelly/05-strobila-ephyra-release.webp'],
      sources: [
        'https://doi.org/10.7717/peerj.13361',
        'https://doi.org/10.1007/s00227-016-2945-4',
        'https://doi.org/10.1128/spectrum.00262-23',
        'https://doi.org/10.1086/BBLv217n3p283',
      ],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: [
        '波罗的海的一项调查发现，这里的海月水母主要吃一种小小的甲壳动物，也会吃贝类的幼体。水母捕食的数量会随当地有多少水母、有多少猎物而变。',
        '在实验里，研究者还记下海月水母捕食鱼苗的情形。要知道某片海的水母平时吃什么，还得看当地的观察结果。',
      ],
      sources: [
        'https://doi.org/10.1007/s00227-005-1572-2',
        'https://doi.org/10.1007/s00227-005-0200-5',
      ],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: [
        '现有资料把海月水母记为“未评估”（NE）。目前还没有查到世界自然保护联盟（IUCN）为这个物种发布的全球灭绝风险评估，所以还不能据此判断它是否安全。',
        '水温和海水的咸淡都会影响水螅体的生长。有时一片海湾会突然聚来许多水母。要看水母长期变多还是变少，需要在多地反复调查，并认清记录的是哪一种水母。',
      ],
      sources: [
        'https://www.sealifebase.se/summary/Aurelia-aurita',
        'https://doi.org/10.1186/s42523-023-00266-4',
        'https://doi.org/10.7717/peerj.11954',
      ],
    },
  ],
  observation: {
    prompt: '先数一数透明圆伞中间的马蹄形环。再看成长图，找出还连着上方硬表面的阶段，以及已经游到旁边的小幼体。',
    images: [
      './images/species/moon-jelly/02-four-horseshoe-gonads.webp',
      './images/species/moon-jelly/05-strobila-ephyra-release.webp',
    ],
    note: '两张图都是 AI 生成示意。成长图把几个阶段放在一起方便比较，尺寸和间距用于示意。四个马蹄形环只能作为辨认线索。',
    questions: [
      { question: '看到四个马蹄形环，就能认准是哪一种水母吗？', answer: '几个近亲也有这种花纹一样的器官。研究者常需要看标本，再比对 DNA 才能认准。' },
      { question: '图上哪一个阶段已经能游走？', answer: '右边离开了硬表面的碟状幼体能在水里游。左边的水螅体和中间的一摞小碟都还附在硬表面上。' },
      { question: '海月水母和鲸鲨各怎样利用水流取食？', answer: '海月水母收缩圆伞，把小猎物带到触手附近。鲸鲨让水流过嘴里的滤垫，把小食物留下再吞下去。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
