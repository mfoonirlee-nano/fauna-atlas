import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '西印度洋矛尾鱼住在幽暗的深水岩坡。它有厚厚的鳍根，宽尾巴中间还向后伸出一小叶。',
  illustrations: [
    {
      image: './images/learning/coelacanth/lobed-fins-and-tail.webp',
      title: '厚实的鳍根和三叶尾',
      alt: '一条深蓝带浅斑的西印度洋矛尾鱼。胸鳍和腹鳍有肉质的鳍根，尾巴上下是两片宽叶，中间是一片小叶。',
      caption: '肉质鳍根长在胸鳍和腹鳍靠身体的一端。观察尾巴时，可以先找上下宽叶，再找中央向后伸出的小叶。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['这种鱼的学名是 Latimeria chalumnae，属于腔棘鱼类。它身体粗壮，覆着带浅色斑点的厚鳞。印度尼西亚另有一种矛尾鱼，可靠的鉴定还要核对地点和标本。'],
      sources: ['https://www.nhm.ac.uk/discover/coelacanths-the-fish-that-outdid-the-loch-ness-monster.html', 'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Latimeria'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '厚厚的鳍根', explanation: '胸鳍和腹鳍靠近身体的部分厚而有肉。它可以交替摆动这些鳍，在水中保持姿势或转弯。' },
        { name: '三叶尾鳍', explanation: '上下两个宽叶之间伸出一个小叶。尾部发力能帮助它快速游开一小段。' },
      ],
      images: ['./images/learning/coelacanth/lobed-fins-and-tail.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/african-coelacanth', 'https://www.fishbase.se/summary/Latimeria-chalumnae.html', 'https://doi.org/10.1038/329331a0'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['科摩罗、东非和南非一带的西印度洋水域都有它的记录。已观察到的栖地包括光线很少的深水坡面，岩棚或洞穴能提供白天的遮蔽。'],
      images: ['./images/species/coelacanth/03-steep-cave-slope-habitat.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/african-coelacanth', 'https://www.nhm.ac.uk/discover/coelacanths-the-fish-that-outdid-the-loch-ness-monster.html'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['到了夜间，它会离开庇护的岩洞，在靠近海底的水层慢慢游动，接近深水小鱼或乌贼。它也会头朝下悬着。画面里接近猎物的动作只是觅食的一部分。'],
      images: ['./images/species/coelacanth/04-night-drift-foraging.webp'],
      sources: ['https://www.fisheries.noaa.gov/species/african-coelacanth', 'https://doi.org/10.1007/BF00007462'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['潜水器在科摩罗附近观察到一些个体白天停在洞里，入夜出游。几条鱼有时共用一个洞穴，研究者还会在不同日子回来观察，了解哪些个体重复在这里出现。'],
      images: ['./images/species/coelacanth/05-daytime-cave-shelter-group.webp'],
      sources: ['https://doi.org/10.1007/BF00007462', 'https://www.nhm.ac.uk/discover/coelacanths-the-fish-that-outdid-the-loch-ness-monster.html'],
    },
    {
      key: 'growth',
      title: '小鱼怎样长大',
      paragraphs: ['小矛尾鱼在母体里发育，出生时已经是活的小鱼。研究人员从鳞片上很细的生长纹推算，这种鱼可能活到接近一百岁，有些要长几十年才繁殖。妊娠可能接近五年，也是通过生长资料推算出来的。'],
      sources: ['https://doi.org/10.1038/ncomms3488', 'https://doi.org/10.1016/j.cub.2021.05.054'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['它在深水中捕食岩坡附近的小鱼和乌贼等动物。洞外的水层提供食物，洞穴提供藏身处。白天进洞、夜间到周围水层活动的观察，显示它会利用岩坡的不同空间。'],
      sources: ['https://www.fisheries.noaa.gov/species/african-coelacanth', 'https://doi.org/10.1007/BF00007462'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: [
        '世界自然保护联盟（IUCN）的 2000 年全球评估把它列为“极危”（CR）。它成熟很晚，当地鱼减少后，种群难以很快补回来。',
        '坦桑尼亚等地有深水渔网误捕的记录。研究人员可以用水下机器人拍摄鱼，凭身上的浅斑比对个体，再积累多次调查。坦桑尼亚种群的美国保护评估只适用于当地那个种群。',
      ],
      images: ['./images/species/coelacanth/06-rov-video-monitoring.webp'],
      sources: ['https://doi.org/10.2305/IUCN.UK.2000.RLTS.T11375A3274618.en', 'https://doi.org/10.1016/j.cub.2021.05.054', 'https://www.fisheries.noaa.gov/species/african-coelacanth'],
    },
  ],
  observation: {
    prompt: '先在侧身图里找厚鳍根和尾巴中央的小叶，再看看进洞的鱼和夜间头朝下的鱼分别在哪里。',
    images: ['./images/species/coelacanth/02-lobed-fins-and-three-lobed-tail.webp', './images/species/coelacanth/04-night-drift-foraging.webp', './images/species/coelacanth/05-daytime-cave-shelter-group.webp'],
    note: '三张都是 AI 生成示意。可以观察鳍和身体姿势，画中洞穴、鱼的活动和捕食结果都需实际调查来确认。',
    questions: [
      { question: '西印度洋矛尾鱼用肉质鳍做什么？', answer: '它摆动鳍来维持姿势、悬停或转弯。在自然观察中，它用这些鳍在水中活动。' },
      { question: '如果只在洞里看到了几条鱼，能知道全球还有多少条吗？', answer: '这只说明一次观察里有几条鱼共用洞穴。还要调查更多地点，并比对个体，才能了解分布和数量。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
