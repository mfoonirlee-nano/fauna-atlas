import type { Species } from '../../types/species.ts';
import { learningProfile, learningSources } from '../learning/bald-eagle.js';

const profile = {
  "id": "bald-eagle",
  "slug": "bald-eagle",
  "names": {
    "zh": "白头海雕",
    "en": "Bald Eagle"
  },
  "scientificName": "Haliaeetus leucocephalus",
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
      "scientificName": "Accipitriformes",
      "zhName": "鹰形目"
    },
    "family": {
      "scientificName": "Accipitridae",
      "zhName": "鹰科"
    },
    "genus": {
      "scientificName": "Haliaeetus",
      "zhName": "海雕属"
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
    "assessor": "BirdLife International",
    "assessedYear": 2024
  },
  "distribution": {
    "realms": [
      "terrestrial"
    ],
    "continents": [
      "北美洲"
    ],
    "regions": [
      "北美洲"
    ],
    "countries": [],
    "range": "分布于北美洲，常在能找到鱼类的大型水域附近停栖和筑巢。"
  },
  "habitats": [
    {
      "name": "湖泊、河流和海岸附近",
      "realm": "terrestrial",
      "description": '湖泊、河流和海岸附近提供鱼类与停栖位置。水边大树供白头海雕搭建大型枝条巢。',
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
      "鸟类",
      "腐肉"
    ],
    "description": "取食鱼类、鸟类、腐肉。"
  },
  "tags": [
    "白头海雕",
    "白色羽毛的头"
  ],
  "summary": "成年白头海雕头尾白色、身体深褐，嘴和脚黄色。幼鸟主要呈褐色，要经过数年换羽才长出成年羽色。",
  "description": '白头海雕用宽翅滑翔，捕食鱼类，也吃鸟和腐肉。它们常在水域附近的大树搭建大型枝条巢；幼鸟的头与身体多为褐色，要经过数年换羽才有成年羽色。',
  "learning": learningProfile,
  "storySections": [
    {
      key: 'observation-1',
      label: '生活与认识',
      title: '白色羽毛的头',
      body: '成鸟头上长着白色羽毛，弯喙黄色，身体与翅膀深褐。',
    },
    {
      key: 'observation-2',
      label: '生活与认识',
      title: '展开宽翅膀',
      body: '白头海雕展开宽翅滑翔，翼尖长羽会分开。',
    },
    {
      key: 'observation-3',
      label: '生活与认识',
      title: '脚下的一条鱼',
      body: '鱼是重要食物，它也吃鸟类和腐肉，用脚爪抓住或按住食物。',
    },
    {
      key: 'observation-4',
      label: '生活与认识',
      title: '幼鸟还没有白头',
      body: '幼鸟以褐色为主，经过数年换羽才出现成年羽色，不能只凭白头认幼鸟。',
    },
    {
      key: 'observation-5',
      label: '生活与认识',
      title: '树上的大巢',
      body: '白头海雕在水域附近的大树上用枝条搭建大型巢。',
    },
    {
      key: 'conservation',
      label: '保护与共读',
      title: '留住它的生活环境',
      body: '白头海雕全球属无危。水域中的食物与附近巢树关系到繁殖，观察时应远离鸟巢。',
    },
    {
      key: 'discovery-naming',
      label: '发现与命名',
      title: '白头是成年羽色',
      body: 'Linnaeus 于 1766 年描述了这个物种，现用学名为 Haliaeetus leucocephalus。“白头”指成鸟头上的白色羽毛，幼鸟却多呈褐色，需要数年换羽才有成年外观。白头海雕主要在大型水域附近找鱼，巢常建在水边大树上。',
    },
  ],
  "keyFacts": [
    '成鸟头上长着白色羽毛，弯喙黄色，身体与翅膀深褐。',
    '白头海雕展开宽翅滑翔，翼尖长羽会分开。',
    '鱼是重要食物，它也吃鸟类和腐肉，用脚爪抓住或按住食物。',
    '幼鸟以褐色为主，经过数年换羽才出现成年羽色，不能只凭白头认幼鸟。',
    '白头海雕在水域附近的大树上用枝条搭建大型巢。',
  ],
  "threats": [
    "局地栖息环境改变与人为干扰"
  ],
  "conservationActions": [
    "保留原生植被和巢址",
    "野外观察保持距离"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "observation",
      "label": "观察重点",
      "value": "白色羽毛的头"
    },
    {
      "key": "habitat",
      "label": "生活环境",
      "value": "湖泊、河流和海岸附近"
    }
  ],
  "media": {
    "image": "./images/species/bald-eagle/01-cover.webp",
    "alt": "白头海雕的完整身体与生活环境",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学情景重建",
    "gallery": [
      {
        "image": "./images/species/bald-eagle/02-observation.webp",
        "title": "白色羽毛的头",
        "alt": '白色羽毛的头',
        "caption": "AI 生成科学情景重建。白头海雕头上长着白色羽毛。看看弯弯的黄色嘴尖。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/bald-eagle/03-observation.webp",
        "title": "展开宽翅膀",
        "alt": '展开宽翅膀',
        "caption": "AI 生成科学情景重建。它张开宽大的翅膀滑翔。找找翅尖分开的长羽毛。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/bald-eagle/04-observation.webp",
        "title": "脚下的一条鱼",
        "alt": '脚下的一条鱼',
        "caption": "AI 生成科学情景重建。鱼是它的重要食物，它也会取食鸟类和腐肉。图中用脚按住一条鱼。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/bald-eagle/05-observation.webp",
        "title": "幼鸟还没有白头",
        "alt": '幼鸟还没有白头',
        "caption": "AI 生成科学情景重建。这只幼鸟的头和身体以褐色为主，不能只凭有没有白头来认幼鸟。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/bald-eagle/06-observation.webp",
        "title": "树上的大巢",
        "alt": '树上的大巢',
        "caption": "AI 生成科学情景重建。白头海雕用树枝筑起很大的巢，常选水域附近的大树。",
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
      "title": "Cornell eBird：白头海雕分类",
      "url": "https://ebird.org/species/baleag/RO-CL",
      "kind": "taxonomy",
      "accessedAt": "2026-09-17"
    },
    {
      "title": "Cornell Lab：白头海雕生态",
      "url": "https://www.allaboutbirds.org/guide/Bald_Eagle/lifehistory",
      "kind": "ecology",
      "accessedAt": "2026-09-17"
    },
    {
      "title": "Cornell Lab：白头海雕识别",
      "url": "https://www.allaboutbirds.org/guide/bald_eagle/id",
      "kind": "general",
      "accessedAt": "2026-09-17"
    },
    {
      "title": "Animal Diversity Web：白头海雕",
      "url": "https://animaldiversity.org/accounts/Haliaeetus_leucocephalus/",
      "kind": "conservation",
      "accessedAt": "2026-09-17"
    },
    {
      title: 'GBIF：Haliaeetus leucocephalus 的命名作者与年份',
      url: 'https://www.gbif.org/species/2480446',
      kind: 'taxonomy',
      accessedAt: '2026-10-11',
    },
  ],
  "featured": true,
  "publishedAt": "2026-09-17",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
