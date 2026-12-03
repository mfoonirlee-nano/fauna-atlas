import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '大西洋鲑在淡水里孵化，幼鱼身侧常有深色竖纹。许多种群长大后会游入大海，再回河里产卵。',
  illustrations: [
    {
      image: './images/learning/atlantic-salmon/juvenile-parr-marks.webp',
      title: '溪流幼鱼侧面的竖纹',
      alt: '大西洋鲑幼鱼的侧面图，身体呈浅褐色，体侧排列着深色竖向斑纹，主背鳍后还有一片小脂鳍。',
      caption: '这条在淡水里长大的幼鱼，身侧有一排竖纹。沿着背部往后，还能看到背鳍和尾鳍之间的一片小脂鳍。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['大西洋鲑的学名是 Salmo salar，属于鲑科。常见的河里幼鱼身侧有深色竖纹。到了海里，身体往往显出更亮的银色。'],
      sources: ['https://www.gbif.org/species/7595433', 'https://www.fisheries.noaa.gov/species/atlantic-salmon'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '幼鱼的竖纹', explanation: '淡水幼鱼的身侧常有一排深色斑纹，混在水底光影中时比较难发现。' },
        { name: '小脂鳍', explanation: '大背鳍和尾鳍之间还有一片小小的软鳍，叫脂鳍。' },
        { name: '尾鳍', explanation: '尾鳍左右摆动，帮细长的身体顶着水流往前游。' },
      ],
      images: ['./images/learning/atlantic-salmon/juvenile-parr-marks.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/atlantic-salmon', 'https://www.canada.ca/en/environment-climate-change/services/species-risk-public-registry/cosewic-assessments-status-reports/multiple-populations-atlantic-salmon-2025.html'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['大西洋鲑原产于北大西洋两岸的河流和附近海域。河里的幼鱼常在有石块、砾石和流水的浅处活动。会入海的种群还需要能通向海洋的河口。'],
      images: ['./images/species/atlantic-salmon/04-observation.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/atlantic-salmon', 'https://doi.org/10.2305/IUCN.UK.2023-1.RLTS.T19855A67373433.en'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['淡水幼鱼会扑向被水流带过的小虫或其他小动物。鱼长大进入海洋后，会吃浮游动物和较小的鱼。不同阶段能找的猎物大小也跟着变了。'],
      images: ['./images/species/atlantic-salmon/05-observation.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/atlantic-salmon', 'https://www.canada.ca/en/environment-climate-change/services/species-risk-public-registry/cosewic-assessments-status-reports/multiple-populations-atlantic-salmon-2025.html'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['许多大西洋鲑会从淡水游进海洋，长大后再回淡水繁殖，这样往返叫洄游。有一些种群一生留在淡水。会上溯的成鱼常沿着水道游向出生的河流。'],
      images: ['./images/species/atlantic-salmon/03-observation.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/atlantic-salmon', 'https://doi.org/10.2305/IUCN.UK.2023-1.RLTS.T19855A67373433.en'],
    },
    {
      key: 'growth',
      title: '小鲑鱼怎样长大',
      paragraphs: ['卵藏在河底的砾石里。刚孵化的小鱼先靠身上的卵黄囊获得营养，开始游动找食物后，身侧逐渐出现竖纹。将要入海的幼鱼身体变得更银亮，鳃和其他器官也会改变，逐渐适应盐水。'],
      images: ['./images/species/atlantic-salmon/06-observation.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/atlantic-salmon'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['大西洋鲑在河里吃小型水生动物，在海里长成大鱼时也吃鲱鱼等小鱼。更大的鱼、一些海鸟和海洋哺乳动物也会捕食大西洋鲑。它随着生命阶段换水域，也在不同水域参与食物关系。'],
      sources: ['https://www.fisheries.noaa.gov/species/atlantic-salmon'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）在 2022 年完成全球评估，将大西洋鲑列为“近危”（NT），评估于 2023 年公布。美国缅因湾的野生种群另有美国的地区保护等级。水坝可能挡住成鱼回河繁殖，也可能影响幼鱼入海。'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2023-1.RLTS.T19855A67373433.en', 'https://www.fisheries.noaa.gov/species/atlantic-salmon'],
    },
  ],
  observation: {
    prompt: '比较砾石上方的幼鱼和蓝色海水里的大鱼。哪张图的鱼身上有竖纹？哪一条的鱼身更亮？',
    images: ['./images/species/atlantic-salmon/04-observation.webp', './images/species/atlantic-salmon/05-observation.webp'],
    note: '两张都是 AI 生成示意，用来比较鱼身花纹和场景。图里没有实物尺，鱼的准确年龄和大小需另查。',
    questions: [
      { question: '大西洋鲑的卵通常藏在哪里？', answer: '河底有流水的砾石间。' },
      { question: '准备入海的小鱼身上会有什么变化？', answer: '深色竖纹会淡下去，鱼身变得更银亮。身体也会慢慢适应有盐的水。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
