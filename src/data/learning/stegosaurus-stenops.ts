import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

export const learningSources = [
  {
    title: "Maidment 等 · 装甲剑龙 Sophie 标本的骨骼研究",
    url: "https://doi.org/10.1371/journal.pone.0138352",
    kind: "general",
    accessedAt: '2026-12-03',
  },
] as const satisfies readonly SpeciesSource[];

const museum = "https://www.nhm.ac.uk/discover/dino-directory/stegosaurus.html";
const plateStudy = "https://www.nhm.ac.uk/discover/stegosaurus-brought-to-life.html";
const feeding = "https://www.nhm.ac.uk/discover/news/2016/may/dinosaur-eating-habit-insights-stegosaurus-stenops.html";
const fossils = "https://paleobiodb.org/classic/checkTaxonInfo?taxon_no=56491";
const sophie = learningSources[0].url;

const diagram = './images/learning/stegosaurus-stenops/back-plates-and-tail-spikes.webp';
const side = './images/species/stegosaurus-stenops/02-observation.webp';
const head = './images/species/stegosaurus-stenops/03-observation.webp';
const habitat = './images/species/stegosaurus-stenops/05-observation.webp';
const views = './images/species/stegosaurus-stenops/06-observation.webp';

export const learningProfile = {
  version: 1,
  introduction: "装甲剑龙的背上竖着宽宽的骨板，尾巴末段却是几根细长的刺。仔细看，这两种结构长在不同的位置。",
  sections: [
    {
      key: 'identity',
      title: "认识装甲剑龙",
      paragraphs: [
        "装甲剑龙是用四条腿走路的食草恐龙。它的头小，前腿短一些，后腿更长，从侧面看，腰臀一带比较高。",
      ],
      images: [side],
      sources: [museum, sophie],
    },
    {
      key: 'body',
      title: "背上的板和尾巴的刺",
      paragraphs: [
        "背部的骨板大而薄，竖起来排成前后交错的两列。尾巴靠近末端有两对细长的刺，和宽宽的背板很容易区分。",
      ],
      bodyParts: [
        { name: "骨板", explanation: "这些是真正的骨头，生前长在皮肤里。研究者讨论过展示和调节体温等用途。" },
        { name: "尾刺", explanation: "位于尾巴末段，可能参与防御。骨刺保存的形状可以帮助确定它长在什么位置。" },
      ],
      images: [diagram],
      sources: [plateStudy, sophie],
    },
    {
      key: 'habitat',
      title: "它以前住在哪里",
      paragraphs: [
        "装甲剑龙的化石出现在今天北美洲西部的莫里森组岩层，属于晚侏罗世。研究人员还会从岩层和别的化石了解当时水边、林地和植物的情况。",
      ],
      images: [habitat],
      sources: [museum, sophie, fossils],
    },
    {
      key: 'foraging',
      title: "小小的头也能咬断植物",
      paragraphs: [
        "装甲剑龙用嘴前端咬取植物。研究人员扫描了名叫 Sophie 的剑龙头骨，再用模型估算它咬合时的力气。结果显示，它虽头小，仍能有效处理植物。",
      ],
      images: [head],
      sources: [feeding],
    },
    {
      key: 'dailyLife',
      title: "骨骼怎样留下走路线索",
      paragraphs: [
        "前短后长的四条腿撑起身体，长尾从臀部伸到后方。从关节和骨头的形状，可以推想它怎样站立和走动。它每天何时找食物，化石还很难回答。",
      ],
      images: [views],
      sources: [museum, sophie],
    },
    {
      key: 'growth',
      title: "怎么看出一只剑龙还在长大",
      paragraphs: [
        "研究人员发现 Sophie 的一些脊椎还留有没长合的接缝。它已经长到相当大的体型，骨骼仍在成熟。研究人员用这些线索估计成长阶段。",
      ],
      sources: [sophie],
    },
    {
      key: 'ecology',
      title: "它和谁分享那时的林地",
      paragraphs: [
        "它从植物取得能量。那个时期的北美西部也有其他食草恐龙和大型食肉恐龙。背板和尾刺提供了保护方式的研究线索，特定一场遭遇要靠独立的化石证据来判断。",
      ],
      sources: [museum, sophie, plateStudy],
    },
    {
      key: 'survival',
      title: "它生活的时代离我们多远",
      paragraphs: [
        "装甲剑龙已经灭绝。所知代表化石来自晚侏罗世，比霸王龙的晚白垩世化石更早。岩层给的是大概年代，无法标出最后一只死亡的日期。",
      ],
      sources: [museum, fossils, sophie],
    },
  ],
  observation: {
    images: [side, views],
    prompt: "先在侧面画里找出背板和尾刺，再换一个角度找同样的位置。背板和尾刺的宽窄有什么不同？",
    note: "这些是 AI 生成的科学复原示意。图中能比较结构的位置与形状，板数、颜色和姿势要结合标本记录来判断。",
    questions: [
      { question: "尾刺靠近身体中间还是尾巴末段？", answer: "在尾巴靠近末端的一段。" },
      { question: "头小能直接说明它咬植物的力气小吗？", answer: "要看头骨和肌肉怎样一起发力。对 Sophie 的模型研究显示它能有效咬断植物。" },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: "装甲剑龙的背板和尾刺",
      alt: "AI 科学复原示意。装甲剑龙侧身站立，宽大的骨板沿背部交错排开，尾巴末段伸出细长的刺。",
      caption: "顺着背部找到宽阔的骨板，再找到靠近尾端的细长刺。图中的皮肤颜色与个体姿态是复原选择。",
      credit: 'Fauna Atlas · AI 生成科学复原示意',
    },
  ],
} as const satisfies SpeciesLearningProfile;
