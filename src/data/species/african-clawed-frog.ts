import type { Species } from '../../types/species.ts';

import { learningProfile, learningSources } from '../learning/african-clawed-frog.js';

const profile = {
  "id": "african-clawed-frog",
  "slug": "african-clawed-frog",
  "names": {
    "zh": "非洲爪蟾",
    "en": "African Clawed Frog"
  },
  "scientificName": "Xenopus laevis",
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
      "scientificName": "Amphibia",
      "zhName": "两栖纲"
    },
    "order": {
      "scientificName": "Anura",
      "zhName": "无尾目"
    },
    "family": {
      "scientificName": "Pipidae",
      "zhName": "负子蟾科"
    },
    "genus": {
      "scientificName": "Xenopus",
      "zhName": "爪蟾属"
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
    "assessor": "依据所列来源中的全球等级；未单独核实评估日期"
  },
  "distribution": {
    "realms": [
      "freshwater"
    ],
    "continents": [
      "非洲"
    ],
    "regions": [
      "非洲南部"
    ],
    "countries": [
      "南非",
      "莱索托",
      "斯威士兰",
      "纳米比亚"
    ],
    "range": '原生于非洲南部；世界其他地区也有引入种群。旧文献中的广义爪蟾包括今天已区分的近缘种，不能全部算作本种的分布。',
    "center": {
      "lat": -29,
      "lng": 25
    }
  },
  "habitats": [
    {
      "name": "池塘与缓流水域",
      "realm": "freshwater",
      "description": '大部分时间生活在池塘和缓流等淡水环境中。',
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "carnivore"
    ],
    "foods": [
      "水生昆虫",
      "蠕虫",
      "小型甲壳动物"
    ],
    "description": "取食水生昆虫、蠕虫、小型甲壳动物。"
  },
  "tags": [
    "非洲爪蟾",
    "张开的后脚蹼"
  ],
  "summary": "非洲爪蟾大多在水中生活，宽大的后脚有蹼，较小的前脚没有蹼。它会浮到水面换气，也用前脚帮助寻找食物。",
  "description": '非洲爪蟾原生于非洲南部的淡水环境，其他地区也有引入种群。它大多留在水里，用宽大、有蹼的后脚划水，用较小、无蹼的前脚帮助找食物。它的身体扁平，眼睛靠近头顶，仍需要浮到水面用肺换气。',
  "storySections": [
    {
      key: 'observation-1',
      label: '生活与认识',
      title: '张开的后脚蹼',
      body: '后脚脚趾之间连着蹼，划水时能推开水。内侧三趾有小爪，图片不用于精确数趾。',
    },
    {
      key: 'observation-2',
      label: '生活与认识',
      title: '在池底停一停',
      body: '它可以停在池底，灰褐色斑驳皮肤和周围泥沙颜色接近。',
    },
    {
      key: 'observation-3',
      label: '生活与认识',
      title: '游向水面',
      body: '它用肺呼吸，需要到水面换气。看看后腿怎样向后伸。',
    },
    {
      key: 'observation-4',
      label: '生活与认识',
      title: '水里的家',
      body: '它生活在池塘等淡水环境中，大部分时间留在水里。',
    },
    {
      key: 'observation-5',
      label: '生活与认识',
      title: '头顶的小眼睛',
      body: '找找靠近头顶的眼睛，再看看扁扁的头。它没有可见的外耳。',
    },
    {
      key: 'conservation',
      label: '保护与共读',
      title: '保护生活的水域',
      body: '全球等级为无危。保护原生水域；在原生范围以外，不要把饲养的爪蟾放进池塘或河流。',
    },
    {
      key: 'discovery-naming',
      label: '发现与命名',
      title: '小爪和变动过的属名',
      body: 'Daudin 在 1802 年以 Bufo laevis 描述这只蛙，后来的分类文献还把它放进过不同的属；1867 年的记录已经采用 Xenopus laevis。“爪蟾”这个中文名可以从脚上理解：后脚内侧三趾有小爪，前脚却没有蹼。',
    },
  ],
  "keyFacts": [
    "后脚脚趾之间连着蹼，划水时能推开水。内侧三趾有小爪，图片不用于精确数趾。",
    "它可以停在池底，灰褐色斑驳皮肤和周围泥沙颜色接近。",
    "它用肺呼吸，需要到水面换气。看看后腿怎样向后伸。",
    "它生活在池塘等淡水环境中，大部分时间留在水里。",
    "找找靠近头顶的眼睛，再看看扁扁的头。它没有可见的外耳。"
  ],
  "threats": [
    "局地水域污染"
  ],
  "conservationActions": [
    "保护原生淡水环境",
    "不向野外放生外来爪蟾"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "observation",
      "label": "观察重点",
      "value": "张开的后脚蹼"
    },
    {
      "key": "habitat",
      "label": "生活环境",
      "value": "池塘与缓流水域"
    }
  ],
  "media": {
    "image": "./images/species/african-clawed-frog/01-cover.webp",
    "alt": "非洲爪蟾的完整身体与水中环境",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学情景重建",
    "gallery": [
      {
        "image": "./images/species/african-clawed-frog/02-observation.webp",
        "title": "张开的后脚蹼",
        "alt": "非洲爪蟾：张开的后脚蹼",
        "caption": "AI 生成科学情景重建。后脚脚趾之间连着蹼，划水时能推开水。内侧三趾有小爪，图片不用于精确数趾。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/african-clawed-frog/03-observation.webp",
        "title": "在池底停一停",
        "alt": "非洲爪蟾：在池底停一停",
        "caption": "AI 生成科学情景重建。它可以停在池底，灰褐色斑驳皮肤和周围泥沙颜色接近。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/african-clawed-frog/04-observation.webp",
        "title": "游向水面",
        "alt": "非洲爪蟾：游向水面",
        "caption": "AI 生成科学情景重建。它用肺呼吸，需要到水面换气。看看后腿怎样向后伸。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/african-clawed-frog/05-observation.webp",
        "title": "水里的家",
        "alt": "非洲爪蟾：水里的家",
        "caption": "AI 生成科学情景重建。它生活在池塘等淡水环境中，大部分时间留在水里。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/african-clawed-frog/06-observation.webp",
        "title": "头顶的小眼睛",
        "alt": "非洲爪蟾：头顶的小眼睛",
        "caption": "AI 生成科学情景重建。找找靠近头顶的眼睛，再看看扁扁的头。它没有可见的外耳。",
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
      "title": "ASW：非洲爪蟾分类与范围",
      "url": "https://amphibiansoftheworld.amnh.org/Amphibia/Anura/Pipidae/Dactylethrinae/Xenopus/Xenopus-laevis",
      "kind": "taxonomy",
      "accessedAt": "2026-09-20"
    },
    {
      "title": "ADW：非洲爪蟾生态",
      "url": "https://animaldiversity.org/accounts/Xenopus_laevis/",
      "kind": "ecology",
      "accessedAt": "2026-09-20"
    },
    {
      "title": "ADW：全球保护等级",
      "url": "https://animaldiversity.org/accounts/Xenopus_laevis/#conservation_status",
      "kind": "conservation",
      "accessedAt": "2026-09-20"
    }
  ],
  "learning": learningProfile,
  "featured": true,
  "publishedAt": "2026-09-20",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
