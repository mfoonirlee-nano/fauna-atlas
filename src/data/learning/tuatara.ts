import type { SpeciesLearningProfile } from '../../types/species.js';

const conservationDepartment = 'https://www.doc.govt.nz/nature/native-animals/reptiles-and-frogs/tuatara/';
const museum = 'https://www.tepapa.govt.nz/digital-museum/explore-digital-museum/science-and-nature/tuatara-longtime-resident';
const taxonomy = 'https://doi.org/10.1007/s10592-009-9952-7';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2019-2.RLTS.T131735762A120191347.en';
const recoveryPlan = 'https://www.doc.govt.nz/globalassets/documents/science-and-technical/tsrp47.pdf';

const crest = './images/learning/tuatara/dorsal-crest.webp';
const adult = './images/species/tuatara/02-adult-female-field-marks.webp';
const burrows = './images/species/tuatara/03-seabird-island-burrow-habitat.webp';
const hunting = './images/species/tuatara/04-nocturnal-weta-foraging.webp';
const nesting = './images/species/tuatara/05-nesting-slope-female.webp';

export const learningProfile = {
  version: 1,
  introduction: '喙头蜥生活在新西兰。它长得像蜥蜴，身上有一列小小的背棘，却是现生喙头目仅存的一种动物。',
  illustrations: [
    {
      image: crest,
      title: '从头后到背部的小棘',
      alt: 'AI 绘制的成年喙头蜥侧面，棕灰斑纹的身体伏低，头后和背部有一排浅色三角形的皮棘，尾巴渐渐收细。',
      caption: '沿着头后向背部看，可以找到一排三角形皮棘。雄性展示时可以把颈背的棘竖起来。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['喙头蜥是一种爬行动物，属于喙头目。这个类群以前有其他物种，今天只剩喙头蜥这一种还生活在地球上。过去曾被分为两个物种的新西兰喙头蜥，现行分类把它们合在同一个物种里。'],
      sources: [conservationDepartment, museum, taxonomy],
    },
    {
      key: 'body',
      title: '看看它的身体',
      lead: '从头后沿着背部看，浅色的一排小尖是皮棘。',
      paragraphs: ['小尖由皮肤形成。成年雄性的颈背棘通常更明显，遇到同类时会把它们竖起来展示。不同个体的鳞片颜色可以有深有浅。'],
      bodyParts: [
        { name: '颈背棘', explanation: '从颈后沿背部排开。雄性可以把较高的棘竖起，让同类注意到。' },
        { name: '有鳞片的皮肤', explanation: '常见橄榄绿和褐色，身体不同部位的颜色也可能不同。' },
      ],
      images: [crest],
      sources: [conservationDepartment, museum],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['喙头蜥原生于新西兰，过去在主岛上也广泛分布。如今自然留下的种群主要在一些近海小岛上。那里有海岸灌丛、林地，也有海鸟挖出的土洞或可以藏身的岩缝。经保护迁回的种群也在一些安全地点生活。'],
      images: [burrows],
      sources: [conservationDepartment, assessment],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['成体常在夜里出来找食物，吃甲虫、沙螽等昆虫，也会吃蜘蛛、蚯蚓和其他小动物。很多这样的猎物能在洞口附近的落叶、草丛或松土里找到。'],
      images: [hunting],
      sources: [conservationDepartment, museum],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['虽然常在夜间活动，喙头蜥白天也会到阳光照到的地方晒暖。天太冷时，它会待在洞里。洞穴是它休息和避开恶劣天气的地方。'],
      sources: [conservationDepartment],
    },
    {
      key: 'growth',
      title: '小喙头蜥怎样长大',
      paragraphs: ['雌性可以在较开阔的土坡上挖洞、产卵，再把土盖回去。卵常需要近一年或更久才孵化。小喙头蜥孵出来后还会生长许多年，逐渐达到可以繁殖的年龄。'],
      images: [nesting],
      sources: [conservationDepartment, museum, recoveryPlan],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['有些岛上，喙头蜥和在地下挖洞的海鸟生活在一起。海鸟带来的养分能让土壤更肥沃，也支持喙头蜥常吃的小动物。海鸟的洞有时也能供喙头蜥藏身。'],
      sources: [conservationDepartment],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['世界自然保护联盟（IUCN）在 2019 年的全球评估中把喙头蜥列为无危。许多种群仍依赖安全的岛屿。老鼠等外来的哺乳动物会吃卵或幼体，也会和喙头蜥抢食小动物。'],
      curiosity: '新西兰的保护工作包括移除外来鼠类和防止它们再次被船只或装备带上岛。喙头蜥的全球评级和新西兰的保护分类各有自己的范围。',
      sources: [assessment, conservationDepartment],
    },
  ],
  observation: {
    images: [adult, burrows],
    prompt: '先在近景图上找到喙头蜥背部较矮的皮棘，再看看岛坡图的洞口藏在什么环境里。',
    note: '两幅图是 AI 生成的场景示意。背棘高低可以比较，单凭这一点难以判断个体的性别。',
    questions: [
      { question: '背棘长在哪些地方？', answer: '从头后沿颈部和背部排开，像一列小尖。' },
      { question: '洞穴对喙头蜥有什么用？', answer: '它能在洞里休息，天气太冷时也可以躲进去。' },
      { question: '为什么保护人员要防止老鼠登岛？', answer: '外来鼠类会吃喙头蜥的卵和幼体，还会吃它们需要的小动物。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
