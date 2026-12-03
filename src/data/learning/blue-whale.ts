import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '蓝鲸是现存最大的动物。它用肺呼吸，吃的主要是海里像小虾一样的磷虾。',
  illustrations: [
    {
      image: './images/learning/blue-whale/throat-pleats-and-baleen.webp',
      title: '能撑开的喉部和能滤水的鲸须',
      alt: '左边的蓝鲸闭着嘴，头部下方有一排向后的细长褶纹。右边单独放大一小段上颌，几片深色鲸须垂下来，一侧带有细毛。',
      caption: '蓝鲸吞进一大口海水时，喉腹的褶会撑开。排水时，上颌垂下的鲸须留下磷虾。右边只放大了部分鲸须板，两幅画的大小不能直接比较。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: [
        '蓝鲸的学名是 Balaenoptera musculus。它属于哺乳动物，用肺呼吸，幼鲸喝母乳。蓝鲸身体细长，宽扁的头后连着带浅色斑纹的蓝灰色身体。',
        '不同海区的蓝鲸体型有差别。南极蓝鲸通常比其他蓝鲸亚种大。亚种是同一物种内根据长期研究区分出来的类群。',
      ],
      sources: [
        'https://www.fisheries.noaa.gov/species/blue-whale?page=1',
        'https://marinemammalscience.org/science-and-publications/list-marine-mammal-species-subspecies/',
      ],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '头顶的呼吸孔', explanation: '蓝鲸浮出水面时，空气从这里进出。游到水下时，呼吸孔合上。' },
        { name: '喉腹褶', explanation: '从下巴一直延伸到前腹的长褶。张嘴吞进海水时，皮肤的褶能撑开，容纳进来的水和食物。' },
        { name: '鲸须', explanation: '鲸须是一排从上颌垂下的板。板的一侧带有细毛，水可以流过，磷虾会被留下。' },
      ],
      images: ['./images/learning/blue-whale/throat-pleats-and-baleen.webp'],
      sources: [
        'https://www.fisheries.noaa.gov/species/blue-whale?page=1',
        'https://repository.library.noaa.gov/view/noaa/27399/noaa_27399_DS1.pdf',
        'https://doi.org/10.1242/jeb.048157',
      ],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: [
        '蓝鲸在大西洋、太平洋、印度洋和南极周围的海域都有记录。开阔的海面和靠近大陆的海域，都可能有它的觅食地。',
        '有些蓝鲸夏季去冷海域取食，冬季游向较暖的海域。不同种群的路线有差别，北印度洋也有常驻当地的蓝鲸。',
      ],
      images: ['./images/species/blue-whale/03-productive-ocean-front.webp'],
      sources: [
        'https://www.fisheries.noaa.gov/species/blue-whale?page=1',
        'https://doi.org/10.2305/IUCN.UK.2018-2.RLTS.T2477A156923585.en',
      ],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: [
        '蓝鲸主要吃磷虾。磷虾是小型甲壳动物，经常聚成很大一群。蓝鲸会加速接近密集的磷虾，再张大嘴把海水和磷虾一起含进来。',
        '嘴合拢后，舌头把水推向鲸须。海水从鲸须之间挤出去，留下来的磷虾才被吞下去。',
      ],
      images: ['./images/species/blue-whale/02-krill-lunge-feeding.webp'],
      sources: [
        'https://www.fisheries.noaa.gov/species/blue-whale?page=1',
        'https://doi.org/10.1242/jeb.048157',
      ],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: [
        '蓝鲸常独自游动，也会两头一起出现。它能潜到水下找食物，过一会儿再浮到水面换气。远处看到的白雾来自呼气。',
        '蓝鲸还能发出低沉的声音。研究者把设备放在水下录音，发现各海域的叫声有差别。一次录音可以记录某种声音何时出现，想数清有多少头鲸还要结合其他调查。',
      ],
      images: ['./images/species/blue-whale/04-tall-surface-blow.webp'],
      sources: [
        'https://www.fisheries.noaa.gov/species/blue-whale?page=1',
        'https://escholarship.org/uc/item/5r16c2mz',
        'https://repository.library.noaa.gov/view/noaa/27399/noaa_27399_DS1.pdf',
      ],
    },
    {
      key: 'growth',
      title: '幼鲸怎样长大',
      paragraphs: [
        '幼鲸出生后跟着母鲸，先喝母乳。研究人员估计，大约到六七个月大，幼鲸才逐渐断奶。',
        '研究者比对多年拍下的照片，发现有些在美国西岸觅食的蓝鲸会到加利福尼亚湾哺育幼鲸。还有其他蓝鲸在哪里养育幼鲸，调查仍在继续。',
      ],
      images: ['./images/species/blue-whale/05-mother-calf-travel.webp'],
      sources: [
        'https://www.fisheries.noaa.gov/species/blue-whale?page=1',
        'https://doi.org/10.3354/esr00532',
      ],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: [
        '有没有密集的磷虾，影响蓝鲸能在哪里吃饱。蓝鲸和其他须鲸吃下猎物之后，也会把一些养分随排泄物带回海水。',
        '研究者用鲸的活动记录和猎物调查来估计这种养分循环。一次看到鲸群，还说不清它们会给这片海带回多少养分。',
      ],
      sources: [
        'https://doi.org/10.1242/jeb.048157',
        'https://doi.org/10.1038/s41586-021-03991-5',
      ],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: [
        '过去的商业捕鲸让蓝鲸少了很多。世界自然保护联盟（IUCN）在 2018 年的全球评估中将蓝鲸列为“濒危”（EN）。当时估计全球数量在回升，各个海区的恢复情况有差别。',
        '如今，船撞和渔具缠绕仍会伤害蓝鲸。调查人员用照片和水下录音了解它出现的时间及地点，在船多的地方可以据此规划减速或调整航线。',
      ],
      sources: [
        'https://doi.org/10.2305/IUCN.UK.2018-2.RLTS.T2477A156923585.en',
        'https://www.fisheries.noaa.gov/species/blue-whale?page=1',
        'https://doi.org/10.1371/journal.pone.0183052',
      ],
    },
  ],
  observation: {
    prompt: '先找觅食图里张开的嘴，再到浮出水面的图中找白雾升起的位置。蓝鲸从哪里进食，又从哪里换气？',
    images: [
      './images/species/blue-whale/02-krill-lunge-feeding.webp',
      './images/species/blue-whale/04-tall-surface-blow.webp',
    ],
    note: '两张图都是 AI 生成的生活场景示意，可用来比较嘴和呼气的位置。雾柱高度、进食量和亚种身份需要另有证据。',
    questions: [
      { question: '海水和磷虾一起进了嘴，蓝鲸怎样把两者分开？', answer: '蓝鲸用舌头把水推向鲸须。水能流出，鲸须把磷虾留下。' },
      { question: '蓝鲸和鲸鲨都能滤食，各自用什么留下食物？', answer: '蓝鲸靠从上颌垂下的鲸须留下磷虾。鲸鲨用咽部的滤垫留下小食物，海水从鳃裂流出。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
