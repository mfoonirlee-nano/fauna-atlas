import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '巨骨舌鱼是亚马孙流域的大型淡水鱼。它身上叠着大鳞片，还会伸出嘴，到水面吸一口空气。',
  illustrations: [
    {
      image: './images/learning/arapaima/air-breathing.webp',
      title: '把嘴伸出水面吸气',
      alt: '水面上方露出巨骨舌鱼微张的嘴，浅绿色水下可见它完整的身体、大鳞片和圆尾。',
      caption: '成鱼把嘴伸出水面，吸进去的空气进入鳔。鳔能从空气中吸收氧气。图中能看到浮头的姿势，鳔藏在身体里。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: [
        '巨骨舌鱼的学名是 Arapaima gigas。它的头宽扁，嘴稍微朝上，后半身的大鳞片边缘常带一点红色。',
        '巨骨舌鱼属还有外形相似的近亲。巴西人常说的 pirarucu 是地方俗名。要确定一条鱼属于哪个物种，研究者还要核对发现地点和标本。',
      ],
      sources: [
        'https://nationalzoo.si.edu/animals/arapaima',
        'https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?genus=Arapaima&tbl=species',
        'https://doi.org/10.1590/1982-0224-2025-0191',
      ],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '朝上的大嘴', explanation: '头斜向水面时，嘴可以先探出水面，让空气进入身体。' },
        { name: '重叠的大鳞片', explanation: '一片叠着一片，盖住鱼身，像覆盖身体的护甲。' },
        { name: '鳔', explanation: '鳔是鱼身体里的气囊。巨骨舌鱼的鳔有许多血管，成鱼主要靠它从空气中获得氧。' },
        { name: '鳃', explanation: '鳃还会把鱼体内产生的二氧化碳排到水里。' },
      ],
      images: ['./images/learning/arapaima/air-breathing.webp'],
      sources: [
        'https://nationalzoo.si.edu/animals/arapaima',
        'https://pubmed.ncbi.nlm.nih.gov/32529591/',
        'https://doi.org/10.1590/1982-0224-2025-0191',
      ],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: [
        '巨骨舌鱼生活在南美洲亚马孙低地的河流和湖泊。河水涨起来，会漫进低处的森林。鱼可以顺着水道游到树根和枝条之间。',
        '当河水退下去，这些鱼会回到还连着河道的湖泊和水道。研究者已在亚马孙流域巴西境内的几处水域核对过物种身份，其他地区的记录还要逐一核对。',
      ],
      images: ['./images/species/arapaima/04-flooded-forest-fish-foraging.webp'],
      sources: [
        'https://doi.org/10.1111/j.1600-0633.2007.00255.x',
        'https://doi.org/10.1590/1982-0224-2025-0191',
      ],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: [
        '成鱼主要吃别的鱼。靠近猎物后，它会迅速张开大嘴，把附近的水和小鱼一同吸进来。',
        '研究者在巴西茹鲁阿河一带检查过巨骨舌鱼属鱼的胃，发现幼鱼也会吃小型无脊椎动物。食谱会随鱼的大小和水里能找到的食物变化。',
      ],
      sources: [
        'https://nationalzoo.si.edu/animals/arapaima',
        'https://doi.org/10.1111/jfb.14372',
      ],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: [
        '巨骨舌鱼在水下游动，成鱼要定时回到水面吸气。一张图能画出一次浮头，实际隔多久才再吸一口气会随个体和环境改变。',
        '有经验的渔民能从水面露头的动作和声响判断鱼的位置。研究人员和当地渔民用这种线索计数，再比较多次记录。',
      ],
      sources: [
        'https://pubmed.ncbi.nlm.nih.gov/32529591/',
        'https://doi.org/10.1002/aqc.3580',
        'https://doi.org/10.1577/M02-024.1',
      ],
    },
    {
      key: 'growth',
      title: '小鱼怎样长大',
      paragraphs: [
        '亲鱼会在浅水的底部做巢，卵留在巢里，有亲鱼守护。孵化后，小鱼可以成群跟着成年鱼游动，雄鱼常承担这段时间的照顾。',
        '鱼小时候就能到水面吸气。研究人员在实验中发现，幼鱼越往后发育，越依赖从空气中取得的氧气。',
      ],
      images: ['./images/species/arapaima/05-juvenile-school-guarding.webp'],
      sources: [
        'https://doi.org/10.1371/journal.pone.0186692',
        'https://pubmed.ncbi.nlm.nih.gov/32529591/',
      ],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: [
        '河水涨进森林时，树根边多出了鱼可以游动、找食物和躲藏的地方。小鱼也到了那里，成年的巨骨舌鱼就能在这片水域寻找猎物。',
        '亚马孙河边的一些社区以这种大鱼为食物和收入来源。鱼和社区都需要这些水域长久保有足够的鱼。',
      ],
      sources: [
        'https://doi.org/10.1111/j.1600-0633.2007.00255.x',
        'https://doi.org/10.1111/jfb.14372',
        'https://doi.org/10.1038/srep34745',
      ],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: [
        '世界自然保护联盟（IUCN）在 1996 年的全球评估中把巨骨舌鱼列为“数据缺乏”（DD）。资料不足，难以判断它在野外消失的风险。后来发现一些记录可能属于近亲，判断今天的处境更需要重新查证。',
        '在巴西茹鲁阿河的一项研究中，社区巡护并限制捕捞的湖泊记录到更多巨骨舌鱼。那是当地的结果。想了解整个物种还需要比较更多水域和年份。',
      ],
      images: ['./images/species/arapaima/06-community-surface-count.webp'],
      sources: [
        'https://doi.org/10.2305/IUCN.UK.1996.RLTS.T1991A9110195.en',
        'https://doi.org/10.1590/1982-0224-2025-0191',
        'https://doi.org/10.1038/srep34745',
      ],
    },
  ],
  observation: {
    prompt: '先在侧身图里找宽扁的头和一片片大鳞，再看水面图。鱼浮头时，身体的哪一部分先碰到空气？',
    images: [
      './images/species/arapaima/02-bony-head-and-posterior-fins.webp',
      './images/species/arapaima/03-surface-air-breath.webp',
    ],
    note: '两张场景均为 AI 生成示意。可以对照鳞片和嘴的位置。物种识别要看标本等资料，换气间隔也需要反复观察。',
    questions: [
      { question: '鱼把嘴伸出水面以后，靠什么吸收空气里的氧？', answer: '空气从嘴进入身体。鳔里有许多血管，氧气可以从那里进入血液。' },
      { question: '蓝鲸也浮到水面吸气。它和巨骨舌鱼用的是同一种器官吗？', answer: '巨骨舌鱼主要靠鳔吸收空气里的氧。蓝鲸通过头顶的呼吸孔吸气，再用肺呼吸。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
