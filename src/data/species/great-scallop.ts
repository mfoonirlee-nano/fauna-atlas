import type { Species } from '../../types/species.ts';

import { learningProfile } from '../learning/great-scallop.js';

const profile = {
  "id": "great-scallop",
  "slug": "great-scallop",
  "names": {
    "zh": "大扇贝",
    "en": "Great Scallop"
  },
  "scientificName": "Pecten maximus",
  "taxonomy": {
    "kingdom": {
      "scientificName": "Animalia",
      "zhName": "动物界"
    },
    "phylum": {
      "scientificName": "Mollusca",
      "zhName": "软体动物门"
    },
    "class": {
      "scientificName": "Bivalvia",
      "zhName": "双壳纲"
    },
    "order": {
      "scientificName": "Pectinida",
      "zhName": "海扇蛤目"
    },
    "family": {
      "scientificName": "Pectinidae",
      "zhName": "海扇蛤科"
    },
    "genus": {
      "scientificName": "Pecten",
      "zhName": "海扇蛤属"
    }
  },
  "conservation": {
    "system": "IUCN Red List",
    "code": "NE",
    "label": {
      "zh": "未评估",
      "en": "Not Evaluated"
    },
    "trend": "unknown",
    "assessor": "所引资料列为未评估；不据此推断种群安全。"
  },
  "distribution": {
    "realms": [
      "marine"
    ],
    "continents": [
      "欧洲",
      "非洲"
    ],
    "regions": [
      "东北大西洋欧洲沿岸及邻近岛屿的沙砾海底"
    ],
    "countries": [
      "挪威",
      "英国",
      "法国",
      "西班牙"
    ],
    "range": "东北大西洋欧洲沿岸及邻近岛屿的沙砾海底。列出的国家为代表性分布地，不是完整名录。"
  },
  "habitats": [
    {
      "name": "东北大西洋欧洲沿岸及邻近岛屿的沙砾海底",
      "realm": "marine",
      "description": "东北大西洋欧洲沿岸及邻近岛屿的沙砾海底。",
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "filter-feeder"
    ],
    "foods": [
      "浮游植物",
      "悬浮有机颗粒"
    ],
    "description": "主要取食浮游植物、悬浮有机颗粒。"
  },
  "tags": [
    "大扇贝",
    "两片壳合在一起"
  ],
  "summary": '大扇贝用双壳滤食，也能快速合壳排水、短距离游动。它两片壳一平一鼓，张壳时可见许多小眼睛。',
  "description": '大扇贝生活在东北大西洋欧洲沿岸及邻近岛屿的沙砾海底。成体常卧在浅凹处，较平的左壳朝上，较鼓的右壳朝下。张壳时，壳边可见许多小眼睛和触手；遇到威胁，它能快速合壳排水，短距离游动。它从海水中滤取浮游植物和悬浮有机颗粒。',
  "learning": learningProfile,
  "storySections": [
    {
      key: 'observation-1',
      label: '生活与认识',
      title: '两片壳合在一起',
      body: '大扇贝有两片扇形壳，上方左壳较平，下方右壳较鼓。',
    },
    {
      key: 'observation-2',
      label: '生活与认识',
      title: '壳边的小眼睛',
      body: '张开的壳边有外套膜和许多小眼睛，旁边还能看到细触手。',
    },
    {
      key: 'observation-3',
      label: '生活与认识',
      title: '沙地里的浅窝',
      body: '成体常卧在沙砾海底的浅凹处，较平的壳朝上。',
    },
    {
      key: 'observation-4',
      label: '生活与认识',
      title: '合壳也能移动',
      body: '它快速合拢双壳、排出水，可以短距离游动来躲避威胁。',
    },
    {
      key: 'observation-5',
      label: '生活与认识',
      title: '从壳顶散开的纹路',
      body: '壳面有向外放射的粗肋，铰合处两侧各有耳状突起。',
    },
    {
      key: 'conservation',
      label: '保护与共读',
      title: '保留生活的地方',
      body: '减少对扇贝栖息海底的破坏，按当地渔业管理要求开展捕捞。所引资料列为未评估；不据此推断种群安全。',
    },
    {
      key: 'discovery-naming',
      label: '发现与命名',
      title: '有小眼睛的扇形贝壳',
      body: 'Linnaeus 在 1758 年发表了大扇贝的科学名称，今天常用 Pecten maximus。“扇贝”让人先注意放射状粗肋和扇形外壳，活着的动物还可以从壳边认识：张壳时能见到许多小眼睛，合壳排水则能让它短距离游走。',
    },
  ],
  "keyFacts": [
    "大扇贝有两片扇形壳，上方左壳较平，下方右壳较鼓。",
    "张开的壳边有外套膜和许多小眼睛，旁边还能看到细触手。",
    "成体常卧在沙砾海底的浅凹处，较平的壳朝上。",
    "它快速合拢双壳、排出水，可以短距离游动来躲避威胁。",
    "壳面有向外放射的粗肋，铰合处两侧各有耳状突起。"
  ],
  "threats": [
    "过度捕捞",
    "拖捞对海底的扰动"
  ],
  "conservationActions": [
    "减少对扇贝栖息海底的破坏，按当地渔业管理要求开展捕捞。"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "observation",
      "label": "观察重点",
      "value": "两片壳合在一起"
    },
    {
      "key": "habitat",
      "label": "生活环境",
      "value": "东北大西洋欧洲沿岸及邻近岛屿的沙砾海底"
    }
  ],
  "media": {
    "image": "./images/species/great-scallop/01-cover.webp",
    "alt": "大扇贝在自然栖息环境中的外形",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学情景重建",
    "gallery": [
      {
        "image": "./images/species/great-scallop/02-observation.webp",
        "title": "两片壳合在一起",
        "alt": "大扇贝：两片壳合在一起",
        "caption": "AI 生成科学情景重建。大扇贝有两片扇形壳，上方左壳较平，下方右壳较鼓。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/great-scallop/03-observation.webp",
        "title": "壳边的小眼睛",
        "alt": "大扇贝：壳边的小眼睛",
        "caption": "AI 生成科学情景重建。张开的壳边有外套膜和许多小眼睛，旁边还能看到细触手。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/great-scallop/04-observation.webp",
        "title": "沙地里的浅窝",
        "alt": "大扇贝：沙地里的浅窝",
        "caption": "AI 生成科学情景重建。成体常卧在沙砾海底的浅凹处，较平的壳朝上。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/great-scallop/05-observation.webp",
        "title": "合壳也能移动",
        "alt": "大扇贝：合壳也能移动",
        "caption": "AI 生成科学情景重建。它快速合拢双壳、排出水，可以短距离游动来躲避威胁。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/great-scallop/06-observation.webp",
        "title": "从壳顶散开的纹路",
        "alt": "大扇贝：从壳顶散开的纹路",
        "caption": "AI 生成科学情景重建。壳面有向外放射的粗肋，铰合处两侧各有耳状突起。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      }
    ]
  },
  "sources": [
    {
      "title": "英国海洋生物协会 MarLIN：分类与生态",
      "url": "https://www.marlin.ac.uk/species/detail/1398",
      "kind": "ecology",
      "accessedAt": "2026-09-20"
    },
    {
      "title": "Macduff 水族馆：未评估状态",
      "url": "https://www.macduff-aquarium.org.uk/explore/fish-finder/king-scallop",
      "kind": "conservation",
      "accessedAt": "2026-09-20"
    },
    {
      title: 'GBIF：大扇贝的科学命名记录',
      url: 'https://www.gbif.org/species/2285980',
      kind: 'taxonomy',
      accessedAt: '2026-10-11',
    },
  ],
  "featured": true,
  "publishedAt": "2026-09-20",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
