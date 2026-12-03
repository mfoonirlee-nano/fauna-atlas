import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const naturalHistory = 'https://www.nhm.ac.uk/discover/the-dodo-bird-the-real-facts-about-this-icon-of-extinction.html';
const redList = 'https://doi.org/10.2305/IUCN.UK.2016-3.RLTS.T22690059A93259513.en';

const oxfordSpecimen = {
  title: '牛津大学自然史博物馆：渡渡鸟原始标本',
  url: 'https://www.oumnh.ox.ac.uk/learn-the-oxford-dodo',
  kind: 'general',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;

const boneStudy = {
  title: 'Scientific Reports：渡渡鸟骨骼中的成长与繁殖线索',
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5570941/',
  kind: 'ecology',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;

export const learningSources = [oxfordSpecimen, boneStudy];

export const learningProfile = {
  version: 1,
  introduction: '渡渡鸟曾在毛里求斯的林地里走动。它不会飞，科学家今天还能从留下的骨头里读出它成长的线索。',
  sections: [
    {
      key: 'identity',
      title: '认识渡渡鸟',
      paragraphs: [
        '渡渡鸟是一种已灭绝的鸠鸽科鸟类，属于鸽子这一大家族。粗粗的弯喙、小翅膀和结实的腿，是辨认它的三个线索。',
      ],
      images: ['./images/species/dodo/02-observation.webp'],
      sources: [naturalHistory],
    },
    {
      key: 'body',
      title: '为什么它在地上走',
      lead: '观察翅膀、腿和头部在身体上的位置。研究者还能用保存下来的骨头了解各部位的形状。',
      paragraphs: [
        '头骨、少量保存下来的皮肤和当时的画作，都能给复原提供线索。画作彼此有差别，整身羽毛的颜色和样子仍有不确定的地方。',
      ],
      bodyParts: [
        { name: '小翅膀', explanation: '它的翅膀很小，无法支撑飞行。' },
        { name: '结实的腿', explanation: '后腿支撑身体，让它能在林地上走动。' },
        { name: '弯曲的粗喙', explanation: '这是从侧面容易认出的部位。原始头部标本给喙的外形留下了线索。' },
      ],
      images: ['./images/learning/dodo/beak-and-wing.webp'],
      sources: [naturalHistory, oxfordSpecimen.url],
    },
    {
      key: 'habitat',
      title: '它以前的家在哪里',
      paragraphs: [
        '渡渡鸟原来生活在印度洋的毛里求斯及附近小岛。历史记录和遗存指向海岸、低地和山间森林。毛里求斯一处古湿地留下许多骨头，那里原来有水，也有树林。',
      ],
      images: ['./images/species/dodo/05-observation.webp'],
      sources: [naturalHistory],
    },
    {
      key: 'foraging',
      title: '它吃什么',
      paragraphs: [
        '渡渡鸟可能从地上拾取落果与种子。历史资料记载过它吞下的石头，石头留在帮助磨碎食物的砂囊里。这样的线索能帮助研究者推测食物，具体吃过哪些果实仍难以确定。',
      ],
      sources: [naturalHistory, oxfordSpecimen.url],
    },
    {
      key: 'dailyLife',
      title: '它怎样在林地活动',
      paragraphs: [
        '腿骨和其他骨骼给出了地面活动的线索。研究人员根据骨骼把它复原成较直立的姿势。留下的记录很少，它在什么时段最活跃还难以判断。',
      ],
      images: ['./images/species/dodo/06-observation.webp'],
      sources: [naturalHistory],
    },
    {
      key: 'growth',
      title: '雏鸟怎样长大',
      paragraphs: [
        '渡渡鸟在地面筑巢，雏鸟从卵里孵出。研究人员用显微镜看不同年龄个体的腿骨，发现幼鸟的骨骼有过一段快速生长的时期。',
        '研究人员结合骨骼和毛里求斯的季节推测，它可能在八月前后开始繁殖。亲鸟每天怎样照顾雏鸟，现有记录还说不清楚。',
      ],
      sources: [boneStudy.url, oxfordSpecimen.url],
    },
    {
      key: 'ecology',
      title: '谁和它共享岛上的家',
      paragraphs: [
        '同一处古湿地还发现了巨龟、果蝠等动物的遗存。它们帮助研究者还原渡渡鸟生活的环境。岛上的树木也为渡渡鸟提供了可能的食物来源。',
      ],
      sources: [naturalHistory],
    },
    {
      key: 'survival',
      title: '它什么时候消失了',
      paragraphs: [
        '渡渡鸟在 17 世纪灭绝。人类捕猎，也带来猪和鼠等动物，给地面上的成鸟或巢卵增加了风险。1662 年留有可靠的目击记录，之后也有一些有争议的报告，最后一只死亡的时间仍不清楚。',
        '这份档案采用 2016 年的世界自然保护联盟（IUCN）全球评估，等级是“已灭绝”（EX）。评估年份说明资料何时作出判断，渡渡鸟生活的年代要看历史记录。',
      ],
      sources: [naturalHistory, oxfordSpecimen.url, redList],
    },
  ],
  illustrations: [
    {
      image: './images/learning/dodo/beak-and-wing.webp',
      title: '弯喙和短翅膀',
      alt: 'AI 科学复原示意。左边是渡渡鸟的全身侧面，右上放大粗弯喙，右下放大折起的短翅膀。',
      caption: '找找全身图里的弯喙、短翅和强壮的腿，再看右侧放大的喙和翅膀。局部不按比例，羽色和羽毛细节是复原中的选择。',
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
  observation: {
    images: ['./images/species/dodo/02-observation.webp', './images/species/dodo/04-observation.webp'],
    prompt: '在两张复原图里找一找弯喙、小翅膀和腿。再看看动物档案里的凤冠鸠，比较两种鸟的翅膀和头。',
    note: '两张图均为 AI 生成的科学复原示意。底座上的渡渡鸟是画出的模型，牛津博物馆保存的原始遗存可在资料链接中查阅。',
    questions: [
      { question: '科学家画渡渡鸟的腿和羽毛时，可以参考哪些资料？', answer: '腿的长度和形状可以参考腿骨。研究羽毛时可以参考保存下来的少量材料和当时的画作，整身羽色仍有待确认。' },
      { question: '有人在 1662 年看到渡渡鸟，这条记录能告诉我们什么？', answer: '至少说明那时还有活着的渡渡鸟。它们后来延续了多久，还需要其他记录才能判断。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
