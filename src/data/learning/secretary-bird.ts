import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const zoo = 'https://animals.sandiegozoo.org/animals/secretary-bird';
const south = 'https://www.birdlife.org.za/red-data-book/red-list/secretarybird/';
const sanbi = {
  title: '南非国家生物多样性研究所：蛇鹫的形态和生活史',
  url: 'https://www.sanbi.org/animal-of-the-week/secretarybird/',
  kind: 'general',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;
const iucn = {
  title: 'IUCN：蛇鹫 2020 年 4 月 30 日全球评估',
  url: 'https://www.iucnredlist.org/species/22696221/173647556',
  kind: 'conservation',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;

export const learningSources = [sanbi, iucn];

export const learningProfile = {
  version: 1,
  introduction: '蛇鹫迈开长腿走过非洲草地。它后脑的一簇黑色长羽往后伸，脸前有一片橙色裸皮。',
  sections: [
    {
      key: 'identity',
      title: '认识蛇鹫',
      paragraphs: ['蛇鹫是会飞的猛禽。它有灰色身体、黑色大腿羽和细长的腿，头后还有一束黑色长羽。'],
      images: ['./images/species/secretary-bird/02-observation.webp'],
      sources: [zoo, sanbi.url],
    },
    {
      key: 'body',
      title: '黑冠羽和离地很高的身体',
      paragraphs: ['从侧面看，黑色冠羽从后脑伸向后方。身体下方，大腿有黑羽覆盖，更靠近地面的长腿部分露在外面。'],
      bodyParts: [
        { name: '冠羽', explanation: '深色长羽从后脑长出，伸展角度会随姿势而变化。' },
        { name: '长腿', explanation: '它能在草地上迈大步，也会用脚控制某些猎物。' },
      ],
      images: ['./images/learning/secretary-bird/crest-and-long-legs.webp'],
      sources: [zoo, sanbi.url],
    },
    {
      key: 'habitat',
      title: '开阔草地里也需要树',
      paragraphs: ['蛇鹫在撒哈拉以南非洲的一些草原和疏林活动。开阔地面让它走着找食，附近较高的树能提供休息和筑巢的位置。'],
      sources: [zoo, sanbi.url, south],
    },
    {
      key: 'foraging',
      title: '草地里的食物不只有蛇',
      paragraphs: ['蛇鹫会一边走一边观察地面，捕吃昆虫、小型哺乳动物、蜥蜴或蛇等。发现一些会跑动的猎物时，可以用脚迅速踩住。'],
      images: ['./images/species/secretary-bird/06-observation.webp'],
      sources: [zoo, sanbi.url],
    },
    {
      key: 'dailyLife',
      title: '平时走路，也能飞上树',
      paragraphs: ['蛇鹫一天里常花许多时间步行。遇到要移动得较远或回到树上休息的时候，它可以起飞；飞行时，长腿向身体后方伸出。'],
      images: ['./images/species/secretary-bird/04-observation.webp'],
      sources: [zoo, sanbi.url],
    },
    {
      key: 'growth',
      title: '枝条搭在树冠上',
      paragraphs: ['一对蛇鹫能在树冠上用枝条搭起宽巢，有时会继续加枝修补。幼鸟还不能自己找食物时，由亲鸟带食物回来。'],
      images: ['./images/species/secretary-bird/05-observation.webp'],
      sources: [zoo, sanbi.url],
    },
    {
      key: 'ecology',
      title: '从草地到树梢的生活范围',
      paragraphs: ['大小不同的猎物生活在开阔草地和稀疏灌丛里。蛇鹫用附近的树来休息和筑巢，整片草地及散生的树都能影响它在哪里停留。'],
      sources: [zoo, sanbi.url, south],
    },
    {
      key: 'survival',
      title: '保住能步行、觅食和筑巢的地方',
      paragraphs: ['世界自然保护联盟（IUCN）2020 年全球评估为濒危（EN），评估指出数量在下降。草原变少或被分隔，会减少蛇鹫能走动和觅食的空间。'],
      sources: [iucn.url, south, sanbi.url],
    },
  ],
  illustrations: [
    {
      image: './images/learning/secretary-bird/crest-and-long-legs.webp',
      title: '身后的黑冠羽和长腿',
      alt: 'AI 教学示意。左边的蛇鹫抬高身体在地上走，大腿有黑羽。右边放大头部，能看见朝后伸的黑冠羽和眼周橙色裸皮。',
      caption: '找找黑羽集中在头和腿的哪里。头部放大图不按比例。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/secretary-bird/02-observation.webp', './images/species/secretary-bird/04-observation.webp'],
    prompt: '找长腿在地上和空中分别朝哪边伸。也可以和金雕不同飞行姿势里的身体、尾部和脚比一比。',
    note: 'AI 生成情景示意。画面展示步行和飞行姿势，可比较腿的位置。',
    questions: [
      { question: '蛇鹫虽然常在地上走，能飞起来吗？', answer: '能。飞行图中翅膀展开，长腿向后伸。' },
      { question: '在寻找食物时，长腿给它带来什么便利？', answer: '它能迈开大步，在草地上移动并接近猎物。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
