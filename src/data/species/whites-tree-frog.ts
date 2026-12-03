import type { Species } from '../../types/species.ts';
import { learningProfile, learningSources } from '../learning/whites-tree-frog.js';

const profile = {
  "id": "whites-tree-frog",
  "slug": "whites-tree-frog",
  "names": {
    "zh": "白氏树蛙",
    "en": "White's Tree Frog",
    "aliases": [
      "澳洲绿树蛙",
      "Litoria caerulea",
      "Ranoidea caerulea"
    ]
  },
  "scientificName": "Pelodryas caerulea",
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
      "scientificName": "Pelodryadidae",
      "zhName": "澳雨蛙科"
    },
    "genus": {
      "scientificName": "Pelodryas",
      "zhName": "澳雨蛙属"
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
    "assessedYear": 2021,
    "assessor": 'IUCN 以 Litoria caerulea 名义于 2021-04-22 完成全球评估，2022 年发布。'
  },
  "distribution": {
    "realms": [
      "terrestrial",
      "freshwater"
    ],
    "continents": [
      "大洋洲"
    ],
    "regions": [
      "澳大利亚北部与东部",
      "新几内亚南部"
    ],
    "countries": [
      "澳大利亚",
      "巴布亚新几内亚",
      "印度尼西亚"
    ],
    "range": "原生于澳大利亚北部、东部及新几内亚南部等地区，繁殖依赖合适的积水水域。",
    "center": {
      "lat": -21,
      "lng": 143
    }
  },
  "habitats": [
    {
      "name": "林地、树洞与邻近临时水塘",
      "realm": "terrestrial",
      "description": '树洞、枝叶和缝隙供成蛙白天躲藏，夜里它们沿树枝活动。附近的临时水塘与积水水域提供产卵、蝌蚪生长的位置。',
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
      "蜘蛛",
      "其他小动物"
    ],
    "description": "白氏树蛙夜间寻找昆虫、蜘蛛等小动物，也会吞食能入口的其他小型猎物。"
  },
  "activity": [
    "主要在夜间活动"
  ],
  "tags": [
    "白氏树蛙",
    "趾端有圆圆的盘"
  ],
  "summary": "白氏树蛙趾端的圆盘状黏附结构帮助它攀住树枝。它身体圆厚，背部常呈绿色，也会躲进树洞。",
  "description": '白氏树蛙身体圆厚，有浅色腹部和横向瞳孔，背部可呈绿色到褐色。它常在白天躲进树洞，夜里捕食小动物；繁殖时在积水水域产卵，蝌蚪在水中发育。',
  "storySections": [
    {
      key: 'toes',
      label: '生活与认识',
      title: '趾端有圆圆的盘',
      body: '白氏树蛙趾端有圆盘状黏附结构，能贴住攀爬表面，帮助它抓住树枝。',
    },
    {
      key: 'shelter',
      label: '生活与认识',
      title: '白天在树洞里休息',
      body: '它常在白天躲到树洞和缝隙中，夜里出来活动。周围的枝叶和洞隙提供遮蔽。',
    },
    {
      key: 'food',
      label: '生活与认识',
      title: '夜里寻找小动物',
      body: '白氏树蛙夜里捕捉昆虫、蜘蛛和其他能够吞下的小动物。',
    },
    {
      key: 'breeding',
      label: '生活与认识',
      title: '雨后在水边鸣叫',
      body: '繁殖期雄蛙会鸣叫，喉部的鸣囊随之鼓起。雌蛙在积水水域产卵，蝌蚪在水里生活，之后发育成小蛙。',
    },
    {
      key: 'colour',
      label: '生活与认识',
      title: '背部不只一种绿色',
      body: '白氏树蛙的背部可呈绿色到褐色，不同个体和状态下的颜色会变化。',
    },
    {
      key: 'conservation',
      label: '生活与认识',
      title: '保留树洞和干净水塘',
      body: '白氏树蛙全球属无危，部分地区仍有减少记录。保护栖息地和繁殖水域、减少污染，可以帮助当地蛙类。',
    },
    {
      key: 'discovery-naming',
      label: '发现与命名',
      title: '从 White 的描述到不同属名',
      body: 'White 于 1790 年以 Rana caerulea 描述了这种来自新南威尔士的蛙。它后来先后使用 Litoria caerulea、Ranoidea caerulea 等组合，现行名称为 Pelodryas caerulea；这些旧名称指向同一物种，不是几种颜色不同的蛙。',
    },
  ],
  "keyFacts": [
    "白氏树蛙趾端的黏附结构能帮助它贴住攀爬表面。",
    "它常在白天躲到树洞和缝隙中，夜里出来活动。",
    "白氏树蛙会捕捉昆虫和蜘蛛，也能吃其他小动物。",
    "繁殖期雄蛙会鸣叫，喉部的鸣囊随之鼓起。",
    "白氏树蛙的背部可呈绿色到褐色，不同个体和状态的颜色会变化。"
  ],
  "threats": [
    "栖息地退化",
    "水体污染",
    "疾病"
  ],
  "conservationActions": [
    "保护繁殖水域",
    "保留树洞与植被",
    "减少水体污染"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "observation",
      "label": "观察重点",
      "value": "趾端有圆圆的盘"
    },
    {
      "key": "food",
      "label": "主要食物",
      "value": "昆虫"
    },
    {
      "key": "habitat",
      "label": "生活环境",
      "value": "林地、树洞与邻近临时水塘"
    }
  ],
  "media": {
    "image": "./images/species/whites-tree-frog/01-cover.webp",
    "alt": "白氏树蛙用趾端贴住树枝",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学情景重建",
    "gallery": [
      {
        "image": "./images/species/whites-tree-frog/02-observation.webp",
        "title": "贴住树枝的趾端",
        "alt": "白氏树蛙前脚握住树枝，圆盘状趾端可见",
        "caption": "AI 生成科学情景重建。白氏树蛙前脚握住树枝，圆盘状趾端可见。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/whites-tree-frog/03-observation.webp",
        "title": "树洞里休息",
        "alt": "白氏树蛙在白天藏身树洞",
        "caption": "AI 生成科学情景重建。白氏树蛙在白天藏身树洞。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/whites-tree-frog/04-observation.webp",
        "title": "夜里朝向小蛾",
        "alt": "白氏树蛙在夜间枝条上朝向一只小蛾",
        "caption": "AI 生成科学情景重建。白氏树蛙在夜间枝条上朝向一只小蛾。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/whites-tree-frog/05-observation.webp",
        "title": "水边鸣叫",
        "alt": "雄性白氏树蛙在雨后水塘旁鸣叫，喉下鸣囊鼓起",
        "caption": "AI 生成科学情景重建。雄性白氏树蛙在雨后水塘旁鸣叫，喉下鸣囊鼓起。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/whites-tree-frog/06-observation.webp",
        "title": "褐色背部的个体",
        "alt": "一只背部呈橄榄褐色的白氏树蛙停在树枝上",
        "caption": 'AI 生成科学情景重建。一只背部呈橄榄褐色的白氏树蛙停在树枝上。不同颜色个体分别生成，用于展示颜色差异，不能当作同一只蛙连续变色的记录。',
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
      "title": "AMNH Amphibian Species of the World：现行属名与科级归属",
      "url": "https://amphibiansoftheworld.amnh.org/Amphibia/Anura/Pelodryadidae/Pelodryas/Pelodryas-caerulea",
      "kind": "taxonomy",
      "accessedAt": "2026-09-14"
    },
    {
      "title": "Australian Museum：外形、繁殖与全球等级",
      "url": "https://australian.museum/learn/animals/frogs/green-tree-frog/",
      "kind": "conservation",
      "accessedAt": "2026-09-14"
    },
    {
      "title": "Perth Zoo：白氏树蛙生活习性",
      "url": "https://perthzoo.wa.gov.au/animal/green-tree-frog",
      "kind": "ecology",
      "accessedAt": "2026-09-14"
    },
    {
      "title": "Australian Museum：悉尼地区种群减少",
      "url": "https://australian.museum/blog/amri-news/aussie-green-tree-frog-disappearing-act/",
      "kind": "ecology",
      "accessedAt": "2026-09-14"
    }
  ],
  "featured": true,
  "publishedAt": "2026-09-14",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
