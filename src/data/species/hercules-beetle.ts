import type { Species } from '../../types/species.ts';

import { learningProfile } from '../learning/hercules-beetle.js';

const profile = {
  "id": "species-dynastes-hercules",
  "slug": "hercules-beetle",
  "names": {
    "zh": "赫克力士长戟大兜虫",
    "en": "Hercules Beetle"
  },
  "scientificName": "Dynastes hercules",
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
      "scientificName": "Insecta",
      "zhName": "昆虫纲"
    },
    "order": {
      "scientificName": "Coleoptera",
      "zhName": "鞘翅目"
    },
    "family": {
      "scientificName": "Scarabaeidae",
      "zhName": "金龟科"
    },
    "genus": {
      "scientificName": "Dynastes",
      "zhName": "长戟大兜虫属"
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
    "assessor": "ADW 列为未评估；不据此推断种群安全。"
  },
  "distribution": {
    "realms": [
      "terrestrial"
    ],
    "continents": [
      "北美洲"
    ],
    "regions": [
      "小安的列斯群岛的热带森林"
    ],
    "countries": [
      "多米尼克",
      "法国（瓜德罗普）"
    ],
    "range": '图库所示指名类群以小安的列斯群岛为背景。旧资料合并的中南美洲近缘类群已涉及分类调整，其全部分布不等于本种现行范围。'
  },
  "habitats": [
    {
      "name": "小安的列斯群岛的热带森林",
      "realm": "terrestrial",
      "description": '图库所示类群生活在小安的列斯群岛的热带森林，腐朽木材供幼虫生长。',
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "detritivore"
    ],
    "foods": [
      "成虫取食熟烂水果",
      "幼虫取食腐朽木材"
    ],
    "description": "成虫取食熟烂水果；幼虫取食腐朽木材。"
  },
  "tags": [
    "赫克力士长戟大兜虫",
    "一上一下的长角"
  ],
  "summary": '雄性赫克力士长戟大兜虫用头部和胸部的两支角争斗。幼虫吃朽木，成虫吃熟烂水果；雌虫没有长角。',
  "description": '赫克力士长戟大兜虫的雄虫一支角长在胸部，另一支长在头部，争斗时能夹举对手；雌虫颜色较暗，没有这样的长角。幼虫在腐朽木材中生长，成虫取食熟烂水果。图库展示小安的列斯群岛的指名类群；旧资料曾合并多个中南美洲近缘类群，不能混用其分布和最大尺寸。',
  "learning": learningProfile,
  "storySections": [
    {
      key: 'observation-1',
      label: '生活与认识',
      title: '一上一下的长角',
      body: '雄虫的一支角长在胸部，另一支长在头部。两角相对，可在雄虫争斗时夹举对手。',
    },
    {
      key: 'observation-2',
      label: '生活与认识',
      title: '雌虫没有长角',
      body: '雌虫颜色较暗，没有雄虫那样的长角。两张图不是等比例的大小对照。',
    },
    {
      key: 'observation-3',
      label: '生活与认识',
      title: '朽木里的幼虫',
      body: '幼虫身体弯成 C 形，在腐朽木材里取食和生长。',
    },
    {
      key: 'observation-4',
      label: '生活与认识',
      title: '成虫吃水果',
      body: '成虫会取食落在地上的熟烂水果，幼虫则主要取食朽木。',
    },
    {
      key: 'observation-5',
      label: '生活与认识',
      title: '沿着树干爬行',
      body: '成虫用带爪的足抓住粗糙树皮，沿着树干移动。',
    },
    {
      key: 'conservation',
      label: '保护与共读',
      title: '保留生活的地方',
      body: '保留森林中的腐木和栖息空间。未评估不代表没有受到威胁。',
    },
    {
      key: 'discovery-naming',
      label: '发现与命名',
      title: '长角甲虫的命名与物种范围',
      body: 'Linnaeus 在 1758 年发表了这种甲虫的科学名称，今天常用 Dynastes hercules。观察雄虫时，人们容易先注意到两支相对的长角；同种雌虫却没有这样的角。后来研究者调整了过去广义类群的范围，所以一张长角照片还不足以判断它属于哪一种或哪一地区的类群。',
    },
  ],
  "keyFacts": [
    "雄虫的一支角长在胸部，另一支长在头部。两角相对，可在雄虫争斗时夹举对手。",
    "雌虫颜色较暗，没有雄虫那样的长角。两张图不是等比例的大小对照。",
    "幼虫身体弯成 C 形，在腐朽木材里取食和生长。",
    "成虫会取食落在地上的熟烂水果，幼虫则主要取食朽木。",
    "成虫用带爪的足抓住粗糙树皮，沿着树干移动。"
  ],
  "threats": [
    "栖息地退化"
  ],
  "conservationActions": [
    "保护原生栖息地",
    "减少对野生动物的捕捉和干扰"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "observation",
      "label": "观察重点",
      "value": "一上一下的长角"
    },
    {
      "key": "habitat",
      "label": "生活环境",
      "value": "小安的列斯群岛的热带森林"
    }
  ],
  "media": {
    "image": "./images/species/hercules-beetle/01-cover.webp",
    "alt": "赫克力士长戟大兜虫的完整身体与生活环境",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学情景重建",
    "gallery": [
      {
        "image": "./images/species/hercules-beetle/02-observation.webp",
        "title": "一上一下的长角",
        "alt": "赫克力士长戟大兜虫：一上一下的长角",
        "caption": "AI 生成科学情景重建。雄虫的一支角长在胸部，另一支长在头部。两角相对，可在雄虫争斗时夹举对手。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/hercules-beetle/03-observation.webp",
        "title": "雌虫没有长角",
        "alt": "赫克力士长戟大兜虫：雌虫没有长角",
        "caption": "AI 生成科学情景重建。雌虫颜色较暗，没有雄虫那样的长角。两张图不是等比例的大小对照。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/hercules-beetle/04-observation.webp",
        "title": "朽木里的幼虫",
        "alt": "赫克力士长戟大兜虫：朽木里的幼虫",
        "caption": "AI 生成科学情景重建。幼虫身体弯成 C 形，在腐朽木材里取食和生长。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/hercules-beetle/05-observation.webp",
        "title": "成虫吃水果",
        "alt": "赫克力士长戟大兜虫：成虫吃水果",
        "caption": "AI 生成科学情景重建。成虫会取食落在地上的熟烂水果，幼虫则主要取食朽木。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/hercules-beetle/06-observation.webp",
        "title": "沿着树干爬行",
        "alt": "赫克力士长戟大兜虫：沿着树干爬行",
        "caption": "AI 生成科学情景重建。成虫用带爪的足抓住粗糙树皮，沿着树干移动。",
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
      "title": "佛罗里达大学：形态、食性与分类争议",
      "url": "https://ask.ifas.ufl.edu/publication/IN1142",
      "kind": "general",
      "accessedAt": "2026-09-20"
    },
    {
      "title": "ADW：保护状态",
      "url": "https://animaldiversity.org/accounts/Dynastes_hercules/",
      "kind": "conservation",
      "accessedAt": "2026-09-20"
    },
    {
      "title": "内布拉斯加大学州立博物馆：自然史",
      "url": "https://unsm-ento.unl.edu/Guide/Scarabaeoidea/Scarabaeidae/Dynastinae/Dynastinae-Tribes/Dynastini/Dynastes/D-hercules/Dhercules.html",
      "kind": "ecology",
      "accessedAt": "2026-09-20"
    },
    {
      title: 'GBIF：赫克力士长戟大兜虫的科学命名记录',
      url: 'https://www.gbif.org/species/1074504',
      kind: 'taxonomy',
      accessedAt: '2026-10-11',
    },
  ],
  "featured": true,
  "publishedAt": "2026-09-20",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
