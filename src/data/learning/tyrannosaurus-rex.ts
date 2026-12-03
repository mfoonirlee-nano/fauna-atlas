import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const dinosaurDirectory = 'https://www.nhm.ac.uk/discover/dino-directory/tyrannosaurus.html';
const shortArms = 'https://www.nhm.ac.uk/discover/how-did-tyrannosaurus-use-its-arms.html';

const australianMuseum = {
  title: '澳大利亚博物馆：霸王龙的骨骼、外形与分布',
  url: 'https://australian.museum/learn/dinosaurs/fact-sheets/tyrannosaurus-rex/',
  kind: 'general',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;

const habitatStudy = {
  title: '史密森学会：地狱溪地层的恐龙骨骼与沉积环境',
  url: 'https://profiles.si.edu/display/sro_152046',
  kind: 'distribution',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;

const predationStudy = {
  title: 'PNAS：愈合的鸭嘴龙尾椎与嵌入的霸王龙牙齿',
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3732924/',
  kind: 'ecology',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;

const growthStudy = {
  title: 'PeerJ：从腿骨的生长痕迹估计霸王龙的成长过程',
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12811967/',
  kind: 'ecology',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;

const extinctionEvidence = {
  title: '伦敦自然史博物馆：白垩纪末的恐龙灭绝',
  url: 'https://www.nhm.ac.uk/discover/dinosaur-extinction.html',
  kind: 'conservation',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;

export const learningSources = [australianMuseum, habitatStudy, predationStudy, growthStudy, extinctionEvidence];

export const learningProfile = {
  version: 1,
  introduction: '霸王龙有大脑袋、短前肢和粗长的尾巴。看看骨骼、牙齿和咬痕各能告诉我们什么。',
  sections: [
    {
      key: 'identity',
      title: '认识霸王龙',
      paragraphs: [
        '霸王龙是晚白垩世的一种大型肉食恐龙。它用两条后腿走路，前肢很短，每只手有两根主要手指。霸王龙指的是这个具体物种。',
      ],
      images: ['./images/species/tyrannosaurus-rex/02-observation.webp'],
      sources: [dinosaurDirectory, shortArms, australianMuseum.url],
    },
    {
      key: 'body',
      title: '大头、短手和长尾各有什么用',
      paragraphs: [
        '少量皮肤印痕留下了局部的鳞片纹路。它们提供了皮肤表面的线索，整身颜色还有待确认。',
      ],
      bodyParts: [
        { name: '大头和粗壮的牙齿', explanation: '强壮的上下颌能咬住食物，有些牙齿还能咬碎骨头。' },
        { name: '强壮的后腿与长尾', explanation: '后腿支撑身体和行走，伸在身后的尾巴帮助平衡。' },
        { name: '短前肢', explanation: '骨头能告诉我们前肢有多短。它究竟怎样用前肢，研究人员还有不同解释。' },
      ],
      images: ['./images/learning/tyrannosaurus-rex/forelimb-and-two-fingers.webp'],
      sources: [dinosaurDirectory, shortArms, australianMuseum.url],
    },
    {
      key: 'habitat',
      title: '它以前生活在哪里',
      paragraphs: [
        '霸王龙曾生活在北美洲西部，今天的美国和加拿大都发现了它的化石。一些化石所在的岩层，是从前河道和河水泛滥时沉积下来的泥沙形成的。岩层和化石一起为当时的环境提供线索。',
      ],
      images: ['./images/species/tyrannosaurus-rex/05-observation.webp'],
      sources: [dinosaurDirectory, habitatStudy.url],
    },
    {
      key: 'foraging',
      title: '怎样知道它捕过猎',
      paragraphs: [
        '霸王龙吃肉。一块鸭嘴龙类的尾骨里还嵌着霸王龙的牙，牙齿旁的骨头后来长出了一些新骨。伤口能愈合，说明这只鸭嘴龙被咬时还活着，之后又活了一段时间。',
        '霸王龙也可能吃已经死去的动物。单独一个没有愈合的咬痕，通常难以分辨是在动物活着时留下的，还是后来吃尸体时留下的。',
      ],
      sources: [predationStudy.url, dinosaurDirectory],
    },
    {
      key: 'dailyLife',
      title: '它平时怎样活动',
      paragraphs: [
        '后腿和尾巴的骨骼帮助研究人员推想它走路时的姿势。骨骼和咬痕只保留了部分线索。它在什么时段活动、会不会成群捕猎，目前还没有确切答案。',
      ],
      images: ['./images/species/tyrannosaurus-rex/06-observation.webp'],
      sources: [dinosaurDirectory, australianMuseum.url],
    },
    {
      key: 'growth',
      title: '骨头记下了怎样的成长',
      paragraphs: [
        '研究人员用显微镜观察不同大小的腿骨。骨头里有生长留下的线条，能帮助估计个体活了多久、身体长得有多快。研究使用的化石和计算方法不同，得到的成长速度也会有差别。',
      ],
      sources: [growthStudy.url],
    },
    {
      key: 'ecology',
      title: '它和哪些恐龙生活在同一片地方',
      paragraphs: [
        '三角龙和鸭嘴龙类的化石出现在霸王龙生活过的北美地区。有些骨头保留了霸王龙留下的咬痕。一起研究这些化石，能看出当地食肉恐龙和食草恐龙之间的一些联系。',
      ],
      sources: [dinosaurDirectory, habitatStudy.url, predationStudy.url],
    },
    {
      key: 'survival',
      title: '它在什么时候消失',
      paragraphs: [
        '霸王龙属于已经灭绝的非鸟恐龙。大约 6600 万年前，白垩纪结束。证据指向一次巨大的小行星撞击，它是当时大灭绝的主要原因。鸟类所属的恐龙分支延续到了今天。',
        '研究人员根据岩层和化石判断这些事件大约发生在什么时候。最后一只霸王龙在什么时候死亡，目前还无法确定。',
      ],
      sources: [dinosaurDirectory, extinctionEvidence.url],
    },
  ],
  illustrations: [
    {
      image: './images/learning/tyrannosaurus-rex/forelimb-and-two-fingers.webp',
      title: '短前肢和两根主要手指',
      alt: 'AI 科学复原示意。霸王龙侧面有短前肢、两条后腿和抬起的长尾。右下角是有两根带爪手指的前肢骨骼放大图。',
      caption: '先比较短前肢和粗壮的后腿，再在右下角的骨骼示意中数两根主要手指。颜色是复原中的选择，放大图不按比例。',
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
  observation: {
    images: ['./images/species/tyrannosaurus-rex/02-observation.webp', './images/species/tyrannosaurus-rex/04-observation.webp'],
    prompt: '找出两条后腿、短前肢和尾巴。再看看三角龙的档案，比较两种恐龙的腿和头。',
    note: '两张图均为 AI 生成的科学复原示意。画里的外观模型和颜色来自复原选择，骨骼与皮肤印痕才是研究证据。',
    questions: [
      { question: '图里的前肢很短。我们能从它的长度看出霸王龙怎样用前肢吗？', answer: '长度只是线索，还要结合关节、肌肉留下的痕迹等证据。科学家对具体用法仍有不同解释。' },
      { question: '为什么鸭嘴龙尾骨上的新骨能帮助判断它被咬时还活着？', answer: '动物要在受伤后继续活着，伤处才有时间长出新骨。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
