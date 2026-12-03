import type { Species } from '../../types/species.ts';
import { learningProfile, learningSources } from '../learning/sulcata-tortoise.js';

const profile = {
  "id": "sulcata-tortoise",
  "slug": "sulcata-tortoise",
  "names": {
    "zh": "苏卡达陆龟",
    "en": "African Spurred Tortoise"
  },
  "scientificName": "Centrochelys sulcata",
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
      "scientificName": "Centrochelys",
      "zhName": "苏卡达陆龟属"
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
    "assessedYear": 2020,
    "assessor": 'IUCN 2020-08-29 完成全球评估，2021 年发布。'
  },
  "distribution": {
    "realms": [
      "terrestrial"
    ],
    "continents": [
      "非洲"
    ],
    "regions": [
      "非洲萨赫勒地带"
    ],
    "countries": [],
    "range": "原生于撒哈拉沙漠南缘的萨赫勒地带，在半干旱草地和灌丛中生活。"
  },
  "habitats": [
    {
      "name": "半干旱草地与灌丛",
      "realm": "terrestrial",
      "description": "原生于撒哈拉沙漠南缘的萨赫勒地带，在半干旱草地和灌丛中生活。",
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "herbivore"
    ],
    "foods": [
      "草",
      "草本植物",
      "花"
    ],
    "description": "取食草、草本植物、花。"
  },
  "tags": [
    "苏卡达陆龟",
    "前腿掘土"
  ],
  "summary": "苏卡达陆龟用粗壮前腿掘洞，炎热时躲进地下，清晨或傍晚出来取食植物。它的背甲呈沙黄色。",
  "description": '在撒哈拉沙漠南缘的萨赫勒地带，苏卡达陆龟生活在半干旱草地和灌丛中。它的背甲呈沙黄色，粗壮的前腿能挖掘洞穴。地面炎热时，它躲进地下；清晨或傍晚再出来，用喙咬取草、花和其他植物。',
  "storySections": [
    {
      key: 'observation-1',
      label: '生活与认识',
      title: '前腿掘土',
      body: '看看前腿旁的松土。它用粗壮的前腿挖掘洞穴。',
    },
    {
      key: 'observation-2',
      label: '生活与认识',
      title: '低头吃草',
      body: '它用喙咬取草和其他植物。草地既是行走的地方，也提供食物。',
    },
    {
      key: 'observation-3',
      label: '生活与认识',
      title: '洞口的阴影',
      body: '炎热时，它会退到洞穴里，避开地面的高温。',
    },
    {
      key: 'observation-4',
      label: '生活与认识',
      title: '粗壮的前腿',
      body: '前腿表面有大块鳞片。看看脚怎样撑住身体。',
    },
    {
      key: 'observation-5',
      label: '生活与认识',
      title: '小龟向前走',
      body: '幼龟也有浅褐色背甲，用四条腿在地上行走。',
    },
    {
      key: 'conservation',
      label: '保护与共读',
      title: '留住它的生活环境',
      body: '全球保护等级为濒危。保护原生草地和洞穴，减少对野生陆龟的捕捉。',
    },
    {
      key: 'discovery-naming',
      label: '发现与命名',
      title: '产地曾经写错的陆龟',
      body: 'Miller 在 1779 年发表了它的科学名称 Testudo sulcata，后来研究者把它归入 Centrochelys 属。原始记录曾把产地写成东印度，爬行动物数据库将这处记载列为错误；它的原生家园位于非洲萨赫勒地带。',
    },
  ],
  "keyFacts": [
    "看看前腿旁的松土。它用粗壮的前腿挖掘洞穴。",
    "它用喙咬取草和其他植物。草地既是行走的地方，也提供食物。",
    "炎热时，它会退到洞穴里，避开地面的高温。",
    "前腿表面有大块鳞片。看看脚怎样撑住身体。",
    "幼龟也有浅褐色背甲，用四条腿在地上行走。"
  ],
  "threats": [
    "栖息地丧失",
    "捕捉与贸易"
  ],
  "conservationActions": [
    "保护原生草地和洞穴",
    "减少对野生陆龟的捕捉"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "observation",
      "label": "观察重点",
      "value": "前腿掘土"
    },
    {
      "key": "habitat",
      "label": "生活环境",
      "value": "半干旱草地与灌丛"
    }
  ],
  "media": {
    "image": "./images/species/sulcata-tortoise/01-cover.webp",
    "alt": "苏卡达陆龟的完整身体与生活环境",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学情景重建",
    "gallery": [
      {
        "image": "./images/species/sulcata-tortoise/02-observation.webp",
        "title": "前腿掘土",
        "alt": "苏卡达陆龟：前腿掘土",
        "caption": "AI 生成科学情景重建。看看前腿旁的松土。它用粗壮的前腿挖掘洞穴。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/sulcata-tortoise/03-observation.webp",
        "title": "低头吃草",
        "alt": "苏卡达陆龟：低头吃草",
        "caption": "AI 生成科学情景重建。它用喙咬取草和其他植物。草地既是行走的地方，也提供食物。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/sulcata-tortoise/04-observation.webp",
        "title": "洞口的阴影",
        "alt": "苏卡达陆龟：洞口的阴影",
        "caption": "AI 生成科学情景重建。炎热时，它会退到洞穴里，避开地面的高温。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/sulcata-tortoise/05-observation.webp",
        "title": "粗壮的前腿",
        "alt": "苏卡达陆龟：粗壮的前腿",
        "caption": "AI 生成科学情景重建。前腿表面有大块鳞片。看看脚怎样撑住身体。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/sulcata-tortoise/06-observation.webp",
        "title": "小龟向前走",
        "alt": "苏卡达陆龟：小龟向前走",
        "caption": "AI 生成科学情景重建。幼龟也有浅褐色背甲，用四条腿在地上行走。",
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
      "title": "圣迭戈动物园：苏卡达陆龟",
      "url": "https://animals.sandiegozoo.org/animals/african-spurred-tortoise",
      "kind": "ecology",
      "accessedAt": "2026-09-19"
    },
    {
      "title": "The Reptile Database：苏卡达陆龟",
      "url": "https://reptile-database.reptarium.cz/Centrochelys/sulcata",
      "kind": "taxonomy",
      "accessedAt": "2026-09-19"
    },
    {
      "title": "IUCN 龟类专家组：2025 世界龟类名录",
      "url": "https://iucn-tftsg.org/wp-content/uploads/crm.10.checklist.atlas_.v10.2025.pdf",
      "kind": "conservation",
      "accessedAt": "2026-09-19"
    }
  ],
  "featured": true,
  "publishedAt": "2026-09-19",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
