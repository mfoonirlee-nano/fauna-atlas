import type { Species } from '../../types/species.ts';
import { learningProfile, learningSources } from '../learning/laughing-kookaburra.js';

const profile = {
  "id": "laughing-kookaburra",
  "slug": "laughing-kookaburra",
  "names": {
    "zh": "笑翠鸟",
    "en": "Laughing Kookaburra"
  },
  "scientificName": "Dacelo novaeguineae",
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
      "scientificName": "Coraciiformes",
      "zhName": "佛法僧目"
    },
    "family": {
      "scientificName": "Alcedinidae",
      "zhName": "翠鸟科"
    },
    "genus": {
      "scientificName": "Dacelo",
      "zhName": "笑翠鸟属"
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
      "大洋洲"
    ],
    "regions": [
      "澳大利亚东部"
    ],
    "countries": [],
    "range": "原生于澳大利亚东部；塔斯马尼亚、澳大利亚西南部及新西兰的种群来自引入。"
  },
  "habitats": [
    {
      "name": "桉树林与开阔林地",
      "realm": "terrestrial",
      "description": '桉树林和开阔林地提供观察地面的栖枝，地面小动物供笑翠鸟取食。天然树洞能提供繁殖位置。',
      "isPrimary": true
    }
  ],
  "measurements": {
    "length": {
      "min": 40,
      "max": 45,
      "unit": "cm",
      "note": "澳大利亚博物馆所列体长。"
    }
  },
  "diet": {
    "types": [
      "carnivore"
    ],
    "foods": [
      "昆虫",
      "蠕虫",
      "小型脊椎动物"
    ],
    "description": "取食昆虫、蠕虫、小型脊椎动物。"
  },
  "tags": [
    "笑翠鸟",
    "粗粗的嘴巴"
  ],
  "summary": "笑翠鸟常从枝头扑向地面捕食。它头大、嘴粗长，脸上有深色过眼纹，腹部浅色，翅背棕色。",
  "description": '笑翠鸟从枝头观察地面，发现猎物后向下扑捕。它利用天然树洞筑巢，其他家族成员也可能帮助育雏；听起来像笑声的鸣叫能宣示领地，不能据此判断情绪。',
  "learning": learningProfile,
  "storySections": [
    {
      key: 'observation-1',
      label: '生活与认识',
      title: '粗粗的嘴巴',
      body: '笑翠鸟头大，嘴粗长，眼部有深色条纹。',
    },
    {
      key: 'observation-2',
      label: '生活与认识',
      title: '从高处往下看',
      body: '它停在枝头看向地面，发现猎物后扑下捕捉。',
    },
    {
      key: 'observation-3',
      label: '生活与认识',
      title: '嘴里捉着小虫',
      body: '昆虫、蠕虫和小型脊椎动物都在食谱中。',
    },
    {
      key: 'observation-4',
      label: '生活与认识',
      title: '树洞旁的鸟',
      body: '它利用天然树洞筑巢，家族中的其他成员也可能帮忙照顾幼鸟。',
    },
    {
      key: 'observation-5',
      label: '生活与认识',
      title: '张嘴鸣叫',
      body: '像笑声的鸣叫用于宣示领地，听到笑声不能据此判断它开心。',
    },
    {
      key: 'conservation',
      label: '保护与共读',
      title: '留住它的生活环境',
      body: 'IUCN 2024 年全球评估为无危（LC），评估记录的种群趋势为下降。观察时不要干扰鸟巢。',
    },
    {
      key: 'discovery-naming',
      label: '发现与命名',
      title: '听似笑声的领地鸣叫',
      body: 'Hermann 于 1783 年描述了这个物种，现用学名为 Dacelo novaeguineae。“笑翠鸟”对应听起来像笑声的鸣叫，这种声音可以宣示领地。它和许多水边捕鱼的翠鸟习性不同，常从高处扑向地面小动物，亲鸟之外的家族成员还可能帮助育雏。',
    },
  ],
  "keyFacts": [
    '笑翠鸟头大，嘴粗长，眼部有深色条纹。',
    '它停在枝头看向地面，发现猎物后扑下捕捉。',
    '昆虫、蠕虫和小型脊椎动物都在食谱中。',
    '它利用天然树洞筑巢，家族中的其他成员也可能帮忙照顾幼鸟。',
    '像笑声的鸣叫用于宣示领地，听到笑声不能据此判断它开心。',
  ],
  "threats": [
    "局地栖息环境改变与巢址干扰"
  ],
  "conservationActions": [
    "保留原生植被和巢址",
    "野外观察保持距离"
  ],
  "metrics": {
    "adultLengthCm": [
      40,
      45
    ]
  },
  "featuredStats": [
    {
      "key": "observation",
      "label": "观察重点",
      "value": "粗粗的嘴巴"
    },
    {
      "key": "habitat",
      "label": "生活环境",
      "value": "桉树林与开阔林地"
    }
  ],
  "media": {
    "image": "./images/species/laughing-kookaburra/01-cover.webp",
    "alt": "笑翠鸟的完整身体与生活环境",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学情景重建",
    "gallery": [
      {
        "image": "./images/species/laughing-kookaburra/02-observation.webp",
        "title": "粗粗的嘴巴",
        "alt": '粗粗的嘴巴',
        "caption": "AI 生成科学情景重建。看看嘴巴从脸前伸出的形状，再找找经过眼睛的深色条纹。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/laughing-kookaburra/03-observation.webp",
        "title": "从高处往下看",
        "alt": '从高处往下看',
        "caption": "AI 生成科学情景重建。它停在枝头观察地面，发现猎物后会扑下去捕捉。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/laughing-kookaburra/04-observation.webp",
        "title": "嘴里捉着小虫",
        "alt": '嘴里捉着小虫',
        "caption": "AI 生成科学情景重建。昆虫是笑翠鸟的食物之一。它也会吃蠕虫和小型脊椎动物。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/laughing-kookaburra/05-observation.webp",
        "title": "树洞旁的鸟",
        "alt": '树洞旁的鸟',
        "caption": "AI 生成科学情景重建。笑翠鸟会利用天然树洞筑巢，家族中的其他成员也可能帮忙照料幼鸟。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/laughing-kookaburra/06-observation.webp",
        "title": "张嘴鸣叫",
        "alt": '张嘴鸣叫',
        "caption": "AI 生成科学情景重建。两只鸟停在枝头，一只张开嘴。听起来像笑声的鸣叫可用来宣示领地，不能据此判断它开心。",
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
      "title": "澳大利亚博物馆：笑翠鸟生态",
      "url": "https://australian.museum/learn/animals/birds/laughing-kookaburra/",
      "kind": "ecology",
      "accessedAt": "2026-09-17"
    },
    {
      "title": "BirdLife Australia：笑翠鸟全球等级",
      "url": "https://birdlife.org.au/bird-profiles/laughing-kookaburra/",
      "kind": "conservation",
      "accessedAt": "2026-09-17"
    },
    {
      "title": "Cornell BirdNET：笑翠鸟分类",
      "url": "https://birdnet.cornell.edu/taxonomy/species/Dacelo%20novaeguineae",
      "kind": "taxonomy",
      "accessedAt": "2026-09-17"
    },
    {
      title: 'GBIF：Dacelo novaeguineae 的命名作者与年份',
      url: 'https://www.gbif.org/species/2475648',
      kind: 'taxonomy',
      accessedAt: '2026-10-11',
    },
  ],
  "featured": true,
  "publishedAt": "2026-09-17",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
