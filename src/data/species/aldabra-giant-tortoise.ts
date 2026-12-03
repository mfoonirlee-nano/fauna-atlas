import type { Species } from '../../types/species.ts';
import { learningProfile, learningSources } from '../learning/aldabra-giant-tortoise.js';

const profile = {
  "id": "species-aldabrachelys-gigantea",
  "slug": "aldabra-giant-tortoise",
  "names": {
    "zh": "亚达伯拉象龟",
    "en": "Aldabra Giant Tortoise",
    "aliases": []
  },
  "scientificName": "Aldabrachelys gigantea",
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
      "scientificName": "Testudines",
      "zhName": "龟鳖目"
    },
    "family": {
      "scientificName": "Testudinidae",
      "zhName": "陆龟科"
    },
    "genus": {
      "scientificName": "Aldabrachelys",
      "zhName": "亚达伯拉象龟属"
    }
  },
  "conservation": {
    "system": "IUCN Red List",
    "code": "VU",
    "label": {
      "zh": "易危",
      "en": "Vulnerable"
    },
    "trend": "unknown",
    "assessedYear": 1996,
    "assessor": 'IUCN 沿旧属名 Geochelone gigantea 于 1996 年评估并发布，条目标记需要更新。'
  },
  "distribution": {
    "realms": [
      "terrestrial"
    ],
    "continents": [
      "非洲"
    ],
    "countries": [
      "塞舌尔"
    ],
    "regions": [
      "亚达伯拉环礁"
    ],
    "range": "天然野外核心分布在塞舌尔亚达伯拉环礁；其他岛屿的迁地保护和引入种群不等同于原生范围。",
    "center": {
      "lat": -9.4,
      "lng": 46.4
    }
  },
  "habitats": [
    {
      "realm": "terrestrial",
      "name": "环礁草地与灌丛",
      "description": "在草地吃植物，热时寻找遮阴。",
      "isPrimary": true
    }
  ],
  "measurements": {},
  "metrics": {},
  "diet": {
    "types": [
      "herbivore"
    ],
    "foods": [
      "草",
      "叶",
      "其他低矮植物"
    ],
    "description": "亚达伯拉象龟主要吃草、叶等植物。它可以低头啃草，也会伸长脖子够到一些枝叶。"
  },
  "activity": [
    "陆地活动",
    "高温时利用遮阴"
  ],
  "tags": [
    "亚达伯拉象龟",
    "龟壳外的身体"
  ],
  "summary": "亚达伯拉象龟用粗壮的四肢支撑身体在陆地行走。隆起的龟壳内部有骨骼，外面覆盖盾片，是它身体的一部分。",
  "description": '亚达伯拉象龟的头颈和有鳞片的粗腿伸出隆起龟壳。它在环礁草地与灌丛间吃植物，炎热时移到阴凉处休息。',
  "storySections": [
    {
      key: 'body',
      label: '生活与认识',
      title: '头和腿伸出大龟壳',
      body: '粗壮、有鳞片的四肢支撑它在陆地走动。',
    },
    {
      key: 'shell',
      label: '生活与认识',
      title: '龟壳连着身体',
      body: '龟壳是象龟身体的一部分，里面有骨骼，外面覆盖盾片。它不能离开龟壳，壳面可见盾片之间的边界。',
    },
    {
      key: 'food',
      label: '生活与认识',
      title: '伸长脖子吃植物',
      body: '亚达伯拉象龟主要吃草、叶等植物。它可以低头啃草，也会伸长脖子够到一些枝叶。',
    },
    {
      key: 'walk',
      label: '生活与认识',
      title: '用粗腿走过地面',
      body: '象龟迈动粗腿，走过草地和石灰岩地面。龟壳有时遮住远侧的脚，换一个观察角度就较容易看见。',
    },
    {
      key: 'shade',
      label: '生活与认识',
      title: '热的时候找树阴',
      body: '象龟会利用灌丛等遮阴处躲避高温。环礁的植物既提供食物，也给它们留下休息位置。',
    },
    {
      key: 'conservation',
      label: '生活与认识',
      title: '守护环礁上的栖息地',
      body: 'IUCN 于 1996 年评估本种为全球易危，条目已标记需要更新。保护亚达伯拉环礁、控制外来物种，并应对海平面上升与气候变化，有助于保留它的野外家园。',
    },
    {
      key: 'discovery-naming',
      label: '发现与命名',
      title: '环礁上的巨大陆龟',
      body: 'Schweigger 于 1812 年描述了这个物种，现用学名为 Aldabrachelys gigantea。它的天然野外核心分布位于塞舌尔亚达伯拉环礁，其他岛屿也有迁地保护或引入种群。粗腿支撑身体走过草地与石灰岩，龟壳连着骨骼，无法像衣服一样脱下。',
    },
  ],
  "keyFacts": [
    '头颈和粗壮四肢伸出隆起的龟壳。',
    '龟壳有骨骼和外层盾片，是身体的一部分。',
    '主要吃草和叶片。',
    '能走过草地和石灰岩地面。',
    '炎热时利用灌丛的阴影休息。',
  ],
  "threats": [
    "气候变化与海平面上升。",
    "外来物种及栖息地受损。"
  ],
  "conservationActions": [
    "保护环礁植被，控制外来物种。",
    "观察时保持距离，不骑坐或搬动象龟。"
  ],
  "featuredStats": [
    {
      "key": "0",
      "label": "观察重点",
      "value": "龟壳外的身体"
    },
    {
      "key": "1",
      "label": "主要食物",
      "value": "草和叶"
    },
    {
      "key": "2",
      "label": "野外家园",
      "value": "亚达伯拉环礁"
    }
  ],
  learning: learningProfile,
  "sources": [
    ...learningSources,
    {
      "title": "The Reptile Database — 亚达伯拉象龟分类",
      "url": "https://reptile-database.reptarium.cz/Aldabrachelys/gigantea",
      "kind": "taxonomy",
      "accessedAt": "2026-09-09"
    },
    {
      "title": "Smithsonian — 亚达伯拉象龟生活",
      "url": "https://nationalzoo.si.edu/animals/aldabra-tortoise",
      "kind": "ecology",
      "accessedAt": "2026-09-09"
    },
    {
      "title": "Smithsonian — 龟壳与保护",
      "url": "https://nationalzoo.si.edu/animals/news/meet-our-cool-creep-aldabra-tortoises",
      "kind": "ecology",
      "accessedAt": "2026-09-09"
    },
    {
      "title": "Smithsonian — 2026 年保护等级与威胁",
      "url": "https://nationalzoo.si.edu/animals/news/happy-50th-zooniversary-chyna-and-rulon-zoos-aldabra-giant-tortoises",
      "kind": "conservation",
      "accessedAt": "2026-09-09"
    },
    {
      title: 'GBIF：Aldabrachelys gigantea 的命名作者与年份',
      url: 'https://www.gbif.org/species/7696021',
      kind: 'taxonomy',
      accessedAt: '2026-10-11',
    },
  ],
  "media": {
    "image": "./images/species/aldabra-giant-tortoise/01-cover.webp",
    "alt": "亚达伯拉象龟位于画面右侧的自然栖息环境中。",
    "focalPoint": {
      "x": 0.75,
      "y": 0.39
    },
    "credit": "Fauna Atlas · AI 生成科学情景重建",
    "gallery": [
      {
        "image": "./images/species/aldabra-giant-tortoise/02-observation.webp",
        "title": "龟壳下的身体",
        "alt": "亚达伯拉象龟伸出头颈，用粗腿站在草地上。",
        "caption": "亚达伯拉象龟伸出头颈，用粗腿站在草地上。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/aldabra-giant-tortoise/03-observation.webp",
        "title": "近看龟壳",
        "alt": "近景展示象龟的盾片边界和颈部皮肤。",
        "caption": "近景展示象龟的盾片边界和颈部皮肤。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/aldabra-giant-tortoise/04-observation.webp",
        "title": "低头吃草",
        "alt": "象龟低下头啃食草叶。",
        "caption": "象龟低下头啃食草叶。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/aldabra-giant-tortoise/05-observation.webp",
        "title": "迈开粗腿",
        "alt": "象龟走过环礁的石灰岩地面。",
        "caption": "象龟走过环礁的石灰岩地面。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/aldabra-giant-tortoise/06-observation.webp",
        "title": "树阴下休息",
        "alt": "象龟停留在灌丛的阴影下。",
        "caption": "象龟停留在灌丛的阴影下。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      }
    ]
  },
  "featured": true,
  "publishedAt": "2026-09-09",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
