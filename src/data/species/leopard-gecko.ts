import type { Species } from '../../types/species.ts';
import { learningProfile, learningSources } from '../learning/leopard-gecko.js';

const profile = {
  "id": "leopard-gecko",
  "slug": "leopard-gecko",
  "names": {
    "zh": "豹纹守宫",
    "en": "Common Leopard Gecko",
    "aliases": [
      "豹纹壁虎"
    ]
  },
  "scientificName": "Eublepharis macularius",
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
      "scientificName": "Reptilia",
      "zhName": "爬行纲"
    },
    "order": {
      "scientificName": "Squamata",
      "zhName": "有鳞目"
    },
    "family": {
      "scientificName": "Eublepharidae",
      "zhName": "睑虎科"
    },
    "genus": {
      "scientificName": "Eublepharis",
      "zhName": "睑虎属"
    }
  },
  "conservation": {
    "system": "IUCN Red List",
    "code": "LC",
    "label": {
      "zh": "无危",
      "en": "Least Concern"
    },
    "trend": "unknown",
    "assessedYear": 2019,
    "assessor": 'IUCN 2019-08-07 完成全球评估，2021 年发布。'
  },
  "distribution": {
    "realms": [
      "terrestrial"
    ],
    "continents": [
      "亚洲"
    ],
    "regions": [
      "巴基斯坦",
      "阿富汗及印度北部邻近地区"
    ],
    "countries": [
      "巴基斯坦",
      "阿富汗",
      "印度",
      "尼泊尔"
    ],
    "range": "分布于巴基斯坦、阿富汗和印度北部等地，尼泊尔也有记录；生活在干燥、多石的地面环境。",
    "center": {
      "lat": 30,
      "lng": 71
    }
  },
  "habitats": [
    {
      "name": "干燥岩地与草地",
      "realm": "terrestrial",
      "description": '干燥岩地的石缝能提供白天藏身处。它们在地面和粗糙表面活动，黄昏及夜间出来捕食。',
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "insectivore"
    ],
    "foods": [
      "蟋蟀",
      "甲虫",
      "其他小型节肢动物"
    ],
    "description": "豹纹守宫在地面寻找蟋蟀、甲虫等小型节肢动物。"
  },
  "activity": [
    "多在黄昏和夜间活动"
  ],
  "tags": [
    "豹纹守宫",
    "粗尾巴里存着脂肪"
  ],
  "summary": "豹纹守宫常有浅黄色身体、深色斑点和粗厚尾巴。它能活动眼睑，趾端有小爪，缺少许多攀墙壁虎的黏附趾垫。",
  "description": '豹纹守宫主要在黄昏和夜间到地面找小动物，白天藏身岩石缝隙。它把脂肪储存在尾巴中；幼体常有深浅横带，长大后通常出现更多斑点。图集采用接近野生型的花纹。',
  "storySections": [
    {
      key: 'tail',
      label: '生活与认识',
      title: '粗尾巴里存着脂肪',
      body: '豹纹守宫把脂肪储存在尾巴中，健康个体的尾巴常显得粗厚，并向尾尖收细。',
    },
    {
      key: 'shelter',
      label: '生活与认识',
      title: '白天躲进石缝',
      body: '它常在白天藏身岩石缝隙，黄昏和夜间出来活动。石缝能提供遮蔽，周围的地面让它寻找小动物。',
    },
    {
      key: 'food',
      label: '生活与认识',
      title: '盯着地上的小虫',
      body: '豹纹守宫靠近蟋蟀等猎物后用嘴捕捉，吃多种小型节肢动物。',
    },
    {
      key: 'feet',
      label: '生活与认识',
      title: '脚趾末端有小爪',
      body: '脚趾末端的小爪帮助豹纹守宫在地面和粗糙表面活动。它没有许多攀墙壁虎的黏附趾垫。',
    },
    {
      key: 'young',
      label: '生活与认识',
      title: '小时候多是横带',
      body: '幼年豹纹守宫常有明显深浅横带，成体通常出现更多斑点。人工繁育个体有许多颜色，图集采用接近野生型的花纹。',
    },
    {
      key: 'conservation',
      label: '生活与认识',
      title: '留下石缝和草地',
      body: '豹纹守宫全球属无危。保护野外栖息地、减少野外捕捉，能让它们继续在岩地寻找食物和藏身处。',
    },
    {
      key: 'discovery-naming',
      label: '发现与命名',
      title: '从幼体横带到成体斑点',
      body: 'Blyth 于 1854 年描述了这个物种，现用学名为 Eublepharis macularius。“豹纹”容易让人想到成体的深色斑点，幼体身上却常有明显横带。它还能活动眼睑，脚趾有爪、缺少黏附趾垫，和许多在墙面爬行的壁虎不同。',
    },
  ],
  "keyFacts": [
    '豹纹守宫把脂肪储存在尾巴中，健康个体的尾巴常显得粗厚。',
    '它白天藏身岩石缝隙，黄昏和夜间外出活动。',
    '它靠近蟋蟀等猎物，用嘴捕捉。',
    '脚趾末端有小爪，没有黏附趾垫。',
    '幼体常有深浅横带，成体通常出现更多斑点。',
  ],
  "threats": [
    "野外捕捉",
    "栖息地改变"
  ],
  "conservationActions": [
    "保护岩地藏身处",
    "减少野外捕捉"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "observation",
      "label": "观察重点",
      "value": "粗尾巴里存着脂肪"
    },
    {
      "key": "food",
      "label": "主要食物",
      "value": "蟋蟀"
    },
    {
      "key": "habitat",
      "label": "生活环境",
      "value": "干燥岩地与草地"
    }
  ],
  "media": {
    "image": "./images/species/leopard-gecko/01-cover.webp",
    "alt": "豹纹守宫与完整粗尾",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学情景重建",
    "gallery": [
      {
        "image": "./images/species/leopard-gecko/02-observation.webp",
        "title": "粗尾巴从上面看",
        "alt": "豹纹守宫在岩石上停留，粗厚尾巴弯在身体旁",
        "caption": "AI 生成科学情景重建。豹纹守宫在岩石上停留，粗厚尾巴弯在身体旁。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/leopard-gecko/03-observation.webp",
        "title": "从石缝探出头",
        "alt": "豹纹守宫躲在岩石缝中，头部和前脚露在外面",
        "caption": "AI 生成科学情景重建。豹纹守宫躲在岩石缝中，头部和前脚露在外面。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/leopard-gecko/04-observation.webp",
        "title": "黄昏寻找蟋蟀",
        "alt": "豹纹守宫朝向地面上的一只蟋蟀",
        "caption": "AI 生成科学情景重建。豹纹守宫朝向地面上的一只蟋蟀。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/leopard-gecko/05-observation.webp",
        "title": "带小爪的脚趾",
        "alt": "豹纹守宫前脚踩在粗糙岩石上，趾端的小爪可见",
        "caption": "AI 生成科学情景重建。豹纹守宫前脚踩在粗糙岩石上，趾端的小爪可见。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/leopard-gecko/06-observation.webp",
        "title": "幼体身上的横带",
        "alt": "幼年豹纹守宫身上有深浅相间的横带",
        "caption": "AI 生成科学情景重建。幼年豹纹守宫身上有深浅相间的横带。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      }
    ]
  },
  learning: learningProfile,
  "sources": [
    ...learningSources,
    {
    "title": "2015 年研究：豹纹守宫尾部脂肪储存",
    "url": "https://pubmed.ncbi.nlm.nih.gov/25935709/",
    "kind": "ecology",
    "accessedAt": "2026-09-14"
},
    {
      "title": "The Reptile Database：豹纹守宫分类与分布",
      "url": "https://reptile-database.reptarium.cz/Eublepharis/macularius",
      "kind": "taxonomy",
      "accessedAt": "2026-09-14"
    },
    {
      "title": "San Diego Zoo：外形与生活习性",
      "url": "https://animals.sandiegozoo.org/animals/leopard-gecko",
      "kind": "ecology",
      "accessedAt": "2026-09-14"
    },
    {
      "title": "Animal Diversity Web：眼睑与带爪脚趾",
      "url": "https://animaldiversity.org/accounts/Eublepharis_macularius/",
      "kind": "ecology",
      "accessedAt": "2026-09-14"
    },
    {
      "title": "Lee Richardson Zoo：全球等级与幼体花纹",
      "url": "https://www.leerichardsonzoo.org/leopardgecko",
      "kind": "conservation",
      "accessedAt": "2026-09-14"
    },
    {
      title: 'GBIF：Eublepharis macularius 的命名作者与年份',
      url: 'https://www.gbif.org/species/5221283',
      kind: 'taxonomy',
      accessedAt: '2026-10-11',
    },
  ],
  "featured": true,
  "publishedAt": "2026-09-14",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
