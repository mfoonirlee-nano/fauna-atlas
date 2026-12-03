import type { Species } from '../../types/species.ts';

import { learningProfile } from '../learning/okapi.js';

const profile = {
  "id": "okapi",
  "slug": "okapi",
  "names": {
    "zh": "霍加狓",
    "en": "Okapi"
  },
  "scientificName": "Okapia johnstoni",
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
      "scientificName": "Artiodactyla",
      "zhName": "偶蹄目"
    },
    "family": {
      "scientificName": "Giraffidae",
      "zhName": "长颈鹿科"
    },
    "genus": {
      "scientificName": "Okapia",
      "zhName": "霍加狓属"
    }
  },
  "conservation": {
    "system": "IUCN Red List",
    "code": "EN",
    "label": {
      "zh": "濒危",
      "en": "Endangered"
    },
    "trend": "unknown",
    "assessedYear": 2015,
    "assessor": "IUCN 全球评估于 2015 年完成并发布。"
  },
  "distribution": {
    "realms": [
      "terrestrial"
    ],
    "continents": [
      "非洲"
    ],
    "regions": [
      "刚果民主共和国热带雨林"
    ],
    "countries": [
      "刚果民主共和国"
    ],
    "range": "野生霍加狓仅分布于刚果民主共和国，以该国东北部热带雨林为重要栖息地。地图点仅代表伊图里森林附近。",
    "center": {
      "lat": 2,
      "lng": 28
    }
  },
  "habitats": [
    {
      "name": "热带雨林林下",
      "realm": "terrestrial",
      "description": '利用雨林林下植物取食，沿林间通道移动，隐蔽处供母亲安置幼仔。',
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "herbivore"
    ],
    "foods": [
      "树叶",
      "嫩芽",
      "细枝"
    ],
    "description": "霍加狓用深色长舌头把嫩叶和芽带入口中。它在林下取食，吃下植物后还会反刍。"
  },
  "tags": [
    "霍加狓",
    "腿上的白色条纹"
  ],
  "summary": "霍加狓的躯干深褐色，臀部和腿上有白色条纹。它属于长颈鹿科。",
  "description": '霍加狓有大而直立、能够转动的耳朵，以及深色长舌。它在刚果民主共和国的雨林林下吃叶和芽，成年通常独自活动。',
  "learning": learningProfile,
  "storySections": [
    {
      key: 'stripes',
      label: '生活与认识',
      title: '白条纹长在腿上',
      body: '霍加狓的身体呈深褐色，臀部和腿部有白色条纹。它属于长颈鹿科。',
    },
    {
      key: 'ears',
      label: '生活与认识',
      title: '大耳朵竖起来',
      body: '霍加狓有大而直立的耳朵，可以转动耳朵听不同方向的声音。观察头部图，看看耳朵在眼睛的哪个方向。',
    },
    {
      key: 'tongue',
      label: '生活与认识',
      title: '长舌头卷住叶子',
      body: '霍加狓用深色长舌头把嫩叶和芽带入口中。它在林下取食，吃下植物后还会反刍。',
    },
    {
      key: 'forest',
      label: '生活与认识',
      title: '在树丛间走动',
      body: '霍加狓住在热带雨林，沿林间通道寻找食物。成年个体通常独自活动，照顾幼仔的雌性会与幼仔在一起。',
    },
    {
      key: 'calf',
      label: '生活与认识',
      title: '幼仔也有条纹',
      body: '小霍加狓出生时就有类似成体的花纹。母亲会把幼仔留在隐蔽处，并返回哺乳；图中母幼同框只展示外形。',
    },
    {
      key: 'conservation',
      label: '生活与认识',
      title: '保住雨林',
      body: '霍加狓全球 IUCN 等级为濒危。偷猎、森林丧失和地区冲突威胁野生种群。保护森林和支持当地保护人员，是维持栖息地的重要工作。',
    },
    {
      key: 'discovery-naming',
      label: '发现与命名',
      title: '当地人早已认识的森林动物',
      body: 'P.L.Sclater 于 1901 年描述了这个物种，现用学名为 Okapia johnstoni。伊图里森林的居民早已认识霍加狓。1901 年，Harry Johnston 从当地 Mbuti 人得到皮张和两枚头骨，科学界据这些材料认识它；种加词 johnstoni 用来纪念 Johnston。腿上虽有条纹，霍加狓属于长颈鹿科。',
    },
  ],
  "keyFacts": [
    '深褐色躯干，臀部和腿有白色条纹。',
    '大耳朵能转动，听不同方向的声音。',
    '用长舌取嫩叶和芽，吃下后还反刍。',
    '成年通常独自活动。',
    '幼仔出生就有条纹，母亲返回隐蔽处哺乳。',
  ],
  "threats": [
    "偷猎",
    "森林丧失",
    "地区冲突"
  ],
  "conservationActions": [
    "保护雨林",
    "支持保护区巡护",
    "与当地社区合作"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "observation",
      "label": "观察重点",
      "value": "腿上的白色条纹"
    },
    {
      "key": "food",
      "label": "食物",
      "value": "树叶"
    },
    {
      "key": "habitat",
      "label": "生活环境",
      "value": "热带雨林林下"
    }
  ],
  "media": {
    "image": "./images/species/okapi/01-cover.webp",
    "alt": "霍加狓与生活环境的全身场景",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学情景重建",
    "gallery": [
      {
        "image": "./images/species/okapi/02-observation.webp",
        "title": "腿部条纹",
        "alt": "霍加狓臀部和腿上可见白色条纹",
        "caption": "AI 生成科学情景重建。霍加狓臀部和腿上可见白色条纹。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/okapi/03-observation.webp",
        "title": "竖起大耳朵",
        "alt": "霍加狓头侧有两只大耳朵",
        "caption": "AI 生成科学情景重建。霍加狓头侧有两只大耳朵。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/okapi/04-observation.webp",
        "title": "卷住叶子",
        "alt": "霍加狓伸出深色舌头取食叶片",
        "caption": "AI 生成科学情景重建。霍加狓伸出深色舌头取食叶片。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/okapi/05-observation.webp",
        "title": "林间走动",
        "alt": "霍加狓沿雨林地面行走",
        "caption": "AI 生成科学情景重建。霍加狓沿雨林地面行走。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/okapi/06-observation.webp",
        "title": "母亲与幼仔",
        "alt": "霍加狓母亲和有条纹的幼仔站在林间",
        "caption": "AI 生成科学情景重建。霍加狓母亲和有条纹的幼仔站在林间。",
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
      "title": "ASM Mammal Diversity Database — 分类与名称",
      "url": "https://www.mammaldiversity.org/taxon/1006343/",
      "kind": "taxonomy",
      "accessedAt": "2026-09-13"
    },
    {
      "title": "San Diego Zoo — 霍加狓",
      "url": "https://animals.sandiegozoo.org/animals/okapi",
      "kind": "ecology",
      "accessedAt": "2026-09-13"
    },
    {
      title: 'GBIF：Okapia johnstoni 的命名作者与年份',
      url: 'https://www.gbif.org/species/2441207',
      kind: 'taxonomy',
      accessedAt: '2026-10-11',
    },
    {
      title: 'San Diego Zoo Wildlife Alliance：霍加狓1901年材料与 johnstoni 命名',
      url: 'https://adminzoonooz.sandiegozoo.org/story-hub/zoonooz/stars-in-stripes',
      kind: 'taxonomy',
      accessedAt: '2026-10-11',
    },
    {
      title: 'IUCN Red List 2015: Okapia johnstoni (global assessment)',
      url: 'https://doi.org/10.2305/IUCN.UK.2015-4.RLTS.T15188A51140517.en',
      kind: 'conservation',
      accessedAt: '2026-12-03',
    },
  ],
  "featured": true,
  "publishedAt": "2026-09-13",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
