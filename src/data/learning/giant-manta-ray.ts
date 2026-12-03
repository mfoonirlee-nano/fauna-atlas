import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '双吻前口蝠鲼像一块在海里游动的大菱形。嘴旁有两片能展开的头鳍，能帮它把水引向嘴里。',
  illustrations: [
    {
      image: './images/learning/giant-manta-ray/cephalic-fins.webp',
      title: '嘴两旁展开的头鳍',
      alt: '双吻前口蝠鲼从前方略斜处看，两片宽大的胸鳍向左右伸展，宽嘴两旁各有一片展开的头鳍。',
      caption: '正前方的宽口两旁各伸出一片头鳍。它们在滤食时能把水引向嘴里。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['双吻前口蝠鲼的学名是 Mobula birostris。它和鲨鱼一样属于软骨鱼，是体形很大的鳐类。它和其他蝠鲼外形相似，辨认时要把背腹花纹和皮肤等多处特征一起看。'],
      sources: ['https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=27290', 'https://doi.org/10.1007/s10641-025-01727-2'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '宽大的胸鳍', explanation: '从身体向两侧伸展，上下摆动，把扁平的身体向前推。' },
        { name: '两片头鳍', explanation: '靠近嘴的左右两边，张开时能把水引向嘴。' },
        { name: '腹面的斑点', explanation: '研究者会拍下斑点和其他花纹，把不同时间看到的同一条鱼认出来。' },
      ],
      images: ['./images/learning/giant-manta-ray/cephalic-fins.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/giant-manta-ray', 'https://doi.org/10.1007/s10641-025-01727-2'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['双吻前口蝠鲼出现在热带、亚热带及部分温带海域。它会经过外海的岛屿、海山和一些有丰富食物的近岸水域。海山是从海底隆起、顶端还在水面下的山。'],
      sources: ['https://www.fisheries.noaa.gov/species/giant-manta-ray', 'https://doi.org/10.2305/IUCN.UK.2022-1.RLTS.T198921A214397182.en'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['它张开嘴游过小动物聚集的海水，把水引进口中。鳃旁的过滤结构让水流过去，留下小型甲壳动物等浮游动物。有记录显示，一些个体会反复游经食物多的一小片水域。'],
      images: ['./images/species/giant-manta-ray/05-observation.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/giant-manta-ray'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['双吻前口蝠鲼经常独自游动，也会在食物多的地方与同类聚集。它能从近岸游向外海，还会潜入更深的水层。不同海域和季节里，能看见它的时间和水深会变化。'],
      images: ['./images/species/giant-manta-ray/02-observation.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/giant-manta-ray'],
    },
    {
      key: 'growth',
      title: '小蝠鲼怎样长大',
      paragraphs: ['小蝠鲼在母体内发育，出生时已经能游。双吻前口蝠鲼通常一胎只生一条幼鱼，两次生小鱼之间可能隔上好几年。研究者对野外幼鱼的成长还有不少问题。'],
      sources: ['https://www.fisheries.noaa.gov/species/giant-manta-ray', 'https://doi.org/10.2305/IUCN.UK.2022-1.RLTS.T198921A214397182.en'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['有些个体会回到礁边特定的位置。小鱼靠近时，可能从蝠鲼身上啄走寄生动物。研究者把观察到这类互动的地点叫作清洁站。'],
      images: ['./images/species/giant-manta-ray/06-observation.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/giant-manta-ray', 'https://www.fisheries.noaa.gov/s3/2024-10/Recovery-Status-Review-for-Giant-Manta-Ray_508.pdf'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）在 2019 年完成双吻前口蝠鲼的全球评估，列为“濒危”（EN），2022 年发布修订版。旧评估早于大西洋上一种相似蝠鲼正式命名。针对性的捕捞和误捕都会影响这种生得慢的鱼。'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2022-1.RLTS.T198921A214397182.en', 'https://doi.org/10.1007/s10641-025-01727-2', 'https://www.fisheries.noaa.gov/species/giant-manta-ray'],
    },
  ],
  observation: {
    prompt: '在正面图里找嘴边的一对头鳍，再到腹面图里找身体中间的深色斑点。它们分别长在哪里？',
    images: ['./images/species/giant-manta-ray/03-observation.webp', './images/species/giant-manta-ray/04-observation.webp'],
    note: '两张图都是 AI 生成示意，可以比较不同视角。图中的斑点只帮助观察位置，野外辨认个体要比对真实照片。',
    questions: [
      { question: '靠近嘴的两片头鳍，能帮它做什么？', answer: '张口游动时，头鳍会把水引向嘴，让它从水里滤出食物。' },
      { question: '游泳时上下摆动的大片鱼鳍在哪里？', answer: '在身体的两侧，是左右两片宽大的胸鳍。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
