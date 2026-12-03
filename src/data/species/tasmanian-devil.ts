import type { Species } from '../../types/species.ts';

import { learningProfile } from '../learning/tasmanian-devil.js';

const profile = {
  "id": "tasmanian-devil",
  "slug": "tasmanian-devil",
  "names": {
    "zh": "袋獾",
    "en": "Tasmanian Devil"
  },
  "scientificName": "Sarcophilus harrisii",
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
      "scientificName": "Dasyuromorphia",
      "zhName": "袋鼬目"
    },
    "family": {
      "scientificName": "Dasyuridae",
      "zhName": "袋鼬科"
    },
    "genus": {
      "scientificName": "Sarcophilus",
      "zhName": "袋獾属"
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
    "assessedYear": 2008,
    "assessor": "IUCN 全球评估于 2008 年完成并发布。"
  },
  "distribution": {
    "realms": [
      "terrestrial"
    ],
    "continents": [
      "大洋洲"
    ],
    "regions": [
      "塔斯马尼亚林地与灌丛"
    ],
    "countries": [
      "澳大利亚"
    ],
    "range": "现存自然野生分布以塔斯马尼亚为主；历史上也生活在澳大利亚大陆。"
  },
  "habitats": [
    {
      "name": "塔斯马尼亚林地与灌丛",
      "realm": "terrestrial",
      "description": "现存自然野生分布以塔斯马尼亚为主；历史上也生活在澳大利亚大陆。",
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "carnivore"
    ],
    "foods": [
      "动物尸体",
      "小型哺乳动物",
      "鸟类",
      "昆虫"
    ],
    "description": "食物包括动物尸体、小型哺乳动物、鸟类、昆虫。"
  },
  "tags": [
    "袋獾",
    "黑毛上的白花纹"
  ],
  "summary": '袋獾头宽、腿短，夜间靠嗅觉寻找食物，也吃腐肉。白天它藏在洞穴或中空树干，幼仔早期在育儿袋里生长。',
  "description": "袋獾是食肉的有袋类，头宽、腿短、身体结实。它常在夜间寻找食物，白天利用洞穴或中空树干躲藏。",
  "learning": learningProfile,
  "storySections": [
    {
      key: 'observation-1',
      label: '生活与认识',
      title: '黑毛上的白花纹',
      body: '看看黑色身体前面的白色胸纹。不同袋獾的白纹并不完全一样。',
    },
    {
      key: 'observation-2',
      label: '生活与认识',
      title: '低低的身体',
      body: '它的身体贴近地面，四条短腿支撑着结实的身躯。',
    },
    {
      key: 'observation-3',
      label: '生活与认识',
      title: '用鼻子寻找',
      body: '袋獾常在夜里活动，用嗅觉寻找食物，也吃动物留下的尸体。',
    },
    {
      key: 'observation-4',
      label: '生活与认识',
      title: '白天躲起来',
      body: '白天，它会在洞穴或中空的木头里休息。',
    },
    {
      key: 'observation-5',
      label: '生活与认识',
      title: '长大的小袋獾',
      body: '幼仔早期在妈妈的育儿袋里生长，稍大后会离袋活动。',
    },
    {
      key: 'conservation',
      label: '保护与共读',
      title: '保留生活的地方',
      body: '保护栖息地，监测疾病，并维持保护繁育种群。',
    },
    {
      key: 'discovery-naming',
      label: '发现与命名',
      title: '塔斯马尼亚之外的历史记录',
      body: 'Boitard 在 1841 年发表了袋獾的科学描述，今天采用 Sarcophilus harrisii。它现存的自然野生家园主要在塔斯马尼亚，但历史上也生活在澳大利亚大陆。认识这种有袋动物时，还能留意幼仔早期在母兽育儿袋里生长的生活阶段。',
    },
  ],
  "keyFacts": [
    "看看黑色身体前面的白色胸纹。不同袋獾的白纹并不完全一样。",
    "它的身体贴近地面，四条短腿支撑着结实的身躯。",
    "袋獾常在夜里活动，用嗅觉寻找食物，也吃动物留下的尸体。",
    "白天，它会在洞穴或中空的木头里休息。",
    "幼仔早期在妈妈的育儿袋里生长，稍大后会离袋活动。"
  ],
  "threats": [
    "袋獾面部肿瘤病及道路致死"
  ],
  "conservationActions": [
    "保护栖息地，监测疾病，并维持保护繁育种群。"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "observation",
      "label": "观察重点",
      "value": "黑毛上的白花纹"
    },
    {
      "key": "habitat",
      "label": "生活环境",
      "value": "塔斯马尼亚林地与灌丛"
    }
  ],
  "media": {
    "image": "./images/species/tasmanian-devil/01-cover.webp",
    "alt": "袋獾在栖息环境中的外形",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学情景重建",
    "gallery": [
      {
        "image": "./images/species/tasmanian-devil/02-observation.webp",
        "title": "黑毛上的白花纹",
        "alt": "袋獾：黑毛上的白花纹",
        "caption": "AI 生成科学情景重建。看看黑色身体前面的白色胸纹。不同袋獾的白纹并不完全一样。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/tasmanian-devil/03-observation.webp",
        "title": "低低的身体",
        "alt": "袋獾：低低的身体",
        "caption": "AI 生成科学情景重建。它的身体贴近地面，四条短腿支撑着结实的身躯。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/tasmanian-devil/04-observation.webp",
        "title": "用鼻子寻找",
        "alt": "袋獾：用鼻子寻找",
        "caption": "AI 生成科学情景重建。袋獾常在夜里活动，用嗅觉寻找食物，也吃动物留下的尸体。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/tasmanian-devil/05-observation.webp",
        "title": "白天躲起来",
        "alt": "袋獾：白天躲起来",
        "caption": "AI 生成科学情景重建。白天，它会在洞穴或中空的木头里休息。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/tasmanian-devil/06-observation.webp",
        "title": "长大的小袋獾",
        "alt": "袋獾：长大的小袋獾",
        "caption": "AI 生成科学情景重建。幼仔早期在妈妈的育儿袋里生长，稍大后会离袋活动。",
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
      "title": "塔斯马尼亚公园与野生动物局：袋獾",
      "url": "https://parks.tas.gov.au/discovery-and-learning/wildlife/tasmanian-devil",
      "kind": "ecology",
      "accessedAt": "2026-09-22"
    },
    {
      "title": "密歇根大学 ADW：袋獾分类与 IUCN EN",
      "url": "https://animaldiversity.org/accounts/Sarcophilus_harrisii/",
      "kind": "conservation",
      "accessedAt": "2026-09-22"
    },
    {
      title: 'GBIF：袋獾的科学命名记录',
      url: 'https://www.gbif.org/species/2435451',
      kind: 'taxonomy',
      accessedAt: '2026-10-11',
    },
    {
      title: 'IUCN Red List 2008: Sarcophilus harrisii (global assessment)',
      url: 'https://www.iucnredlist.org/species/40540/10331066',
      kind: 'conservation',
      accessedAt: '2026-12-03',
    },
  ],
  "featured": true,
  "publishedAt": "2026-09-22",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
