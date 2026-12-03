import type { Species } from '../../types/species.ts';

import { learningProfile } from '../learning/bigfin-reef-squid.js';

const profile = {
  "id": "bigfin-reef-squid",
  "slug": "bigfin-reef-squid",
  "names": {
    "zh": "莱氏拟乌贼",
    "en": "Bigfin Reef Squid"
  },
  "scientificName": "Sepioteuthis lessoniana",
  "taxonomy": {
    "kingdom": {
      "scientificName": "Animalia",
      "zhName": "动物界"
    },
    "phylum": {
      "scientificName": "Mollusca",
      "zhName": "软体动物门"
    },
    "class": {
      "scientificName": "Cephalopoda",
      "zhName": "头足纲"
    },
    "order": {
      "scientificName": "Myopsida",
      "zhName": "闭眼目"
    },
    "family": {
      "scientificName": "Loliginidae",
      "zhName": "枪乌贼科"
    },
    "genus": {
      "scientificName": "Sepioteuthis",
      "zhName": "拟乌贼属"
    }
  },
  "conservation": {
    "system": "IUCN Red List",
    "code": "DD",
    "label": {
      "zh": "数据缺乏",
      "en": "Data Deficient"
    },
    "trend": "unknown",
    "assessor": "IUCN 于 2014-07-02 评估全球数据缺乏（DD），2019 年发布，全球种群趋势未知。",
    "assessedYear": 2014
  },
  "distribution": {
    "realms": [
      "marine"
    ],
    "continents": [
      "亚洲",
      "大洋洲"
    ],
    "regions": [
      "印度洋—西太平洋近岸礁区"
    ],
    "countries": [],
    "range": '以印度洋至西太平洋的暖水近岸、礁区和海草床为代表；地中海记录涉及经苏伊士运河扩散，属于后来的扩散范围。'
  },
  "habitats": [
    {
      "name": "印度洋—西太平洋近岸礁区",
      "realm": "marine",
      "description": "以印度洋—西太平洋暖水近岸、礁区和海草床为代表；地中海记录涉及经苏伊士运河扩散，不能标为原生分布。",
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "carnivore"
    ],
    "foods": [
      "小鱼",
      "虾和其他甲壳动物"
    ],
    "description": "食物包括小鱼、虾和其他甲壳动物。"
  },
  "tags": [
    "莱氏拟乌贼",
    "身体两侧的薄鳍"
  ],
  "summary": '莱氏拟乌贼有宽鳍、八条腕和两条捕食触腕，捕食小鱼与甲壳动物。皮肤色素细胞能改变深浅和花纹。',
  "description": "莱氏拟乌贼的宽鳍沿外套膜两侧伸展，游动时可调整姿态。它有八条腕和两条捕食触腕，皮肤上的色素细胞可以改变体色外观。 这个学名下存在尚待厘清的物种复合体，图片只呈现通用外形，不用于区分隐存谱系。",
  "learning": learningProfile,
  "storySections": [
    {
      key: 'observation-1',
      label: '生活与认识',
      title: '身体两侧的薄鳍',
      body: '宽宽的鳍沿外套膜两侧伸展，摆动时帮助它调整位置。',
    },
    {
      key: 'observation-2',
      label: '生活与认识',
      title: '腕上的吸盘',
      body: '头前的腕有吸盘，帮助它抓住猎物。另有两条较长的捕食触腕。',
    },
    {
      key: 'observation-3',
      label: '生活与认识',
      title: '皮肤上的色点',
      body: '皮肤里的色素细胞能改变外观，让身体呈现不同的深浅和花纹。',
    },
    {
      key: 'observation-4',
      label: '生活与认识',
      title: '寻找小鱼和虾',
      body: '它会捕食小鱼和甲壳动物，用腕和触腕抓住食物。',
    },
    {
      key: 'observation-5',
      label: '生活与认识',
      title: '附着的卵囊',
      body: '雌体会把成串的卵囊附着在水下物体上，幼体在其中发育。',
    },
    {
      key: 'conservation',
      label: '保护与共读',
      title: '保留生活的地方',
      body: '保护海草床和礁区水质，减少遗失渔具。',
    },
    {
      key: 'discovery-naming',
      label: '发现与命名',
      title: '一个学名下尚待厘清的类群',
      body: 'D’Orbigny 在 1826 年发表 Sepioteuthis lessoniana 这个名称。后来研究发现，这个学名下包含尚待厘清的物种复合体，也就是外形相似、身份仍需进一步区分的类群。宽鳍、八条腕和两条捕食触腕能说明通用外形，图片不能据此区分其中的隐存谱系。',
    },
  ],
  "keyFacts": [
    "宽宽的鳍沿外套膜两侧伸展，摆动时帮助它调整位置。",
    "头前的腕有吸盘，帮助它抓住猎物。另有两条较长的捕食触腕。",
    "皮肤里的色素细胞能改变外观，让身体呈现不同的深浅和花纹。",
    "它会捕食小鱼和甲壳动物，用腕和触腕抓住食物。",
    "雌体会把成串的卵囊附着在水下物体上，幼体在其中发育。"
  ],
  "threats": [
    "近岸生境变化与捕捞压力，未量化全球影响"
  ],
  "conservationActions": [
    "保护海草床和礁区水质，减少遗失渔具。"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "observation",
      "label": "观察重点",
      "value": "身体两侧的薄鳍"
    },
    {
      "key": "habitat",
      "label": "生活环境",
      "value": "印度洋—西太平洋近岸礁区"
    }
  ],
  "media": {
    "image": "./images/species/bigfin-reef-squid/01-cover.webp",
    "alt": "莱氏拟乌贼在栖息环境中的外形",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学情景重建",
    "gallery": [
      {
        "image": "./images/species/bigfin-reef-squid/02-observation.webp",
        "title": "身体两侧的薄鳍",
        "alt": "莱氏拟乌贼：身体两侧的薄鳍",
        "caption": "AI 生成科学情景重建。宽宽的鳍沿外套膜两侧伸展，摆动时帮助它调整位置。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/bigfin-reef-squid/03-observation.webp",
        "title": "腕上的吸盘",
        "alt": "莱氏拟乌贼：腕上的吸盘",
        "caption": "AI 生成科学情景重建。头前的腕有吸盘，帮助它抓住猎物。另有两条较长的捕食触腕。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/bigfin-reef-squid/04-observation.webp",
        "title": "皮肤上的色点",
        "alt": "莱氏拟乌贼：皮肤上的色点",
        "caption": "AI 生成科学情景重建。皮肤里的色素细胞能改变外观，让身体呈现不同的深浅和花纹。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/bigfin-reef-squid/05-observation.webp",
        "title": "寻找小鱼和虾",
        "alt": "莱氏拟乌贼：寻找小鱼和虾",
        "caption": "AI 生成科学情景重建。它会捕食小鱼和甲壳动物，用腕和触腕抓住食物。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/bigfin-reef-squid/06-observation.webp",
        "title": "附着的卵囊",
        "alt": "莱氏拟乌贼：附着的卵囊",
        "caption": "AI 生成科学情景重建。雌体会把成串的卵囊附着在水下物体上，幼体在其中发育。",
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
      "title": "密歇根大学 ADW：形态、食性与繁殖",
      "url": "https://animaldiversity.org/accounts/Sepioteuthis_lessoniana/",
      "kind": "ecology",
      "accessedAt": "2026-09-22"
    },
    {
      "title": "世界海洋物种名录：接受学名",
      "url": "https://www.marinespecies.org/aphia.php?id=220317&p=taxdetails",
      "kind": "taxonomy",
      "accessedAt": "2026-09-22"
    },
    {
      "title": "SeaLifeBase：全球红色名录状态",
      "url": "https://www.sealifebase.org/summary/Sepioteuthis-lessoniana.html",
      "kind": "conservation",
      "accessedAt": "2026-09-22"
    },
    {
      "title": "IUCN Red List — 莱氏拟乌贼全球评估",
      "url": "https://doi.org/10.2305/IUCN.UK.2019-2.RLTS.T163376A1003553.en",
      "kind": "conservation",
      "accessedAt": "2026-12-03"
    },
    {
      title: 'GBIF：莱氏拟乌贼的科学命名记录',
      url: 'https://www.gbif.org/species/8920970',
      kind: 'taxonomy',
      accessedAt: '2026-10-11',
    },
  ],
  "featured": true,
  "publishedAt": "2026-09-22",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
