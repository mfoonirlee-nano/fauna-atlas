import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '普通乌贼能让薄薄的鳍沿着身体两侧摆动，也能改变皮肤的颜色和花纹。它的嘴边长着一圈腕和触手。',
  illustrations: [
    {
      image: './images/learning/common-cuttlefish/mantle-fin.webp',
      title: '身体边缘的薄鳍',
      alt: '普通乌贼从斜侧面看，宽而扁的身体外缘展开一片薄鳍，眼睛和靠拢的腕在前端。',
      caption: '从眼睛向身体后方看，薄鳍沿着外缘展开。鳍像波浪一样摆动时，能帮乌贼慢慢游。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['普通乌贼的学名是 Sepia officinalis，和章鱼一样是头足类软体动物。它身子宽而扁，薄鳍沿左右两侧延伸。嘴边有八条腕和两条较长的捕食触手。'],
      sources: ['https://animaldiversity.org/accounts/Sepia_officinalis/', 'https://www.marlin.ac.uk/species/detail/1098'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '身体边缘的薄鳍', explanation: '沿身体两侧摆动，能让乌贼缓慢移动或调整方向。' },
        { name: '瞳孔', explanation: '光线很亮时，眼睛中间的瞳孔可以呈 W 形，在黑暗时会变圆。' },
        { name: '乌贼骨', explanation: '藏在身体里面，是有许多小空腔的硬壳。乌贼能调节壳里的液体，改变自己在水中浮起或下沉的程度。' },
      ],
      images: ['./images/learning/common-cuttlefish/mantle-fin.webp'],
      sources: ['https://www.marlin.ac.uk/species/detail/1098', 'https://doi.org/10.1016/j.visres.2013.02.016'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['普通乌贼见于欧洲和非洲部分沿岸的东大西洋，也见于地中海。它常在沙底、泥底和有海草的水域活动，有些地方的乌贼会随季节在浅水和较深的海水之间移动。'],
      images: ['./images/species/common-cuttlefish/04-observation.webp'],
      sources: ['https://www.marlin.ac.uk/species/detail/1098', 'https://doi.org/10.2305/IUCN.UK.2012-1.RLTS.T162664A939991.en'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['普通乌贼吃虾、蟹和小鱼。它会先靠近猎物，再突然伸出两条较长的捕食触手，用触手末端的吸盘抓住食物，送到嘴边。'],
      images: ['./images/species/common-cuttlefish/02-observation.webp'],
      sources: ['https://animaldiversity.org/accounts/Sepia_officinalis/', 'https://www.marlin.ac.uk/species/detail/1098'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['普通乌贼可以很快改变皮肤的颜色、花纹和凹凸，让自己在海底更难被看见。要迅速离开时，它也可以从身体下方的漏斗喷出水，把自己推向另一个方向。'],
      images: ['./images/species/common-cuttlefish/05-observation.webp'],
      sources: ['https://animaldiversity.org/accounts/Sepia_officinalis/', 'https://www.marlin.ac.uk/species/detail/1098'],
    },
    {
      key: 'growth',
      title: '小乌贼怎样长大',
      paragraphs: ['雌乌贼会把卵一颗颗固定在海草或水中的硬物上，看上去像一串深色的小果子。小乌贼从卵里孵出来时，已经有腕和鳍，能自己游动找食物。'],
      images: ['./images/species/common-cuttlefish/06-observation.webp'],
      sources: ['https://www.marlin.ac.uk/species/detail/1098', 'https://animaldiversity.org/accounts/Sepia_officinalis/'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['普通乌贼会捕食虾、蟹和小鱼，也可能被更大的鱼捕食。水里的海草还能给乌贼卵提供固定的位置，让卵留在有水流经过的地方。'],
      sources: ['https://www.marlin.ac.uk/species/detail/1098', 'https://animaldiversity.org/accounts/Sepia_officinalis/'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）于 2009 年完成全球评估，将普通乌贼列为“无危”（LC）。评估在 2012 年发布，目前标为“需要更新”。各地捕捞和产卵水域的状况不同，调查时还要按海域分别看。'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2012-1.RLTS.T162664A939991.en', 'https://www.marlin.ac.uk/species/detail/1098'],
    },
  ],
  observation: {
    prompt: '先在眼睛近景里看瞳孔的弯曲轮廓，再到侧身图沿身体边缘找一片有波纹的薄鳍。',
    images: ['./images/species/common-cuttlefish/03-observation.webp', './images/species/common-cuttlefish/05-observation.webp'],
    note: '两张都是 AI 生成示意。它们能帮助辨认眼睛和薄鳍的位置。腕会互相遮挡，实际光线和腕的数量要用别的资料核对。',
    questions: [
      { question: '薄鳍离嘴近，还是沿身体侧面伸向后方？', answer: '薄鳍在身体侧面，沿身体边缘一直延伸向后。' },
      { question: '哪两条附肢会突然伸长去捉食物？', answer: '两条捕食触手。食物被抓住后，再送到腕和嘴旁。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
