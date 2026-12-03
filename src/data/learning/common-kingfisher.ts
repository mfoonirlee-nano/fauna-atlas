import type { SpeciesLearningProfile } from '../../types/species.js';

const rspb = 'https://www.rspb.org.uk/birds-and-wildlife/kingfisher';
const account = 'https://animaldiversity.org/accounts/Alcedo_atthis/';
const birdlife = 'https://bli-prod-fd-dz-eu-bgf5eqfcf2bmgtdn.a02.azurefd.net/species/1066';
const assessmentHistory = 'https://bli-prod-fd-dz-eu-bgf5eqfcf2bmgtdn.a02.azurefd.net/species/1066/history';

export const learningProfile = {
  version: 1,
  introduction: '普通翠鸟有蓝绿的背和橙色的肚子。它会在水边枝头等候，发现小鱼就用长喙扎向水面。',
  sections: [
    {
      key: 'identity', title: '认识普通翠鸟',
      paragraphs: ['普通翠鸟是翠鸟科的小鸟。它头大、尾巴短，有蓝绿色羽毛、橙色腹部和一张尖长的喙。晴天换个角度看，背部的蓝色和绿色会有些变化。'],
      images: ['./images/species/common-kingfisher/02-body.webp'],
      sources: [rspb, account],
    },
    {
      key: 'body', title: '尖长的喙怎样帮它捕鱼',
      paragraphs: ['普通翠鸟的喙直而尖。雄性成鸟的喙通常全黑，雌性成鸟的下喙常带橙红色。还需要结合年龄等线索辨认。'],
      bodyParts: [
        { name: '长喙', explanation: '入水后可以夹住小鱼，再把鱼带回枝头。' },
        { name: '瞬膜', explanation: '又叫第三眼睑，是眼睛前可以移动的一层薄膜。入水时能护住眼睛。' },
      ],
      images: ['./images/learning/common-kingfisher/straight-bill-and-short-tail.webp'],
      sources: [rspb, account],
    },
    {
      key: 'habitat', title: '一段合适的河岸有什么',
      paragraphs: ['普通翠鸟分布在欧洲、亚洲和北非的水域附近。合适的水面下有它能捕的小鱼，岸旁有可以停歇、观察的枝条。较松软的土岸也能提供挖巢的位置。'],
      images: ['./images/species/common-kingfisher/06-habitat.webp'],
      sources: [rspb, account, birdlife],
    },
    {
      key: 'foraging', title: '先观察水面，再俯冲',
      paragraphs: ['它常停在露出水面的枝头，发现小鱼就向下扎入水中。捉到鱼后，有时会飞回枝条处理，再把鱼吞下。它也会捉水生昆虫等小动物。'],
      images: ['./images/species/common-kingfisher/04-behavior.webp'],
      sources: [rspb, account],
    },
    {
      key: 'dailyLife', title: '沿岸低飞和守候',
      paragraphs: ['普通翠鸟白天常独自活动，沿水面快速低飞，或选一处能看见猎物的枝条等候。寒冷季节，北方有些地方的水面可能结冰，一些种群会移到更温暖的地方。'],
      sources: [rspb, account, birdlife],
    },
    {
      key: 'growth', title: '土岸隧道里有个巢',
      paragraphs: ['亲鸟会在土岸挖一条隧道，卵和幼鸟在通道末端。幼鸟刚孵出时需要亲鸟喂养，等羽毛长好才飞出去，随后还要练习自己找食物。'],
      images: ['./images/species/common-kingfisher/05-life.webp'],
      sources: [rspb, account],
    },
    {
      key: 'ecology', title: '枝条、鱼和土岸各有什么用',
      paragraphs: ['水边垂下的枝条提供观察点，水里的小鱼给普通翠鸟提供食物，土岸则能挖巢。河流变脏、鱼变少或土岸被硬化时，这些生活条件也会改变。'],
      sources: [rspb, account, birdlife],
    },
    {
      key: 'survival', title: '河岸怎样给翠鸟留下空间',
      paragraphs: ['档案采用 2024 年世界自然保护联盟（IUCN）的全球无危（LC）评估，趋势记录为下降。保留自然的岸边植被、土岸和清洁水域有助于它觅食、筑巢。在水边观察时，可以离巢洞远一些。'],
      sources: [assessmentHistory, birdlife, rspb],
    },
  ],
  illustrations: [
    {
      image: './images/learning/common-kingfisher/straight-bill-and-short-tail.webp',
      title: '笔直的长喙和短短的尾巴',
      alt: 'AI 教学示意。左侧普通翠鸟雄性成鸟有蓝绿背、橙色下体、短尾和小脚。右侧头部放大图能看见黑色长直尖喙。',
      caption: '在全身图找短尾，再看头部放大图上的长喙。图画的是一只雄性成鸟，局部不按比例。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/common-kingfisher/03-detail.webp', './images/species/common-kingfisher/04-behavior.webp'],
    prompt: '在两张图上找长喙和短尾。再看看北极燕鸥的档案，比较两种鸟怎样从水面附近捉鱼。',
    note: '两张是 AI 生成情景示意，供对照站在枝头与向水面俯冲的姿态。',
    questions: [
      { question: '河边伸出的枝条可以给普通翠鸟做什么？', answer: '它能站在枝条上看水里有没有小鱼，捕到鱼后也可以回到枝头。' },
      { question: '如果把松软的岸壁全改成硬墙，翠鸟会少掉什么？', answer: '它会少一些能够挖隧道和巢穴的天然土岸。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
