import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const museum = 'https://www.nhm.ac.uk/discover/dino-directory/triceratops.html';
const specimen = 'https://www.si.edu/object/nmnhpaleobiology_3572783';
const fossilDatabase = 'https://paleobiodb.org/classic/checkTaxonInfo?taxon_no=63766';
const cranialGrowth = {
  title: 'Horner & Goodwin：三角龙头骨在生长过程中的变化',
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1635501/',
  kind: 'ecology',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;
const extinctionEvidence = {
  title: '伦敦自然史博物馆：白垩纪末的恐龙大灭绝',
  url: 'https://www.nhm.ac.uk/discover/dinosaur-extinction.html',
  kind: 'conservation',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;

export const learningSources = [cranialGrowth, extinctionEvidence];

export const learningProfile = {
  version: 1,
  introduction: '三角龙的眼睛上方有两根长角，鼻子上还有一根短角。它的头骨让我们能把角和颈盾的位置找出来。',
  sections: [
    {
      key: 'identity', title: '认识三角龙',
      paragraphs: ['三角龙是一种用四条腿走路的食草恐龙。它头后有宽大的颈盾，由头骨向后伸展形成。固体骨骼的形状是复原它外形的重要线索。'],
      images: ['./images/species/triceratops-horridus/02-observation.webp'],
      sources: [museum, specimen],
    },
    {
      key: 'body', title: '三根角长在哪里',
      paragraphs: ['两根长角长在眼睛上方，叫眉角。还有一根较短的鼻角在眼睛前方。角的化石通常保存着内部的骨芯，活着时角外还有一层角质。'],
      bodyParts: [
        { name: '眉角和鼻角', explanation: '头骨化石留下角的位置和方向。角的用途仍可结合咬痕、伤痕和其他化石研究。' },
        { name: '颈盾', explanation: '头骨后面宽阔的骨片。科学家研究过它能否保护颈部，也讨论它在展示中的作用。' },
        { name: '喙', explanation: '长在鼻角下方的嘴前端，可咬取植物。' },
      ],
      images: ['./images/learning/triceratops-horridus/three-horns-and-frill.webp'],
      sources: [museum, specimen, cranialGrowth.url],
    },
    {
      key: 'habitat', title: '它以前生活在哪里',
      paragraphs: ['三角龙生活在晚白垩世的北美洲西部。化石产地包括今天的美国。保存化石的岩层还能帮助研究者了解当时的河流、平地和植物环境。'],
      images: ['./images/species/triceratops-horridus/05-observation.webp'],
      sources: [museum, fossilDatabase, specimen],
    },
    {
      key: 'foraging', title: '植物怎样被吃进嘴里',
      paragraphs: ['三角龙吃植物。嘴前端的喙能咬下容易够到的植物，颌后面一排排牙齿组成切食物的面。牙齿和磨损痕迹为它怎样处理食物提供了线索。'],
      sources: [museum],
    },
    {
      key: 'dailyLife', title: '骨头能告诉我们怎样走路吗',
      paragraphs: ['三角龙用四肢支撑身体。研究人员可以借骨头判断它站立和走路的大致姿势。它每天什么时候找食物、会不会总和同类一起活动，化石很难给出确切答案。'],
      images: ['./images/species/triceratops-horridus/06-observation.webp'],
      sources: [museum, specimen],
    },
    {
      key: 'growth', title: '小时候的角和长大后一样吗',
      paragraphs: ['年龄不同的头骨留下了成长线索。研究人员比较一组小到大的三角龙头骨，发现较年轻个体的眉角较短，方向会随成长改变。颈盾边缘的骨突也会逐渐变平、与骨片连在一起。'],
      sources: [cranialGrowth.url],
    },
    {
      key: 'ecology', title: '从咬痕认识同一时代的动物',
      paragraphs: ['三角龙靠植物获取食物，也和大型食肉恐龙共享一些生活地点。有些三角龙骨头上发现了吻合霸王龙牙齿形状的痕迹。一条咬痕能说明那块骨头曾被咬，经过往往要靠其他化石线索判断。'],
      sources: [museum],
    },
    {
      key: 'survival', title: '三角龙什么时候消失',
      paragraphs: ['大约 6600 万年前，白垩纪末发生了一场大灭绝，三角龙所属的非鸟恐龙都消失了。岩层和化石能帮助估计这个时间，小行星撞击被认为是大灭绝的主要原因。', '三角龙的已灭绝状态来自化石和地层研究。最后一个个体何时死亡，目前没有确切的日期。'],
      sources: [museum, fossilDatabase, extinctionEvidence.url],
    },
  ],
  illustrations: [
    {
      image: './images/learning/triceratops-horridus/three-horns-and-frill.webp',
      title: '两根眉角、一根鼻角和宽颈盾',
      alt: 'AI 科学复原示意。三角龙头上有两根眉角和一根较短的鼻角，头后有宽颈盾。右侧头骨示意可用来比较这几个部位。',
      caption: '在全身复原图和头骨示意中各找三根角。头骨画的是角的骨芯和颈盾，身体颜色来自复原选择。图不按比例。',
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
  observation: {
    images: ['./images/species/triceratops-horridus/02-observation.webp', './images/species/triceratops-horridus/03-observation.webp'],
    prompt: '找出眼睛上方的角、鼻子上的角和头后的颈盾。再看霸王龙档案，比较两种恐龙的头和嘴。',
    note: '两张图是 AI 科学复原示意。头骨化石能提供形状依据，颜色和皮肤细节含复原选择。',
    questions: [
      { question: '鼻角和喙在同一个位置吗？', answer: '鼻角从鼻子上方伸出。喙在更靠下的嘴前端，能帮三角龙咬取植物。' },
      { question: '为什么小三角龙和成年三角龙的头骨看起来可能不同？', answer: '它长大的过程中，角会变长，方向会变，颈盾的边缘也会改变。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
