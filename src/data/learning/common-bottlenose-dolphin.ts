import type { SpeciesLearningProfile } from '../../types/species.js';

const noaa = 'https://www.fisheries.noaa.gov/species/common-bottlenose-dolphin';
const science = 'https://www.fisheries.noaa.gov/species/common-bottlenose-dolphin/science';
const fao = 'https://www.fao.org/4/t0725e/t0725e23.pdf';
const whistles = 'https://doi.org/10.1371/journal.pone.0106317';
const cooperation = 'https://doi.org/10.1073/pnas.2207739120';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2019-1.RLTS.T22563A156932432.en';
const taxonomy = 'https://doi.org/10.1093/zoolinnean/zlac025';
const diagram = './images/learning/common-bottlenose-dolphin/single-blowhole-at-surface.webp';
const breathe = './images/species/common-bottlenose-dolphin/04-surface-breath.webp';
const calf = './images/species/common-bottlenose-dolphin/05-adult-calf-travel.webp';

export const learningProfile = {
  version: 1,
  introduction: '宽吻海豚浮到海面时，头顶的呼吸孔露出水。它能用声音找鱼，也会用哨声与伙伴联络。',
  sections: [
    { key: 'identity', title: '认识宽吻海豚', paragraphs: [
      '宽吻海豚的学名是 Tursiops truncatus。它是海洋哺乳动物，嘴向前伸成短而粗的吻。它的背部多为灰色，肚子颜色通常浅一些。',
    ], sources: [noaa, fao] },
    { key: 'body', title: '呼吸孔长在头顶', paragraphs: [
      '宽吻海豚有肺。游到水面时，头顶的一个呼吸孔露出来，让它呼气和吸气。下潜前呼吸孔会闭上。游动时，尾鳍上下摆动推动身体前进。',
    ], images: [diagram], sources: [noaa, fao, science] },
    { key: 'habitat', title: '从海岸到外海', paragraphs: [
      '宽吻海豚出现在许多温暖或温和的海域。不同种群活动的水域各有特点，可以是海湾、河口、沿岸的浅海，也可以在更远处。研究者会结合地点、身体特征和遗传资料区分相近的瓶鼻海豚。',
    ], images: ['./images/species/common-bottlenose-dolphin/03-coastal-shelf-habitat.webp'], sources: [noaa, science, taxonomy] },
    { key: 'foraging', title: '从回声里找鱼', paragraphs: [
      '海豚发出短促的咔嗒声，再听声音碰到物体后传回的回声。这样能帮助它找到鱼或头足类。遇到鱼群时，有些海豚会合作推动鱼群聚在一起。',
    ], images: ['./images/species/common-bottlenose-dolphin/02-cooperative-fish-herding.webp'], sources: [science, noaa] },
    { key: 'dailyLife', title: '伙伴之间怎样联络', paragraphs: [
      '宽吻海豚能发出高低变化的哨声。有的哨声音调变化很有辨识度，会和某个个体相联系。研究者在纳米比亚海域的野生宽吻海豚中记录过这类声音。',
    ], sources: [whistles, noaa] },
    { key: 'growth', title: '幼豚怎样跟上母亲', paragraphs: [
      '母海豚通常一胎生一只幼豚。小海豚出生后要到水面呼吸，也会在水里喝奶。同行时，幼豚常靠近母亲的侧后方，借助她游动时形成的水流省些力。',
    ], images: [calf], sources: [noaa, science] },
    { key: 'ecology', title: '有些海豚会和渔民一起赶鱼', paragraphs: [
      '研究者在巴西南部的拉古纳记录到，有些宽吻海豚把鲻鱼群赶向岸边。渔民看到海豚特定的动作时撒网，海豚也可能抓到散开的鱼。这个例子来自当地长期的观察。',
    ], sources: [cooperation] },
    { key: 'survival', title: '全球评估和一片海湾里的情况', paragraphs: [
      'IUCN 于 2018 年评估为全球无危，2019 年发布勘误版。每片海域面临的压力各有不同，渔具缠绕和海洋污染可能伤害当地海豚。研究人员会按种群追踪数量和变化。',
    ], sources: [assessment, noaa, science] },
  ],
  observation: {
    images: [breathe, calf],
    prompt: '先在换气图找靠近水面的头顶，再看两只海豚同行时，小海豚游在大海豚的哪里。',
    note: '两张 AI 示意图供观察换气的位置和母幼相对位置。水雾的可见程度会随光线和空气湿度变化。',
    questions: [
      { question: '呼吸孔在嘴边还是在头顶？', answer: '在头顶，海豚浮上水面时就能露出来。' },
      { question: '同行图中小海豚游在大海豚的什么位置？', answer: '在大海豚的后下方，两只都面朝左边。' },
    ],
  },
  illustrations: [{
    image: diagram, title: '水面上露出一个呼吸孔',
    alt: '宽吻海豚的头浮出水面，头顶有一个小而深色的呼吸孔，背鳍在远处露出。',
    caption: '从侧上方看，头顶的一个呼吸孔已经露出水面。浅蓝色的水遮住了身体下部。',
    credit: 'Fauna Atlas · AI 生成解说示意图',
  }],
} as const satisfies SpeciesLearningProfile;
