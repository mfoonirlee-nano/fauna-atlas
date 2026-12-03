import type { Species } from '../../types/species.ts';
import { learningProfile, learningSources } from '../learning/dodo.js';

const profile = {
  "id": "dodo",
  "slug": "dodo",
  "names": {
    "zh": "渡渡鸟",
    "en": "Dodo"
  },
  "scientificName": "Raphus cucullatus",
  "taxonomy": {
    "kingdom": {
      "scientificName": "Animalia",
      "zhName": "动物界"
    },
    "phylum": {
      "scientificName": "Chordata",
      "zhName": "脊索动物门"
    },
    "class": {
      "scientificName": "Aves",
      "zhName": "鸟纲"
    },
    "order": {
      "scientificName": "Columbiformes",
      "zhName": "鸽形目"
    },
    "family": {
      "scientificName": "Columbidae",
      "zhName": "鸠鸽科"
    },
    "genus": {
      "scientificName": "Raphus",
      "zhName": "渡渡鸟属"
    }
  },
  "conservation": {
    "system": "IUCN Red List",
    "code": "EX",
    "assessedYear": 2016,
    "label": {
      "zh": "已灭绝",
      "en": "Extinct"
    },
    "trend": "unknown",
    "assessor": "BirdLife International；本字段采用 2016 年历史 IUCN 全球评估（EX），不声称代表最新评估版本；灭绝事件与末次记录见正文。"
  },
  "distribution": {
    "realms": [
      "terrestrial"
    ],
    "continents": [],
    "regions": [
      "毛里求斯（历史分布）"
    ],
    "countries": [],
    "range": "历史上仅见于印度洋毛里求斯及附近小岛，在森林与湿地边缘生活。这里记录的是灭绝前分布，今天没有已知活体种群。"
  },
  "habitats": [
    {
      "name": "岛屿森林与湿地边缘",
      "realm": "terrestrial",
      "description": "历史上仅见于印度洋毛里求斯及附近小岛，在森林与湿地边缘生活。这里记录的是灭绝前分布，今天没有已知活体种群。",
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "herbivore"
    ],
    "foods": [
      "落果",
      "种子"
    ],
    "description": "从砂囊石和历史材料，研究者推测渡渡鸟吃落果与种子。具体食谱和季节变化仍需更多证据。"
  },
  "tags": [
    "渡渡鸟",
    "已灭绝",
    "岛屿森林与湿地边缘"
  ],
  "summary": "渡渡鸟是毛里求斯不会飞的鸽形鸟。粗大的喙、缩小的翅膀和骨骼，帮助我们认识它的外形。",
  "description": "渡渡鸟有粗大的弯喙、缩小的翅膀和强壮的腿。较新的研究复原出更直立的身体姿态。早期画作之间有差别，羽毛的具体颜色仍有不确定性，不能把肥胖迟钝的卡通形象当作证据。研究者结合历史文字、画作与骨骼复原渡渡鸟。很多展出的骨架由多个个体的骨头组合而成，现代模型也经过复原，不能当作保存完好的活体外观记录。",
  "learning": learningProfile,
  "storySections": [
    {
      "key": "appearance",
      "label": "外形观察",
      "title": "先看身体的线索",
      "body": "渡渡鸟有粗大的弯喙、缩小的翅膀和强壮的腿。较新的研究复原出更直立的身体姿态。早期画作之间有差别，羽毛的具体颜色仍有不确定性，不能把肥胖迟钝的卡通形象当作证据。"
    },
    {
      "key": "movement",
      "label": "活动与环境",
      "title": "从记录认识生活",
      "body": "渡渡鸟主要在地面活动。骨骼与历史记录帮助研究者推测它的生活方式；静态复原图只示意姿态，不能还原一次真实的行走。"
    },
    {
      "key": "feeding",
      "label": "食物与身体",
      "title": "历史食物线索",
      "body": "从砂囊石和历史材料，研究者推测渡渡鸟吃落果与种子。具体食谱和季节变化仍需更多证据。"
    },
    {
      "key": "evidence",
      "label": "标本与复原",
      "title": "证据能告诉我们什么",
      "body": "研究者结合历史文字、画作与骨骼复原渡渡鸟。很多展出的骨架由多个个体的骨头组合而成，现代模型也经过复原，不能当作保存完好的活体外观记录。"
    },
    {
      "key": "conservation",
      "label": "保护与共读",
      "title": "对照图画与资料",
      "body": "这是一种已灭绝动物。1662 年是可靠末次记录之一，资料也讨论更晚的记录；本档案将灭绝时期写为 17 世纪，不把某次目击当作确切灭绝日。共读时可以先找外形特征，再问图画依据什么资料；参观博物馆时，区分原始标本、模型和复原画。"
    },
    {
      "key": "discovery-naming",
      "label": "发现与命名",
      "title": "渡渡鸟的名称与历史",
      "body": "林奈在 1758 年为渡渡鸟建立种名，今天采用 Raphus cucullatus。2024 年的命名研究重新梳理了它与孤鸽的名称历史。1662 年是可靠末次记录之一，资料也讨论更晚的记录；本档案将灭绝时期写为 17 世纪，不把某次目击当作确切灭绝日。"
    }
  ],
  "keyFacts": [
    "渡渡鸟有粗大的弯喙、缩小的翅膀和强壮的腿。较新的研究复原出更直立的身体姿态。早期画作之间有差别，羽毛的具体颜色仍有不确定性，不能把肥胖迟钝的卡通形象当作证据。",
    "林奈在 1758 年为渡渡鸟建立种名，今天采用 Raphus cucullatus。2024 年的命名研究重新梳理了它与孤鸽的名称历史。1662 年是可靠末次记录之一，资料也讨论更晚的记录；本档案将灭绝时期写为 17 世纪，不把某次目击当作确切灭绝日。",
    "羽色与软组织细节存在推测；图中灰褐色是一种复原选择。"
  ],
  "threats": [
    "人类捕猎",
    "引入动物对成鸟及巢卵的压力"
  ],
  "conservationActions": [
    "保护现生物种的栖息环境，避免捕猎与买卖野生动物。",
    "通过博物馆和原始研究认识灭绝动物，区分已知证据与复原推测。"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "extinction",
      "label": "历史记录",
      "value": "17 世纪灭绝"
    },
    {
      "key": "evidence",
      "label": "观察重点",
      "value": "外形与复原证据"
    }
  ],
  "media": {
    "image": "./images/species/dodo/01-cover.webp",
    "alt": "渡渡鸟科学复原示意，AI 生成",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学复原示意",
    "gallery": [
      {
        "image": "./images/species/dodo/02-observation.webp",
        "title": "外形与比例",
        "alt": "渡渡鸟：外形与比例，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。羽色与软组织细节存在推测；图中灰褐色是一种复原选择。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/dodo/03-observation.webp",
        "title": "关键外部特征",
        "alt": "渡渡鸟：关键外部特征，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。可见外部细节用于辨认，不能从图中测量。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/dodo/04-observation.webp",
        "title": "外观模型示意",
        "alt": "渡渡鸟：外观模型示意，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。画面展示外观复原模型，非真实馆藏标本照片，不对应某件馆藏或展览。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/dodo/05-observation.webp",
        "title": "历史生活环境",
        "alt": "渡渡鸟：历史生活环境，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。描绘灭绝前的代表性环境，非当前活体观察或确切地点记录。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/dodo/06-observation.webp",
        "title": "两个观察方向",
        "alt": "渡渡鸟：两个观察方向，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。同种动物的两个观察方向，非雌雄比较，也不表示两个个体真实共处。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      }
    ]
  },
  "sources": [
    {
      "title": "GBIF：接受学名与分类路径",
      "url": "https://www.gbif.org/species/2496198",
      "kind": "taxonomy",
      "accessedAt": "2026-10-19"
    },
    {
      "title": "物种研究与历史记录",
      "url": "https://www.nhm.ac.uk/discover/the-dodo-bird-the-real-facts-about-this-icon-of-extinction.html",
      "kind": "general",
      "accessedAt": "2026-10-19"
    },
    {
      "title": "研究与馆藏补充资料",
      "url": "https://doi.org/10.1093/zoolinnean/zlae086",
      "kind": "ecology",
      "accessedAt": "2026-10-19"
    },
    {
      "title": "IUCN：已灭绝记录（历史评估）",
      "url": "https://doi.org/10.2305/IUCN.UK.2016-3.RLTS.T22690059A93259513.en",
      "kind": "conservation",
      "accessedAt": "2026-10-19"
    },
    ...learningSources
  ],
  "featured": true,
  "publishedAt": "2026-10-19",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
