import type { SpeciesLearningProfile } from '../../types/species.js';

const adw = "https://animaldiversity.org/accounts/Hydrodamalis_gigas/";
const museum = "https://www.nhm.ac.uk/discover/stellers-sea-cow-first-historical-extinction-of-marine-mammal-at-human-hands.html";
const taxonomy = "https://www.gbif.org/species/2435289";

const diagram = './images/learning/stellers-sea-cow/short-forelimbs-and-broad-fluke.webp';
const side = './images/species/stellers-sea-cow/02-observation.webp';
const detail = './images/species/stellers-sea-cow/03-observation.webp';
const habitat = './images/species/stellers-sea-cow/05-observation.webp';
const views = './images/species/stellers-sea-cow/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: "斯特勒海牛曾在寒冷的海边吃海带。它身体粗大，头和前肢显得小，宽尾鳍向身体左右两侧展开。",
  sections: [
    {
      key: 'identity',
      title: "认识斯特勒海牛",
      paragraphs: [
        "斯特勒海牛是已经灭绝的海洋哺乳动物。它和今天的儒艮同属一科，身子比头大许多，需要到水面换气。它在寒冷浅海里吃海藻。",
      ],
      images: [side],
      sources: [adw, museum, taxonomy],
    },
    {
      key: 'body',
      title: "短前肢和宽尾鳍",
      paragraphs: [
        "小头连着大身子，前肢短，末端略弯。观察宽尾鳍时，可以沿着尾端找向左右伸出的两叶。活体外形来自骨骼和早期目击者的描述。",
      ],
      bodyParts: [
        { name: "前肢", explanation: "较短，斯特勒记过它在近岸浅水借前肢活动的样子。" },
        { name: "尾鳍", explanation: "向身体两侧水平展开，轮廓有些像鲸的尾鳍。" },
      ],
      images: [diagram],
      sources: [adw, museum],
    },
    {
      key: 'habitat',
      title: "它以前住在哪里",
      paragraphs: [
        "十八世纪的活体记录主要来自北太平洋科曼多尔群岛一带。目击者在近岸、海带多的浅水里看见过它。更古老的遗存提示它以前还到过其他海岸。",
      ],
      images: [habitat],
      sources: [adw, museum],
    },
    {
      key: 'foraging',
      title: "没有牙齿怎样吃海带",
      paragraphs: [
        "成年斯特勒海牛的嘴里没有牙齿，口中长着坚硬的角质垫。海带等大型海藻进入嘴里后，它可以用这些硬垫处理食物。",
      ],
      images: [detail],
      sources: [adw, museum],
    },
    {
      key: 'dailyLife',
      title: "它在岸边怎样活动",
      paragraphs: [
        "斯特勒记录过海牛靠近岸边，在浅水寻找海藻，有时还能看见它露出水面。海牛在开阔水域能游多快和潜多深，留下的记录还不足以给出确切答案。",
      ],
      images: [views],
      sources: [adw, museum],
    },
    {
      key: 'growth',
      title: "小海牛怎样长大",
      paragraphs: [
        "早期目击者记录过小海牛，也提到一次通常只生一只。它和其他哺乳动物一样，幼兽需要吃奶。照顾过程、什么时候开始自己找海藻，详细记录很少。",
      ],
      sources: [adw, museum],
    },
    {
      key: 'ecology',
      title: "它和海带有什么关系",
      paragraphs: [
        "海带给它提供主要食物。浅海里海带有多少，会影响海牛在那里找食物的机会。早期记载还提到季节不同，海牛的身体状态也会变化。",
      ],
      sources: [adw, museum],
    },
    {
      key: 'survival',
      title: "它什么时候消失",
      paragraphs: [
        "1741 年，斯特勒在白令岛一带留下了活体观察。后来船员和商人捕杀它们，取肉和油。伦敦自然史博物馆采用 1768 年作为灭绝年份。",
      ],
      sources: [museum, adw],
    },
  ],
  observation: {
    images: [side, views],
    prompt: "先在一幅图里从小头找到短前肢，再换个方向看尾端。看看尾鳍的两叶各向哪边展开。",
    note: "这些是 AI 生成的科学复原示意，外形依据骨骼与早期描述。皮肤颜色、褶皱和水中光照是绘画选择。",
    questions: [
      { question: "没有牙齿的成年海牛，口中有什么可以处理海带？", answer: "靠嘴里硬硬的角质垫处理食物。" },
      { question: "1741 年是哪一类历史记录？", answer: "是斯特勒观察到活海牛的年份。博物馆另用 1768 年记录灭绝。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "斯特勒海牛的短前肢和宽尾鳍",
      alt: "AI 科学复原示意。斯特勒海牛有小头、粗长身体与较短的前肢，右侧圆框从上方放大水平尾鳍的两叶。",
      caption: "侧面找到短前肢，从右侧俯视图辨认左右两叶尾鳍。身体比例参考骨骼和早期描述，姿态和皮肤细节含复原选择。",
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
} as const satisfies SpeciesLearningProfile;
