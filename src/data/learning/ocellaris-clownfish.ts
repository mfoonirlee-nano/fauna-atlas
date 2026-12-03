import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '眼斑双锯鱼常有橙色的身子和三道白带。它会游进海葵触手之间，在那里藏身。',
  illustrations: [
    {
      image: './images/learning/ocellaris-clownfish/anemone-shelter.webp',
      title: '海葵触手间的小丑鱼',
      alt: '橙色的眼斑双锯鱼贴着海葵游动，部分腹部藏在触手间，身体露出三道白带。',
      caption: '看看哪些触手在鱼前面。遇到危险时，眼斑双锯鱼会退到触手之间。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['人们把好几种会和海葵一起生活的鱼叫作小丑鱼。这里认识的是眼斑双锯鱼，学名 Amphiprion ocellaris，属于雀鲷科。另一种近亲也有三道白带，研究者还要检查鳍的细节才能分清。'],
      sources: ['https://australian.museum/learn/animals/fishes/western-clown-anemonefish-amphiprion-ocellaris-cuvier-1830/'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '三道白带', explanation: '常见的橙色成鱼，眼睛后面、身体中段和尾鳍前各有一道白带。中间的一道通常向头的方向鼓起一点。' },
        { name: '圆尾鳍', explanation: '尾鳍后缘圆圆的。尾巴摆动时把鱼向前推，帮它在触手间短距离穿行。' },
        { name: '体表黏液', explanation: '皮肤外面有一层黏液。研究发现，其中一些成分的含量较低，能减少海葵刺细胞弹出细刺的机会。' },
      ],
      images: ['./images/species/ocellaris-clownfish/02-field-marks.webp'],
      sources: ['https://australian.museum/learn/animals/fishes/western-clown-anemonefish-amphiprion-ocellaris-cuvier-1830/', 'https://animaldiversity.org/accounts/Amphiprion_ocellaris/', 'https://doi.org/10.1186/s12915-025-02144-8'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['眼斑双锯鱼分布在印度洋东部和西太平洋。在东南亚、台湾周边和澳大利亚西北部等地，它生活在有合适海葵的浅海珊瑚礁和潟湖。潟湖是被礁体等地形与外海部分隔开的一片浅水。'],
      images: ['./images/learning/ocellaris-clownfish/anemone-shelter.webp'],
      sources: ['https://australian.museum/learn/animals/fishes/western-clown-anemonefish-amphiprion-ocellaris-cuvier-1830/', 'https://doi.org/10.2305/IUCN.UK.2022-2.RLTS.T188321A1857718.en'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['它会从海葵旁游出去，在附近吃随水漂动的小动物，例如很小的甲壳动物。它也会吃藻类。'],
      images: ['./images/species/ocellaris-clownfish/06-reef-foraging.webp'],
      sources: ['https://animaldiversity.org/accounts/Amphiprion_ocellaris/'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['同一只海葵旁可以住着几条大小不同的眼斑双锯鱼。通常，最大的是繁殖雌鱼，第二大的是繁殖雄鱼。研究者在人工繁育的群体里看到，雌鱼离开后，原来的繁殖雄鱼能逐渐转变成雌鱼。'],
      images: ['./images/species/ocellaris-clownfish/04-size-hierarchy.webp'],
      sources: ['https://eprints.cmfri.org.in/5834/', 'https://doi.org/10.1016/j.yhbeh.2022.105239'],
    },
    {
      key: 'growth',
      title: '小鱼怎样长大',
      paragraphs: ['亲鱼把卵产在海葵附近的岩面等硬表面。繁殖雄鱼常守在卵旁，用鳍扇水，也会用嘴整理卵团。刚孵化的小鱼先在水中漂游，之后才寻找合适的海葵。'],
      images: ['./images/species/ocellaris-clownfish/05-egg-care.webp'],
      sources: ['https://pmc.ncbi.nlm.nih.gov/articles/PMC7067848/', 'https://animaldiversity.org/accounts/Amphiprion_ocellaris/'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['海葵是一种动物，能用触手捉住小猎物。眼斑双锯鱼有时会藏进一只能和它一起生活的海葵里。两种动物这样长期生活在一起，叫共生。小鱼长大过程中，靠近海葵时不容易被蜇到的能力也会变化。'],
      images: ['./images/species/ocellaris-clownfish/03-anemone-shelter.webp'],
      sources: ['https://animaldiversity.org/accounts/Amphiprion_ocellaris/', 'https://doi.org/10.1186/s12915-025-02144-8'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）在 2021 年完成全球评估，列为“无危”（LC），评估于 2022 年公布。一项印度尼西亚的研究发现，采集较多的个别礁区里，鱼群的体型和遗传多样性有变化。保留礁区和海葵，有助于这些小鱼保有住处。'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2022-2.RLTS.T188321A1857718.en', 'https://doi.org/10.3389/fmars.2018.00080'],
    },
  ],
  observation: {
    prompt: '沿着鱼的身体从眼睛看到尾巴，找一找三道白带。再看看在海葵里的鱼，哪些部位被触手挡住了？',
    images: ['./images/species/ocellaris-clownfish/02-field-marks.webp', './images/species/ocellaris-clownfish/03-anemone-shelter.webp'],
    note: '两张都是 AI 生成示意，用来观察白带的位置、鱼的轮廓和藏身姿势。鱼和海葵的种类还要查验其他特征。',
    questions: [
      { question: '中间的白带往哪一边鼓起来？', answer: '朝头的方向多出来一小块。' },
      { question: '海葵给小鱼提供了什么？', answer: '小鱼能藏到触手之间，避开一部分会捕食它的动物。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
