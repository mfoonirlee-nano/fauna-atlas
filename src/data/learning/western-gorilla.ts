import type { SpeciesLearningProfile } from '../../types/species.js';

const zoo = "https://nationalzoo.si.edu/animals/western-lowland-gorilla";
const taxonomy = "https://www.mammaldiversity.org/taxon/1000717/";
const assessment = "https://doi.org/10.2305/IUCN.UK.2018-2.RLTS.T9404A136250858.en";
const forest = "https://doi.org/10.1126/sciadv.aar2964";
const diet = "https://doi.org/10.1002/ajpa.21118";
const social = "https://doi.org/10.1002/evan.21721";
const growth = "https://doi.org/10.1371/journal.pone.0275635";
const seeds = "https://doi.org/10.1017/S0266467415000073";

const diagram = './images/learning/western-gorilla/silverback-and-long-forearms.webp';
const fruit = './images/species/western-gorilla/02-seasonal-fruit-foraging.webp';
const habitat = './images/species/western-gorilla/03-swamp-forest-mosaic.webp';
const nest = './images/species/western-gorilla/04-daily-ground-nest.webp';
const infant = './images/species/western-gorilla/05-mother-and-infant.webp';
const monitor = './images/species/western-gorilla/06-camera-trap-monitoring.webp';

export const learningProfile = {
  version: 1,
  introduction: "看见宽肩和泛银灰的背部时，可以找找它的长臂。一只成年雄性西部低地大猩猩移动时，前臂几乎一直伸到地面。",
  sections: [
    {
      key: 'identity',
      title: "认识它",
      paragraphs: [
        "大猩猩是一种没有尾巴的类人猿。这里介绍的是西部物种，包括西部低地大猩猩和克罗斯河大猩猩两个亚种。",
      ],
      sources: [taxonomy, assessment],
    },
    {
      key: 'body',
      title: "看看它的身体",
      paragraphs: [
        "图中成年雄性的腰背和臀部呈银灰色，所以常被称为银背。图里绘的是西部低地亚种。这类成年雄性的背部、臀部和大腿上部都可能有银灰毛。",
      ],
      bodyParts: [
        { name: "长前臂", explanation: "两臂比双腿长。在地面用四肢走时，前方可以用弯起的手指关节承重。" },
        { name: "手指", explanation: "大猩猩用手拉近树枝、摘果和处理茎叶。" },
      ],
      images: [diagram],
      sources: [zoo],
    },
    {
      key: 'habitat',
      title: "它的家在哪里",
      paragraphs: [
        "西部低地亚种生活在非洲中西部的热带森林，也利用沼泽林和林间空地。克罗斯河亚种的现存范围较小，在尼日利亚和喀麦隆的边境一带有记录。",
      ],
      images: [habitat],
      sources: [assessment, forest],
    },
    {
      key: 'foraging',
      title: "它怎样找到和吃下食物",
      paragraphs: [
        "有熟果的季节，西部低地大猩猩会积极找果子，用手摘取。果实少时，它们较多吃草本植物的茎叶等食物。一些种群也会吃白蚁，食谱会随地点改变。",
      ],
      images: [fruit],
      sources: [zoo, diet],
    },
    {
      key: 'dailyLife',
      title: "它怎样生活",
      paragraphs: [
        "常见繁殖群包括一只成年银背、几只成年雌性和小大猩猩。也有独自活动的雄性。天晚时，大猩猩常将枝叶弯到一起做夜巢，像铺出一块休息的地方。",
      ],
      images: [nest],
      sources: [zoo, social],
    },
    {
      key: 'growth',
      title: "幼崽怎样长大",
      paragraphs: [
        "母亲会抱着还小的幼崽，喂它吃奶。再大一些，幼崽能趴在母亲背上移动，逐渐尝试自己吃食。野外研究发现，大猩猩往往需要多年才会再次产仔。",
      ],
      images: [infant],
      sources: [zoo, growth],
    },
    {
      key: 'ecology',
      title: "它和周围的生命有什么关系",
      paragraphs: [
        "有些种子随果肉被大猩猩吞下，又混在粪便里排出。大猩猩觅食时会在林间移动，可以把能发芽的种子带到别处。",
      ],
      sources: [seeds],
    },
    {
      key: 'survival',
      title: "它现在过得怎么样",
      paragraphs: [
        "大猩猩在 2016 年完成、2018 年修订发布的 IUCN 全球评估中为极危。猎捕、失去连续的森林、疾病都会带来风险。保护人员会巡护、监测栖息地，也会留意疾病暴发。",
      ],
      images: [monitor],
      sources: [assessment, forest],
    },
  ],
  observation: {
    images: [fruit, nest],
    prompt: "先看它取食时手和果子的距离，再看夜巢的枝叶怎样围在身体周围。",
    note: "两幅图是 AI 生成的生活示意，可用来找姿态和材料，单幅画面无法说明野生群体每天吃了多少。",
    questions: [
      { question: "为什么有的成年雄性叫银背？", answer: "背部会长出银灰色的毛。" },
      { question: "大猩猩吃下的果子如何帮助森林里的植物？", answer: "有些种子随粪便排出，被带到远离母树的地方。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "西部低地大猩猩的银背与长臂",
      alt: "一只成年雄性西部低地大猩猩侧背朝向读者，腰背到臀部的毛呈银灰色，深色长前臂撑向地面。",
      caption: "银灰色毛从腰背延向臀部，深色长臂伸向地面。观察本图的外形和姿态，手指细部由观察角度遮住。",
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
