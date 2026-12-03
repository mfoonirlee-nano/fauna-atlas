import type { Species } from '../../types/species.ts';
import { learningProfile, learningSources } from '../learning/great-white-pelican.js';

const profile = {
  "id": "great-white-pelican",
  "slug": "great-white-pelican",
  "names": {
    "zh": "白鹈鹕",
    "en": "Great White Pelican"
  },
  "scientificName": "Pelecanus onocrotalus",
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
      "scientificName": "Pelecaniformes",
      "zhName": "鹈形目"
    },
    "family": {
      "scientificName": "Pelecanidae",
      "zhName": "鹈鹕科"
    },
    "genus": {
      "scientificName": "Pelecanus",
      "zhName": "鹈鹕属"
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
    "assessor": "BirdLife International（2020 年全球评估，2021 年出版）",
    "assessedYear": 2020
  },
  "distribution": {
    "realms": [
      "freshwater",
      "terrestrial"
    ],
    "continents": [
      "非洲",
      "欧洲",
      "亚洲"
    ],
    "regions": [
      "非洲、欧洲东南部和亚洲部分地区的湖泊与湿地"
    ],
    "countries": [
      "南非",
      "肯尼亚",
      "罗马尼亚",
      "印度"
    ],
    "range": "非洲、欧洲东南部和亚洲部分地区的湖泊与湿地。国家列表仅列代表性分布地。"
  },
  "habitats": [
    {
      "name": "非洲、欧洲东南部和亚洲部分地区的湖泊与湿地",
      "realm": "freshwater",
      "description": "非洲、欧洲东南部和亚洲部分地区的湖泊与湿地。",
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "piscivore"
    ],
    "foods": [
      "鱼类"
    ],
    "description": "食物包括鱼类。"
  },
  "tags": [
    "白鹈鹕",
    "嘴下面的喉囊"
  ],
  "summary": '白鹈鹕用黄色喉囊兜鱼，排水后吞下猎物。它常在湖泊结群活动，展开白色翅膀可见黑色飞羽。',
  "description": '白鹈鹕生活在非洲、欧洲东南部和亚洲部分地区的湖泊、湿地，常结群活动，有时一起把鱼赶向浅水。捕鱼时，它用能伸展的黄色喉囊兜住鱼和水，再排水吞鱼。短腿上的蹼足用于划水，白色身体展开翅膀后能看见黑色飞羽。',
  "learning": learningProfile,
  "storySections": [
    {
      key: 'observation-1',
      label: '生活与认识',
      title: '嘴下面的喉囊',
      body: '白鹈鹕的下嘴连着能伸展的黄色喉囊。它捕鱼时可以把鱼和水一起兜住。',
    },
    {
      key: 'observation-2',
      label: '生活与认识',
      title: '把嘴伸进水里',
      body: '白鹈鹕常在水面游动时捕鱼，随后排出喉囊里的水，再吞下鱼。',
    },
    {
      key: 'observation-3',
      label: '生活与认识',
      title: '脚趾之间有蹼',
      body: '白色身体下面是短腿，脚趾之间连着蹼，能帮助它在水里划动。',
    },
    {
      key: 'observation-4',
      label: '生活与认识',
      title: '展开黑白翅膀',
      body: '白鹈鹕站着时显得很白，展开翅膀后，可以看到黑色的飞羽。',
    },
    {
      key: 'observation-5',
      label: '生活与认识',
      title: '湖面上的同伴',
      body: '白鹈鹕常结群活动，有时会一起把鱼赶向浅水处。',
    },
    {
      key: 'conservation',
      label: '保护与共读',
      title: '保留生活的地方',
      body: '保护湖泊和繁殖地，观察鸟群时与巢区保持距离。全球保护等级为无危，南非 2025 年的地区评估为易危，两个等级适用的范围不同。',
    },
    {
      key: 'discovery-naming',
      label: '发现与命名',
      title: '白鸟展开翅膀之后',
      body: 'Linnaeus 在 1758 年发表 Pelecanus onocrotalus 这个名称。“白鹈鹕”让人先想到白色身体，但它展开翅膀时还能看到黑色飞羽。黄色喉囊也与捕鱼有关：它先把鱼和水一起兜住，排去水后再吞下鱼。',
    },
  ],
  "keyFacts": [
    "白鹈鹕的下嘴连着能伸展的黄色喉囊。它捕鱼时可以把鱼和水一起兜住。",
    "白鹈鹕常在水面游动时捕鱼，随后排出喉囊里的水，再吞下鱼。",
    "白色身体下面是短腿，脚趾之间连着蹼，能帮助它在水里划动。",
    "白鹈鹕站着时显得很白，展开翅膀后，可以看到黑色的飞羽。",
    "白鹈鹕常结群活动，有时会一起把鱼赶向浅水处。"
  ],
  "threats": [
    "湿地退化与污染",
    "繁殖地干扰"
  ],
  "conservationActions": [
    "保护湖泊和繁殖地，观察鸟群时与巢区保持距离。"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "observation",
      "label": "观察重点",
      "value": "嘴下面的喉囊"
    },
    {
      "key": "habitat",
      "label": "生活环境",
      "value": "非洲、欧洲东南部和亚洲部分地区的湖泊与湿地"
    }
  ],
  "media": {
    "image": "./images/species/great-white-pelican/01-cover.webp",
    "alt": "白鹈鹕在栖息环境中的外形",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学情景重建",
    "gallery": [
      {
        "image": "./images/species/great-white-pelican/02-observation.webp",
        "title": "嘴下面的喉囊",
        "alt": "白鹈鹕：嘴下面的喉囊",
        "caption": "AI 生成科学情景重建。白鹈鹕的下嘴连着能伸展的黄色喉囊。它捕鱼时可以把鱼和水一起兜住。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/great-white-pelican/03-observation.webp",
        "title": "把嘴伸进水里",
        "alt": "白鹈鹕：把嘴伸进水里",
        "caption": "AI 生成科学情景重建。白鹈鹕常在水面游动时捕鱼，随后排出喉囊里的水，再吞下鱼。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/great-white-pelican/04-observation.webp",
        "title": "脚趾之间有蹼",
        "alt": "白鹈鹕：脚趾之间有蹼",
        "caption": "AI 生成科学情景重建。白色身体下面是短腿，脚趾之间连着蹼，能帮助它在水里划动。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/great-white-pelican/05-observation.webp",
        "title": "展开黑白翅膀",
        "alt": "白鹈鹕：展开黑白翅膀",
        "caption": "AI 生成科学情景重建。白鹈鹕站着时显得很白，展开翅膀后，可以看到黑色的飞羽。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/great-white-pelican/06-observation.webp",
        "title": "湖面上的同伴",
        "alt": "白鹈鹕：湖面上的同伴",
        "caption": "AI 生成科学情景重建。白鹈鹕常结群活动，有时会一起把鱼赶向浅水处。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      }
    ]
  },
  "sources": [
    ...learningSources,
    {
      "title": "BirdLife 南非：白鹈鹕全球与区域评估",
      "url": "https://www.birdlife.org.za/red-data-book/red-list/great-white-pelican/",
      "kind": "conservation",
      "accessedAt": "2026-09-21"
    },
    {
      "title": "密歇根大学 ADW：白鹈鹕形态与取食",
      "url": "https://animaldiversity.org/accounts/Pelecanus_onocrotalus/",
      "kind": "ecology",
      "accessedAt": "2026-09-21"
    },
    {
      title: 'GBIF：白鹈鹕的科学命名记录',
      url: 'https://www.gbif.org/species/2480350',
      kind: 'taxonomy',
      accessedAt: '2026-10-11',
    },
  ],
  "featured": true,
  "publishedAt": "2026-09-21",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
