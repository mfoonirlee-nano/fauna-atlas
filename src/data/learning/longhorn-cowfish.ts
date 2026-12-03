import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '角箱鲀的身体像一个小盒子，眼睛前上方伸着两根角一样的长棘。',
  illustrations: [
    {
      image: './images/learning/longhorn-cowfish/front-horns-and-box-body.webp',
      title: '方身体前的一对长棘',
      alt: '角箱鲀的斜前方外形，头上眼旁伸出一对向前的长棘，身体的轮廓像一个盒子。',
      caption: '从两只眼睛往前上方找。两根像角的长棘分别从头的左右两边伸出来。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['角箱鲀的学名是 Lactoria cornuta，属于箱鲀科。它身上有由硬骨板组成的甲，眼睛前上方还有两根很显眼的长棘。'],
      sources: ['https://fishesofaustralia.net.au/home/species/837', 'https://lifg.australian.museum/Group.html?groupId=18EfNNlk'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '头前的长棘', explanation: '左右各一根，长在眼睛前上方。' },
        { name: '像盒子的甲', explanation: '许多块硬骨板组成外壳，身体的几个面连接起来，轮廓有清楚的棱。' },
        { name: '小鳍和细尾柄', explanation: '几片小鳍可以快速摆动。尾鳍接在较窄的尾柄上，也能帮鱼移动。' },
      ],
      images: ['./images/learning/longhorn-cowfish/front-horns-and-box-body.webp'],
      sources: ['https://fishesofaustralia.net.au/home/species/837', 'https://lifg.australian.museum/Group.html?groupId=18EfNNlk'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['角箱鲀在印度洋和西太平洋的暖水区有记录，常在礁石附近有海草、沙底的地方活动。'],
      images: ['./images/species/longhorn-cowfish/06-observation.webp'],
      sources: ['https://fishesofaustralia.net.au/home/species/837', 'https://doi.org/10.2305/IUCN.UK.2024-1.RLTS.T193635A2250846.en'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['它有时用嘴朝沙地吹水。沙粒被水流推开后，藏在沙里的小动物会露出来，角箱鲀就能在那里找食物。'],
      images: ['./images/species/longhorn-cowfish/05-observation.webp'],
      sources: ['https://fishesofaustralia.net.au/home/species/837', 'https://www.fishbase.se/summary/Lactoria-cornuta.html'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['角箱鲀会在礁边慢慢游，也能在沙底上方停留。游动时，身体外面的硬甲形状保持得很明显，身体旁的小鳍在动。'],
      images: ['./images/species/longhorn-cowfish/03-observation.webp'],
      sources: ['https://fishesofaustralia.net.au/home/species/837', 'https://www.fishbase.se/summary/Lactoria-cornuta.html'],
    },
    {
      key: 'growth',
      title: '小角箱鲀怎样长大',
      paragraphs: ['有些幼鱼会聚在河口附近，也能进入淡水和海水相混的地方。成鱼常能在岸边较浅的沙地、海草或礁石旁看到。'],
      sources: ['https://www.fishbase.se/summary/Lactoria-cornuta.html', 'https://fishesofaustralia.net.au/home/species/837'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['角箱鲀会在沙地里找小甲壳动物和其他小动物。礁石边紧邻沙地和海草时，它能在不同地方找到掩护和食物。'],
      images: ['./images/species/longhorn-cowfish/04-observation.webp'],
      sources: ['https://fishesofaustralia.net.au/home/species/837', 'https://www.fishbase.se/summary/Lactoria-cornuta.html'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）于 2023 年完成全球评估，将角箱鲀列为“无危”（LC），评估于 2024 年发布。留着礁边的沙底和海草，有助于维持它在浅海里的生活空间。'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2024-1.RLTS.T193635A2250846.en', 'https://fishesofaustralia.net.au/home/species/837'],
    },
  ],
  observation: {
    prompt: '先在斜面图找头前的两根长棘，再在侧面图看身体的棱和从后边伸出来的细尾柄。',
    images: ['./images/species/longhorn-cowfish/02-observation.webp', './images/species/longhorn-cowfish/03-observation.webp'],
    note: '两张都是 AI 生成示意，可观察前角和甲的形状。远侧的棘可能被遮住，图像并未测量棘长。',
    questions: [
      { question: '前面两根像角的长棘长在哪里？', answer: '在头部前方，左右各一根，都在眼睛前上方。' },
      { question: '为什么它的身体看着像个盒子？', answer: '身体外的硬骨板连成了有棱的甲。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
