import type { SpeciesLearningProfile } from '../../types/species.js';

const museum = "https://blog.library.si.edu/blog/2014/07/04/carolina-parakeet-a-splendor-of-beauty-gone-forever/";
const adw = "https://animaldiversity.org/accounts/Conuropsis_carolinensis/";
const records = "https://pmc.ncbi.nlm.nih.gov/articles/PMC6019437/";

const diagram = './images/learning/carolina-parakeet/adult-and-young-plumage.webp';
const side = './images/species/carolina-parakeet/02-observation.webp';
const head = './images/species/carolina-parakeet/03-observation.webp';
const habitat = './images/species/carolina-parakeet/05-observation.webp';
const views = './images/species/carolina-parakeet/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: "卡罗来纳鹦鹉的尾巴又长又尖。成年鸟和幼鸟的头色很不一样，老标本帮助我们看到这些变化。",
  sections: [
    {
      key: 'identity',
      title: "认识卡罗来纳鹦鹉",
      paragraphs: [
        "卡罗来纳鹦鹉是过去生活在北美的鹦鹉。长尾向后渐尖，喙短而弯，成年鸟的绿色身子上方还有黄色的头颈和橙红色的额头。",
      ],
      images: [side],
      sources: [museum, adw],
    },
    {
      key: 'body',
      title: "看看它的身体",
      paragraphs: [
        "两侧翅膀收起时，尾羽还在后面伸得很长。成年个体的额头和眼前有醒目的橙红色，喙的尖端向下弯。",
      ],
      bodyParts: [
        { name: "弯喙", explanation: "帮助咬开果实和种子。" },
        { name: "抓握的足", explanation: "栖在树枝上时，脚趾从不同方向扣住枝条。" },
      ],
      images: [head],
      sources: [museum, adw],
    },
    {
      key: 'habitat',
      title: "它以前住在哪里",
      paragraphs: [
        "历史上，它见于北美洲东部和中部。有人在河岸有树的低洼地看见鸟群，也有人在林地周围的开阔处留下记录。",
      ],
      images: [habitat],
      sources: [adw, records],
    },
    {
      key: 'foraging',
      title: "它怎样取得食物",
      paragraphs: [
        "记录写到它们吃苍耳的种子，也会吃其他植物的种子与果实。研究者读旧观察笔记，可以了解它们吃过什么，完整的全年食谱还很难知道。",
      ],
      sources: [adw, museum],
    },
    {
      key: 'dailyLife',
      title: "它怎样生活",
      paragraphs: [
        "早期观察者常见到成群的卡罗来纳鹦鹉。林地有栖息和取食的位置，鸟也会飞到周围开阔地找食物。记录有多有少，难以了解每个季节的活动规律。",
      ],
      images: [views],
      sources: [adw, records],
    },
    {
      key: 'growth',
      title: "它长大时头色会变吗",
      paragraphs: [
        "资料记载它在树洞里筑巢。刚孵出的小鸟有绒毛。逐渐长出能飞的羽毛后，幼鸟的头仍是绿色。长到成年样子时，头上会换出黄色和橙红色的羽毛。",
      ],
      images: [diagram],
      sources: [adw, museum],
    },
    {
      key: 'ecology',
      title: "它和周围的生命有什么关系",
      paragraphs: [
        "植物的果实与种子是它的食物，树上的洞也能提供筑巢的位置。早期记录提到，它还会到农田周边取食。森林发生变化，鸟群原来常用的树洞和食物也可能减少。",
      ],
      sources: [adw, records],
    },
    {
      key: 'survival',
      title: "它什么时候消失",
      paragraphs: [
        "最后一只已知的圈养个体于 1918 年死亡。林地改变和捕杀可能加快了衰退，野外记录还要分别核对；圈养个体死亡的年份只说明这一个体的时间。",
      ],
      sources: [museum, adw, records],
    },
  ],
  observation: {
    images: [side, head],
    prompt: "在两幅成鸟复原图里，从弯喙沿头顶向后找，橙红色和黄色分别在哪一段？",
    note: "两张图是 AI 生成的科学复原示意。羽毛颜色参考标本与历史记录，光线和停在枝上的姿势含复原选择。",
    questions: [
      { question: "翅膀收起以后，哪个部位还向后伸得很长？", answer: "逐渐变尖的尾羽。" },
      { question: "成鸟和已经长出飞羽的幼鸟，可以怎样比较头的颜色？", answer: "成鸟有黄色头颈和橙红额部，幼鸟的头以绿色为主。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "成年与幼年卡罗来纳鹦鹉的头色",
      alt: "AI 科学复原示意。左侧成年鹦鹉头颈黄色，额部橙红；右侧幼鸟头部为绿色。两只鸟都有细长的尾巴。",
      caption: "左侧成年鸟的额头呈橙红色，头颈大部分为黄色。右侧画的是已经长好飞羽、仍保有绿色头羽的幼鸟。",
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
} as const satisfies SpeciesLearningProfile;
