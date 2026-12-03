import type { Species } from '../../types/species.ts';
import { assessmentSource, learningProfile } from '../learning/zebra-finch.js';

const profile = {
  "id": "zebra-finch",
  "slug": "zebra-finch",
  "names": {
    "zh": "斑胸草雀",
    "en": "Australian Zebra Finch"
  },
  "scientificName": "Taeniopygia castanotis",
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
      "scientificName": "Passeriformes",
      "zhName": "雀形目"
    },
    "family": {
      "scientificName": "Estrildidae",
      "zhName": "梅花雀科"
    },
    "genus": {
      "scientificName": "Taeniopygia",
      "zhName": "草雀属"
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
    "assessedYear": 2024,
    "assessor": "BirdLife International 全球评估历史记录斑胸草雀于 2024 年评估，适用于 Taeniopygia castanotis。"
  },
  "distribution": {
    "realms": [
      "terrestrial"
    ],
    "continents": [
      "大洋洲"
    ],
    "regions": [
      "澳大利亚"
    ],
    "countries": [],
    "range": "原生于澳大利亚，在有草籽和饮水地点的干燥开阔环境中结群活动。"
  },
  "habitats": [
    {
      "name": "靠近水源的干燥草地",
      "realm": "terrestrial",
      "description": '靠近饮水位置的干燥草地提供草籽和昆虫。鸟群在地面觅食，细枝能供它们抓握停留。',
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "omnivore"
    ],
    "foods": [
      "草籽",
      "昆虫"
    ],
    "description": "取食草籽、昆虫。"
  },
  "tags": [
    "斑胸草雀",
    "小脚抓细枝"
  ],
  "summary": "斑胸草雀有短粗的红橙色嘴，能用脚抓住细枝。雄鸟脸颊橙褐色，胸前有细纹和黑带，雌鸟的花纹较少。",
  "description": '斑胸草雀常结群，在干燥开阔环境的地面拾取草籽，聚到水边饮水。雄鸟有橙褐脸颊、胸前细纹和黑带、带白点的体侧，也会收集筑巢材料；雌鸟花纹较少。',
  "learning": learningProfile,
  "storySections": [
    {
      key: 'observation-1',
      label: '生活与认识',
      title: '小脚抓细枝',
      body: '脚趾弯过细枝，让小鸟能够停留在上面。',
    },
    {
      key: 'observation-2',
      label: '生活与认识',
      title: '地上的草籽',
      body: '短粗喙处理小种子，它们在地面找草籽，也吃昆虫。',
    },
    {
      key: 'observation-3',
      label: '生活与认识',
      title: '两只鸟的脸不同',
      body: '雄鸟有橙褐色脸颊，雌鸟没有这块颜色，其他花纹也较少。',
    },
    {
      key: 'observation-4',
      label: '生活与认识',
      title: '一起到水边',
      body: '斑胸草雀常结群活动，到水源旁饮水。',
    },
    {
      key: 'observation-5',
      label: '生活与认识',
      title: '衔着干草',
      body: '雄鸟收集干草等筑巢材料，用喙衔回。',
    },
    {
      key: 'conservation',
      label: '保护与共读',
      title: '留住它的生活环境',
      body: 'BirdLife International 在 2024 年将澳大利亚斑胸草雀评为全球无危。草籽、饮水位置和筑巢环境让它们繁衍，观察时保持距离。',
    },
    {
      key: 'discovery-naming',
      label: '发现与命名',
      title: '斑胸草雀的澳大利亚物种范围',
      body: 'Gould 于 1837 年描述了这个物种，现用学名为 Taeniopygia castanotis。旧资料常把澳大利亚斑胸草雀并入 Taeniopygia guttata，如今这部分列为 Taeniopygia castanotis。雄鸟胸前有细纹和黑带、脸颊橙褐，雌鸟的花纹较少，不能只凭一只雄鸟概括雌雄外观。',
    },
  ],
  "keyFacts": [
    '脚趾弯过细枝，让小鸟能够停留在上面。',
    '短粗喙处理小种子，它们在地面找草籽，也吃昆虫。',
    '雄鸟有橙褐色脸颊，雌鸟没有这块颜色，其他花纹也较少。',
    '斑胸草雀常结群活动，到水源旁饮水。',
    '雄鸟收集干草等筑巢材料，用喙衔回。',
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
      "value": "小脚抓细枝"
    },
    {
      "key": "habitat",
      "label": "生活环境",
      "value": "靠近水源的干燥草地"
    }
  ],
  "media": {
    "image": "./images/species/zebra-finch/01-cover.webp",
    "alt": "斑胸草雀的完整身体与生活环境",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学情景重建",
    "gallery": [
      {
        "image": "./images/species/zebra-finch/02-observation.webp",
        "title": "小脚抓细枝",
        "alt": '小脚抓细枝',
        "caption": "AI 生成科学情景重建。看看脚趾怎样弯过枝条，小鸟就能停在上面。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/zebra-finch/03-observation.webp",
        "title": "地上的草籽",
        "alt": '地上的草籽',
        "caption": "AI 生成科学情景重建。它们常在地面寻找草籽，也会吃昆虫。短粗的嘴能处理小种子。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/zebra-finch/04-observation.webp",
        "title": "两只鸟的脸不同",
        "alt": '两只鸟的脸不同',
        "caption": "AI 生成科学情景重建。图中的雄鸟有橙褐色脸颊，雌鸟没有这块颜色。先看一个差别就够了。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/zebra-finch/05-observation.webp",
        "title": "一起到水边",
        "alt": '一起到水边',
        "caption": "AI 生成科学情景重建。斑胸草雀常结群活动，也会聚到水源旁饮水。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/zebra-finch/06-observation.webp",
        "title": "衔着干草",
        "alt": '衔着干草',
        "caption": "AI 生成科学情景重建。雄鸟会收集筑巢材料。看看这只鸟嘴里细长的草叶。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      }
    ]
  },
  "sources": [
    assessmentSource,
    {
      "title": "BirdLife Australia：斑胸草雀",
      "url": "https://birdlife.org.au/bird-profiles/zebra-finch/",
      "kind": "conservation",
      "accessedAt": "2026-09-17"
    },
    {
      "title": "BirdLife Australia：HANZAB 分类拆分记录",
      "url": "https://hanzab.birdlife.org.au/hanzab-index/",
      "kind": "taxonomy",
      "accessedAt": "2026-09-17"
    },
    {
      title: 'GBIF：Taeniopygia castanotis 的命名作者与年份',
      url: 'https://www.gbif.org/species/4845808',
      kind: 'taxonomy',
      accessedAt: '2026-10-11',
    },
  ],
  "featured": true,
  "publishedAt": "2026-09-17",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
