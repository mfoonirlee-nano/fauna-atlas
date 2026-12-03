import type { Species } from '../../types/species.ts';

import { learningProfile } from '../learning/regal-jumping-spider.js';

const profile = {
  "id": "regal-jumping-spider",
  "slug": "regal-jumping-spider",
  "names": {
    "zh": "跳蛛",
    "en": "Regal Jumping Spider"
  },
  "scientificName": "Phidippus regius",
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
      "scientificName": "Arachnida",
      "zhName": "蛛形纲"
    },
    "order": {
      "scientificName": "Araneae",
      "zhName": "蜘蛛目"
    },
    "family": {
      "scientificName": "Salticidae",
      "zhName": "跳蛛科"
    },
    "genus": {
      "scientificName": "Phidippus",
      "zhName": "菲跳蛛属"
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
    "assessor": "本次未核实全球物种级 IUCN 评估，沿用项目 NE 占位口径；不表示没有保护风险。"
  },
  "distribution": {
    "realms": [
      "terrestrial"
    ],
    "continents": [
      "北美洲"
    ],
    "regions": [
      "美国东南部与加勒比岛屿"
    ],
    "countries": [],
    "range": "分布于美国东南部、大安的列斯群岛和巴哈马；佛罗里达半岛常见。成体常在灌木、棕榈和树干表面活动。"
  },
  "habitats": [
    {
      "name": "草地与开阔林地",
      "realm": "terrestrial",
      "description": '常在灌木、棕榈和树干表面活动，利用叶片或其他遮蔽位置建造丝巢。',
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
      "其他小型节肢动物"
    ],
    "description": "依靠视觉寻找并跳向猎物，取食昆虫等节肢动物。"
  },
  "tags": [
    "跳蛛",
    "草地与开阔林地"
  ],
  "summary": '这种跳蛛 Phidippus regius 用朝前的大眼睛寻找昆虫等猎物，再跳过去捕捉。它常在美国东南部和加勒比岛屿的灌木、棕榈及树干表面活动。',
  "description": 'Phidippus regius 属于跳蛛科，头胸部与腹部之间有细腰，八足连接在头胸部。朝前中央的一对大眼帮助观察猎物，眼下螯肢可呈绿色。成体雄蛛常有黑白斑纹，雌蛛可呈橙褐、灰或其他色型。它会留下安全丝，也用丝建造休息、蜕皮和产卵的巢。',
  "learning": learningProfile,
  "storySections": [
    {
      key: 'observation-1',
      label: '视觉',
      title: '朝前的大眼睛',
      body: '前方中央的一对眼睛比旁边的眼睛大，帮助它观察猎物和周围环境。眼下的螯肢可呈绿色，头前短触肢与螯肢承担不同作用。',
    },
    {
      key: 'observation-2',
      label: '跳跃',
      title: '安全丝连着起跳位置',
      body: '跳蛛移动和跳跃时可以在身后留下安全丝，失足时丝线能起保护作用。捕猎依靠主动接近和跳跃，连续动作才能显示起跳与落点。',
    },
    {
      key: 'observation-3',
      label: '身体',
      title: '足连接在头胸部',
      body: '头胸部与腹部之间有细腰，足连接在头胸部。雄蛛腹部常有白色斑纹，形态相似的近缘种仍需结合其他特征鉴定。',
    },
    {
      key: 'observation-4',
      label: '丝巢',
      title: '用丝建造休息处',
      body: '它会用丝建造休息、蜕皮或产卵的巢，叶片之间的缝隙可以提供遮蔽。观察时应保留丝巢，避免拆开寻找个体。',
    },
    {
      key: 'observation-5',
      label: '体色',
      title: '雌蛛存在多种色型',
      body: '雌蛛可呈橙褐、灰、褐或其他色型。体色与性别的关系需要结合成熟程度和形态判断，橙色不能代表所有雌蛛。',
    },
    {
      key: 'conservation',
      label: '保护',
      title: '保留丝巢与活动环境',
      body: '本种尚无已核实的 IUCN 全球评估。栖息地改变和不当用药可能影响地方节肢动物，具体种群趋势仍需调查。用照片记录自然行为，比抓握或刺激跳跃更适合观察。',
    },
    {
      key: 'discovery-naming',
      label: '发现与命名',
      title: '1846 年正式命名的跳蛛',
      body: 'C. L. Koch 在 1846 年正式命名 Phidippus regius，英语常用名为 regal jumping spider。日常“跳蛛”包含许多物种，这一名称只对应其中一种。视觉捕猎、安全丝和雌蛛多变的色型都是认识它的线索，近缘种鉴定仍需更细的形态比较。',
    },
  ],
  "keyFacts": [
    'Phidippus regius 属于跳蛛科，用朝前的大眼睛寻找猎物。',
    "依靠视觉寻找并跳向猎物，取食昆虫等节肢动物。"
  ],
  "threats": [
    "栖息地改变和不当用药可能影响当地节肢动物；未据此推断本种全球趋势。"
  ],
  "conservationActions": [
    "用照片或自然观察认识跳蛛，不抓握、刺激它跳跃。"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "habitat",
      "label": "栖息环境",
      "value": "草地与开阔林地"
    },
    {
      "key": "observation",
      "label": "观察提示",
      "value": "朝前的大眼睛"
    },
    {
      "key": "status",
      "label": "全球保护等级",
      "value": "未评估",
      "note": '尚无已核实的物种级 IUCN 全球评估，种群趋势未知。'
    }
  ],
  "media": {
    "image": "./images/species/regal-jumping-spider/01-cover.webp",
    "alt": "跳蛛及其栖息环境，AI 生成科学情景重建",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学情景重建",
    "gallery": [
      {
        "image": "./images/species/regal-jumping-spider/02-observation.webp",
        "title": "朝前的大眼睛",
        "alt": "跳蛛：朝前的大眼睛",
        "caption": "AI 生成科学情景重建。放大展示，非实测比例。前方中央的一对眼睛比旁边的眼睛大，帮助跳蛛观察猎物。近图中的绿色螯肢位于眼睛下方。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/regal-jumping-spider/03-observation.webp",
        "title": "跳跃时带着丝线",
        "alt": "跳蛛：跳跃时带着丝线",
        "caption": "AI 生成科学情景重建。放大展示，非实测比例。跳蛛移动时可在身后留下安全丝，跳跃失足时丝线能起保护作用。这张图展示起跳前的姿态。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/regal-jumping-spider/04-observation.webp",
        "title": "从上方看身体",
        "alt": "跳蛛：从上方看身体",
        "caption": "AI 生成科学情景重建。放大展示，非实测比例。头胸部与腹部之间有细腰，足连在头胸部。雄蛛腹部有白色斑纹；图中纹样为重建，不能据此鉴定近似种。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/regal-jumping-spider/05-observation.webp",
        "title": "丝做的休息处",
        "alt": "跳蛛：丝做的休息处",
        "caption": "AI 生成科学情景重建。放大展示，非实测比例。跳蛛会用丝建造休息、蜕皮或产卵的巢。找到叶片间的开口，从外面观察，不拆开丝巢。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/regal-jumping-spider/06-observation.webp",
        "title": "雌蛛也有多种颜色",
        "alt": "跳蛛：雌蛛也有多种颜色",
        "caption": "AI 生成科学情景重建。放大展示，非实测比例。本图表现橙褐色成年雌蛛。雌蛛也可能呈灰、褐或其他色型，不能把橙色当作所有雌蛛的固定颜色。",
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
      "title": "UF/IFAS：形态、分布与生活史",
      "url": "https://ask.ifas.ufl.edu/publication/IN309",
      "kind": "general",
      "accessedAt": "2026-10-09"
    },
    {
      title: 'GBIF: Phidippus regius C.L.Koch, 1846 nomenclatural record',
      url: 'https://www.gbif.org/species/5173161',
      kind: 'taxonomy',
      accessedAt: '2026-10-11',
    },
  ],
  "featured": true,
  "publishedAt": "2026-10-09",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
