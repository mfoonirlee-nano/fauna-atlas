import type { SpeciesLearningProfile } from '../../types/species.js';

const noaa = "https://www.fisheries.noaa.gov/species/staghorn-coral";
const worms = "https://www.marinespecies.org/aphia.php?p=taxdetails&id=206989";
const plan = "https://repository.library.noaa.gov/view/noaa/8950/noaa_8950_DS1.pdf";
const assessment = "https://www.iucnredlist.org/species/133381/165860142";
const bleaching = "https://doi.org/10.1007/s00338-021-02159-x";
const larvae = "https://doi.org/10.7717/peerj.9705";
const fragments = "https://doi.org/10.1016/j.jembe.2014.04.017";
const restoration = "https://doi.org/10.1111/cobi.70168";

const diagram = './images/learning/staghorn-coral/branches-and-polyps.webp';
const branch = './images/species/staghorn-coral/02-axial-radial-corallites-macro.webp';
const thicket = './images/species/staghorn-coral/03-interlocking-thicket-fish-habitat.webp';
const bleached = './images/species/staghorn-coral/04-bleaching-versus-white-band.webp';
const nursery = './images/species/staghorn-coral/05-in-water-coral-tree-nursery.webp';
const newreef = './images/species/staghorn-coral/06-diver-outplanting-fragments.webp';

export const learningProfile = {
  version: 1,
  introduction: "鹿角珊瑚伸出一根根圆枝。靠近观察时，枝上有一个个小杯，每个里面都能住着一只珊瑚虫。",
  sections: [
    {
      key: 'identity',
      title: "认识它",
      paragraphs: [
        "鹿角珊瑚属于石珊瑚。我们常见的一丛枝条是一个群体，表面生活着许多小小的珊瑚虫。它们会造硬骨骼，从礁石上伸出细长的分枝。",
      ],
      sources: [noaa, worms],
    },
    {
      key: 'body',
      title: "看看它的身体",
      paragraphs: [
        "枝条像鹿角，每根大体呈圆柱形。珊瑚虫生活在覆盖硬骨骼的薄薄活组织里。放大以后，可以看到枝侧小杯里的珊瑚虫和它伸出的细触手。",
      ],
      bodyParts: [
        { name: "枝尖", explanation: "正在生长的枝尖会比下面的部分浅一些。" },
        { name: "骨杯和触手", explanation: "骨杯是硬骨骼上的小凹窝。活着的珊瑚虫可以伸出触手，抓住水中的小生物。" },
      ],
      images: [diagram],
      sources: [noaa, plan],
    },
    {
      key: 'habitat',
      title: "它的家在哪里",
      paragraphs: [
        "鹿角珊瑚见于加勒比海及相邻热带西大西洋礁区，长在较硬的海底。浅一些的海水能透进足够的光，珊瑚虫体内的藻能利用这些光。",
      ],
      sources: [noaa, plan],
    },
    {
      key: 'foraging',
      title: "它怎样取得食物",
      paragraphs: [
        "珊瑚虫张开细触手，捉住随水经过的小型浮游生物。有些很小的藻住在珊瑚虫体内，能借光制造养分，珊瑚虫也能获得一部分。",
      ],
      images: [branch],
      sources: [noaa, plan],
    },
    {
      key: 'dailyLife',
      title: "它怎样生活",
      paragraphs: [
        "珊瑚粘在坚硬的海底，活组织沿枝扩展。水流经过枝间，会带来浮游生物。健康枝尖通常比较浅，整片枝条突然变白时，研究人员会进一步检查活组织是否还在。",
      ],
      images: [bleached],
      sources: [noaa, plan, bleaching],
    },
    {
      key: 'growth',
      title: "它怎样长大",
      paragraphs: [
        "断下的枝只要还有活组织，并在合适的硬底上重新固定，有机会长成新的群体。成熟群体也能把卵和精子排到海水里，由受精卵发育成会游动的小幼体，后来附着到礁石上。",
      ],
      images: [nursery],
      sources: [noaa, fragments, larvae],
    },
    {
      key: 'ecology',
      title: "它和周围的生命有什么关系",
      paragraphs: [
        "细枝交错形成小小的空隙。小鱼可以在枝条之间穿游和藏身。礁区的鹿角珊瑚减少时，能给小鱼使用的枝间空间也会减少。",
      ],
      images: [thicket],
      sources: [noaa, plan],
    },
    {
      key: 'survival',
      title: "它现在过得怎么样",
      paragraphs: [
        "IUCN 评估将鹿角珊瑚列为极危，档案记录的评估年是 2021。水温过高和疾病都可能让珊瑚失去活组织。保护团队能在苗圃培育、移植珊瑚，移去之后也需要持续照看礁区。",
      ],
      images: [newreef],
      sources: [assessment, noaa, restoration],
    },
  ],
  observation: {
    images: [branch, thicket],
    prompt: "先在特写里找枝条侧面的小杯，再看看小鱼可以从哪几处枝缝穿过去。",
    note: "这些是 AI 生成的生活和结构示意。可比较枝的形状与间隙，不能据此测量真实珊瑚的生长速度或珊瑚虫数量。",
    questions: [
      { question: "鹿角状的硬枝上还有活的部分吗？", answer: "有。表面覆盖着薄薄的活组织，里面有许多珊瑚虫。" },
      { question: "鹿角珊瑚给小鱼的帮助在哪里？", answer: "交错的凸枝之间有可穿游和藏身的空隙。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "看见枝条上的珊瑚虫",
      alt: "左边是礁石上的浅褐色鹿角珊瑚群体，分枝细长呈圆柱形。右边圆框放大一段枝条，枝侧小杯旁有很细的触手。",
      caption: "每一根枝条由许多珊瑚虫共同建成。放大图可以找珊瑚虫小小的骨杯与伸出的触手。局部按不同大小绘制。",
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
