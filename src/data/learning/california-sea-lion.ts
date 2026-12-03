import type { SpeciesLearningProfile } from '../../types/species.js';

const noaa = 'https://www.fisheries.noaa.gov/species/california-sea-lion';
const pinnipeds = 'https://oceanservice.noaa.gov/facts/seal-sealion.html';
const taxonomy = 'https://www.mammaldiversity.org/taxon/1005908/';
const assessment = 'https://www.iucnredlist.org/species/41666/294651011';

const diagram = './images/learning/california-sea-lion/small-external-ear.webp';
const ear = './images/species/california-sea-lion/02-observation.webp';
const walking = './images/species/california-sea-lion/04-observation.webp';
const swimming = './images/species/california-sea-lion/05-observation.webp';
const resting = './images/species/california-sea-lion/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: '加州海狮的头侧有一片小耳朵。它用前鳍划水，到了岸上还能把后鳍转到身体下方，几步走到休息的地方。',
  sections: [
    {
      key: 'identity',
      title: '认识加州海狮',
      paragraphs: ['加州海狮的学名是 Zalophus californianus，属于海狮科。它是用肺呼吸的海洋哺乳动物。成年雄性的体形通常比成年雌性大，长大后有些雄性的额头会显得更高。'],
      sources: [taxonomy, noaa],
    },
    {
      key: 'body',
      title: '小耳廓长在哪里',
      paragraphs: ['从侧面看，眼睛后方能找到一片凸起的小耳廓。加州海狮还长着宽长的前鳍。在岸上，前鳍和转到身体下方的后鳍能托住身体。'],
      images: [diagram, walking],
      sources: [noaa, pinnipeds],
    },
    {
      key: 'habitat',
      title: '海里找食物，陆地上休息',
      paragraphs: ['加州海狮生活在北美洲西侧的太平洋沿岸，也进入加利福尼亚湾。它会游到近海找食物，再回到海滩、岩岸或可以爬上的浮台。加利福尼亚州和墨西哥沿岸的一些岛屿是育幼的地方。'],
      images: [resting],
      sources: [noaa, assessment],
    },
    {
      key: 'foraging',
      title: '它怎样追上鱼',
      paragraphs: ['长前鳍推水时，身体能向前游，也能改变方向。加州海狮会追捕鲱鱼、鳀鱼、鱿鱼等动物。它们到哪里找食物，会随附近有哪些鱼群而变化。'],
      images: [swimming],
      sources: [noaa, pinnipeds],
    },
    {
      key: 'dailyLife',
      title: '在岸边听见一阵叫声',
      paragraphs: ['有时一块岩岸上会躺着许多只加州海狮。它们能发出短而响的叫声。繁殖季后，许多成年雄性沿海岸北上觅食，雌性和还在吃奶的幼仔常留在育幼地附近。'],
      sources: [noaa, assessment],
    },
    {
      key: 'growth',
      title: '海狮妈妈怎样找到幼仔',
      paragraphs: ['母海狮通常生一只幼仔。母亲出海找食物，回来后会用叫声和嗅觉辨认自己的幼仔，再让它喝奶。小海狮长大以后，才逐步学会独立找食物。'],
      sources: [noaa],
    },
    {
      key: 'ecology',
      title: '海狮和它周围的猎物',
      paragraphs: ['加州海狮吃的小鱼和鱿鱼，也是一些海鸟和其他海洋哺乳动物的食物。遇到海水偏暖的年份，人们会在较北的海域看到一些雌海狮。研究者认为，它们可能在跟随猎物移动。'],
      sources: [noaa, assessment],
    },
    {
      key: 'survival',
      title: '读懂全球和当地的记录',
      paragraphs: ['IUCN 在 2025 年完成全球评估，2026 年发布，列为无危。不同海岸附近的情况会变，废弃渔具缠绕和食物不足都可能影响当地海狮。海狮密集休息时，从远处观察可以给它们留出空间。'],
      sources: [assessment, noaa],
    },
  ],
  observation: {
    images: [ear, walking],
    prompt: '先找到头侧近景中的眼睛，再往后找短小的耳廓。到第二幅图看看哪几片鳍接触地面。',
    note: '两张都是 AI 科学情景示意，适合观察耳廓和岸上姿势。步态的先后顺序要用连续影像观察。',
    questions: [
      { question: '小耳廓在眼睛前面还是后面？', answer: '它在眼睛后方，像一片小小的尖耳朵。' },
      { question: '岸上图里，两片后鳍摆在哪里？', answer: '一片收在身体下方，另一片向后伸，都贴近地面。' },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: '眼睛后面的一小片耳廓',
      alt: '侧面看一只在岩岸的加州海狮，眼睛后方有小而尖的外耳，近侧前鳍撑地。',
      caption: '从眼睛往后看，头侧凸出的一小片是外耳廓。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
