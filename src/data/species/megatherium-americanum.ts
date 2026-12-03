import type { Species } from '../../types/species.ts';
import { learningProfile } from '../learning/megatherium-americanum.js';

const profile = {
  "id": "megatherium-americanum",
  "slug": "megatherium-americanum",
  "names": {
    "zh": "大地懒",
    "en": "Megatherium americanum"
  },
  "scientificName": "Megatherium americanum",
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
    "class": {
      "scientificName": "Mammalia",
      "zhName": "哺乳纲"
    },
    "order": {
      "scientificName": "Pilosa",
      "zhName": "披毛目"
    },
    "family": {
      "scientificName": "Megatheriidae",
      "zhName": "大地懒科"
    },
    "genus": {
      "scientificName": "Megatherium",
      "zhName": "大地懒属"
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
    "assessor": "依据所引博物馆资料与化石研究；未采用独立 IUCN 评估。"
  },
  "distribution": {
    "realms": [
      "terrestrial"
    ],
    "continents": [
      "南美洲"
    ],
    "regions": [
      "今阿根廷、乌拉圭与玻利维亚（化石产区）"
    ],
    "countries": [],
    "range": "大地懒的代表性遗存范围为今阿根廷、乌拉圭与玻利维亚（化石产区）。现代地名用于定位遗存，不表示完整古地理范围；现无活体分布，不提供当前代表坐标。"
  },
  "habitats": [
    {
      "name": "开阔林地与草地",
      "realm": "terrestrial",
      "description": "本种化石见于今阿根廷、乌拉圭和玻利维亚。研究者结合骨架和足迹讨论站立与移动，强壮后肢与尾部可参与支撑；这里不将后肢站立画成唯一走路方式。",
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "herbivore"
    ],
    "foods": [
      "植物"
    ],
    "description": "牙齿化学分析支持以植物为食的解释。大爪并不意味着它吃肉；它可能利用前肢接近植物，具体取食高度和长舌外形仍需额外证据，图中不画夸张长舌。"
  },
  "tags": [
    "大地懒",
    "已灭绝",
    "古哺乳动物"
  ],
  "summary": "大地懒有粗壮后肢、厚尾和弯爪，巨大的身体主要在地面活动。",
  "description": "大地懒有粗壮后肢、厚尾和弯爪，巨大的身体主要在地面活动。先找粗壮后肢和厚尾，再看长而弯曲的前爪。它是树懒的已灭绝近缘动物，身体比例不同于今天挂在树枝下的树懒；复原中手足的支撑姿态参考骨骼，不能用生成图数指骨。头骨、肢骨与足迹保存身体结构和活动线索，NHM 还对达尔文收集的头骨进行三维扫描。部分遗存带有切割痕，提示与人类相遇；单凭一件遗存不能确定整个物种的灭绝原因。",
  "storySections": [
    {
      "key": "appearance",
      "label": "外形观察",
      "title": "从身体特征开始看",
      "body": "先找粗壮后肢和厚尾，再看长而弯曲的前爪。它是树懒的已灭绝近缘动物，身体比例不同于今天挂在树枝下的树懒；复原中手足的支撑姿态参考骨骼，不能用生成图数指骨。"
    },
    {
      "key": "movement",
      "label": "活动与环境",
      "title": "化石产地与古环境",
      "body": "本种化石见于今阿根廷、乌拉圭和玻利维亚。研究者结合骨架和足迹讨论站立与移动，强壮后肢与尾部可参与支撑；这里不将后肢站立画成唯一走路方式。"
    },
    {
      "key": "feeding",
      "label": "食物与身体",
      "title": "牙齿与食物线索",
      "body": "牙齿化学分析支持以植物为食的解释。大爪并不意味着它吃肉；它可能利用前肢接近植物，具体取食高度和长舌外形仍需额外证据，图中不画夸张长舌。"
    },
    {
      "key": "evidence",
      "label": "遗存与复原",
      "title": "用遗存检查复原",
      "body": "头骨、肢骨与足迹保存身体结构和活动线索，NHM 还对达尔文收集的头骨进行三维扫描。部分遗存带有切割痕，提示与人类相遇；单凭一件遗存不能确定整个物种的灭绝原因。"
    },
    {
      "key": "conservation",
      "label": "灭绝记录",
      "title": "时期与末次记录的区别",
      "body": "大地懒在更新世晚期至全新世初的记录涉及不同遗址与测年解释。这里用更新世作为代表时期，不把博物馆网页所列最晚年龄当作所有地区一致的精确灭绝日期。"
    },
    {
      "key": "discovery-naming",
      "label": "发现与命名",
      "title": "大地懒的发现与名称",
      "body": "Manuel Torres 于 1787 年在今阿根廷发现早期骨骼，材料运往马德里。Cuvier 于 1796 年命名 Megatherium americanum；名称指美洲的巨大兽类，本档案用双名限定具体种，不把其他巨型地懒的特征一并套入。"
    }
  ],
  "keyFacts": [
    "先找粗壮后肢和厚尾，再看长而弯曲的前爪。它是树懒的已灭绝近缘动物，身体比例不同于今天挂在树枝下的树懒；复原中手足的支撑姿态参考骨骼，不能用生成图数指骨。",
    "头骨、肢骨与足迹保存身体结构和活动线索，NHM 还对达尔文收集的头骨进行三维扫描。部分遗存带有切割痕，提示与人类相遇；单凭一件遗存不能确定整个物种的灭绝原因。",
    "大地懒在更新世晚期至全新世初的记录涉及不同遗址与测年解释。这里用更新世作为代表时期，不把博物馆网页所列最晚年龄当作所有地区一致的精确灭绝日期。"
  ],
  "threats": [],
  "conservationActions": [
    "保存化石及其地层、产地和测年资料。",
    "区分原始化石、复制件与科学复原示意。"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "period",
      "label": "代表时期",
      "value": "更新世（代表时期）"
    },
    {
      "key": "status",
      "label": "记录状态",
      "value": "已灭绝"
    }
  ],
  "media": {
    "image": "./images/species/megatherium-americanum/01-cover.webp",
    "alt": "大地懒科学复原示意，AI 生成",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学复原示意",
    "gallery": [
      {
        "image": "./images/species/megatherium-americanum/02-observation.webp",
        "title": "全身侧面",
        "alt": "大地懒：全身侧面，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。先找粗壮后肢和厚尾，再看长而弯曲的前爪。它是树懒的已灭绝近缘动物，身体比例不同于今天挂在树枝下的树懒；复原中手足的支撑姿态参考骨骼，不能用生成图数指骨。毛皮颜色、软组织、姿态与布景含推测，不从生成图测量标本。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/megatherium-americanum/03-observation.webp",
        "title": "头部外形",
        "alt": "大地懒：头部外形，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。观察鼻吻、头部及外部附属结构；图中不展示精确内部牙齿或骨骼。毛皮颜色、软组织、姿态与布景含推测，不从生成图测量标本。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/megatherium-americanum/04-observation.webp",
        "title": "前侧全身",
        "alt": "大地懒：前侧全身，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。头骨、肢骨与足迹保存身体结构和活动线索，NHM 还对达尔文收集的头骨进行三维扫描。部分遗存带有切割痕，提示与人类相遇；单凭一件遗存不能确定整个物种的灭绝原因。毛皮颜色、软组织、姿态与布景含推测，不从生成图测量标本。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/megatherium-americanum/05-observation.webp",
        "title": "古环境示意",
        "alt": "大地懒：古环境示意，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。本种化石见于今阿根廷、乌拉圭和玻利维亚。研究者结合骨架和足迹讨论站立与移动，强壮后肢与尾部可参与支撑；这里不将后肢站立画成唯一走路方式。毛皮颜色、软组织、姿态与布景含推测，不从生成图测量标本。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/megatherium-americanum/06-observation.webp",
        "title": "后侧与尾部",
        "alt": "大地懒：后侧与尾部，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。观察后肢、尾部与背线，姿态不表示已确认的固定行为。毛皮颜色、软组织、姿态与布景含推测，不从生成图测量标本。",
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
      "title": "NHM · 大地懒发现、骨架与食性",
      "url": "https://www.nhm.ac.uk/discover/what-was-megatherium.html",
      "kind": "general",
      "accessedAt": "2026-10-22"
    },
    {
      "title": "菲尔德博物馆 · 大地懒骨架",
      "url": "https://mm.fieldmuseum.org/2892526d-cbee-4b7c-9123-9b8b39a30f1d",
      "kind": "general",
      "accessedAt": "2026-10-22"
    },
    {
      "title": "PBDB · 化石分类记录",
      "url": "https://paleobiodb.org/classic/checkTaxonInfo?taxon_no=83805",
      "kind": "conservation",
      "accessedAt": "2026-10-22"
    },
    {
      "title": "GBIF · 原始匹配，采用差异见研究记录",
      "url": "https://api.gbif.org/v1/species/match?name=Megatherium%20americanum",
      "kind": "taxonomy",
      "accessedAt": "2026-10-22"
    }
  ],
  "featured": true,
  "publishedAt": "2026-10-22",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
