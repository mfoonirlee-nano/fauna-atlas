import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '海獭住在北太平洋近岸。它能潜到海底找食物，也会仰躺在水面上吃。',
  illustrations: [
    {
      image: './images/learning/sea-otter/rock-anvil.webp',
      title: '把石头放在肚子上',
      alt: '海獭仰浮在水面，腹部托着一块灰石，用两只前爪将深色贻贝靠在石头上。',
      caption: '有的海獭把石头放在肚子上，拿着带壳的猎物往石头上敲。用不用工具，也会随地点和猎物改变。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['海獭是一种鼬科哺乳动物，学名 Enhydra lutris。它的脸带着长触须，前爪短，后脚宽，身体披着密毛。它能在海里觅食、休息和照顾幼崽。'],
      sources: ['https://www.mammaldiversity.org/taxon/1005842/', 'https://www.canada.ca/en/environment-climate-change/services/species-risk-public-registry/cosewic-assessments-status-reports/sea-otter-2022.html'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '密毛', explanation: '细密的毛能留住空气，减少身体在冷水中丢失的热。' },
        { name: '宽后足', explanation: '脚趾间有蹼，后脚摆起来像两把桨，帮助它游泳。' },
        { name: '小前爪', explanation: '前爪灵活，能在石头和沙里摸找猎物，也能抓住硬壳。' },
      ],
      images: ['./images/species/sea-otter/02-surface-fur-grooming.webp'],
      sources: ['https://www.canada.ca/en/environment-climate-change/services/species-risk-public-registry/cosewic-assessments-status-reports/sea-otter-2022.html', 'https://doi.org/10.1242/jeb.181347'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['海獭分布在北太平洋沿岸，从亚洲东北岸、阿留申群岛到北美洲西岸。它会在岩礁和巨藻林里觅食，也会利用海湾等较避风的水域。'],
      images: ['./images/species/sea-otter/03-rocky-kelp-forest-habitat.webp'],
      sources: ['https://www.canada.ca/en/environment-climate-change/services/species-risk-public-registry/cosewic-assessments-status-reports/sea-otter-2022.html', 'https://www.fws.gov/species/southern-sea-otter-enhydra-lutris-nereis'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['海獭会潜到底部找海胆、螃蟹和贝类等猎物，再把食物带到水面。有些个体碰到难打开的贝壳，会把石头当作硬垫子，在上面敲壳。研究者在不同海岸发现，工具使用的频率差别很大。'],
      images: ['./images/learning/sea-otter/rock-anvil.webp'],
      sources: ['https://www.fws.gov/species/southern-sea-otter-enhydra-lutris-nereis', 'https://doi.org/10.1093/beheco/aru220'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['海獭在觅食之外，还会花不少时间梳理毛发。在水面仰浮时，它可以用前爪理顺身上的毛，让毛层更容易留住空气。休息时，有些海獭会在同一片水面上聚在一起。'],
      sources: ['https://www.canada.ca/en/environment-climate-change/services/species-risk-public-registry/cosewic-assessments-status-reports/sea-otter-2022.html', 'https://doi.org/10.1126/science.abf4557'],
    },
    {
      key: 'growth',
      title: '幼崽怎样长大',
      paragraphs: ['母海獭通常一胎生一只，幼崽早期靠母乳生活。母亲会把小幼崽托在身前，替它梳毛。幼崽通常要依赖母亲好几个月，随后才逐步自己找食物。'],
      images: ['./images/species/sea-otter/05-mother-carrying-pup.webp'],
      sources: ['https://www.canada.ca/en/environment-climate-change/services/species-risk-public-registry/cosewic-assessments-status-reports/sea-otter-2022.html', 'https://www.fws.gov/species/southern-sea-otter-enhydra-lutris-nereis'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['有些岩礁上，海胆会吃巨藻。海獭在这些地方捕食海胆，巨藻受到的啃食可能减少。海水、猎物数量和其他捕食者也能改变这种关系，各地的巨藻林会有不同的结果。'],
      sources: ['https://doi.org/10.2307/2937159', 'https://www.canada.ca/en/environment-climate-change/services/species-risk-public-registry/cosewic-assessments-status-reports/sea-otter-2022.html'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: [
        '世界自然保护联盟（IUCN）于 2020 年完成的全球评估将海獭列为“濒危”（EN）。过去的毛皮捕猎让很多地方失去了海獭。保护与迁地后，一些地方重新出现了海獭，恢复的程度各不相同。',
        '如果油沾到毛上，毛里的空气就不容易留住，海獭会更快失去体温。长期观察与减少漏油有助于保护它。',
      ],
      sources: ['https://doi.org/10.2305/IUCN.UK.2021-3.RLTS.T7750A219377647.en', 'https://www.canada.ca/en/environment-climate-change/services/species-risk-public-registry/cosewic-assessments-status-reports/sea-otter-2022.html'],
    },
  ],
  observation: {
    prompt: '看梳毛图里的前爪和后脚，再在觅食图里找灰色的石头，以及前爪托住的贝壳。',
    images: ['./images/species/sea-otter/02-surface-fur-grooming.webp', './images/species/sea-otter/04-stone-anvil-mussel-foraging.webp'],
    note: '两张都是 AI 生成的场景示意，能用来比较姿势和道具。要知道某只海獭多常用石头，得记录它多次觅食。',
    questions: [
      { question: '仰浮的海獭怎样借石头打开贝壳？', answer: '有些海獭会把石头托在腹部当垫板，用前爪抓住贝壳向石板敲。' },
      { question: '海獭把密毛梳整齐，有什么用？', answer: '毛层能留住空气，减少身体在冷海水里的散热。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
