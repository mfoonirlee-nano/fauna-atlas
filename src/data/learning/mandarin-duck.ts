import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const account = 'https://animaldiversity.org/accounts/Aix_galericulata/';
const assessment = 'https://bli-prod-fd-dz-eu-bgf5eqfcf2bmgtdn.a02.azurefd.net/species/418';
const assessmentHistory = 'https://bli-prod-fd-dz-eu-bgf5eqfcf2bmgtdn.a02.azurefd.net/species/418/history';
const plumageGuide = {
  title: 'RSPB：鸳鸯成鸟外形与羽色',
  url: 'https://www.rspb.org.uk/birds-and-wildlife/mandarin-duck',
  kind: 'general',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;

export const learningSources = [plumageGuide];

export const learningProfile = {
  version: 1,
  introduction: '鸳鸯是会在树洞里筑巢的鸭。繁殖季的雄鸟身后竖着橙色羽毛，雌鸟眼后则有一条白线。',
  sections: [
    {
      key: 'identity', title: '认识鸳鸯',
      paragraphs: ['鸳鸯属于鸭科。繁殖季的雄性成鸟有红喙、白色眉纹和橙色脸旁羽毛。雌性成鸟主要呈灰褐色，白眼圈从眼后延伸成细线。'],
      images: ['./images/species/mandarin-duck/03-detail.webp'],
      sources: [plumageGuide.url, account],
    },
    {
      key: 'body', title: '像船帆的羽毛长在哪里',
      paragraphs: ['繁殖羽雄鸟有两根向上竖起的橙色羽毛，像两个小帆。它们长在翅膀靠近身体的位置。翅膀收起来时，小帆从身体后部探出来。'],
      bodyParts: [
        { name: '帆状羽', explanation: '这是辨认繁殖羽雄鸟的线索，雌鸟的折翼外形较平。' },
        { name: '蹼足', explanation: '脚趾之间的蹼能拨水，在水中帮助鸳鸯向前。' },
      ],
      images: ['./images/learning/mandarin-duck/breeding-sails-and-female-eye-stripe.webp'],
      sources: [plumageGuide.url, account],
    },
    {
      key: 'habitat', title: '一片水、一片树林',
      paragraphs: ['鸳鸯原生于东亚，生活在带树林的池塘、河流和湖岸周围。水面供它游泳和觅食，林间的树洞也可能成为巢。欧洲有一些种群是后来引入的。'],
      images: ['./images/species/mandarin-duck/06-habitat.webp'],
      sources: [account, plumageGuide.url, assessment],
    },
    {
      key: 'foraging', title: '从浅水和岸边找食物',
      paragraphs: ['鸳鸯会在浅水和岸边找食物，用喙拾起种子、坚果，也吃水里的小动物。季节一变，能找到的食物种类也会跟着变。'],
      sources: [account, assessment],
    },
    {
      key: 'dailyLife', title: '有的鸳鸯会换地方过冬',
      paragraphs: ['鸳鸯可以在安静的水面游动，也能到水边找吃的。东亚一些北方种群会随季节迁飞，部分地区的种群则大多留在原处。'],
      images: ['./images/species/mandarin-duck/02-body.webp'],
      sources: [account, assessment],
    },
    {
      key: 'growth', title: '刚孵出的鸭宝宝怎样离开树洞',
      paragraphs: ['雌鸟在树洞里孵卵。雏鸟孵出后，母鸟会到下面呼唤。小鸭还不会飞，能爬到洞口跳下去，再跟着母鸟到水边。树洞的高度和环境因巢而异。'],
      images: ['./images/species/mandarin-duck/04-behavior.webp'],
      sources: [account],
    },
    {
      key: 'ecology', title: '老树也能帮助水里的鸭',
      paragraphs: ['靠水的老树有时会留下天然空洞，给鸳鸯提供筑巢位置。落到岸边或水里的种子是它的一部分食物。小鸭离开树洞后，还需要母鸟能带它走到的水边。'],
      sources: [account, assessment],
    },
    {
      key: 'survival', title: '保护水域也保护巢树',
      paragraphs: ['档案采用 2018 年世界自然保护联盟（IUCN）的全球无危（LC）评估，记录的趋势下降。树林失去老树时，能用的巢洞也会减少。观察鸳鸯时可以离开巢树一段距离，给亲鸟留出往来的空间。'],
      sources: [assessment, assessmentHistory, account],
    },
  ],
  illustrations: [
    {
      image: './images/learning/mandarin-duck/breeding-sails-and-female-eye-stripe.webp',
      title: '橙色帆状羽和白色眼后纹',
      alt: 'AI 教学示意。繁殖羽雄鸳鸯有红喙和竖起的橙色帆状羽，右侧灰褐色雌鸟有白眼圈及向后伸的白线。',
      caption: '看左边繁殖羽雄鸟翅膀上方的小帆，再看右边雌鸟的白色眼后纹。雄鸟换羽后，样子也会变。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/mandarin-duck/03-detail.webp', './images/species/mandarin-duck/04-behavior.webp'],
    prompt: '先找雄鸟竖起的橙色羽毛和雌鸟的白色眼后纹，再在另一张图里找树洞。',
    note: '两张为 AI 生成情景示意，用来观察羽色、翅羽和巢洞位置。',
    questions: [
      { question: '从雄鸳鸯背上竖起的橙色“小帆”是什么？', answer: '它们是翅膀靠近身体、在繁殖羽阶段会竖起的羽毛。' },
      { question: '为什么水边有老树对鸳鸯有帮助？', answer: '老树可能有能筑巢的洞，小鸭出巢后还可以跟着母鸟去附近水里。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
