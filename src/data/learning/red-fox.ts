import type { SpeciesLearningProfile } from '../../types/species.js';

const adw = 'https://animaldiversity.org/accounts/Vulpes_vulpes/';
const nps = 'https://www.nps.gov/articles/red-fox.htm';
const redList = 'https://doi.org/10.2305/IUCN.UK.2021-1.RLTS.T23062A193903628.en';
const australia = 'https://www.dcceew.gov.au/environment/biodiversity/threatened/publications/tap/predation-european-red-fox-2008';
const features = './images/learning/red-fox/ears-and-white-tail-tip.webp';
const listening = './images/species/red-fox/03-observation.webp';
const leap = './images/species/red-fox/04-observation.webp';
const landing = './images/species/red-fox/05-observation.webp';
const trail = './images/species/red-fox/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: '赤狐常有尖尖的耳朵和一条白尾尖的蓬松长尾。它会停下来听草丛里的动静，再朝声音附近扑过去。',
  sections: [
    {
      key: 'identity', title: '认识它',
      paragraphs: ['赤狐属于犬科，也叫红狐。常见的赤狐有红褐色毛和深色的小腿。有些赤狐的毛色偏灰或偏黑，辨认时还可以同时看看脸、耳朵和尾尖。'],
      sources: [adw, nps],
    },
    {
      key: 'body', title: '看看它的身体',
      paragraphs: ['赤狐的鼻口向前收窄，耳朵向上竖起。它的尾巴又长又蓬松，末端常有一撮浅色或白色的毛。'],
      bodyParts: [
        { name: '尖耳朵', explanation: '竖起的耳朵能帮助它留意草丛里和雪下的声音，判断小动物在哪里。' },
        { name: '蓬松的长尾', explanation: '跑跳时尾巴可以帮助身体保持平衡，野外观察时，浅色的尾尖也容易看见。' },
      ],
      images: [features],
      sources: [adw, nps],
    },
    {
      key: 'habitat', title: '它的家在哪里',
      paragraphs: ['赤狐原生于北半球许多地区，在林缘、草地和农田都能活动。人把它带到了澳大利亚，它在那里也建立了野生种群。'],
      images: [trail],
      sources: [adw, australia],
    },
    {
      key: 'foraging', title: '它怎样找到和吃下食物',
      paragraphs: ['赤狐会捕食鼠类，有时也吃昆虫、果实和别的食物。追捕藏在草里或雪下的小动物时，它可能先停下听，再跃起向下扑。'],
      images: [listening, leap],
      sources: [adw, nps],
    },
    {
      key: 'dailyLife', title: '它怎样生活',
      paragraphs: ['赤狐常独自找食物，黄昏和夜间活动较多，白天有时也能看见。赤狐用气味在活动范围内留下标记，其他赤狐经过时可能会闻到。'],
      sources: [adw, nps],
    },
    {
      key: 'growth', title: '幼兽怎样长大',
      paragraphs: ['小赤狐通常在洞里出生，刚出生时眼睛还闭着。它们先喝奶，长大一些会到洞口附近玩耍，成年狐也会带食物来。'],
      sources: [adw],
    },
    {
      key: 'ecology', title: '它和周围的生命有什么关系',
      paragraphs: ['在原生地区，赤狐会吃当地的鼠类等小动物。在澳大利亚，引入的赤狐也捕食原本生活在那里的小动物，给一些本地鸟类和哺乳动物带来压力。'],
      sources: [adw, australia],
    },
    {
      key: 'survival', title: '它现在过得怎么样',
      paragraphs: ['世界自然保护联盟（IUCN）在 2016 年完成的全球评估中，将赤狐列为“无危”（LC）。这份评估于 2021 年修订。了解赤狐在一个地方有多少，还需要当地的观察记录。'],
      sources: [redList],
    },
  ],
  observation: {
    images: [listening, leap, landing],
    prompt: '找找哪张图里的赤狐停着低头，哪张图里它的爪子离开地面，再看看最后一张的前爪在哪里。',
    note: '三张都是分别生成的 AI 场景示意。它们用来比较听、跳和落地的姿势，猎物在画面中看不到。',
    questions: [
      { question: '跃起的赤狐把前爪朝向哪里？', answer: '前爪朝身体前下方，尾巴向后伸出。' },
      { question: '哪一张里前爪最靠近鼻尖下方的草地？', answer: '最后一张。它的头压低，前爪伸到草间。' },
    ],
  },
  illustrations: [
    {
      image: features, title: '尖耳朵和白尾尖',
      alt: 'AI 水彩示意，一只红褐色赤狐侧身站在林边，耳朵尖而直，长尾末端有白毛。',
      caption: '这只赤狐的耳朵竖起，尾巴末端有一撮白毛。毛色会随个体而变化。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
