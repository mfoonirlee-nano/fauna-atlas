import type { SpeciesLearningProfile } from '../../types/species.js';

const mammals = 'https://www.mammaldiversity.org/taxon/1004300/';
const handbook = 'https://treatment.plazi.org/GgServer/xhtml/0380B547B657FF869FBCF812FE7BCEE7';
const nose = 'https://doi.org/10.2307/1382980';
const touch = 'https://doi.org/10.1038/nature03250';
const bubbles = 'https://doi.org/10.1038/4441024a';
const young = 'https://doi.org/10.2307/1376681';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2016-3.RLTS.T41458A22322697.en';
const adw = 'https://animaldiversity.org/accounts/Condylura_cristata/';
const diagram = './images/learning/star-nosed-mole/broad-digging-foot.webp';
const noseCloseup = './images/species/star-nosed-mole/03-nasal-star-sensory-closeup.webp';
const digging = './images/species/star-nosed-mole/02-full-body-diagnostic-profile.webp';
const belowWater = './images/species/star-nosed-mole/04-underwater-bubble-sniffing.webp';

export const learningProfile = {
  version: 1,
  introduction: '星鼻鼹用宽前脚挖土。鼻尖周围伸出一圈粉红色的触条，能帮它在泥地和水里找食物。',
  sections: [
    { key: 'identity', title: '认识住在湿地的星鼻鼹', paragraphs: [
      '星鼻鼹的学名是 Condylura cristata，是一种会挖洞也会游泳的鼹类。它的眼睛很小，深色短毛紧贴身体，最醒目的是鼻尖那圈像星星的粉红触条。',
    ], images: [digging], sources: [mammals, adw] },
    { key: 'body', title: '看看宽前脚和鼻尖的触条', paragraphs: [
      '前脚宽，脚趾末端有爪，能把土向两侧拨开。鼻子周围有 22 条软触条，两边各 11 条。触条表面密布微小的触觉结构，碰到东西时能迅速传来信息。',
    ], images: [diagram], sources: [adw, nose] },
    { key: 'habitat', title: '它的洞为什么常靠着水', paragraphs: [
      '它生活在北美东部和中部的一些湿地、沼泽和溪岸，喜欢湿润的地面。它会在岸边挖出弯曲的通道，有些洞口通向水下。',
    ], images: ['./images/species/star-nosed-mole/06-wetland-bank-burrow-cutaway.webp'], sources: [handbook, adw] },
    { key: 'foraging', title: '用触条摸出一顿饭', paragraphs: [
      '找食物时，星鼻鼹的鼻尖在地面快速点碰。碰到小虫或蚯蚓一类能吃的东西，它会用靠近嘴的短触条再摸一下，接着把食物送进嘴。',
    ], images: ['./images/species/star-nosed-mole/05-rapid-tactile-prey-detection.webp'], sources: [touch, adw] },
    { key: 'dailyLife', title: '水下的小气泡能做什么', paragraphs: [
      '星鼻鼹会潜到水里探查。研究者拍到它把一个小气泡呼到水下物体表面，再把气泡吸回鼻子。这能让气泡带着接触到的气味回到鼻孔。',
    ], images: [belowWater], sources: [bubbles] },
    { key: 'growth', title: '小星鼻鼹在哪里长大', paragraphs: [
      '星鼻鼹用植物材料在洞里铺出窝。小鼹出生后喝母乳，之后才开始出窝活动。出生时眼睛合着，鼻尖的触条贴在一起，发育一段时间才伸开。',
    ], sources: [young, adw] },
    { key: 'ecology', title: '湿地水里和土里都有食物', paragraphs: [
      '水里的昆虫幼虫和湿土里的蚯蚓都在它的食谱里。水位、湿土和岸上的植被一起为这些小动物和星鼻鼹提供生活空间。',
    ], sources: [adw, handbook] },
    { key: 'survival', title: '湿岸能给它留下什么', paragraphs: [
      'IUCN 的全球记录将星鼻鼹列为无危。星鼻鼹常依靠湿地和浅水岸边觅食、挖洞。能挖洞的湿土和与水域相连的岸边植被，是当地个体生活所需的条件。',
    ], sources: [assessment, adw] },
  ],
  observation: {
    images: [noseCloseup, belowWater],
    prompt: '在鼻子的近景里找到鼻孔和软触条，再到水下图里找紧靠鼻尖的小气泡。',
    note: '图集为 AI 科学情景示意。水下图展示气泡出现的位置，动作的先后顺序来自连续影像研究。',
    questions: [
      { question: '触条长在鼻孔周围还是眼睛周围？', answer: '粉红色的触条从两个鼻孔周围伸出。' },
      { question: '水下的小气泡紧挨着哪里？', answer: '它离鼻尖很近。' },
    ],
  },
  illustrations: [{
    image: diagram, title: '像小铲子的宽前脚',
    alt: '湿泥边的星鼻鼹伸出一只宽前脚，脚趾分开，趾尖有爪。',
    caption: '贴在湿泥上的宽前脚能把土拨开。鼻尖斜着朝向一边，部分触条互相重叠。',
    credit: 'Fauna Atlas · AI 生成解说示意图',
  }],
} as const satisfies SpeciesLearningProfile;
