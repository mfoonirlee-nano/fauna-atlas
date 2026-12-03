import type { SpeciesLearningProfile } from '../../types/species.js';

const museum = 'https://australian.museum/learn/animals/mammals/platypus/';
const tasmania = 'https://nre.tas.gov.au/wildlife-management/fauna-of-tasmania/mammals/echidnas-and-platypus/platypus/platypus-in-tasmania';
const billStudy = 'https://doi.org/10.1038/319401a0';
const damStudy = 'https://doi.org/10.1038/s42003-022-04038-9';
const redList = 'https://doi.org/10.2305/IUCN.UK.2016-1.RLTS.T40488A21964009.en';

const billIllustration = './images/learning/platypus/bill-and-webbed-forefoot.webp';
const underwater = './images/species/platypus/02-underwater-electroreceptive-foraging.webp';
const creek = './images/species/platypus/03-eastern-australian-stream-habitat.webp';

export const learningProfile = {
  version: 1,
  introduction: '鸭嘴兽用前脚划水，把宽喙贴近溪底找食物。它会在河岸的洞里产卵，幼兽出壳后喝母乳。',
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: [
        '鸭嘴兽披着密密的棕色毛，有一张宽喙、几只带蹼的脚，还有一条扁尾巴。它和针鼹同属单孔目，都是会下蛋、也会用乳汁养大幼兽的哺乳动物。',
      ],
      sources: [museum, tasmania],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [
        '潜入水中时，鸭嘴兽会闭合眼睛、耳孔和鼻孔。它把喙贴近河床，靠喙感受触碰，以及小动物活动时产生的微弱电信号。',
      ],
      bodyParts: [
        { name: '扁宽而柔软的喙', explanation: '既能探查溪底，也能从沙砾和落叶里筛出小动物。' },
        { name: '脚趾之间的蹼', explanation: '前脚趾之间的薄皮展开后像小桨，向后划水，把身体推向前。' },
        { name: '浓密的毛', explanation: '毛层有助于防水和保暖，让它能在凉水中活动。' },
      ],
      images: [billIllustration],
      sources: [museum, billStudy],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: [
        '鸭嘴兽原生于澳大利亚东部和塔斯马尼亚。它会下潜到淡水溪流、河道和湖泊的底部觅食，也会在土岸挖洞休息。岸边树根和草丛可遮住洞口，河岸植物也能给水面遮阴。',
      ],
      images: [creek],
      sources: [museum, tasmania],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: [
        '它常吃水底的昆虫幼虫，也会吃小虾和蠕虫。鸭嘴兽用喙在溪底翻找，捉到东西就把它暂时放在脸颊里的小囊里。回到水面后，成年鸭嘴兽再用嘴里硬硬的磨板把食物磨碎、吞下。',
      ],
      images: [underwater],
      sources: [museum],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: [
        '鸭嘴兽通常独自活动，常在黄昏或夜间下水觅食，白天在岸边的洞里休息。它需要回到水面呼吸，再潜下去找食物。当地气温、天亮的时间和食物的多少，都可能影响它出洞的时间。',
      ],
      sources: [museum],
    },
    {
      key: 'growth',
      title: '幼兽怎样长大',
      paragraphs: [
        '雌性鸭嘴兽会把潮湿的草叶等材料带进河岸的繁殖洞，通常产两枚卵。幼兽出壳后留在洞里，由母亲喂养。母鸭嘴兽的腹部皮肤能分泌乳汁，幼兽靠近这些部位吃奶，长大一些才会出洞。',
      ],
      images: ['./images/species/platypus/05-female-nesting-burrow.webp'],
      sources: [museum, tasmania],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: [
        '溪底石子间的昆虫幼虫等小动物，是鸭嘴兽的重要食物。一段溪水还要连着别的河段，鸭嘴兽才更容易换地方找食物，年轻个体也可以往外寻找自己的住处。研究者比较过几条河里鸭嘴兽的遗传资料，发现大坝可能让坝上和坝下的群体变得更加分隔。',
      ],
      sources: [museum, damStudy],
    },
    {
      key: 'survival',
      title: '它现在过得怎么样',
      paragraphs: [
        '世界自然保护联盟（IUCN）在 2014 年完成、2016 年发布的全球评估中，把鸭嘴兽列为“近危”（NT）。近危意味着它接近受到威胁的门槛，仍值得跟踪野外的变化。',
        '旱季缺水、河岸退化、污染和大型水坝造成的阻隔，都可能影响鸭嘴兽。保护工作包括恢复沿岸植物、改善水质和维持河段连通。远远看见水面上的鸭嘴兽时，可以安静地让它游过。',
      ],
      images: ['./images/species/platypus/06-stream-monitoring-and-restoration.webp'],
      sources: [redList, damStudy, museum],
    },
  ],
  observation: {
    images: [underwater, creek],
    prompt: '先在水下图中找扁宽的喙，再在溪流图中找凸出水面的身影。宽喙靠近水底的时候，哪里可能藏着它要找的小动物？',
    note: '这些是 AI 生成的场景图。可以观察喙、河床和岸边的样子，微弱的电信号需要用仪器研究。',
    questions: [
      {
        question: '鸭嘴兽潜水时闭上眼睛，靠哪个部位寻找食物？',
        answer: '它把宽而柔软的喙贴近水底，用喙感受触碰和猎物活动产生的微弱电信号。',
      },
      {
        question: '为什么保护鸭嘴兽还要照顾溪流两岸？',
        answer: '它在水里取食，也在河岸土里挖洞休息和育幼。沿岸植物能给溪水遮阴，也能给洞口提供遮蔽。',
      },
    ],
  },
  illustrations: [
    {
      image: billIllustration,
      title: '宽喙贴近水底',
      alt: 'AI 水彩示意中，鸭嘴兽在水下闭着眼，扁宽的喙贴近溪底卵石，一只前脚的足蹼像扇子一样展开。',
      caption: '鸭嘴兽潜水时会闭眼，用宽喙感受接触和微弱电信号。前足展开的蹼像宽扁的小桨，能帮助它划水。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
