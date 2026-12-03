import type { SpeciesLearningProfile } from '../../types/species.js';

const cats = "https://www.catsg.org/living-species-lions";
const redList = "https://doi.org/10.2305/IUCN.UK.2025-2.RLTS.T15951A280792135.en";
const group = "https://doi.org/10.1086/285079";
const huntResearch = "https://doi.org/10.1007/BF00170175";
const prey = "https://doi.org/10.1017/S0952836905007508";
const threats = "https://www.africanliondatabase.org/threats/";
const plate = "./images/learning/lion/mane-and-tail-tuft.webp";
const female = "./images/species/lion/02-adult-lioness-profile.webp";
const pride = "./images/species/lion/03-pride-resting-in-acacia-shade.webp";
const hunt = "./images/species/lion/04-cooperative-wildebeest-approach.webp";
const young = "./images/species/lion/05-communal-cub-care.webp";
const monitor = "./images/species/lion/06-camera-trap-monitoring.webp";

export const learningProfile = {
  version: 1,
  introduction: "狮群可以一起守住生活的地方，也可以分开活动。有些成年雄狮颈边有长鬃，走动时还能看到尾巴末端的毛簇。",
  sections: [
    {
      key: "identity", title: "认识它",
      paragraphs: ["狮是猫科动物，野生狮主要在撒哈拉以南非洲活动，印度西部还有一支野生种群。不同地方的狮同属一个物种。"],
      sources: [cats, redList],
    },
    {
      key: "body", title: "看看它的身体",
      paragraphs: ["成年雄狮经常长有鬃毛，颜色和长短随个体和地区变化。雌狮通常没有明显的长鬃，尾端同样可以看到一小簇毛。"],
      bodyParts: [
        { name: "颈边的鬃毛", explanation: "鬃毛围着脸和颈部，有的还延到肩部。" },
        { name: "尾巴末端的毛簇", explanation: "细尾末端的深色长毛聚在一起，像一个小刷子。" },
      ],
      images: [plate, female],
      sources: [cats],
    },
    {
      key: "habitat", title: "它的家在哪里",
      paragraphs: ["狮常活动在草原、稀树草原或开阔林地。狮群需要可以找到猎物的地方，也会去树荫等有遮蔽处休息。"],
      images: [pride],
      sources: [cats, redList],
    },
    {
      key: "foraging", title: "它怎样找到和吃下食物",
      paragraphs: ["狮会单独或合作捕猎。几只狮一起靠近猎物时，有的在中间靠近，有的从侧面移动。一项在非洲的观察发现，个体的位置可以调整。"],
      images: [hunt],
      sources: [cats, huntResearch],
    },
    {
      key: "dailyLife", title: "它怎样生活",
      paragraphs: ["狮群里的成员有时聚在一起，有时分成较小的群体走动。它们能合作守住领地，群里有小狮时，也能一起防卫。"],
      sources: [cats, group],
    },
    {
      key: "growth", title: "幼兽怎样长大",
      paragraphs: ["小狮出生后靠母乳长大，一些狮群里的雌狮会共享育幼场所。幼崽逐渐加入狮群活动，长大后开始练习跟踪和捕猎。"],
      images: [young],
      sources: [cats, group],
    },
    {
      key: "ecology", title: "它和周围的生命有什么关系",
      paragraphs: ["狮是大型捕食动物，会捕食斑马、角马等食草动物。不同地区的狮会遇到不同猎物，很多地方的狮依靠中大型有蹄类维持生活。"],
      sources: [cats, prey],
    },
    {
      key: "survival", title: "它现在过得怎么样",
      paragraphs: ["世界自然保护联盟（IUCN）2025 年的全球评估将狮列为“易危”（VU）。栖息地减少、猎物变少和人与狮发生冲突，会给不同地方的狮带来压力。"],
      images: [monitor],
      sources: [redList, threats],
    },
  ],
  observation: {
    images: [female, pride, hunt],
    prompt: "先比较全身的雌狮和树荫里的雄狮颈边，再看看草地上几只狮和远处的角马分别在哪里。",
    note: "这些都是 AI 场景示意。可以比较鬃毛和接近时的位置。想判断真实一次捕猎的过程，需要跟着观察一段时间。",
    questions: [
      { question: "哪一张容易看清雄狮颈边的长毛？", answer: "第二张。树下左侧雄狮的长鬃围着颈部。" },
      { question: "第三张里，几只狮和远处的角马之间有什么？", answer: "它们之间隔着一段草地，狮仍在接近角马。" },
    ],
  },
  illustrations: [
    {
      image: plate, title: "雄狮的鬃毛和尾端毛簇",
      alt: "AI 水彩示意中，一只带鬃雄狮侧身站在短草地上，颈周长毛延伸到肩头，尾端有一小簇深色毛。",
      caption: "从颈部沿着肩往后，可以看到雄狮的鬃毛边缘。尾巴末端也有一簇深色长毛。",
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
