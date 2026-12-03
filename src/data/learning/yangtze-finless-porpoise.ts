import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '长江江豚是生活在淡水里的小型鲸类。它的额头圆，背上没有突出的背鳍，常常只在水面露一下就潜回水下。',
  illustrations: [
    {
      image: './images/learning/yangtze-finless-porpoise/finless-back-and-tail.webp',
      title: '低低的背脊和展开的尾叶',
      alt: '一只灰色长江江豚从斜上方看，头圆钝，背部没有突出的背鳍，背中央只有一条低窄的脊，尾叶向两侧展开。',
      caption: '沿着背部正中找一条低低的脊，再向后看，尾巴末端的两片尾叶向左、右展开。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['长江江豚是生活在长江水系的哺乳动物。这里用 Neophocaena asiaeorientalis 这个学名，讲的是长江淡水里的江豚。有些分类资料把它单列为物种，也有资料把它和海里的近亲列为一个物种下的两个亚种。'],
      sources: ['https://www.mammaldiversity.org/taxon/1006446/', 'https://marinemammalscience.org/science-and-publications/list-marine-mammal-species-subspecies/', 'https://doi.org/10.1038/s41467-018-03722-x'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '低低的背脊', explanation: '背部没有高高的背鳍，只有一条狭窄的低脊，上面有细小的突起。' },
        { name: '头顶的呼吸孔', explanation: '江豚用肺呼吸，要把头顶的呼吸孔露到空气中换气。' },
        { name: '水平尾叶', explanation: '尾巴向左右展开。上下摆动时，能推动江豚向前游。' },
      ],
      images: ['./images/learning/yangtze-finless-porpoise/finless-back-and-tail.webp'],
      sources: ['https://www.mammal.cn/CN/Y1995/V15/I2/81', 'https://lkcnhm.nus.edu.sg/wp-content/uploads/sites/10/2020/12/s10rbz003-014.pdf', 'https://doi.org/10.2305/IUCN.UK.2013-1.RLTS.T43205774A45893487.en'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['这种江豚生活在长江中下游、鄱阳湖、洞庭湖及部分相通的河道。河流和湖泊连通时，江豚可以在不同的水深和水流条件间移动。'],
      images: ['./images/species/yangtze-finless-porpoise/03-connected-river-lake-habitat.webp'],
      sources: ['https://cjyzbgs.moa.gov.cn/gzdt/202512/t20251231_6480313.htm', 'https://doi.org/10.1016/j.scitotenv.2021.150782'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['江豚主要吃鱼。它在水下发出一串很短的声音，再听声音碰到物体后传回的回声。这叫回声定位，能帮助它在浑水里判断附近有没有鱼、鱼在哪边。'],
      sources: ['https://pmc.ncbi.nlm.nih.gov/articles/PMC10559091/', 'https://doi.org/10.1111/fwb.13692'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['游到水面换气时，江豚有时只露出头和短短一段背。在鄱阳湖，研究者发现水位下降或上涨时，有些江豚会在主湖和相连的支流之间移动。'],
      images: ['./images/species/yangtze-finless-porpoise/04-surface-breath.webp'],
      sources: ['https://doi.org/10.1016/j.scitotenv.2021.150782', 'https://doi.org/10.2305/IUCN.UK.2013-1.RLTS.T43205774A45893487.en'],
    },
    {
      key: 'growth',
      title: '小江豚怎样长大',
      paragraphs: ['小江豚出生后在水里游，跟随母亲并喝母乳。研究者用超声观察受到照护的母江豚，估计妊娠约一年。仅凭一张游泳图，无法判断幼仔的年龄。'],
      images: ['./images/species/yangtze-finless-porpoise/05-mother-and-calf-travel.webp'],
      sources: ['https://doi.org/10.3354/esr01179', 'https://doi.org/10.2305/IUCN.UK.2013-1.RLTS.T43205774A45893487.en'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['有些江豚的猎物会在江和湖之间来回移动。鄱阳湖的一项研究发现，江豚能在不同时间利用当地常住的鱼，也会吃在不同水域移动的鱼。江湖相通对猎物和捕食者都很重要。'],
      sources: ['https://doi.org/10.1111/fwb.13692', 'https://doi.org/10.1016/j.scitotenv.2021.150782'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['世界自然保护联盟（IUCN）在 2012 年把长江淡水江豚列为“极危”（CR）。当时这份单独的评估把它当作一个亚种，范围和这里介绍的长江淡水种群相符。', '2025 年的专项调查估算有 1426 头，比 2022 年的调查多。估计数量的回升需要继续调查，保护等级仍以正式评估为准。保护行动包括让江湖保持连通、减少航运干扰。'],
      images: ['./images/species/yangtze-finless-porpoise/06-passive-acoustic-monitoring.webp'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2013-1.RLTS.T43205774A45893487.en', 'https://www.xinhuanet.com/politics/20260130/597b750309264e9186ac584acd6de664/c.html', 'https://cjyzbgs.moa.gov.cn/gzdt/202512/t20251231_6480313.htm'],
    },
  ],
  observation: {
    prompt: '沿着外形图的背部找一找哪里平滑，再到水面图里找出露在空气中的小呼吸孔。',
    images: ['./images/species/yangtze-finless-porpoise/02-rounded-head-and-dorsal-ridge.webp', './images/species/yangtze-finless-porpoise/04-surface-breath.webp'],
    note: '两张都是 AI 生成示意，可以用来辨认背线和换气姿势。水面露出一次头，不能据此算出整个水域的江豚数量。',
    questions: [
      { question: '它为什么要浮到水面？', answer: '它用肺呼吸，要把头顶的呼吸孔露出水面，才能换一口空气。' },
      { question: '江水很浑时，江豚能靠什么找到鱼？', answer: '江豚发出短促的声音，再听声音撞到物体后返回的回声，借此判断方向。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
