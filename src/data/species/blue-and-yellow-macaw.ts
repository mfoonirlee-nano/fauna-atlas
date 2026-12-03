import type { Species } from '../../types/species.ts';
import { learningProfile, learningSources } from '../learning/blue-and-yellow-macaw.js';

const profile = {
  "id": "blue-and-yellow-macaw",
  "slug": "blue-and-yellow-macaw",
  "names": {
    "zh": "蓝黄金刚鹦鹉",
    "en": "Blue-and-yellow Macaw"
  },
  "scientificName": "Ara ararauna",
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
      "scientificName": "Psittaciformes",
      "zhName": "鹦形目"
    },
    "family": {
      "scientificName": "Psittacidae",
      "zhName": "鹦鹉科"
    },
    "genus": {
      "scientificName": "Ara",
      "zhName": "金刚鹦鹉属"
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
    "assessedYear": 2018
  },
  "distribution": {
    "realms": [
      "terrestrial"
    ],
    "continents": [
      "南美洲"
    ],
    "regions": [
      "中南美洲热带地区"
    ],
    "countries": [],
    "range": "从巴拿马东部延伸至南美洲热带地区，常见于近水林地、林缘和有棕榈的区域。"
  },
  "habitats": [
    {
      "name": "河流附近的热带林地",
      "realm": "terrestrial",
      "description": '近水林地、林缘和棕榈区域提供果实、种子与坚果。枯树上的洞穴能供金刚鹦鹉筑巢，周围树冠让鸟群活动。',
      "isPrimary": true
    }
  ],
  "measurements": {
    "length": {
      "typical": 86,
      "unit": "cm",
      "note": "世界鹦鹉信托所列含尾全长。"
    },
    "weight": {
      "min": 1040,
      "max": 1286,
      "unit": "g"
    }
  },
  "diet": {
    "types": [
      "herbivore"
    ],
    "foods": [
      "果实",
      "种子",
      "棕榈坚果"
    ],
    "description": "取食果实、种子、棕榈坚果。"
  },
  "tags": [
    "蓝黄金刚鹦鹉",
    "蓝背和黄肚子"
  ],
  "summary": "蓝黄金刚鹦鹉背部和翅膀以蓝色为主，胸腹金黄，额头绿色。弯曲的大嘴和细长尾羽也很醒目。",
  "description": '蓝黄金刚鹦鹉的白色脸颊上有深色细纹。它们常成对或成群活动，用脚抓住食物，再以大喙啄食；枯树洞穴提供巢址，周围林地也是活动位置。',
  "learning": learningProfile,
  "storySections": [
    {
      key: 'observation-1',
      label: '生活与认识',
      title: '蓝背和黄肚子',
      body: '背部和翅膀以蓝色为主，胸腹呈金黄色。',
    },
    {
      key: 'observation-2',
      label: '生活与认识',
      title: '脸上的细纹',
      body: '白色脸颊有深色细纹，额头羽毛呈绿色。',
    },
    {
      key: 'observation-3',
      label: '生活与认识',
      title: '飞过树林',
      body: '飞行时长尾羽拖在后方，它们常成对或成群活动。',
    },
    {
      key: 'observation-4',
      label: '生活与认识',
      title: '抓住食物',
      body: '鹦鹉能用脚抓住食物，再用大喙啄食果实和种子。',
    },
    {
      key: 'observation-5',
      label: '生活与认识',
      title: '树洞里的巢',
      body: '蓝黄金刚鹦鹉会在枯树洞穴筑巢，也在巢树周围林地活动。',
    },
    {
      key: 'conservation',
      label: '保护与共读',
      title: '了解它的生存环境',
      body: '全球等级为无危，但部分地区仍受森林损失和捕捉影响。保护巢树和觅食地同样有必要。',
    },
    {
      key: 'discovery-naming',
      label: '发现与命名',
      title: '两种主色之外的绿额头',
      body: 'Linnaeus 于 1758 年描述了这个物种，现用学名为 Ara ararauna。“蓝黄”对应蓝色背翼和金黄色胸腹，额头却是绿色，白脸颊还带深色细纹。它们用脚和喙配合取食，常成对或成群飞行，繁殖依靠枯树洞穴。',
    },
  ],
  "keyFacts": [
    '背部和翅膀以蓝色为主，胸腹呈金黄色。',
    '白色脸颊有深色细纹，额头羽毛呈绿色。',
    '飞行时长尾羽拖在后方，它们常成对或成群活动。',
    '鹦鹉能用脚抓住食物，再用大喙啄食果实和种子。',
    '蓝黄金刚鹦鹉会在枯树洞穴筑巢，也在巢树周围林地活动。',
  ],
  "threats": [
    "栖息地损失",
    "为贸易捕捉野鸟"
  ],
  "conservationActions": [
    "保留林地和巢树",
    "减少野生鸟类捕捉贸易"
  ],
  "metrics": {
    "adultMassKg": [
      1.04,
      1.286
    ]
  },
  "featuredStats": [
    {
      "key": "observation",
      "label": "观察重点",
      "value": "蓝背和黄肚子"
    },
    {
      "key": "habitat",
      "label": "生活环境",
      "value": "河流附近的热带林地"
    }
  ],
  "media": {
    "image": "./images/species/blue-and-yellow-macaw/01-cover.webp",
    "alt": "蓝黄金刚鹦鹉的完整身体与生活环境",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学情景重建",
    "gallery": [
      {
        "image": "./images/species/blue-and-yellow-macaw/02-observation.webp",
        "title": "蓝背和黄肚子",
        "alt": '蓝背和黄肚子',
        "caption": "AI 生成科学情景重建。从侧面看，蓝色的翅膀收在身体两旁，胸口和肚子是金黄色。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/blue-and-yellow-macaw/03-observation.webp",
        "title": "脸上的细纹",
        "alt": '脸上的细纹',
        "caption": "AI 生成科学情景重建。白色脸颊上有几条深色细纹，额头还能看到绿色羽毛。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/blue-and-yellow-macaw/04-observation.webp",
        "title": "飞过树林",
        "alt": '飞过树林',
        "caption": "AI 生成科学情景重建。张开翅膀时，长尾羽拖在身体后方。它们常成对或成群活动。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/blue-and-yellow-macaw/05-observation.webp",
        "title": "抓住食物",
        "alt": '抓住食物',
        "caption": "AI 生成科学情景重建。看看鹦鹉用脚抓住食物，再用大嘴啄食的姿势。野外食物包括果实和种子。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/blue-and-yellow-macaw/06-observation.webp",
        "title": "树洞里的巢",
        "alt": '树洞里的巢',
        "caption": "AI 生成科学情景重建。蓝黄金刚鹦鹉会在枯树的洞穴中筑巢，巢树周围的林地也是活动场所。",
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
      "title": "World Parrot Trust：蓝黄金刚鹦鹉生态与全球等级",
      "url": "https://parrots.org/encyclopedia/blue-and-yellow-macaw/",
      "kind": "conservation",
      "accessedAt": "2026-09-16"
    },
    {
      "title": "ADW：蓝黄金刚鹦鹉形态与分类",
      "url": "https://animaldiversity.org/accounts/Ara_ararauna/",
      "kind": "ecology",
      "accessedAt": "2026-09-16"
    },
    {
      title: 'GBIF：Ara ararauna 的命名作者与年份',
      url: 'https://www.gbif.org/species/5959231',
      kind: 'taxonomy',
      accessedAt: '2026-10-11',
    },
  ],
  "featured": true,
  "publishedAt": "2026-09-16",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
