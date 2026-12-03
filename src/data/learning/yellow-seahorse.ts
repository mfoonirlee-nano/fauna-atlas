import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '黄海马常竖着身体游。它能把尾巴卷在海草上，在水流中稳住身体。',
  illustrations: [
    {
      image: './images/learning/yellow-seahorse/tail-grasping-seagrass.webp',
      title: '卷尾抓住一根海草',
      alt: '一只金黄色黄海马竖直停在一根细长的海草叶旁，带环纹的尾绕住草叶。',
      caption: '沿着黄海马的身体往下找。尾巴绕着海草卷了一圈，帮助它在水里停住。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['黄海马的学名是 Hippocampus kuda，是一种海龙科鱼类。它有细长的吻和一条能卷起来的尾巴。常见颜色有黄褐色，也有深色个体。'],
      sources: ['https://animaldiversity.org/accounts/Hippocampus_kuda/', 'https://www.fishbase.se/summary/Hippocampus-kuda'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '卷尾', explanation: '尾部能卷住海草、海藻等支撑物，让海马较稳地留在一处。' },
        { name: '管状的嘴', explanation: '吻像短管。小猎物靠近时，海马会快速把它和水一起吸进去。' },
        { name: '硬硬的环', explanation: '身体外面有一圈圈硬骨板，可以从侧面观察身体和尾部的环纹。' },
      ],
      images: ['./images/learning/yellow-seahorse/tail-grasping-seagrass.webp'],
      sources: ['https://animaldiversity.org/accounts/Hippocampus_kuda/', 'https://www.fishbase.se/summary/Hippocampus-kuda'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['黄海马见于印度洋和西太平洋一些浅海中，有海草、珊瑚礁和红树林的水域都可能给它提供可以抓握的地方。近亲外形相似，野外记录需要核对物种。'],
      images: ['./images/species/yellow-seahorse/05-observation.webp'],
      sources: ['https://animaldiversity.org/accounts/Hippocampus_kuda/', 'https://doi.org/10.2305/IUCN.UK.2014-3.RLTS.T10075A16664386.en'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['黄海马吃小型甲壳动物等小动物。它有时卷在原地，等猎物游近了才转动头，把猎物吸进嘴里。'],
      images: ['./images/species/yellow-seahorse/04-observation.webp'],
      sources: ['https://animaldiversity.org/accounts/Hippocampus_kuda/', 'https://eprints.cmfri.org.in/14955/1/Hippocampus%20kuda.pdf'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['黄海马靠背上薄薄的鳍慢慢游，也会用尾巴抓住水中的物体停下来。水在流动时，它仍能把头朝向有小动物经过的方向。'],
      images: ['./images/species/yellow-seahorse/02-observation.webp'],
      sources: ['https://animaldiversity.org/accounts/Hippocampus_kuda/', 'https://www.fishbase.se/summary/Hippocampus-kuda'],
    },
    {
      key: 'growth',
      title: '小海马怎样长大',
      paragraphs: ['雌鱼把卵放进雄鱼腹侧的育儿袋。卵和胚胎在袋里发育。小海马出来后能自己游动和取食。'],
      images: ['./images/species/yellow-seahorse/06-observation.webp'],
      sources: ['https://animaldiversity.org/accounts/Hippocampus_kuda/', 'https://eprints.cmfri.org.in/14955/1/Hippocampus%20kuda.pdf'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['黄海马从水中取得小型猎物，又利用水底的植物或其他物体停栖。同一片海草给小动物提供住处，也给黄海马提供可以抓住的位置。'],
      sources: ['https://animaldiversity.org/accounts/Hippocampus_kuda/', 'https://doi.org/10.2305/IUCN.UK.2014-3.RLTS.T10075A16664386.en'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）于 2012 年完成全球评估，将黄海马列为“易危”（VU），评估于 2014 年公布，目前标为“需要更新”。捕捞和近岸栖息地受损都会影响黄海马。'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2014-3.RLTS.T10075A16664386.en', 'https://www.fishbase.se/summary/Hippocampus-kuda'],
    },
  ],
  observation: {
    prompt: '看全身图和尾部近景。沿着一根海草往上找，看看卷起的尾巴在哪一段环着海草。',
    images: ['./images/species/yellow-seahorse/02-observation.webp', './images/species/yellow-seahorse/03-observation.webp'],
    note: '两张都是 AI 生成示意，可以比较抓握姿势和尾部环纹。图中的颜色可随光线和个体变化。',
    questions: [
      { question: '黄海马用哪个部位卷住海草？', answer: '它用尾部，尤其是能卷起来的尾尖。' },
      { question: '卷住海草能帮它做什么？', answer: '水在流动时，能让它较稳地停在一个地方。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
