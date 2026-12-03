import type { SpeciesLearningProfile } from '../../types/species.js';

const museum = 'https://www.kahaku.go.jp/pickup-science/nid00001005.html';
const fieldGuide = 'https://www.bird-research.jp/1_shiryo/seitai/toki.pdf';
const plumageStudy = 'https://doi.org/10.3312/jyio1952.6.54';
const foragingStudy = 'https://doi.org/10.1017/S0959270912000457';
const japanAssessment = 'https://www.env.go.jp/nature/kisho/5th-rl-2026/BI0054_RDB5th.pdf';
const restoration = 'https://www.mee.gov.cn/ywgz/zrstbh/swdyxbh/202212/t20221212_1007662.shtml';
const populationReport = 'https://www.forestry.gov.cn/c/www/dfdt/545445.jhtml';
const globalAssessment = 'https://datazone.birdlife.org/species/factsheet/asian-crested-ibis-nipponia-nippon';

export const learningProfile = {
  version: 1,
  introduction: '朱鹮顶着几根长长的冠羽，在浅水里用弯喙找食物。到繁殖季，有些白羽会被它自己涂成灰色。',
  sections: [
    {
      key: 'identity',
      title: '认识朱鹮',
      paragraphs: [
        '朱鹮是鹮科鸟类，脸上有一片红色的裸露皮肤，后脑有向下垂的长羽。它的身体通常以白色为主，翅膀展开时能看到淡粉色的羽毛。',
      ],
      images: ['./images/species/crested-ibis/02-adult-field-marks.webp'],
      sources: [museum, fieldGuide],
    },
    {
      key: 'body',
      title: '弯喙和会变色的羽毛',
      paragraphs: [
        '临近繁殖季，成鸟脸旁羽毛下的皮肤会产生深色物质。洗浴后，它会用头部在羽毛上反复擦涂，头颈到肩部的浅羽就渐渐变灰。配图左、右分别展示成鸟在两个季节的样子。',
      ],
      bodyParts: [
        { name: '细长下弯的喙', explanation: '前端能探进浅水和软泥，帮助朱鹮找到藏在里面的小动物。' },
        { name: '细长的腿', explanation: '朱鹮能踩过浅水，边走边找食物。' },
      ],
      images: ['./images/learning/crested-ibis/seasonal-plumage.webp'],
      sources: [museum, plumageStudy, fieldGuide],
    },
    {
      key: 'habitat',
      title: '有浅水，也要有树',
      paragraphs: [
        '朱鹮生活在东亚。它需要水浅的地方觅食，例如稻田、水沟和河边，还会用附近的树休息、筑巢。中国陕西秦岭一带是朱鹮恢复的重要地区。日本佐渡岛也有重新回到野外生活的种群。',
      ],
      images: ['./images/species/crested-ibis/03-paddy-forest-mosaic.webp'],
      sources: [museum, foragingStudy, japanAssessment, restoration],
    },
    {
      key: 'foraging',
      title: '怎样从泥水里找到食物',
      paragraphs: [
        '朱鹮一边走，一边把长喙伸进浅水和软泥，用喙尖感到小动物的位置，再夹起来吞下。小鱼、昆虫和蚯蚓都可以是食物。',
        '研究人员观察日本佐渡岛的朱鹮，发现它们在不同季节会换地方找食物。泥鳅是一种小鱼，在当地的水沟和稻田都可能被朱鹮捕到。',
      ],
      images: ['./images/species/crested-ibis/04-tactile-paddy-foraging.webp'],
      sources: [fieldGuide, foragingStudy],
    },
    {
      key: 'dailyLife',
      title: '白天找食，傍晚回树上',
      paragraphs: [
        '朱鹮白天会到湿地或农田找食，傍晚回到树上过夜。繁殖季之外，有时能在觅食地看到好几只朱鹮。随着水位和稻田里的作物变化，它们会换到更容易找到食物的地方。',
      ],
      sources: [fieldGuide, foragingStudy],
    },
    {
      key: 'growth',
      title: '树上的雏鸟怎样长大',
      paragraphs: [
        '亲鸟用树枝在树上搭巢。产卵后，雌鸟和雄鸟一起承担孵卵和照顾雏鸟的工作。刚孵出的雏鸟要靠亲鸟喂食，等羽毛和身体都发育到能离开巢时，才会到巢外活动。',
      ],
      sources: [fieldGuide, japanAssessment],
    },
    {
      key: 'ecology',
      title: '稻田里的小动物和朱鹮',
      paragraphs: [
        '水沟、湿田和田边能生活很多小动物，这些小动物是朱鹮的食物。有水的稻田和田沟能增加它能利用的地方。保护朱鹮时，人们也照顾这些觅食地和附近筑巢的树。',
      ],
      sources: [foragingStudy, restoration, populationReport],
    },
    {
      key: 'survival',
      title: '从七只重新找到的野生朱鹮说起',
      paragraphs: [
        '1981 年，研究人员在陕西洋县重新发现 7 只野生朱鹮。人们保护巢树和湿地、开展繁育，再把一些朱鹮送回适合生活的野外。2024 年林草部门公布的全球总数已超过 1.1 万只，统计包含不同年龄以及人工饲养的个体。',
        '这份档案采用 2018 年世界自然保护联盟（IUCN）的全球评估，等级是濒危（EN）。种群恢复的统计和对未来灭绝风险的评估，回答的是两件不同的事。',
      ],
      sources: [restoration, populationReport, globalAssessment],
    },
  ],
  illustrations: [
    {
      image: './images/learning/crested-ibis/seasonal-plumage.webp',
      title: '朱鹮成鸟的两种季节羽色',
      alt: 'AI 教学示意。左侧朱鹮头颈和背部以白色为主，右侧繁殖期朱鹮头颈到肩背偏灰，两只鸟都有红脸、弯喙和淡粉色飞羽。',
      caption: '比较头颈和肩背的羽色。右边展示繁殖期成鸟抹上深色物质后的样子，左边是非繁殖期的外观。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/crested-ibis/02-adult-field-marks.webp', './images/species/crested-ibis/05-cosmetic-daubing.webp'],
    prompt: '找找两幅图里的弯喙、红脸和翅膀。头颈和肩背各是什么颜色？再看看白琵鹭的档案，比一比两种鸟的喙尖。',
    note: '两张生活场景均为 AI 生成示意，用来对照外形与季节羽色。',
    questions: [
      { question: '繁殖季的朱鹮怎样把一些羽毛弄成灰色？', answer: '它在洗浴后把脸旁皮肤产生的深色物质抹到头颈和肩背一带的羽毛上。' },
      { question: '一片浅水稻田旁有高树，能给朱鹮提供什么？', answer: '浅水和软泥可以供它找小鱼、虫和其他食物。高树能让它歇脚，也能用来筑巢。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
