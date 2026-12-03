import type { Species } from '../../types/species.ts';
import { learningProfile, learningSources } from '../learning/north-island-brown-kiwi.js';

const profile = {
  "id": "north-island-brown-kiwi",
  "slug": "north-island-brown-kiwi",
  "names": {
    "zh": "北岛褐几维",
    "en": "North Island Brown Kiwi"
  },
  "scientificName": "Apteryx mantelli",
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
      "scientificName": "Apterygiformes",
      "zhName": "无翼鸟目"
    },
    "family": {
      "scientificName": "Apterygidae",
      "zhName": "无翼鸟科"
    },
    "genus": {
      "scientificName": "Apteryx",
      "zhName": "无翼鸟属"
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
    "assessedYear": 2017,
    "assessor": "BirdLife International 的 IUCN 全球评估于 2017-10-01 完成，同年发布。"
  },
  "distribution": {
    "realms": [
      "terrestrial"
    ],
    "continents": [],
    "regions": [
      "新西兰北岛"
    ],
    "countries": [],
    "range": "新西兰北岛。"
  },
  "habitats": [
    {
      "name": "森林与灌丛地面",
      "realm": "terrestrial",
      "description": '新西兰北岛的森林、灌丛地面，洞穴和浓密植被提供白天藏身处。',
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "insectivore"
    ],
    "foods": [
      "蚯蚓",
      "昆虫",
      "其他土壤无脊椎动物"
    ],
    "description": "食物包括蚯蚓、昆虫、其他土壤无脊椎动物。"
  },
  "tags": [
    "北岛褐几维",
    "长长的嘴"
  ],
  "summary": '北岛褐几维不会飞，通常夜间在地面觅食。长嘴伸进土壤，嘴尖附近的鼻孔帮助它找到蚯蚓等小动物。',
  "description": '北岛褐几维生活在新西兰北岛，蓬松褐羽下有粗壮腿脚。它不会飞，夜间把长嘴伸入土壤和落叶，靠嘴尖附近的鼻孔与嗅觉寻找蚯蚓等小动物。白天躲在洞穴、树根或茂密植物下。',
  "learning": learningProfile,
  "storySections": [
    {
      key: 'observation-1',
      label: '生活与认识',
      title: '长长的嘴',
      body: '看看它长长的嘴和蓬松的褐色羽毛。几维不会飞，主要在地面活动。',
    },
    {
      key: 'observation-2',
      label: '生活与认识',
      title: '落叶下面',
      body: '它把长嘴伸进湿润的土和落叶，寻找蚯蚓等小动物。',
    },
    {
      key: 'observation-3',
      label: '生活与认识',
      title: '鼻孔靠近嘴尖',
      body: '几维的鼻孔靠近嘴尖，嗅觉帮助它寻找食物。近景只用于认识外形。',
    },
    {
      key: 'observation-4',
      label: '生活与认识',
      title: '用脚走路',
      body: '找找羽毛下面粗壮的腿和脚。几维在森林地面行走觅食。',
    },
    {
      key: 'observation-5',
      label: '生活与认识',
      title: '白天的藏身处',
      body: '它通常夜间外出，白天藏在洞穴、树根或茂密植物下。',
    },
    {
      key: 'conservation',
      label: '保护与共读',
      title: '一起观察与保护',
      body: 'BirdLife International 在 2017 年将北岛褐几维评为全球易危。管好分布区内的犬只、控制外来捕食者和保护栖息地，都能帮助它。',
    },
    {
      key: 'discovery-naming',
      label: '发现与命名',
      title: '中文名同时提示地点与羽色',
      body: 'Bartlett 在 1852 年发表 Apteryx mantelli 这个名称。中文名“北岛褐几维”提示新西兰北岛的生活区域和褐色羽毛，不能把其他几维都算作这一种。认识它时还可留意嘴尖附近的鼻孔，嗅觉帮助它在土壤里寻找食物。',
    },
  ],
  "keyFacts": [
    "看看它长长的嘴和蓬松的褐色羽毛。几维不会飞，主要在地面活动。",
    "它把长嘴伸进湿润的土和落叶，寻找蚯蚓等小动物。",
    "几维的鼻孔靠近嘴尖，嗅觉帮助它寻找食物。近景只用于认识外形。",
    "找找羽毛下面粗壮的腿和脚。几维在森林地面行走觅食。",
    "它通常夜间外出，白天藏在洞穴、树根或茂密植物下。"
  ],
  "threats": [
    "犬只及引入哺乳动物捕食",
    "栖息地改变"
  ],
  "conservationActions": [
    "在几维分布区管好犬只，并支持当地捕食者控制和栖息地保护。"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "observation",
      "label": "观察重点",
      "value": "长长的嘴"
    },
    {
      "key": "habitat",
      "label": "生活环境",
      "value": "森林与灌丛地面"
    }
  ],
  "media": {
    "image": "./images/species/north-island-brown-kiwi/01-cover.webp",
    "alt": "北岛褐几维在森林与灌丛地面中的外形",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学情景重建",
    "gallery": [
      {
        "image": "./images/species/north-island-brown-kiwi/02-observation.webp",
        "title": "长长的嘴",
        "alt": "北岛褐几维：长长的嘴",
        "caption": "AI 生成科学情景重建。看看它长长的嘴和蓬松的褐色羽毛。几维不会飞，主要在地面活动。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/north-island-brown-kiwi/03-observation.webp",
        "title": "落叶下面",
        "alt": "北岛褐几维：落叶下面",
        "caption": "AI 生成科学情景重建。它把长嘴伸进湿润的土和落叶，寻找蚯蚓等小动物。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/north-island-brown-kiwi/04-observation.webp",
        "title": "鼻孔靠近嘴尖",
        "alt": "北岛褐几维：鼻孔靠近嘴尖",
        "caption": "AI 生成科学情景重建。几维的鼻孔靠近嘴尖，嗅觉帮助它寻找食物。近景只用于认识外形。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/north-island-brown-kiwi/05-observation.webp",
        "title": "用脚走路",
        "alt": "北岛褐几维：用脚走路",
        "caption": "AI 生成科学情景重建。找找羽毛下面粗壮的腿和脚。几维在森林地面行走觅食。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/north-island-brown-kiwi/06-observation.webp",
        "title": "白天的藏身处",
        "alt": "北岛褐几维：白天的藏身处",
        "caption": "AI 生成科学情景重建。它通常夜间外出，白天藏在洞穴、树根或茂密植物下。",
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
      "title": "www.doc.govt.nz：Apteryx mantelli",
      "url": "https://www.doc.govt.nz/nature/native-animals/birds/birds-a-z/kiwi/brown-kiwi",
      "kind": "general",
      "accessedAt": "2026-09-22"
    },
    {
      "title": "www.doc.govt.nz：Apteryx mantelli",
      "url": "https://www.doc.govt.nz/nature/native-animals/birds/birds-a-z/kiwi/facts",
      "kind": "general",
      "accessedAt": "2026-09-22"
    },
    {
      "title": "IUCN 2017 全球类别变更表",
      "url": "https://nc.iucnredlist.org/redlist/content/attachment_files/2017_3_RL_Stats_Table_7.pdf",
      "kind": "conservation",
      "accessedAt": "2026-09-22"
    },
    {
      title: 'GBIF：北岛褐几维的科学命名记录',
      url: 'https://www.gbif.org/species/2495144',
      kind: 'taxonomy',
      accessedAt: '2026-10-11',
    },
  ],
  "featured": true,
  "publishedAt": "2026-09-22",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
