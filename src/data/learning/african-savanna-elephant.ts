import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

export const learningSources = [
  {
    title: "Communications Biology — Elephant trunk tip musculature reflects species differences in grasping behavior",
    url: "https://www.nature.com/articles/s42003-025-08998-6",
    kind: "general",
    accessedAt: '2026-12-03',
  },
] as const satisfies readonly SpeciesSource[];

const anatomy = learningSources[0].url;
const body = "https://doi.org/10.1017/S0030605321001605";
const assessment = "https://doi.org/10.2305/IUCN.UK.2022-2.RLTS.T181008073A223031019.en";
const movement = "https://doi.org/10.1111/oik.02996";
const diet = "https://doi.org/10.1098/rsos.230337";
const social = "https://doi.org/10.1098/rspb.2005.3361";
const growth = "https://doi.org/10.1017/S0952836901001212";
const behavior = "https://www.elephantvoices.org/elephant-ethogram/introduction.html";
const seeds = "https://doi.org/10.1111/btp.12423";

const diagram = './images/learning/african-savanna-elephant/two-trunk-tip-fingers.webp';
const forage = './images/species/african-savanna-elephant/02-seasonal-browsing.webp';
const habitat = './images/species/african-savanna-elephant/03-floodplain-habitat.webp';
const dust = './images/species/african-savanna-elephant/04-dust-bathing.webp';
const calf = './images/species/african-savanna-elephant/05-matrilineal-calf-care.webp';
const corridor = './images/species/african-savanna-elephant/06-dry-season-corridor.webp';

export const learningProfile = {
  version: 1,
  introduction: "非洲草原象伸长鼻子就能摸到地面。鼻端两处小小的指状突起，还能配合夹起细碎食物。",
  sections: [
    {
      key: 'identity',
      title: "认识它",
      paragraphs: [
        "非洲草原象是象科的大型哺乳动物。它通常有宽大的耳廓、较凹的背线和向前弯的象牙。非洲森林象是近亲，生活环境和外形有一些区别。",
      ],
      sources: [body, assessment],
    },
    {
      key: 'body',
      title: "看看它的身体",
      paragraphs: [
        "鼻子和上唇连成长鼻，肌肉带动它伸缩和弯曲。图里把鼻尖放大，能看见上缘与下缘的小突起，两处突起可以相向夹住细物。",
      ],
      bodyParts: [
        { name: "两枚鼻尖突起", explanation: "能像短手指一样合拢，用来夹起小草茎等细物。" },
        { name: "宽大的耳廓", explanation: "向头部两侧展开，观察耳朵的轮廓可以帮助辨认。" },
      ],
      images: [diagram],
      sources: [anatomy, body],
    },
    {
      key: 'habitat',
      title: "它的家在哪里",
      paragraphs: [
        "非洲草原象生活在非洲多个地区，会利用草地、灌丛、林地和季节性淹水的平地。某些地区的部分个体随季节移动，到水和食物更易获得的地方。",
      ],
      images: [habitat],
      sources: [assessment, movement],
    },
    {
      key: 'foraging',
      title: "它怎样找到和吃下食物",
      paragraphs: [
        "它会吃草、嫩枝、树叶、树皮和果实。碰到一片草，它可以弯起长鼻卷住草送进嘴。越干的季节在哪里找得到嫩草或枝叶，还要看当地和当年的雨水。",
      ],
      images: [forage],
      sources: [anatomy, diet],
    },
    {
      key: 'dailyLife',
      title: "它怎样生活",
      paragraphs: [
        "雌象亲族带着小象一起移动、找水，有时会分成小群，之后又聚到一起。象会用长鼻碰碰同伴，也会发出低沉的隆隆声。",
      ],
      images: [dust],
      sources: [social, behavior],
    },
    {
      key: 'growth',
      title: "幼象怎样长大",
      paragraphs: [
        "母象通常一次生一只幼象。刚出生的小象用嘴喝奶，慢慢开始用长鼻尝试抓草。母象和群里的其他雌象都可能近距离照看小象。",
      ],
      images: [calf],
      sources: [growth, behavior],
    },
    {
      key: 'ecology',
      title: "它和周围的生命有什么关系",
      paragraphs: [
        "它会吃下一些植物的果子，有些种子穿过肚子后仍能发芽。象在两片林地之间行走时，也能把随粪便排出的种子带到原来树木够不到的地方。",
      ],
      sources: [seeds],
    },
    {
      key: 'survival',
      title: "它现在过得怎么样",
      paragraphs: [
        "IUCN 全球评估将非洲草原象列为濒危，档案记录的评估年为 2020，随后发布并在 2022 年修订。象牙盗猎和栖息地分隔都会造成压力，留出群体能走过去的通道有助于保护。",
      ],
      images: [corridor],
      sources: [assessment, movement],
    },
  ],
  observation: {
    images: [forage, calf],
    prompt: "先看取食图里象鼻伸向哪里，再看象群图里，大象的鼻尖碰到了什么。",
    note: "这些 AI 生成的生活示意供观察姿态，亲缘、年龄或一次迁徙走了多远要靠长期记录。",
    questions: [
      { question: "放大图里鼻尖能像小手指一样夹东西的突起有几处？", answer: "上、下各一处，一共两处。" },
      { question: "大象吃果子以后，种子可能怎样到达另一片林地？", answer: "象走到别处后，有些被吞下的种子会随粪便排出来。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "会夹东西的象鼻尖",
      alt: "成年非洲草原象卷曲的鼻尖贴近草叶，右侧放大图显示鼻尖上下各一枚指状突起。",
      caption: "鼻尖上、下各有一枚短小的指状突起，两处突起配合可以夹起细物。局部放大与全身图比例不同。",
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
