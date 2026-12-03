import type { Species } from '../../types/species.ts';
import { learningProfile, learningSources } from '../learning/kea.js';

const profile = {
  "id": "kea",
  "slug": "kea",
  "names": {
    "zh": "啄羊鹦鹉",
    "en": "Kea",
    "aliases": []
  },
  "scientificName": "Nestor notabilis",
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
      "scientificName": "Strigopidae",
      "zhName": "鸮鹦鹉科"
    },
    "genus": {
      "scientificName": "Nestor",
      "zhName": "啄羊鹦鹉属"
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
    "assessedYear": 2017
  },
  "distribution": {
    "realms": [
      "terrestrial"
    ],
    "continents": [],
    "regions": [
      "新西兰南岛，从山地森林和高山地带到部分近海低地"
    ],
    "countries": [],
    "range": "新西兰南岛，从山地森林和高山地带到部分近海低地。"
  },
  "habitats": [
    {
      "name": "山地草丛、岩坡与森林",
      "realm": "terrestrial",
      "description": '生活在山地森林、高山草丛和岩坡，也利用部分近海低地环境。',
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "omnivore"
    ],
    "foods": [
      "果实",
      "种子",
      "植物嫩部",
      "无脊椎动物",
      "腐肉"
    ],
    "description": "食物包括果实、种子、植物嫩部、无脊椎动物、腐肉。"
  },
  "tags": [
    "啄羊鹦鹉",
    "山地草丛、岩坡与森林"
  ],
  "summary": '啄羊鹦鹉用嘴和脚探索物体，生活在新西兰南岛的山地与森林，飞行时露出橙红色翼下羽毛。',
  "description": '啄羊鹦鹉生活在新西兰南岛，从山地森林、高山岩坡到部分近海低地都有分布。它会用弯嘴和脚探索周围物体，在地面寻找果实、种子、嫩植物和无脊椎动物，也吃腐肉。合拢翅膀时，身体多呈橄榄绿，飞行时能露出橙红色翼下羽毛。',
  "learning": learningProfile,
  "storySections": [
    {
      key: 'observation-1',
      label: '生活与认识',
      title: '嘴和脚一起探索',
      body: '它会用脚扶住小树枝等自然物体，再用弯嘴探索。',
    },
    {
      key: 'observation-2',
      label: '生活与认识',
      title: '翅膀下面的橙红色',
      body: '展开翅膀后，平时藏在翼下的橙红色羽毛会露出。',
    },
    {
      key: 'observation-3',
      label: '生活与认识',
      title: '长长的弯嘴',
      body: '成年鸟的上嘴向下弯曲，嘴呈深色。',
    },
    {
      key: 'observation-4',
      label: '生活与认识',
      title: '地面上的食物',
      body: '它在地面找食物，包括植物、小动物和腐肉。',
    },
    {
      key: 'observation-5',
      label: '生活与认识',
      title: '山地与森林',
      body: '啄羊鹦鹉的栖息地包括高山和森林，也有靠近海平面的地点。',
    },
    {
      key: 'conservation',
      label: '保护与共读',
      title: '观察与保护',
      body: '不要投喂啄羊鹦鹉；收好食物和垃圾，支持栖息地保护与外来捕食者控制。',
    },
    {
      key: 'discovery-naming',
      label: '发现与命名',
      title: '叫声留下了 Kea 这个名字',
      body: 'Gould 在 1856 年发表了啄羊鹦鹉的科学描述，使用的学名 Nestor notabilis 沿用至今。新西兰政府百科 Te Ara 记载，毛利语名字 Kea 来自它“keee aaa”的叫声。新西兰保护部还记录过它转动水龙头、挪动路锥等行为，这些观察反映了它用嘴和脚探索物体的习性。',
    },
  ],
  "keyFacts": [
    '它会用脚扶住小树枝等自然物体，再用弯嘴探索。',
    '展开翅膀后，平时藏在翼下的橙红色羽毛会露出。',
    '成年鸟的上嘴向下弯曲，嘴呈深色。',
    '它在地面找食物，包括植物、小动物和腐肉。',
    '啄羊鹦鹉的栖息地包括高山和森林，也有靠近海平面的地点。',
  ],
  "threats": [
    "白鼬与野猫等引入捕食者",
    "铅中毒",
    "人为投喂和交通等风险"
  ],
  "conservationActions": [
    "不要投喂啄羊鹦鹉；收好食物和垃圾，支持栖息地保护与外来捕食者控制。"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "habitat",
      "label": "生活环境",
      "value": "山地草丛、岩坡与森林"
    },
    {
      "key": "observation",
      "label": "观察重点",
      "value": "嘴和脚一起探索"
    },
    {
      "key": "conservation",
      "label": "保护等级",
      "value": "濒危",
      "note": "IUCN 2017 年全球评估为濒危（EN）。"
    }
  ],
  "media": {
    "image": "./images/species/kea/01-cover.webp",
    "alt": "啄羊鹦鹉及其栖息环境，AI 生成科学情景重建",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学情景重建",
    "gallery": [
      {
        "image": "./images/species/kea/02-observation.webp",
        "alt": "啄羊鹦鹉：嘴和脚一起探索",
        "title": "嘴和脚一起探索",
        "caption": "AI 生成科学情景重建。找找脚旁的小树枝，再看看弯嘴碰到了哪里。啄羊鹦鹉常探索自然物体。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/kea/03-observation.webp",
        "alt": "啄羊鹦鹉：翅膀下面的橙红色",
        "title": "翅膀下面的橙红色",
        "caption": 'AI 生成科学情景重建。这只鸟展开了翅膀。找找翼下的橙红色，它平时会藏在合拢的翅膀里面。采用成年鸟外形，飞行姿态本身不足以判断年龄。',
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/kea/04-observation.webp",
        "alt": "啄羊鹦鹉：长长的弯嘴",
        "title": "长长的弯嘴",
        "caption": "AI 生成科学情景重建。从侧面看看上嘴怎样向下弯。成年鸟的嘴呈深色。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/kea/05-observation.webp",
        "alt": "啄羊鹦鹉：地面上的食物",
        "title": "地面上的食物",
        "caption": "AI 生成科学情景重建。在低矮植物之间找找鸟嘴。啄羊鹦鹉在地面寻找食物，食物包括植物和小动物。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/kea/06-observation.webp",
        "alt": "啄羊鹦鹉：山地与森林",
        "title": "山地与森林",
        "caption": "AI 生成科学情景重建。找找岩石上的两只鸟和后方的森林。啄羊鹦鹉也生活在森林中，并不只住在雪山上。",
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
      "title": "ADW：广义鸮鹦鹉科分类",
      "url": "https://www.animaldiversity.org/accounts/Strigopidae/",
      "kind": "taxonomy",
      "accessedAt": "2026-09-29"
    },
    {
      "title": "Kea Conservation Trust：外形、食物与 IUCN 全球 EN",
      "url": "https://www.keaconservation.co.nz/kea-information/kea-facts/",
      "kind": "conservation",
      "accessedAt": "2026-09-29"
    },
    {
      "title": "New Zealand DOC：分布、威胁与保护",
      "url": "https://www.doc.govt.nz/kea",
      "kind": "ecology",
      "accessedAt": "2026-09-29"
    },
    {
      title: 'GBIF：Nestor notabilis 的描述作者与年份',
      url: 'https://www.gbif.org/species/2479593',
      kind: 'taxonomy',
      accessedAt: '2026-10-11',
    },
    {
      title: 'Te Ara：啄羊鹦鹉 Kea 名字与叫声',
      url: 'https://teara.govt.nz/en/natural-sounds/12178/kea-in-flight',
      kind: 'general',
      accessedAt: '2026-10-11',
    },
  ],
  "featured": true,
  "publishedAt": "2026-09-29",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
