import type { SpeciesLearningProfile } from '../../types/species.js';

const adw = 'https://animaldiversity.org/accounts/Hydrochoerus_hydrochaeris/';
const zoo = 'https://zoo.sandiegozoo.org/animals/capybara';
const redList = 'https://doi.org/10.2305/IUCN.UK.2016-2.RLTS.T10300A22190005.en';
const waterline = './images/learning/capybara/waterline-senses.webp';
const bank = './images/species/capybara/02-observation.webp';
const head = './images/species/capybara/03-observation.webp';
const grazing = './images/species/capybara/04-observation.webp';
const swimming = './images/species/capybara/05-observation.webp';
const young = './images/species/capybara/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: '水豚沿着岸边吃草，也会下水游泳。身体没入水中时，鼻孔、眼睛和耳朵仍可以留在水面上方。',
  sections: [
    {
      key: 'identity', title: '认识它',
      paragraphs: ['水豚是世界上体型最大的现生啮齿动物。它跟豚鼠是亲戚，身体粗壮，有一张宽宽的脸和一对小耳朵。'],
      sources: [adw, zoo],
    },
    {
      key: 'body', title: '看看它的身体',
      paragraphs: ['水豚的鼻孔、眼睛和耳朵都靠近头部上方。游到水深处时，它可以只让头露出一部分，仍能呼吸、看和听。'],
      bodyParts: [
        { name: '位置较高的鼻孔', explanation: '水豚可以把大部分身体留在水下，让鼻孔露出来呼吸。' },
        { name: '脚趾间的一小片蹼', explanation: '脚趾间有部分皮肤相连，可以帮助它在水里划动。' },
      ],
      images: [waterline],
      sources: [adw],
    },
    {
      key: 'habitat', title: '它的家在哪里',
      paragraphs: ['水豚生活在南美洲，常在河流、湖泊和沼泽附近活动。它会到岸边找草吃，炎热时也可以下水降温。'],
      images: [bank],
      sources: [adw, zoo],
    },
    {
      key: 'foraging', title: '它怎样找到和吃下食物',
      paragraphs: ['水豚主要吃草，也吃一些水生植物。它能用门牙咬下草叶，再用后面的牙把食物磨碎。'],
      images: [grazing],
      sources: [adw, zoo],
    },
    {
      key: 'dailyLife', title: '它怎样生活',
      paragraphs: ['水豚常结群活动，会用不同的叫声联系。遇到危险的时候，有些水豚会跑向附近的水体，游走或潜到水下。'],
      images: [swimming],
      sources: [adw, zoo],
    },
    {
      key: 'growth', title: '幼兽怎样长大',
      paragraphs: ['小水豚出生时有毛，很快就能站起来走动。它们一开始喝奶，出生后不久也会开始啃草。'],
      images: [young],
      sources: [adw],
    },
    {
      key: 'ecology', title: '它和周围的生命有什么关系',
      paragraphs: ['水豚在岸边啃食草叶，常到访的地方，植被也会受到影响。美洲豹和一些凯门鳄会捕食水豚。它们在同一片地方生活，也通过食物联系起来。'],
      sources: [adw],
    },
    {
      key: 'survival', title: '它现在过得怎么样',
      paragraphs: ['世界自然保护联盟（IUCN）在 2016 年把水豚的全球等级列为“无危”（LC）。有些地方仍有水豚因猎捕而减少。观察当地的群体，有助于了解它们还在哪些水边生活。'],
      sources: [redList, adw],
    },
  ],
  observation: {
    images: [head, swimming],
    prompt: '先在岸边近景里找耳朵、眼睛和鼻孔，再到下水图里找这些部位，比较它们和水面的高度。',
    note: '这两张都是 AI 场景示意。下水图画的是鼻孔靠近水面的游泳姿势，水豚也能短时间潜入水中。',
    questions: [
      { question: '第二张图里，鼻孔更靠近水面还是耳朵更靠近水面？', answer: '鼻孔更靠近水面，耳朵在头顶较高的位置。' },
      { question: '水面下的脚在怎样划动？', answer: '两张图都看不见水中的脚。可以观察有水下视角的游泳视频来找答案。' },
    ],
  },
  illustrations: [
    {
      image: waterline, title: '游泳时露出鼻孔、眼睛和耳朵',
      alt: 'AI 水彩侧面近景，一只水豚游在水面，嘴边挨着水线，近侧鼻孔、眼睛和小圆耳都在水面上方。',
      caption: '水豚把大部分身体留在水里，露在水面上的鼻孔仍可以呼吸。眼睛和耳朵也位于水线以上。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
