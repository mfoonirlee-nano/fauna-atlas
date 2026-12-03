import type { SpeciesLearningProfile } from '../../types/species.js';

const museum = "https://research.amnh.org/paleontology/perissodactyl/evolution/groups/rhinocerotidae";
const frozen = "https://av-sher.narod.ru/Biblio/16_boescorov_woolly_rhino.pdf";
const last = "https://doi.org/10.1093/gbe/evaf239";
const fossils = "https://paleobiodb.org/classic/checkTaxonInfo?taxon_no=54846";

const diagram = './images/learning/woolly-rhinoceros/two-horns-and-wool.webp';
const side = './images/species/woolly-rhinoceros/02-observation.webp';
const head = './images/species/woolly-rhinoceros/03-observation.webp';
const habitat = './images/species/woolly-rhinoceros/05-observation.webp';
const tail = './images/species/woolly-rhinoceros/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: "披毛犀有厚厚的毛，低垂的头上前后排着两只角。冻土保存的皮肤、毛与角，让外形复原有了更多线索。",
  sections: [
    {
      key: 'identity',
      title: "认识披毛犀",
      paragraphs: [
        "披毛犀是犀科哺乳动物，也叫长毛犀。它四腿结实，肩颈高，头向下伸，身上覆盖浓密的毛。它的身体与现生犀牛一样由四条粗腿支撑。",
      ],
      images: [side],
      sources: [museum, frozen],
    },
    {
      key: 'body',
      title: "两只角怎么排",
      paragraphs: [
        "鼻梁前方有较长的角，后面还有较短的一只。西伯利亚冻土里出土过保存两角的头部。长角从侧面看较扁，顶部与另一只短角分开。",
      ],
      bodyParts: [
        { name: "鼻角", explanation: "前角向上弯伸，许多保存的前角比后角长。" },
        { name: "厚毛", explanation: "冻土遗存保留了皮肤和部分毛发，说明它的身体有较厚的被毛。" },
      ],
      images: [diagram],
      sources: [frozen],
    },
    {
      key: 'habitat',
      title: "它以前住在哪里",
      paragraphs: [
        "披毛犀曾分布在欧亚大陆北部，常见于冰期寒冷的开阔草原。西伯利亚的冻土把一些身体材料保存了下来。化石分布告诉我们它曾在哪里出现。",
      ],
      images: [habitat],
      sources: [frozen, last, fossils],
    },
    {
      key: 'foraging',
      title: "它吃的草能留下来吗",
      paragraphs: [
        "科雷马冻土标本的胃中还有植物残留，研究人员认出了草和蒿类等植物。嘴的位置较低，可以靠近地面取食。标本里的食物是这一个体留下的线索。",
      ],
      images: [head],
      sources: [frozen],
    },
    {
      key: 'dailyLife',
      title: "它怎样在草地上活动",
      paragraphs: [
        "低头取草是依据头颈和牙齿形状作出的解释。两根角可能有多种用途，前角上可以发现磨损，单靠磨痕还很难确定它曾在何种活动中用角。",
      ],
      images: [tail],
      sources: [museum, frozen],
    },
    {
      key: 'growth',
      title: "骨头和牙能帮助判断年龄",
      paragraphs: [
        "研究人员从牙齿磨损和头骨等遗存判断标本的成长阶段。科雷马冻土保存下来的是一只成年披毛犀。野外幼兽怎样跟随母兽，现有材料能提供的细节较少。",
      ],
      sources: [frozen],
    },
    {
      key: 'ecology',
      title: "它和周围的生命有什么关系",
      paragraphs: [
        "低矮草本给披毛犀提供食物。研究人员还在一只冻土狼的胃里找到过一块晚期披毛犀组织，知道那只狼曾吃过披毛犀。怎样取得这块肉，单凭胃里的材料难以确定。",
      ],
      sources: [frozen, last],
    },
    {
      key: 'survival',
      title: "它什么时候消失",
      paragraphs: [
        "披毛犀在更新世末已经灭绝。西伯利亚一件晚期遗存约有一万四千四百年历史。不同地点的遗存时间有差异，一件保存下来的材料无法标出整个物种最后消失的日期。",
      ],
      sources: [last, fossils],
    },
  ],
  observation: {
    images: [side, head],
    prompt: "从鼻端朝耳朵方向看，哪只角先出现？再把头部和全身图放在一起，找找角、耳朵、肩部和嘴。",
    note: "两张是 AI 生成的科学复原示意。冻土遗存给前角、后角和毛被的外形提供线索，不能从图中读出真实个体的尺寸或毛色。",
    questions: [
      { question: "通常是前角还是后角更长？", answer: "前面靠鼻端的那只角更长。" },
      { question: "对着冻土遗存，研究者能怎样知道披毛犀吃过哪些植物？", answer: "有些冻土标本连胃和胃里的植物残留都保存了下来，可以辨认残留物。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "披毛犀的两只角和厚毛",
      alt: "AI 科学复原示意。一只披毛犀侧身站在稀疏草地上，毛被浓密。右侧放大的头部显示前长、后短的两只角。",
      caption: "从鼻端向眼睛方向看，先见较长的前角，再见较短的后角。两角和毛有冻土遗存为依据，图中个体姿势、毛色与长度含复原选择。",
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
} as const satisfies SpeciesLearningProfile;
