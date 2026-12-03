import type { SpeciesLearningProfile } from '../../types/species.js';

const bristol = "https://www.bio.bris.ac.uk/research/bats/China/rhinolophussinicus.htm";
const taxonomy = "https://www.mammaldiversity.org/taxon/1004746/";
const handbook = "https://doi.org/10.5281/zenodo.3808964";
const assessment = "https://doi.org/10.2305/IUCN.UK.2019-3.RLTS.T41529A22005184.en";
const roost = "https://doi.org/10.5846/stxb202011162947";
const calls = "https://doi.org/10.1111/eth.12627";
const diet = "https://doi.org/10.1016/j.agee.2026.110330";

const diagram = './images/learning/chinese-rufous-horseshoe-bat/horseshoe-noseleaf.webp';
const face = './images/species/chinese-rufous-horseshoe-bat/02-horseshoe-noseleaf-anatomy.webp';
const flight = './images/species/chinese-rufous-horseshoe-bat/03-cave-exit-flight.webp';
const caves = './images/species/chinese-rufous-horseshoe-bat/04-cave-roost-group.webp';
const forage = './images/species/chinese-rufous-horseshoe-bat/05-forest-edge-moth-foraging.webp';
const survey = './images/species/chinese-rufous-horseshoe-bat/06-passive-acoustic-monitoring.webp';

export const learningProfile = {
  version: 1,
  introduction: "中华菊头蝠脸上的鼻叶像一枚小马蹄。到天快黑时，它会从休息的洞里出去寻找飞虫。",
  sections: [
    {
      key: 'identity',
      title: "认识它",
      paragraphs: [
        "中华菊头蝠属于菊头蝠科，是会飞的哺乳动物。它的两耳伸向两侧，鼻孔附近长着几层皮褶，这些皮褶叫鼻叶。毛色深浅随个体变化，挡住鼻叶时单看毛色很难认准。",
      ],
      sources: [bristol, taxonomy],
    },
    {
      key: 'body',
      title: "看看它的身体",
      paragraphs: [
        "鼻孔外面的低圆边像一小截马蹄，往上还能看到鞍状部分和较短的披针叶。它能从鼻孔发出人耳通常听不到的超声，鼻叶帮助声音朝前传播。",
      ],
      bodyParts: [
        { name: "马蹄形鼻叶", explanation: "环在鼻孔外侧的皮褶，和上方的部分连在一起。" },
        { name: "翼膜", explanation: "皮膜由细长的手指支撑，展开后成为蝙蝠飞行的翅膀。" },
      ],
      images: [diagram],
      sources: [bristol, handbook],
    },
    {
      key: 'habitat',
      title: "它的家在哪里",
      paragraphs: [
        "它在中国、印度、尼泊尔、缅甸和越南有记录。洞穴能提供白天歇脚的位置，附近林缘、湿润山地林和林下是夜里找飞虫的地方。",
      ],
      images: [caves],
      sources: [taxonomy, handbook],
    },
    {
      key: 'foraging',
      title: "它怎样找到和吃下食物",
      paragraphs: [
        "在暗处，它听自己发出的声音碰到物体后弹回来的回声。飞虫拍翅时，回声也会变化。中华菊头蝠会从空中追捕，也能从枝头等停靠处起飞捕虫。",
      ],
      images: [forage],
      sources: [bristol, calls],
    },
    {
      key: 'dailyLife',
      title: "它怎样生活",
      paragraphs: [
        "黄昏后它会离开白天的歇脚处去觅食。有些群体在冬天会集中在洞里休眠。湖南湘西的长期观察记录了当地群体进洞和苏醒的季节，其他地方的时间还要分别观察。",
      ],
      images: [flight],
      sources: [bristol, roost],
    },
    {
      key: 'growth',
      title: "小蝙蝠怎样长大",
      paragraphs: [
        "幼蝠出生后要喝母乳，过一段时间才会飞。湘西的洞穴调查发现，当地群体用较隐蔽的洞段繁育，那里需要保持安静。",
      ],
      sources: [handbook, roost],
    },
    {
      key: 'ecology',
      title: "它和周围的生命有什么关系",
      paragraphs: [
        "飞虫给中华菊头蝠提供食物。中国南方研究记录到，这种蝙蝠也会捕食部分农林害虫。一个地点或季节的食物清单，只能说明那里当时发生的情况。",
      ],
      sources: [bristol, diet],
    },
    {
      key: 'survival',
      title: "它现在过得怎么样",
      paragraphs: [
        "IUCN 的 2019 年全球评估将中华菊头蝠列为无危。休息洞穴和附近觅食林地仍需要照顾。监测人员能在洞外放置录音设备记录活动，单凭一段相似的叫声往往很难确认种类。",
      ],
      images: [survey],
      sources: [assessment, bristol, calls],
    },
  ],
  observation: {
    images: [face, flight],
    prompt: "在倒挂图里找鼻孔外侧的马蹄形皮褶，再在黄昏的洞口图里找找飞出去的蝙蝠。",
    note: "两张图是 AI 生成的观察示意。图中只能看到外部形状，声音方向和频率需要测量。",
    questions: [
      { question: "鼻孔前方的弧形皮褶叫什么？", answer: "它是鼻叶的一部分，轮廓像小马蹄。" },
      { question: "中华菊头蝠夜里怎样知道附近有飞虫？", answer: "它发出超声，再从飞虫拍翅时弹回的回声获得线索。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "中华菊头蝠的马蹄形鼻叶",
      alt: "正脸示意中，一只红褐色中华菊头蝠的鼻孔周围有弯曲的马蹄形皮褶，其上是中央鞍状结构和短三角形尖端，两耳立起。",
      caption: "先找鼻孔外侧的弧形皮褶，再找上方的鞍状部分和短短的三角尖端。鼻叶的细节是识别线索之一。",
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
