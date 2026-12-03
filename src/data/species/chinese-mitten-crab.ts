import type { Species } from '../../types/species.ts';

import { learningProfile } from '../learning/chinese-mitten-crab.js';

const profile = {
  "id": "species-eriocheir-sinensis",
  "slug": "chinese-mitten-crab",
  "names": {
    "zh": "中华绒螯蟹",
    "en": "Chinese Mitten Crab",
    "aliases": [
      "河蟹",
      "大闸蟹"
    ]
  },
  "scientificName": "Eriocheir sinensis",
  "taxonomy": {
    "kingdom": {
      "scientificName": "Animalia",
      "zhName": "动物界"
    },
    "phylum": {
      "scientificName": "Arthropoda",
      "zhName": "节肢动物门"
    },
    "class": {
      "scientificName": "Malacostraca",
      "zhName": "软甲纲"
    },
    "order": {
      "scientificName": "Decapoda",
      "zhName": "十足目"
    },
    "family": {
      "scientificName": "Varunidae",
      "zhName": "弓蟹科"
    },
    "genus": {
      "scientificName": "Eriocheir",
      "zhName": "绒螯蟹属"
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
    "assessor": "IUCN；来源与核实范围见保护章节"
  },
  "distribution": {
    "realms": [
      "freshwater",
      "marine"
    ],
    "continents": [
      "亚洲"
    ],
    "regions": [
      "东亚河流与河口；欧洲和北美有引入记录"
    ],
    "countries": [],
    "range": "原生于东亚水系，在河流与河口间完成生活史。欧洲和北美的一些水域有外来种群，不能把这些地点都记作原生范围。地图中心仅定位长江口附近。",
    "center": {
      "lat": 31.3,
      "lng": 121.5
    }
  },
  "habitats": [
    {
      "name": "河流、岸坡与河口",
      "realm": "freshwater",
      "description": '生长阶段利用河流淡水，成熟后迁往河口繁殖，也在泥岸掘洞。河流到河口的通路对生活史很重要。',
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "omnivore"
    ],
    "foods": [
      "水生植物",
      "小型水生动物",
      "有机碎屑"
    ],
    "description": "食物包括水生植物、小型水生动物、有机碎屑。"
  },
  "tags": [
    "中华绒螯蟹",
    "绒毛大螯"
  ],
  "summary": "中华绒螯蟹的成蟹两螯长着浓密刚毛，看起来像戴着毛手套。它有一对螯足和四对步足。",
  "description": '中华绒螯蟹有一对螯足和四对步足，合计五对附肢。幼蟹进入上游淡水生长，成熟后又向下游较咸的河口迁移繁殖。',
  "learning": learningProfile,
  "storySections": [
    {
      key: 'claws',
      label: '生活与认识',
      title: '大螯上长着绒毛',
      body: '成蟹的两只螯上有浓密的刚毛，螯尖颜色较浅。英文名里的“手套”就来自这个外形；毛不是覆盖全身的兽毛。',
    },
    {
      key: 'legs',
      label: '生活与认识',
      title: '两只螯和八条步足',
      body: '蟹有一对螯足和四对步足，合计五对附肢。看斜上方的图，找找关节弯曲的位置；有的足会被身体或别的足挡住，不要求在每张图里数出十条。',
    },
    {
      key: 'walk',
      label: '生活与认识',
      title: '沿着岸边移动',
      body: '它既能在水中活动，也会在迁移时经过岸边。观察横向移动的姿势，再找脚尖接触泥地的位置；一张静态图不能说明迈步的先后顺序。',
    },
    {
      key: 'burrow',
      label: '生活与认识',
      title: '泥岸上有洞口',
      body: '中华绒螯蟹会在岸坡掘洞，取食水生植物、小动物和有机碎屑，是杂食甲壳动物。',
    },
    {
      key: 'migration',
      label: '生活与认识',
      title: '长大后走向河口',
      body: '幼蟹向上游迁移，在淡水环境生长；成熟后向下游较咸的河口水域迁移繁殖。刚孵出的幼体与成蟹形状不同，不能把小蟹图片当作所有幼体阶段。',
    },
    {
      key: 'conservation',
      label: '生活与认识',
      title: '认识原生地和引入地',
      body: '全球 IUCN 评估尚未核实，暂按未评估收录。引入地的种群可因掘洞、捕食和竞争影响当地环境，观察后应让蟹留在原水域，避免转移放流。',
    },
    {
      key: 'discovery-naming',
      label: '发现与命名',
      title: '像毛手套的大螯',
      body: 'H.Milne Edwards 于 1853 年描述了这个物种，现用学名为 Eriocheir sinensis。成蟹螯上的浓密刚毛让英文名出现“手套”的称呼。幼蟹在淡水中生长，成熟后走向较咸的河口繁殖，同一种蟹的一生要利用不同水域。',
    },
  ],
  "keyFacts": [
    '成蟹螯上有浓密刚毛，像毛手套。',
    '一对螯足加四对步足，合计五对。',
    '既在水中活动，也会经过岸边。',
    '在泥岸掘洞，吃植物、动物和碎屑。',
    '淡水生长，成熟后向河口迁移繁殖。',
  ],
  "threats": [
    "原生水系的栖地改变与迁移通道受阻"
  ],
  "conservationActions": [
    "保护河流到河口的连通性",
    "防止向非原生水域扩散"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "observation",
      "label": "观察重点",
      "value": "绒毛大螯"
    },
    {
      "key": "food",
      "label": "食物",
      "value": "水生植物"
    },
    {
      "key": "habitat",
      "label": "生活环境",
      "value": "河流、岸坡与河口"
    }
  ],
  "media": {
    "image": "./images/species/chinese-mitten-crab/01-cover.webp",
    "alt": "中华绒螯蟹与周围生活环境的全身场景",
    "focalPoint": {
      "x": 0.88,
      "y": 0.35
    },
    "credit": "Fauna Atlas · AI 生成科学情景重建",
    "gallery": [
      {
        "image": "./images/species/chinese-mitten-crab/02-observation.webp",
        "alt": "中华绒螯蟹站在湿泥上，背甲、两只绒毛螯与步足可见",
        "title": "背甲与绒毛螯",
        "caption": "AI 生成科学情景重建。中华绒螯蟹站在湿泥上，背甲、两只绒毛螯与步足可见。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/chinese-mitten-crab/03-observation.webp",
        "alt": "中华绒螯蟹两只螯上的褐色刚毛和浅色螯尖",
        "title": "绒毛螯近景",
        "caption": "AI 生成科学情景重建。中华绒螯蟹两只螯上的褐色刚毛和浅色螯尖。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/chinese-mitten-crab/04-observation.webp",
        "alt": "中华绒螯蟹在泥岸上伸出步足移动",
        "title": "沿泥岸走",
        "caption": "AI 生成科学情景重建。中华绒螯蟹在泥岸上伸出步足移动。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/chinese-mitten-crab/05-observation.webp",
        "alt": "中华绒螯蟹停在泥岸洞口旁",
        "title": "岸边的洞口",
        "caption": "AI 生成科学情景重建。中华绒螯蟹停在泥岸洞口旁。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/chinese-mitten-crab/06-observation.webp",
        "alt": "中华绒螯蟹站在河口水下的底质上",
        "title": "河口水下",
        "caption": "AI 生成科学情景重建。中华绒螯蟹站在河口水下的底质上。",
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
      "title": "Animal Diversity Web — Eriocheir sinensis 形态与生活",
      "url": "https://animaldiversity.org/accounts/Eriocheir_sinensis/",
      "kind": "ecology",
      "accessedAt": "2026-09-09"
    },
    {
      "title": "Animal Diversity Web — Eriocheir sinensis 分类归属",
      "url": "https://animaldiversity.org/accounts/Eriocheir_sinensis/#classification",
      "kind": "taxonomy",
      "accessedAt": "2026-09-09"
    },
    {
      "title": "Animal Diversity Web — 中华绒螯蟹保护状态字段说明",
      "url": "https://animaldiversity.org/accounts/Eriocheir_sinensis/#conservation_status",
      "kind": "conservation",
      "accessedAt": "2026-09-09"
    },
    {
      title: 'GBIF：Eriocheir sinensis 的命名作者与年份',
      url: 'https://www.gbif.org/species/2225776',
      kind: 'taxonomy',
      accessedAt: '2026-10-11',
    },
  ],
  "featured": true,
  "publishedAt": "2026-09-09",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
