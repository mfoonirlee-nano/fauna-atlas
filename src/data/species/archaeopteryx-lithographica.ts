import type { Species } from '../../types/species.ts';
import { learningProfile, learningSources } from '../learning/archaeopteryx-lithographica.js';

const profile = {
  "id": "archaeopteryx-lithographica",
  "slug": "archaeopteryx-lithographica",
  "names": {
    "zh": "始祖鸟",
    "en": "Archaeopteryx"
  },
  "scientificName": "Archaeopteryx lithographica",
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
    "family": {
      "scientificName": "Archaeopterygidae",
      "zhName": "始祖鸟科"
    },
    "genus": {
      "scientificName": "Archaeopteryx",
      "zhName": "始祖鸟属"
    }
  },
  "conservation": {
    "system": "Historical and fossil evidence",
    "code": "EX",
    "label": {
      "zh": "已灭绝",
      "en": "Extinct"
    },
    "trend": "unknown",
    "assessor": "依据所引博物馆资料与化石研究；未采用独立 IUCN 评估。"
  },
  "distribution": {
    "realms": [
      "terrestrial"
    ],
    "continents": [
      "欧洲"
    ],
    "regions": [
      "德国巴伐利亚索伦霍芬地区（化石产区）"
    ],
    "countries": [],
    "range": "始祖鸟的代表性遗存范围为德国巴伐利亚索伦霍芬地区（化石产区）。现代地名用于定位遗存，不表示完整古地理范围；现无活体分布，不提供当前代表坐标。"
  },
  "habitats": [
    {
      "name": "岛屿与潟湖周边",
      "realm": "terrestrial",
      "description": "本档案以索伦霍芬石灰岩中的伦敦标本为主要材料锚点。化石保存地点靠近当时的岛屿和潟湖，埋藏地不等于全部活动环境。翅羽说明它具有与空中运动有关的结构，具体起飞方式、飞行距离及树栖程度仍需比较研究。",
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "carnivore"
    ],
    "foods": [
      "小型动物"
    ],
    "description": "小型带牙颌骨支持它取食动物性食物的解释。可能食物包括小型无脊椎动物或脊椎动物，但不能从牙齿外形确定每天的食谱，也不能把某种现代鸟的捕猎动作照搬给始祖鸟。"
  },
  "tags": [
    "始祖鸟",
    "已灭绝",
    "古鸟类"
  ],
  "summary": "始祖鸟有羽毛和翅膀，也保留带牙的颌骨、带爪的手指与长骨尾。",
  "description": "始祖鸟有羽毛和翅膀，也保留带牙的颌骨、带爪的手指与长骨尾。展开的飞羽沿翅膀排列，长尾两侧也有羽毛。骨骼中可见牙齿和分开的手指，这些结构与现生鸟类的短尾、融合手骨不同。画中的暗色羽毛只是保守示意，不能用一根羽毛的研究确定整只动物的配色。伦敦标本保留大部分骨架以及翅和尾羽印痕。研究者能逐一比较骨骼和羽毛的位置。属内不同标本的种级归属有讨论，本档案不把所有标为 Archaeopteryx 的化石都当成本种的同一个体，也不指定它是所有现生鸟类的直接祖先。",
  "learning": learningProfile,
  "storySections": [
    {
      "key": "appearance",
      "label": "外形观察",
      "title": "从身体特征开始看",
      "body": "展开的飞羽沿翅膀排列，长尾两侧也有羽毛。骨骼中可见牙齿和分开的手指，这些结构与现生鸟类的短尾、融合手骨不同。画中的暗色羽毛只是保守示意，不能用一根羽毛的研究确定整只动物的配色。"
    },
    {
      "key": "movement",
      "label": "活动与环境",
      "title": "化石产地与古环境",
      "body": "本档案以索伦霍芬石灰岩中的伦敦标本为主要材料锚点。化石保存地点靠近当时的岛屿和潟湖，埋藏地不等于全部活动环境。翅羽说明它具有与空中运动有关的结构，具体起飞方式、飞行距离及树栖程度仍需比较研究。"
    },
    {
      "key": "feeding",
      "label": "食物与身体",
      "title": "牙齿与食物线索",
      "body": "小型带牙颌骨支持它取食动物性食物的解释。可能食物包括小型无脊椎动物或脊椎动物，但不能从牙齿外形确定每天的食谱，也不能把某种现代鸟的捕猎动作照搬给始祖鸟。"
    },
    {
      "key": "evidence",
      "label": "遗存与复原",
      "title": "用遗存检查复原",
      "body": "伦敦标本保留大部分骨架以及翅和尾羽印痕。研究者能逐一比较骨骼和羽毛的位置。属内不同标本的种级归属有讨论，本档案不把所有标为 Archaeopteryx 的化石都当成本种的同一个体，也不指定它是所有现生鸟类的直接祖先。"
    },
    {
      "key": "conservation",
      "label": "灭绝记录",
      "title": "时期与末次记录的区别",
      "body": "始祖鸟的代表记录来自晚侏罗世。本种已经灭绝，现生鸟类保留到今天并不表示始祖鸟本种还存在；化石年龄也不是精确灭绝日期。"
    },
    {
      "key": "discovery-naming",
      "label": "发现与命名",
      "title": "始祖鸟的发现与名称",
      "body": "Hermann von Meyer 于 1861 年提出 Archaeopteryx lithographica。名称与古老的翅、保存化石的石版印刷石灰岩有关。伦敦标本于 1862 年进入博物馆收藏，为本档案提供可追溯的骨架和羽毛材料。"
    }
  ],
  "keyFacts": [
    "展开的飞羽沿翅膀排列，长尾两侧也有羽毛。骨骼中可见牙齿和分开的手指，这些结构与现生鸟类的短尾、融合手骨不同。画中的暗色羽毛只是保守示意，不能用一根羽毛的研究确定整只动物的配色。",
    "伦敦标本保留大部分骨架以及翅和尾羽印痕。研究者能逐一比较骨骼和羽毛的位置。属内不同标本的种级归属有讨论，本档案不把所有标为 Archaeopteryx 的化石都当成本种的同一个体，也不指定它是所有现生鸟类的直接祖先。",
    "始祖鸟的代表记录来自晚侏罗世。本种已经灭绝，现生鸟类保留到今天并不表示始祖鸟本种还存在；化石年龄也不是精确灭绝日期。"
  ],
  "threats": [],
  "conservationActions": [
    "保存化石及其地层、产地和测年资料。",
    "区分原始化石、复制件与科学复原示意。"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "period",
      "label": "代表时期",
      "value": "晚侏罗世"
    },
    {
      "key": "status",
      "label": "记录状态",
      "value": "已灭绝"
    }
  ],
  "media": {
    "image": "./images/species/archaeopteryx-lithographica/01-cover.webp",
    "alt": "始祖鸟科学复原示意，AI 生成",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学复原示意",
    "gallery": [
      {
        "image": "./images/species/archaeopteryx-lithographica/02-observation.webp",
        "title": "全身侧面",
        "alt": "始祖鸟：全身侧面，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。展开的飞羽沿翅膀排列，长尾两侧也有羽毛。骨骼中可见牙齿和分开的手指，这些结构与现生鸟类的短尾、融合手骨不同。画中的暗色羽毛只是保守示意，不能用一根羽毛的研究确定整只动物的配色。毛皮颜色、软组织、姿态与布景含推测，不从生成图测量标本。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/archaeopteryx-lithographica/03-observation.webp",
        "title": "头部外形",
        "alt": "始祖鸟：头部外形，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。观察鼻吻、头部及外部附属结构；图中不展示精确内部牙齿或骨骼。毛皮颜色、软组织、姿态与布景含推测，不从生成图测量标本。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/archaeopteryx-lithographica/04-observation.webp",
        "title": "前侧全身",
        "alt": "始祖鸟：前侧全身，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。伦敦标本保留大部分骨架以及翅和尾羽印痕。研究者能逐一比较骨骼和羽毛的位置。属内不同标本的种级归属有讨论，本档案不把所有标为 Archaeopteryx 的化石都当成本种的同一个体，也不指定它是所有现生鸟类的直接祖先。毛皮颜色、软组织、姿态与布景含推测，不从生成图测量标本。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/archaeopteryx-lithographica/05-observation.webp",
        "title": "古环境示意",
        "alt": "始祖鸟：古环境示意，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。本档案以索伦霍芬石灰岩中的伦敦标本为主要材料锚点。化石保存地点靠近当时的岛屿和潟湖，埋藏地不等于全部活动环境。翅羽说明它具有与空中运动有关的结构，具体起飞方式、飞行距离及树栖程度仍需比较研究。毛皮颜色、软组织、姿态与布景含推测，不从生成图测量标本。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/archaeopteryx-lithographica/06-observation.webp",
        "title": "后侧与尾部",
        "alt": "始祖鸟：后侧与尾部，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。观察后肢、尾部与背线，姿态不表示已确认的固定行为。毛皮颜色、软组织、姿态与布景含推测，不从生成图测量标本。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      }
    ]
  },
  "sources": [
    {
      "title": "NHM · 伦敦始祖鸟标本与羽毛",
      "url": "https://www.nhm.ac.uk/our-science/services/collections/palaeontology/fossil-birds.html",
      "kind": "general",
      "accessedAt": "2026-10-22"
    },
    {
      "title": "NHM · PV OR 37001 馆藏记录",
      "url": "https://data.nhm.ac.uk/dataset/collection-specimens/resource/05ff2255-c38a-40c9-b657-4ccb55ab2feb/record/734808/1791363741884",
      "kind": "general",
      "accessedAt": "2026-10-22"
    },
    {
      "title": "得克萨斯大学 DigiMorph · 始祖鸟头骨与发现史",
      "url": "https://www2.geo.utexas.edu/specimens/Archaeopteryx_lithographica/",
      "kind": "general",
      "accessedAt": "2026-10-22"
    },
    {
      "title": "PBDB · 化石分类记录",
      "url": "https://paleobiodb.org/classic/checkTaxonInfo?taxon_no=55487",
      "kind": "conservation",
      "accessedAt": "2026-10-22"
    },
    {
      "title": "GBIF · 原始匹配，采用差异见研究记录",
      "url": "https://api.gbif.org/v1/species/match?name=Archaeopteryx%20lithographica",
      "kind": "taxonomy",
      "accessedAt": "2026-10-22"
    },
    ...learningSources
  ],
  "featured": true,
  "publishedAt": "2026-10-22",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
