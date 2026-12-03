import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '港海豹常趴在岩石或海滩上休息。它脸上有长胡须，头部侧面有一个小小的耳孔。',
  illustrations: [
    {
      image: './images/learning/harbor-seal/ear-opening-and-flippers.webp',
      title: '头侧的小耳孔与短前鳍',
      alt: '一只斑点港海豹卧在岩石上，眼后有贴近皮肤的小耳孔，身体前方的短鳍肢贴在岩石上。',
      caption: '找找眼睛后方的小耳孔，再沿肩部往下看，短短的前鳍肢靠在岩石上。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['港海豹的学名是 Phoca vitulina，属于海豹科。它是用肺呼吸、幼仔喝母乳的哺乳动物，口鼻较短，身上常有深浅相间的斑纹。'],
      sources: ['https://www.fisheries.noaa.gov/species/harbor-seal', 'https://marinemammalscience.org/science-and-publications/list-marine-mammal-species-subspecies/'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '眼后的小耳孔', explanation: '耳朵的开口位于头的两侧，贴近皮肤。' },
        { name: '鼻子旁的胡须', explanation: '胡须能感知水中很轻的流动，帮它在水里探查周围。' },
        { name: '前后鳍肢', explanation: '四肢像鳍。前鳍肢较短，后面的鳍肢在水中能摆动，在岸上身体会一伸一缩地挪动。' },
      ],
      images: ['./images/learning/harbor-seal/ear-opening-and-flippers.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/harbor-seal', 'https://www.nature.com/articles/28303'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['港海豹生活在北半球的沿海，北美洲、欧洲和亚洲一些海岸都能见到。它会利用海湾、河口和礁石，也有港海豹在淡水里生活的记录。'],
      images: ['./images/species/harbor-seal/02-observation.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/harbor-seal', 'https://doi.org/10.2305/IUCN.UK.2016-1.RLTS.T17013A45229114.en'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['它常在水下找鱼、甲壳动物和其他带壳的小动物。实验中，港海豹的胡须能感到水里很轻的流动。当附近有鱼经过时，这种感觉可能帮助它探查方向。'],
      images: ['./images/species/harbor-seal/04-observation.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/harbor-seal', 'https://www.nature.com/articles/28303'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['港海豹会游到近岸找食物，也会爬上沙滩、礁石或浮冰。离开水能让它休息、换毛，母海豹也可在岸上给小海豹喂奶。'],
      images: ['./images/species/harbor-seal/06-observation.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/harbor-seal'],
    },
    {
      key: 'growth',
      title: '小海豹怎样长大',
      paragraphs: ['小海豹出生不久就能游，最初靠喝母乳长大。母海豹有时会和其他带幼仔的母海豹聚在同一片沙滩或礁石附近。'],
      images: ['./images/species/harbor-seal/05-observation.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/harbor-seal'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['港海豹会在河口和沿海水域找鱼和小型无脊椎动物。当地的食物多少会影响它的觅食位置。有些港海豹会在岸上聚群休息，帮助彼此留意附近的危险。'],
      sources: ['https://www.fisheries.noaa.gov/species/harbor-seal', 'https://doi.org/10.2305/IUCN.UK.2016-1.RLTS.T17013A45229114.en'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）于 2016 年完成并发布全球评估，将港海豹列为“无危”（LC）。各地群体的处境有差别。船只靠得过近和渔具缠绕都可能影响它们。'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2016-1.RLTS.T17013A45229114.en', 'https://www.fisheries.noaa.gov/species/harbor-seal'],
    },
  ],
  observation: {
    prompt: '先在头部近景找鼻子两旁的胡须，再在岩石上的全身图找贴近身体前方的一片鳍肢。',
    images: ['./images/species/harbor-seal/03-observation.webp', './images/species/harbor-seal/02-observation.webp'],
    note: '两张都是 AI 生成示意。能观察胡须和鳍肢的位置，头部毛发遮挡时，小耳孔可能不清楚。',
    questions: [
      { question: '长长的胡须从哪里伸出？', answer: '从鼻子左右两边的口鼻部伸出。' },
      { question: '前鳍肢在身体的后端吗？', answer: '前鳍肢靠近胸部。后鳍肢才长在身体的后端。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
