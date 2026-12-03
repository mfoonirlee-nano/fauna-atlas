import type { SpeciesLearningProfile } from '../../types/species.js';

const study = "https://www.nature.com/articles/s42003-025-07653-4";
const anatomy = "https://doi.org/10.1080/02724634.2020.1767638";
const fossils = "https://paleobiodb.org/classic/checkTaxonInfo?taxon_no=193970";

const diagram = './images/learning/deinosuchus-riograndensis/robust-snout-and-back-armor.webp';
const side = './images/species/deinosuchus-riograndensis/02-observation.webp';
const head = './images/species/deinosuchus-riograndensis/03-observation.webp';
const habitat = './images/species/deinosuchus-riograndensis/05-observation.webp';
const views = './images/species/deinosuchus-riograndensis/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: "里奥格兰德恐鳄有宽厚的吻部、结实的牙和覆着骨甲的背。头骨化石的尺寸很大，身体全长却需要另外推算。",
  sections: [
    {
      key: 'identity',
      title: "认识里奥格兰德恐鳄",
      paragraphs: ["里奥格兰德恐鳄是已灭绝的大型鳄形类，同今天的鳄类有亲缘关系。它有结实的长颌和粗壮的牙，背部一些皮肤里长有骨甲。"],
      images: [side],
      sources: [anatomy, study],
    },
    {
      key: 'body',
      title: "它的吻部和背甲在哪里",
      paragraphs: ["嘴前方宽厚的部分叫吻部。头骨帮助研究者复原它的外形，有些背甲也保存成化石。身体其他地方的皮肤色调和纹路还要依靠比较。"],
      images: [diagram],
      sources: [anatomy, study],
    },
    {
      key: 'habitat',
      title: "它以前住在哪里",
      paragraphs: ["北美洲的内陆海道曾把大陆的部分地区分开。这里的晚白垩世沿岸沉积留下了里奥格兰德恐鳄的代表性化石。"],
      images: [habitat],
      sources: [fossils, study],
    },
    {
      key: 'foraging',
      title: "粗牙怎样帮助进食",
      paragraphs: ["它的粗牙和强颌可用于咬住、处理动物性食物。部分古代动物骨骼上的咬痕也提供线索。那些痕迹可以表明骨头被咬，详细过程还需要其他证据。"],
      images: [head],
      sources: [anatomy, study],
    },
    {
      key: 'dailyLife',
      title: "它怎样在水边活动",
      paragraphs: ["研究团队根据沿岸化石分布和鳄形类骨架比较，讨论恐鳄怎样利用水域和陆地。岸边休息、在浅水游动都是可以探索的方向，完整活动路线不会保存在化石里。"],
      images: [views],
      sources: [anatomy, study],
    },
    {
      key: 'growth',
      title: "小恐鳄什么时候长成",
      paragraphs: ["多件标本保存了大小不同的头骨或甲片。研究者要先核对它们的物种身份和年龄，才能比较成长前后。幼体生活地点、出生和育幼行为仍缺少记录。"],
      sources: [anatomy, study],
    },
    {
      key: 'ecology',
      title: "它和海道边的食物有什么联系",
      paragraphs: ["海道沿岸生活着各类水生和陆生动物。牙齿和骨骼伤痕为大型捕食者与其他动物的关系提供线索，不能只根据身体大就把某一种动物当成所有个体的固定食物。"],
      sources: [anatomy, study],
    },
    {
      key: 'survival',
      title: "它什么时候消失",
      paragraphs: ["它的代表化石来自晚白垩世，如今已经灭绝。较晚遗存说明它至少在对应地层形成时还存在；本种消失的确切日期和原因还不清楚。"],
      sources: [study, fossils],
    },
  ],
  observation: {
    images: [head, views],
    prompt: "先找靠近嘴尖的宽厚吻部，再在另一张图沿背部查看一块块突起的骨甲。",
    note: "两幅是 AI 生成的科学复原示意。头骨和甲片有化石依据，图上比例、皮肤颜色和姿势包含复原选择。",
    questions: [
      { question: "骨甲主要在嘴边还是背上？", answer: "图中的这一组骨甲排在背上。" },
      { question: "吻部在头的哪个方向？", answer: "在眼睛前方，靠近嘴尖。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "恐鳄厚实的吻部和背甲",
      alt: "AI 科学复原示意。里奥格兰德恐鳄的头和前躯，粗厚的吻部侧面露出小段牙列，背上有成排骨甲。",
      caption: "从吻部看到结实的颌，再沿着背部找骨甲。图中只展示头部和身体前段，整身大小仍需化石比较。",
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
} as const satisfies SpeciesLearningProfile;
