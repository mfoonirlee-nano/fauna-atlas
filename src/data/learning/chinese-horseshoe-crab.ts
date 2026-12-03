import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const HONG_KONG_SPECIES = 'https://bih.gov.hk/en/fast-facts/iconic-species/index-id-14.html';
const FEEDING = 'https://www.afcd.gov.hk/english/conservation/con_mar/con_mar_hor/con_mar_hor_life/con_mar_hor_life_what.html';
const GILLS = 'https://www.afcd.gov.hk/english/conservation/con_mar/con_mar_hor/con_mar_hor_life/con_mar_hor_life_bre.html';
const RIGHTING = 'https://www.afcd.gov.hk/english/conservation/con_mar/con_mar_hor/con_mar_hor_life/con_mar_hor_life_hap.html';
const MOLTING = 'https://www.afcd.gov.hk/english/conservation/con_mar/con_mar_hor/con_mar_hor_life/con_mar_hor_life_how.html';
const JUVENILE_DIET = 'https://doi.org/10.1007/s00227-015-2647-3';
const TIDAL_ACTIVITY = 'https://doi.org/10.1023/B:HYDR.0000033085.71861.63';
const IUCN_ASSESSMENT = 'https://doi.org/10.2305/IUCN.UK.2019-1.RLTS.T21309A149768986.en';
const TAIL_ILLUSTRATION = './images/learning/chinese-horseshoe-crab/tail-and-righting.webp';

export const learningProfile = {
  version: 1,
  introduction: '中华鲎的前半身像一块马蹄形的盾，身后拖着细长的尾剑。小时候它在潮滩找食物，长大后多在近岸海底活动。',
  illustrations: [
    {
      image: TAIL_ILLUSTRATION,
      title: '中华鲎怎样用尾剑撑住地面',
      alt: 'AI 解说示意。左上是完整的中华鲎背面，右下是身体侧倾、尾剑尖抵住沙地的姿势。',
      caption: '先从左上看马蹄形前壳和尾剑，再到右下找尾剑尖碰到沙地的位置。这里画的是翻身时尾剑支撑身体的一刻，示意不按比例。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: [
        '“鲎”读 hòu。中华鲎是一种海生节肢动物，学名是 Tachypleus tridentatus。它属于鲎类，和真正的螃蟹分属节肢动物的不同支系。',
        '从上方看，前面的硬壳宽而圆，后面的小壳两侧带棘，细长的尾剑从身体最后方伸出。轮廓可以帮助认识鲎类，分辨不同种还要对照更多细节。',
      ],
      sources: [HONG_KONG_SPECIES, 'https://www.marinespecies.org/aphia.php?p=taxdetails&id=238270'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      lead: '从上面容易看到硬壳和尾剑。它的脚和用来呼吸的鳃都藏在身体下面。',
      bodyParts: [
        { name: '马蹄形前壳', explanation: '像一块盾，盖住前半身和下面的步足。' },
        { name: '尾剑', explanation: '仰翻时能用它抵住地面，帮助把身体翻回来。' },
        { name: '书鳃', explanation: '位于身体下面，一层层薄片像书页，可以从水里获得氧气。' },
      ],
      paragraphs: ['在右下的翻身示意里，前壳边缘和尾剑都碰到沙面，几条步足露了出来。观察书鳃需要看另一幅清楚的腹面图。'],
      images: [TAIL_ILLUSTRATION],
      sources: [HONG_KONG_SPECIES, GILLS, RIGHTING],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: [
        '中华鲎生活在东亚到东南亚的一些海岸，中国东南沿海、日本南部和越南等地都有记录。成体大多住在近岸的沙泥海底，繁殖时会到潮水能到达的沙滩。',
        '幼鲎常在沙泥潮滩生活。潮滩是涨潮时会被水淹没、退潮时会露出来的地方。能产卵的沙滩、幼鲎长大的潮滩和成体生活的海底彼此相连。',
      ],
      images: ['./images/species/chinese-horseshoe-crab/05-juvenile-nursery-mudflat.webp'],
      sources: [IUCN_ASSESSMENT, HONG_KONG_SPECIES, 'https://doi.org/10.5179/benthos.55.15'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: [
        '鲎在沙泥上爬行时，会用身体底下的小钳寻找食物，再借其他脚把食物传到嘴边。硬壳挡住了这套动作，从上方通常只能看到它爬过的痕迹。',
        '香港一项研究推测，当地海草潮滩的幼鲎主要吃沙泥里的蠕虫、小型甲壳动物和双壳贝。',
      ],
      sources: [FEEDING, JUVENILE_DIET],
    },
    {
      key: 'dailyLife',
      title: '潮来潮去，它怎样活动',
      paragraphs: [
        '成年中华鲎大部分时间在海底活动。研究者在香港水口湾看到，潮水退去、沙滩露出后，幼鲎会爬到表面，有时在浅水洼里走动。潮水回来时，那次调查中的大多数幼鲎重新钻进了沙里。',
        '同一片潮滩，涨退潮时能看到的幼鲎数量会不同。图里的沙痕画出了成体经过的位置，光看沙痕无法知道它吃到了什么。',
      ],
      images: ['./images/species/chinese-horseshoe-crab/02-seabed-foraging-trail.webp'],
      sources: [HONG_KONG_SPECIES, TIDAL_ACTIVITY],
    },
    {
      key: 'growth',
      title: '它怎样从沙里的卵长大',
      paragraphs: [
        '繁殖时，较小的雄鲎会用脚上的抱钩抓住雌鲎后部。雌鲎在湿沙里挖窝产卵，雄鲎让卵在身体外受精。卵在沙里发育，孵化后的幼鲎会离开卵窝。',
        '幼鲎在潮滩长大。身体长大后，旧硬壳会变得太小，幼鲎就从旧壳里爬出来，这叫蜕皮。经过多次蜕皮，长大的鲎逐渐移向海中。',
      ],
      images: [
        './images/species/chinese-horseshoe-crab/03-spawning-pair-at-tide-line.webp',
        './images/species/chinese-horseshoe-crab/04-buried-egg-cluster-cutaway.webp',
      ],
      sources: [HONG_KONG_SPECIES, 'https://doi.org/10.5179/benthos.55.15', MOLTING],
    },
    {
      key: 'ecology',
      title: '幼鲎和海草有什么关系',
      paragraphs: [
        '香港研究者比较海草和动物组织中的化学线索，推测幼鲎吃的一些蠕虫和小型甲壳动物，可以从海草获得养分。这样，海草便通过这些小动物和幼鲎联系起来。',
        '海草、小动物和幼鲎都依赖这片潮滩。保护水质和海草，也有助于保护幼鲎的食物来源。',
      ],
      sources: [JUVENILE_DIET],
    },
    {
      key: 'survival',
      title: '它现在过得怎么样',
      paragraphs: [
        '世界自然保护联盟（IUCN）把中华鲎列为“濒危”（EN），表示它在野外面临很高的灭绝风险。这份全球红色名录评估在 2018 年完成，档案采用 2019 年发布的版本。',
        '捕捞会减少能繁殖的成体，海岸开发和污染也会破坏产卵滩和育幼地。保护这些彼此相连的生境、减少捕捞和干扰，能给中华鲎留下产卵和成长的地方。看到鲎或卵窝时，可以留在原地观察，避免翻动湿沙。',
      ],
      sources: [IUCN_ASSESSMENT, HONG_KONG_SPECIES],
    },
  ],
  observation: {
    prompt: '先在成年中华鲎的图里找宽大的前壳和细长的尾剑，再看幼鲎周围的湿沙。还可以和弧边招潮蟹的档案对照，找找两种动物最醒目的部位分别长在哪里。',
    note: '这些是 AI 生成的生活场景示意。图能帮助辨认外形，不能用来测量体型、确认拍摄地点或判断幼鲎吃过什么。',
    images: [
      './images/species/chinese-horseshoe-crab/01-shallow-seabed-adult-portrait.webp',
      './images/species/chinese-horseshoe-crab/05-juvenile-nursery-mudflat.webp',
    ],
    questions: [
      { question: '画面里，尾剑从壳的哪一端伸出来？', answer: '尾剑从较窄、两侧带棘的后部伸出来，宽而圆的马蹄形硬壳在另一端。' },
      { question: '为什么有成年中华鲎的海底，也需要附近的潮滩？', answer: '成体在海底生活，卵在能被潮水淹到的湿沙里发育，幼鲎又要在沙泥潮滩觅食和长大。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;

export const learningSources = [
  { title: '香港渔农自然护理署 — 鲎的食物与取食方式', url: FEEDING, kind: 'ecology', accessedAt: '2026-12-03' },
  { title: '香港渔农自然护理署 — 鲎的书鳃和呼吸', url: GILLS, kind: 'general', accessedAt: '2026-12-03' },
  { title: '香港渔农自然护理署 — 鲎怎样用尾剑翻身', url: RIGHTING, kind: 'ecology', accessedAt: '2026-12-03' },
  { title: '香港渔农自然护理署 — 鲎如何蜕皮', url: MOLTING, kind: 'ecology', accessedAt: '2026-12-03' },
] as const satisfies readonly SpeciesSource[];
