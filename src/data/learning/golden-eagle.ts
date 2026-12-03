import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const cornell = 'https://www.allaboutbirds.org/guide/Golden_Eagle/id';
const life = {
  title: '康奈尔鸟类学实验室：金雕的栖地、猎物和筑巢',
  url: 'https://www.allaboutbirds.org/guide/Golden_Eagle/lifehistory',
  kind: 'general',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;
const fws = 'https://www.fws.gov/species/golden-eagle-aquila-chrysaetos';
const iucn = 'https://doi.org/10.2305/IUCN.UK.2021-3.RLTS.T22696060A202078899.en';
const lead = 'https://doi.org/10.1126/science.abj3068';

export const learningSources = [life];

export const learningProfile = {
  version: 1,
  introduction: '金雕飞过山脊时，宽翅可以伸得很平。停下来细看，它后脑和脖子后面有一片金褐色羽毛。',
  sections: [
    {
      key: 'identity',
      title: '认识金雕',
      paragraphs: ['金雕是一种大型猛禽。它有深褐色的身体、宽大的翅和强壮的脚。金褐色羽毛主要集中在后脑和后颈。'],
      images: ['./images/species/golden-eagle/02-adult-flight-field-marks.webp'],
      sources: [cornell, fws],
    },
    {
      key: 'body',
      title: '金褐色羽毛在哪里',
      paragraphs: ['从侧面看，头顶后方和后颈的羽毛比脸侧和肩上的羽毛浅。光线会让这片羽毛看上去更亮。'],
      bodyParts: [
        { name: '宽翼', explanation: '张开双翼时，可以借上升气流盘旋。' },
        { name: '钩喙', explanation: '坚硬的喙尖向下弯，能撕开食物。' },
      ],
      images: ['./images/learning/golden-eagle/golden-crown-and-nape.webp'],
      sources: [cornell, fws],
    },
    {
      key: 'habitat',
      title: '山脊旁也要有猎场',
      paragraphs: ['金雕可以在山地、草原和灌丛活动。峭壁和大树能提供一些筑巢位置，周边的开阔地常有它能找到的猎物。'],
      images: ['./images/species/golden-eagle/03-open-mountain-habitat.webp'],
      sources: [life.url, fws],
    },
    {
      key: 'foraging',
      title: '先从空中找，再靠近地面',
      paragraphs: ['金雕会从空中或高处找猎物。发现野兔、地松鼠等动物时，它可以下降接近地面，然后用脚抓住猎物。'],
      images: ['./images/species/golden-eagle/04-hare-hunting-approach.webp'],
      sources: [life.url, fws],
    },
    {
      key: 'dailyLife',
      title: '沿着山坡借力',
      paragraphs: ['风遇到山坡会被抬向上，有些地面晒热也会产生上升气流。金雕伸开宽翼，能借这些气流在空中盘旋，再朝另一个方向滑翔。'],
      sources: [life.url, fws],
    },
    {
      key: 'growth',
      title: '同一片活动范围里可能有几个巢',
      paragraphs: ['金雕会在崖台或大树上用枝条筑巢。一对金雕有时在活动范围内留下多个巢，在不同年份使用其中的一个。雏鸟在巢里由亲鸟照料。'],
      images: ['./images/species/golden-eagle/05-cliff-eyrie-and-eaglet.webp'],
      sources: [life.url, fws],
    },
    {
      key: 'ecology',
      title: '草地的小动物连着金雕的食物',
      paragraphs: ['野兔和地松鼠在草地、灌丛等处寻找植物性食物，也会被金雕捕食。猎物数量和适合接近地面的开阔空间，都会影响金雕在哪些地方寻找食物。'],
      sources: [life.url, fws],
    },
    {
      key: 'survival',
      title: '给猎场和巢留出空间',
      paragraphs: ['世界自然保护联盟（IUCN）2021 年的全球评估为无危（LC）。减少铅中毒的机会，保留能觅食的开阔地，在繁殖季避免惊扰巢区，都能帮助金雕。'],
      images: ['./images/species/golden-eagle/06-distance-raptor-monitoring.webp'],
      sources: [iucn, lead, fws],
    },
  ],
  illustrations: [
    {
      image: './images/learning/golden-eagle/golden-crown-and-nape.webp',
      title: '后脑和后颈的金褐色羽毛',
      alt: 'AI 教学示意。左边是站立的金雕，右边放大头部。深褐色的脸后方是一片较浅的金褐色羽毛。',
      caption: '从眼睛往后找不同颜色的羽毛，再看它们怎样延伸到后颈。头部放大图不按比例。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/golden-eagle/02-adult-flight-field-marks.webp', './images/species/golden-eagle/03-open-mountain-habitat.webp'],
    prompt: '找空中金雕的大翼，再看看山脊旁有没有开阔地。也可以和游隼比较翅尖与整个翼面的形状。',
    note: 'AI 生成情景示意。飞行姿势和山地场景用于找轮廓和开阔环境。',
    questions: [
      { question: '金雕张翼飞翔时，翅膀是窄窄的还是比较宽？', answer: '相对于身体，翅面宽大。金雕可以借气流盘旋。' },
      { question: '山地里哪些环境给它提供了两种不同的条件？', answer: '峭壁或大树可以筑巢，周边的开阔地可以寻找猎物。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
