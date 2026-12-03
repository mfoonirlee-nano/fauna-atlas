import type { Species } from '../../types/species.ts';
import { learningProfile, learningSources } from '../learning/secretary-bird.js';

const profile = {
  "id": "secretary-bird",
  "slug": "secretary-bird",
  "names": {
    "zh": "蛇鹫",
    "en": "Secretarybird"
  },
  "scientificName": "Sagittarius serpentarius",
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
      "scientificName": "Sagittariidae",
      "zhName": "蛇鹫科"
    },
    "genus": {
      "scientificName": "Sagittarius",
      "zhName": "蛇鹫属"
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
    "assessor": "BirdLife International",
    "assessedYear": 2020
  },
  "distribution": {
    "realms": [
      "terrestrial"
    ],
    "continents": [
      "非洲"
    ],
    "regions": [
      "撒哈拉以南非洲的开阔草原"
    ],
    "countries": [
      "肯尼亚",
      "坦桑尼亚",
      "南非"
    ],
    "range": "撒哈拉以南非洲的开阔草原。列出的国家为代表性分布地，不是完整名录。"
  },
  "habitats": [
    {
      "name": "撒哈拉以南非洲的开阔草原",
      "realm": "terrestrial",
      "description": "撒哈拉以南非洲的开阔草原。",
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "carnivore"
    ],
    "foods": [
      "昆虫",
      "小型哺乳动物",
      "爬行动物"
    ],
    "description": "主要取食昆虫、小型哺乳动物、爬行动物。"
  },
  "tags": [
    "蛇鹫",
    "迈开长腿"
  ],
  "summary": '蛇鹫迈着长腿在非洲草原找食物，后脑有一簇黑色长羽。它能飞，也会在树上筑巢和过夜。',
  "description": '蛇鹫生活在撒哈拉以南非洲的开阔草原，常迈着长腿在地面寻找昆虫和小型脊椎动物，食物包括蛇。后脑的一簇黑色长羽和橙色脸部容易辨认。它也能飞，飞行时长腿向后伸；一对蛇鹫会在树上用枝条筑巢，并到树上过夜。',
  "learning": learningProfile,
  "storySections": [
    {
      key: 'observation-1',
      label: '生活与认识',
      title: '迈开长腿',
      body: '蛇鹫常在地面步行寻找食物，长腿把身体抬得很高。',
    },
    {
      key: 'observation-2',
      label: '生活与认识',
      title: '头后的黑羽毛',
      body: '它的后脑长着一簇细长的黑色羽毛，脸部有橙色裸露皮肤。',
    },
    {
      key: 'observation-3',
      label: '生活与认识',
      title: '长腿也能飞',
      body: '蛇鹫能够飞翔，飞行时长腿向后伸。',
    },
    {
      key: 'observation-4',
      label: '生活与认识',
      title: '树上的枝条巢',
      body: '一对蛇鹫会在树上用枝条筑巢，也会在树上过夜。',
    },
    {
      key: 'observation-5',
      label: '生活与认识',
      title: '低头找食物',
      body: '它沿草地寻找昆虫和小型脊椎动物，食物并不限于蛇。',
    },
    {
      key: 'conservation',
      label: '保护与共读',
      title: '保留生活的地方',
      body: '保留开阔草原和筑巢树木，远离正在育雏的鸟巢。',
    },
    {
      key: 'discovery-naming',
      label: '发现与命名',
      title: '耳后羽毛笔的名称解释',
      body: 'J. F. Miller 在 1779 年发表了蛇鹫的科学描述。它的英文名 Secretarybird 常译成“秘书鸟”。圣迭戈动物园介绍过一种传统解释：后脑黑色长羽像旧时秘书夹在耳后的羽毛笔，灰色羽毛和腿上的黑羽也让人想到他们的衣着。这是名称的解释，并不能用来推定当地人第一次见到它的时间。',
    },
  ],
  "keyFacts": [
    "蛇鹫常在地面步行寻找食物，长腿把身体抬得很高。",
    "它的后脑长着一簇细长的黑色羽毛，脸部有橙色裸露皮肤。",
    "蛇鹫能够飞翔，飞行时长腿向后伸。",
    "一对蛇鹫会在树上用枝条筑巢，也会在树上过夜。",
    "它沿草地寻找昆虫和小型脊椎动物，食物并不限于蛇。"
  ],
  "threats": [
    "草原栖息地退化",
    "人为干扰"
  ],
  "conservationActions": [
    "保留开阔草原和筑巢树木，远离正在育雏的鸟巢。"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "observation",
      "label": "观察重点",
      "value": "迈开长腿"
    },
    {
      "key": "habitat",
      "label": "生活环境",
      "value": "撒哈拉以南非洲的开阔草原"
    }
  ],
  "media": {
    "image": "./images/species/secretary-bird/01-cover.webp",
    "alt": "蛇鹫在自然栖息环境中的外形",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学情景重建",
    "gallery": [
      {
        "image": "./images/species/secretary-bird/02-observation.webp",
        "title": "迈开长腿",
        "alt": "蛇鹫：迈开长腿",
        "caption": "AI 生成科学情景重建。蛇鹫常在地面步行寻找食物，长腿把身体抬得很高。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/secretary-bird/03-observation.webp",
        "title": "头后的黑羽毛",
        "alt": "蛇鹫：头后的黑羽毛",
        "caption": "AI 生成科学情景重建。它的后脑长着一簇细长的黑色羽毛，脸部有橙色裸露皮肤。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/secretary-bird/04-observation.webp",
        "title": "长腿也能飞",
        "alt": "蛇鹫：长腿也能飞",
        "caption": "AI 生成科学情景重建。蛇鹫能够飞翔，飞行时长腿向后伸。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/secretary-bird/05-observation.webp",
        "title": "树上的枝条巢",
        "alt": "蛇鹫：树上的枝条巢",
        "caption": "AI 生成科学情景重建。一对蛇鹫会在树上用枝条筑巢，也会在树上过夜。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/secretary-bird/06-observation.webp",
        "title": "低头找食物",
        "alt": "蛇鹫：低头找食物",
        "caption": "AI 生成科学情景重建。它沿草地寻找昆虫和小型脊椎动物，食物并不限于蛇。",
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
      "title": "圣迭戈动物园：蛇鹫生活史",
      "url": "https://animals.sandiegozoo.org/animals/secretary-bird",
      "kind": "ecology",
      "accessedAt": "2026-09-20"
    },
    {
      "title": "BirdLife 南非：全球濒危状态",
      "url": "https://www.birdlife.org.za/red-data-book/red-list/secretarybird/",
      "kind": "conservation",
      "accessedAt": "2026-09-20"
    },
    {
      title: 'GBIF：蛇鹫的科学命名记录',
      url: 'https://www.gbif.org/species/5229409',
      kind: 'taxonomy',
      accessedAt: '2026-10-11',
    },
  ],
  "featured": true,
  "publishedAt": "2026-09-20",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
