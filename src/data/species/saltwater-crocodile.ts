import type { Species } from '../../types/species.ts';
import { learningProfile, learningSources } from '../learning/saltwater-crocodile.js';

const profile = {
  "id": "saltwater-crocodile",
  "slug": "saltwater-crocodile",
  "names": {
    "zh": "湾鳄",
    "en": "Saltwater Crocodile"
  },
  "scientificName": "Crocodylus porosus",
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
      "scientificName": "Crocodylia",
      "zhName": "鳄目"
    },
    "family": {
      "scientificName": "Crocodylidae",
      "zhName": "鳄科"
    },
    "genus": {
      "scientificName": "Crocodylus",
      "zhName": "鳄属"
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
    "assessor": 'IUCN 2019-11-14 完成全球评估，2021 年发布，2025 年刊出勘误版。'
  },
  "distribution": {
    "realms": [
      "freshwater",
      "marine",
      "terrestrial"
    ],
    "continents": [
      "亚洲",
      "大洋洲"
    ],
    "regions": [
      "南亚与东南亚沿岸",
      "新几内亚",
      "澳大利亚北部"
    ],
    "countries": [],
    "range": "原生分布从南亚、东南亚沿岸延伸到新几内亚与澳大利亚北部；既能生活在咸水河口，也会进入淡水河流。"
  },
  "habitats": [
    {
      "name": "河口、红树林与河流",
      "realm": "freshwater",
      "description": '河口、红树林和淡水河流都能提供活动空间。湾鳄既利用咸水河口，也进入淡水，岸边供它晒太阳。',
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "carnivore"
    ],
    "foods": [
      "鱼类",
      "甲壳类",
      "鸟类",
      "哺乳动物"
    ],
    "description": "取食鱼类、甲壳类、鸟类、哺乳动物。"
  },
  "tags": [
    "湾鳄",
    "大尾巴帮助游泳"
  ],
  "summary": "湾鳄用长尾摆动游泳，眼睛和鼻孔位于头部上方，能露出水面。它会在河流与沿海水域之间移动。",
  "description": '湾鳄用长尾摆动推进身体，在河流与沿海水域间移动。它在岸边晒太阳、进入水中，以环境调节体温；幼鳄浅黄，带深色横纹与斑点，成年后通常更深。',
  "storySections": [
    {
      key: 'observation-1',
      label: '生活与认识',
      title: '大尾巴帮助游泳',
      body: '湾鳄左右摆动粗壮长尾，在水中向前游动。',
    },
    {
      key: 'observation-2',
      label: '生活与认识',
      title: '眼睛露在水面上',
      body: '眼睛位于头顶，鼻孔在吻端上方，身体大部分能藏在水下。',
    },
    {
      key: 'observation-3',
      label: '生活与认识',
      title: '在岸边休息',
      body: '湾鳄在岸边晒太阳，也进入水里，借环境调节体温。',
    },
    {
      key: 'observation-4',
      label: '生活与认识',
      title: '背上的鳞甲',
      body: '厚皮肤上排列鳞甲，皮肤里面还有骨板。',
    },
    {
      key: 'observation-5',
      label: '生活与认识',
      title: '幼鳄的深色条纹',
      body: '幼鳄身体偏浅黄，带深色条纹和斑点，成年后通常更深。',
    },
    {
      key: 'conservation',
      label: '保护与共读',
      title: '留住它的生活环境',
      body: '所列资料记录的全球等级为无危。保护河口与湿地、遵守鳄鱼栖息区观察规定，不投喂。',
    },
    {
      key: 'discovery-naming',
      label: '发现与命名',
      title: '河口鳄鱼也能进入淡水',
      body: 'Schneider 于 1801 年描述了这个物种，现用学名为 Crocodylus porosus。湾鳄在咸水河口、红树林和淡水河流之间活动，英文名 Saltwater Crocodile 不能理解为它只住海水。它用长尾推进，眼和鼻孔位于头部上方，身体浸在水中也能露出这些位置。',
    },
  ],
  "keyFacts": [
    '湾鳄左右摆动粗壮长尾，在水中向前游动。',
    '眼睛位于头顶，鼻孔在吻端上方，身体大部分能藏在水下。',
    '湾鳄在岸边晒太阳，也进入水里，借环境调节体温。',
    '厚皮肤上排列鳞甲，皮肤里面还有骨板。',
    '幼鳄身体偏浅黄，带深色条纹和斑点，成年后通常更深。',
  ],
  "threats": [
    "沿岸栖息地丧失",
    "局地非法捕猎"
  ],
  "conservationActions": [
    "保护河口与湿地",
    "遵守鳄鱼栖息区观察规定，不投喂"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "observation",
      "label": "观察重点",
      "value": "大尾巴帮助游泳"
    },
    {
      "key": "habitat",
      "label": "生活环境",
      "value": "河口、红树林与河流"
    }
  ],
  "media": {
    "image": "./images/species/saltwater-crocodile/01-cover.webp",
    "alt": "湾鳄的完整身体与生活环境",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学情景重建",
    "gallery": [
      {
        "image": "./images/species/saltwater-crocodile/02-observation.webp",
        "title": "大尾巴帮助游泳",
        "alt": '大尾巴帮助游泳',
        "caption": "AI 生成科学情景重建。湾鳄左右摆动粗壮的尾巴，在水中向前游。看看尾巴弯向哪一边。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/saltwater-crocodile/03-observation.webp",
        "title": "眼睛露在水面上",
        "alt": '眼睛露在水面上',
        "caption": "AI 生成科学情景重建。找找头顶的眼睛，再看看吻端的鼻孔。身体大部分可以藏在水下。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/saltwater-crocodile/04-observation.webp",
        "title": "在岸边休息",
        "alt": '在岸边休息',
        "caption": "AI 生成科学情景重建。湾鳄会在岸边晒太阳，也会进入水里，借助周围环境调节体温。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/saltwater-crocodile/05-observation.webp",
        "title": "背上的鳞甲",
        "alt": '背上的鳞甲',
        "caption": "AI 生成科学情景重建。沿着背部看，一块块鳞甲排列在厚皮肤上，皮肤里还有骨板。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/saltwater-crocodile/06-observation.webp",
        "title": "幼鳄的深色条纹",
        "alt": '幼鳄的深色条纹',
        "caption": "AI 生成科学情景重建。幼鳄的身体偏浅黄，身上和尾巴上有深色条纹与斑点；成年后颜色通常更深。",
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
      "title": "澳大利亚博物馆：湾鳄",
      "url": "https://australian.museum/learn/animals/reptiles/estuarine-crocodile/",
      "kind": "ecology",
      "accessedAt": "2026-09-18"
    },
    {
      "title": "Animal Diversity Web：湾鳄",
      "url": "https://animaldiversity.org/accounts/Crocodylus_porosus/",
      "kind": "conservation",
      "accessedAt": "2026-09-18"
    },
    {
      title: 'GBIF：Crocodylus porosus 的命名作者与年份',
      url: 'https://www.gbif.org/species/2441333',
      kind: 'taxonomy',
      accessedAt: '2026-10-11',
    },
  ],
  "featured": true,
  "publishedAt": "2026-09-18",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
