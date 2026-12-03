import type { Species } from '../../types/species.ts';
import { learningProfile, learningSources } from '../learning/mosasaurus-hoffmannii.js';

const profile = {
  "id": "mosasaurus-hoffmannii",
  "slug": "mosasaurus-hoffmannii",
  "names": {
    "zh": "霍氏沧龙",
    "en": "Mosasaurus hoffmannii",
    "aliases": [
      "Mosasaurus hoffmanni"
    ]
  },
  "scientificName": "Mosasaurus hoffmannii",
  "learning": learningProfile,
  "taxonomy": {
    "kingdom": {
      "scientificName": "Animalia",
      "zhName": "动物界"
    },
    "phylum": {
      "scientificName": "Chordata",
      "zhName": "脊索动物门"
    },
    "family": {
      "scientificName": "Mosasauridae",
      "zhName": "沧龙科"
    },
    "genus": {
      "scientificName": "Mosasaurus",
      "zhName": "沧龙属"
    }
  },
  "conservation": {
    "system": "Historical and fossil evidence",
    "code": "EX",
    "label": {
      "zh": "已灭绝",
      "en": "Extinct"
    },
    "trend": "unknown",
    "assessor": "依据所引博物馆资料与化石记录；未采用独立 IUCN 评估。"
  },
  "distribution": {
    "realms": [
      "marine"
    ],
    "continents": [
      "欧洲"
    ],
    "regions": [
      "今荷兰马斯特里赫特一带的海相地层（化石产区）"
    ],
    "countries": [],
    "range": "本档案采用晚白垩世、今荷兰马斯特里赫特一带的海相地层的代表性化石记录。现代地名用于定位化石产区，不表示完整古地理分布；现无活体分布。"
  },
  "habitats": [
    {
      "name": "浅海水域",
      "realm": "marine",
      "description": "代表性材料来自欧洲晚白垩世海相地层。研究者通过尾椎及近缘种的软组织标本讨论尾部推进；本种尾鳍的精确轮廓仍属比较复原，不能把生成画面当作完整软组织化石。",
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "carnivore"
    ],
    "foods": [
      "小型动物（推断）"
    ],
    "description": "颌骨与牙齿支持捕食海生动物的解释。牙齿形态与咬合结构可帮助讨论处理食物的方式，但不能凭巨大头部推断它能吞下任何动物，图集不安排无依据的猎物。"
  },
  "tags": [
    "霍氏沧龙",
    "已灭绝",
    "古爬行动物"
  ],
  "summary": "霍氏沧龙拥有粗壮的长颌、四只鳍状肢和长尾，属于海生有鳞爬行动物。",
  "description": "霍氏沧龙拥有粗壮的长颌、四只鳍状肢和长尾，属于海生有鳞爬行动物。先看粗壮头部与长长的上下颌，再找躯干两侧的四只鳍状肢。它属于海生有鳞爬行动物；外形复原使用较细的鳞片，背部不加影视中常见的大型棘帆。2017 年发表的重描述回到命名头骨和可比较标本，重新限定沧龙属与霍氏沧龙的鉴别特征。命名标本不是完整身体；尾鳍软组织参考其他沧龙类遗存，皮肤颜色与姿态仍含推测。",
  "storySections": [
    {
      "key": "appearance",
      "label": "外形观察",
      "title": "看看身体比例",
      "body": "先看粗壮头部与长长的上下颌，再找躯干两侧的四只鳍状肢。它属于海生有鳞爬行动物；外形复原使用较细的鳞片，背部不加影视中常见的大型棘帆。"
    },
    {
      "key": "movement",
      "label": "活动与环境",
      "title": "历史环境中的活动",
      "body": "代表性材料来自欧洲晚白垩世海相地层。研究者通过尾椎及近缘种的软组织标本讨论尾部推进；本种尾鳍的精确轮廓仍属比较复原，不能把生成画面当作完整软组织化石。"
    },
    {
      "key": "feeding",
      "label": "食物与身体",
      "title": "从身体与记录了解食物",
      "body": "颌骨与牙齿支持捕食海生动物的解释。牙齿形态与咬合结构可帮助讨论处理食物的方式，但不能凭巨大头部推断它能吞下任何动物，图集不安排无依据的猎物。"
    },
    {
      "key": "evidence",
      "label": "遗存与复原",
      "title": "研究者依据什么复原",
      "body": "2017 年发表的重描述回到命名头骨和可比较标本，重新限定沧龙属与霍氏沧龙的鉴别特征。命名标本不是完整身体；尾鳍软组织参考其他沧龙类遗存，皮肤颜色与姿态仍含推测。"
    },
    {
      "key": "conservation",
      "label": "灭绝记录",
      "title": "化石时期与灭绝记录",
      "body": "霍氏沧龙的代表性化石记录来自晚白垩世。本档案依据化石与研究资料标记已灭绝；代表地层时期不等于精确灭绝时间。"
    },
    {
      "key": "discovery-naming",
      "label": "发现与命名",
      "title": "霍氏沧龙的发现与名称",
      "body": "马斯特里赫特附近采石场发现的头骨经历过多种早期解释，后来研究者建立沧龙属，Mantell 于 1829 年命名本种。属名联系默兹河，种名纪念 Hoffmann。hoffmanni 与 hoffmannii 两种拼写见于研究；2024 年论文主张保留前者，本档案沿用 GBIF 与 NHM 的后者，两种拼写指向同一物种。"
    }
  ],
  "keyFacts": [
    "先看粗壮头部与长长的上下颌，再找躯干两侧的四只鳍状肢。它属于海生有鳞爬行动物；外形复原使用较细的鳞片，背部不加影视中常见的大型棘帆。",
    "2017 年发表的重描述回到命名头骨和可比较标本，重新限定沧龙属与霍氏沧龙的鉴别特征。命名标本不是完整身体；尾鳍软组织参考其他沧龙类遗存，皮肤颜色与姿态仍含推测。",
    "霍氏沧龙的代表性化石记录来自晚白垩世。本档案依据化石与研究资料标记已灭绝；代表地层时期不等于精确灭绝时间。"
  ],
  "threats": [],
  "conservationActions": [
    "保存化石及其地层、产地信息。",
    "区分原始化石、复制件与科学复原示意。"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "period",
      "label": "代表时期",
      "value": "晚白垩世"
    },
    {
      "key": "status",
      "label": "记录状态",
      "value": "已灭绝"
    }
  ],
  "media": {
    "image": "./images/species/mosasaurus-hoffmannii/01-cover.webp",
    "alt": "霍氏沧龙科学复原示意，AI 生成",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学复原示意",
    "gallery": [
      {
        "image": "./images/species/mosasaurus-hoffmannii/02-observation.webp",
        "title": "全身与附肢",
        "alt": "霍氏沧龙：全身与附肢，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。先看粗壮头部与长长的上下颌，再找躯干两侧的四只鳍状肢。它属于海生有鳞爬行动物；外形复原使用较细的鳞片，背部不加影视中常见的大型棘帆。颜色、软组织与布景含推测；不从生成图测量骨骼或确定行为。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/mosasaurus-hoffmannii/03-observation.webp",
        "title": "头部外形观察",
        "alt": "霍氏沧龙：头部外形观察，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。从侧面观察头部与嘴部外形，图中不展示内部骨骼。颜色、软组织与布景含推测；不从生成图测量骨骼或确定行为。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/mosasaurus-hoffmannii/04-observation.webp",
        "title": "前侧全身观察",
        "alt": "霍氏沧龙：前侧全身观察，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。2017 年发表的重描述回到命名头骨和可比较标本，重新限定沧龙属与霍氏沧龙的鉴别特征。命名标本不是完整身体；尾鳍软组织参考其他沧龙类遗存，皮肤颜色与姿态仍含推测。颜色、软组织与布景含推测；不从生成图测量骨骼或确定行为。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/mosasaurus-hoffmannii/05-observation.webp",
        "title": "古环境示意",
        "alt": "霍氏沧龙：古环境示意，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。代表性材料来自欧洲晚白垩世海相地层。研究者通过尾椎及近缘种的软组织标本讨论尾部推进；本种尾鳍的精确轮廓仍属比较复原，不能把生成画面当作完整软组织化石。颜色、软组织与布景含推测；不从生成图测量骨骼或确定行为。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/mosasaurus-hoffmannii/06-observation.webp",
        "title": "后侧与尾部",
        "alt": "霍氏沧龙：后侧与尾部，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。从后侧比较尾部、躯干和附肢；姿态不代表已确认的行为。颜色、软组织与布景含推测；不从生成图测量骨骼或确定行为。",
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
      "title": "NHM · 沧龙与命名史",
      "url": "https://www.nhm.ac.uk/discover/what-is-a-mosasaur.html",
      "kind": "general",
      "accessedAt": "2026-10-22"
    },
    {
      "title": "Street 与 Caldwell · 霍氏沧龙重描述",
      "url": "https://doi.org/10.1017/S0016756816000236",
      "kind": "general",
      "accessedAt": "2026-10-22"
    },
    {
      "title": "Lund University · 沧龙类尾鳍软组织，属于近缘属",
      "url": "https://portal.research.lu.se/en/publications/soft-tissue-preservation-in-a-fossil-marine-lizard-with-a-bilobed/",
      "kind": "general",
      "accessedAt": "2026-10-22"
    },
    {
      "title": "Schulp 等 2024 · 种名拼写讨论",
      "url": "https://repository.naturalis.nl/pub/800447/Schulp-2024-A-nomenclatural-note-on-Mosasaurus-hoffmanni-A.pdf",
      "kind": "general",
      "accessedAt": "2026-10-22"
    },
    {
      "title": "PBDB · 化石分类记录",
      "url": "https://paleobiodb.org/classic/checkTaxonInfo?taxon_no=170671",
      "kind": "conservation",
      "accessedAt": "2026-10-22"
    },
    {
      "title": "GBIF · 原始匹配，采用差异见研究记录",
      "url": "https://api.gbif.org/v1/species/match?name=Mosasaurus%20hoffmannii",
      "kind": "taxonomy",
      "accessedAt": "2026-10-22"
    },
    ...learningSources
  ],
  "featured": true,
  "publishedAt": "2026-10-22",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
