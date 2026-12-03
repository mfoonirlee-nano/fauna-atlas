import type { Species } from '../../types/species.ts';
import { learningProfile, learningSources } from '../learning/tyrannosaurus-rex.js';

const profile = {
  "id": "tyrannosaurus-rex",
  "slug": "tyrannosaurus-rex",
  "names": {
    "zh": "霸王龙",
    "en": "Tyrannosaurus rex"
  },
  "scientificName": "Tyrannosaurus rex",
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
      "scientificName": "Tyrannosauridae",
      "zhName": "暴龙科"
    },
    "genus": {
      "scientificName": "Tyrannosaurus",
      "zhName": "暴龙属"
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
      "terrestrial"
    ],
    "continents": [
      "北美洲"
    ],
    "regions": [
      "北美洲西部，今美国与加拿大部分地区（古地理范围）"
    ],
    "countries": [],
    "range": "晚白垩世曾分布于北美洲西部，今美国与加拿大部分地区；此处以今天的地名说明化石产区，现无活体。"
  },
  "habitats": [
    {
      "name": "河流附近的平原与林地",
      "realm": "terrestrial",
      "description": "研究者根据化石和沉积环境复原晚白垩世的河流附近的平原与林地。图中的具体植被、季节与天气含推测。",
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "carnivore"
    ],
    "foods": [
      "其他动物"
    ],
    "description": "它取食其他动物。相关骨骼咬痕支持肉食，可能兼有捕猎与食腐；本档案不把群体围猎画成已确认行为。"
  },
  "tags": [
    "霸王龙",
    "已灭绝",
    "非鸟恐龙"
  ],
  "summary": "霸王龙的头骨大而深，后腿强壮，前肢却短，每只手有两根主要手指。粗长尾巴帮助平衡身体，行走时尾端抬离地面。",
  "description": "霸王龙的头骨大而深，后腿强壮，前肢却短，每只手有两根主要手指。粗长尾巴帮助平衡身体，行走时尾端抬离地面。先比较头骨、前肢和后腿的比例。化石支持粗壮牙齿与强大的颌部，短前肢的具体用途仍有多种解释。研究者比较头骨、牙齿、咬痕和部分皮肤印痕。印痕提供局部鳞片证据，不能据此确定全身颜色，也不能排除未保存部位的未知外观。",
  "learning": learningProfile,
  "storySections": [
    {
      "key": "appearance",
      "label": "外形观察",
      "title": "看看身体比例",
      "body": "霸王龙的头骨大而深，后腿强壮，前肢却短，每只手有两根主要手指。粗长尾巴帮助平衡身体，行走时尾端抬离地面。先比较头骨、前肢和后腿的比例。化石支持粗壮牙齿与强大的颌部，短前肢的具体用途仍有多种解释。"
    },
    {
      "key": "movement",
      "label": "活动与环境",
      "title": "历史环境中的活动",
      "body": "研究者根据化石和沉积环境复原晚白垩世的河流附近的平原与林地。图中的具体植被、季节与天气含推测。"
    },
    {
      "key": "feeding",
      "label": "食物与身体",
      "title": "从身体与记录了解食物",
      "body": "它取食其他动物。相关骨骼咬痕支持肉食，可能兼有捕猎与食腐；本档案不把群体围猎画成已确认行为。"
    },
    {
      "key": "evidence",
      "label": "遗存与复原",
      "title": "研究者依据什么复原",
      "body": "研究者比较头骨、牙齿、咬痕和部分皮肤印痕。印痕提供局部鳞片证据，不能据此确定全身颜色，也不能排除未保存部位的未知外观。"
    },
    {
      "key": "conservation",
      "label": "灭绝记录",
      "title": "化石时期与灭绝记录",
      "body": "霸王龙见于晚白垩世北美化石记录。它属于已灭绝的非鸟恐龙；不能把某件化石的年龄当作最后一只霸王龙死亡的日期。"
    },
    {
      "key": "discovery-naming",
      "label": "发现与命名",
      "title": "霸王龙的名称与研究",
      "body": "Henry Fairfield Osborn 于 1905 年命名 Tyrannosaurus rex，属名含暴君蜥蜴之意。本档案以这个具体物种为单位，不把所有大型肉食恐龙都叫霸王龙。"
    }
  ],
  "keyFacts": [
    "先比较头骨、前肢和后腿的比例。化石支持粗壮牙齿与强大的颌部，短前肢的具体用途仍有多种解释。",
    "研究者比较头骨、牙齿、咬痕和部分皮肤印痕。印痕提供局部鳞片证据，不能据此确定全身颜色，也不能排除未保存部位的未知外观。",
    "霸王龙见于晚白垩世北美化石记录。它属于已灭绝的非鸟恐龙；不能把某件化石的年龄当作最后一只霸王龙死亡的日期。"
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
    "image": "./images/species/tyrannosaurus-rex/01-cover.webp",
    "alt": "霸王龙科学复原示意，AI 生成",
    "focalPoint": {
      "x": 0.72,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学复原示意",
    "gallery": [
      {
        "image": "./images/species/tyrannosaurus-rex/02-observation.webp",
        "title": "外形与比例",
        "alt": "霸王龙：外形与比例，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。先比较头骨、前肢和后腿的比例。化石支持粗壮牙齿与强大的颌部，短前肢的具体用途仍有多种解释。 姿势、颜色和软组织含推测，不从生成图测量。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/tyrannosaurus-rex/03-observation.webp",
        "title": "头部与颌部",
        "alt": "霸王龙：头部与颌部，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。头部外形与颌部供观察，颜色、软组织和姿态含推测。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/tyrannosaurus-rex/04-observation.webp",
        "title": "外观模型示意",
        "alt": "霸王龙：外观模型示意，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。构想的涂装外观模型，不对应真实馆藏、化石或骨架。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/tyrannosaurus-rex/05-observation.webp",
        "title": "古环境示意",
        "alt": "霸王龙：古环境示意，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。依据代表时期安排的环境，植物与活动姿态为示意，不对应真实观察。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/tyrannosaurus-rex/06-observation.webp",
        "title": "两个观察方向",
        "alt": "霸王龙：两个观察方向，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。同种成年动物的两个观察方向，不表示雌雄差别或共处事件。",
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
      "title": "Natural History Museum：tyrannosaurus",
      "url": "https://www.nhm.ac.uk/discover/dino-directory/tyrannosaurus.html",
      "kind": "general",
      "accessedAt": "2026-10-20"
    },
    {
      "title": "PBDB：Tyrannosaurus rex",
      "url": "https://paleobiodb.org/classic/checkTaxonInfo?taxon_no=54833",
      "kind": "conservation",
      "accessedAt": "2026-10-20"
    },
    {
      "title": "GBIF taxonomy match：Tyrannosaurus rex",
      "url": "https://api.gbif.org/v1/species/match?name=Tyrannosaurus%20rex",
      "kind": "taxonomy",
      "accessedAt": "2026-10-20"
    },
    {
      "title": "研究与馆藏说明 1",
      "url": "https://www.nhm.ac.uk/discover/how-did-tyrannosaurus-use-its-arms.html",
      "kind": "general",
      "accessedAt": "2026-10-20"
    },
    ...learningSources
  ],
  "featured": true,
  "publishedAt": "2026-10-20",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
