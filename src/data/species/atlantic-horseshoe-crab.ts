import type { Species } from '../../types/species.ts';

import { learningProfile } from '../learning/atlantic-horseshoe-crab.js';

const profile = {
  "id": "atlantic-horseshoe-crab",
  "slug": "atlantic-horseshoe-crab",
  "names": {
    "zh": "美洲剑尾鲎",
    "en": "Atlantic Horseshoe Crab"
  },
  "scientificName": "Limulus polyphemus",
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
      "scientificName": "Merostomata",
      "zhName": "肢口纲"
    },
    "order": {
      "scientificName": "Xiphosurida",
      "zhName": "剑尾目"
    },
    "family": {
      "scientificName": "Limulidae",
      "zhName": "鲎科"
    },
    "genus": {
      "scientificName": "Limulus",
      "zhName": "美洲鲎属"
    }
  },
  "conservation": {
    "system": "IUCN Red List",
    "code": "VU",
    "assessedYear": 2016,
    "criteria": "A3bd",
    "label": {
      "zh": "易危",
      "en": "Vulnerable"
    },
    "trend": "decreasing",
    "assessor": "IUCN 于 2016-02-17 评估全球易危（VU），标准 A3bd，记录的全球种群趋势为下降。"
  },
  "distribution": {
    "realms": [
      "marine"
    ],
    "continents": [
      "北美洲"
    ],
    "regions": [
      "北美大西洋海岸与尤卡坦半岛沿海"
    ],
    "countries": [],
    "range": "分布从缅因湾沿美国大西洋海岸延至佛罗里达，并见于墨西哥湾部分海岸和尤卡坦半岛；分布并非沿岸连续。"
  },
  "habitats": [
    {
      "name": "近岸海底与产卵沙滩",
      "realm": "marine",
      "description": '利用北美大西洋和墨西哥湾部分近岸海域，繁殖需要沙滩，幼体在近岸潮间带生长。',
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "carnivore"
    ],
    "foods": [
      "海底小型无脊椎动物"
    ],
    "description": "成体捕食海底基质中的小型无脊椎动物；幼体也摄取来源于藻类和动物的有机颗粒。"
  },
  "tags": [
    "美洲剑尾鲎",
    "近岸海底与产卵沙滩"
  ],
  "summary": '美洲鲎沿北美大西洋和部分墨西哥湾海岸生活，繁殖时到沙滩埋卵，尾剑可帮助翻正身体。',
  "description": '美洲鲎分布于缅因湾至佛罗里达的大西洋海岸，以及墨西哥湾部分海岸和尤卡坦半岛，分布并非连续。前方大背甲拱起，后方有较小的甲片，尾剑从身体后端伸出，能帮助被海浪掀翻的鲎翻正。成体吃海底基质中的小型无脊椎动物，繁殖期雌体到沙滩把卵埋在沙里。幼体在近岸潮间带生活，通过蜕壳长大，刚孵化时尚无长尾剑。它与中华鲎是不同物种。',
  "learning": learningProfile,
  "storySections": [
    {
      key: 'observation-1',
      label: '生活与认识',
      title: '拱起的背甲',
      body: '前方大背甲呈圆拱形，后方还有较小的甲片。',
    },
    {
      key: 'observation-2',
      label: '生活与认识',
      title: '长长的尾剑',
      body: '尾剑能帮助被海浪掀翻的鲎翻正身体，观察时不要拖拽尾剑。',
    },
    {
      key: 'observation-3',
      label: '生活与认识',
      title: '潮水边的成体',
      body: '繁殖季成体来到沙滩，雌体把卵埋进沙里。',
    },
    {
      key: 'observation-4',
      label: '生活与认识',
      title: '沙里的小绿卵',
      body: '卵很小，常呈绿色，埋在沙里的卵需要免受踩踏。',
    },
    {
      key: 'observation-5',
      label: '生活与认识',
      title: '浅水里的幼体',
      body: '幼体在近岸潮间带生活，通过蜕壳长大；刚孵化的阶段尚无长尾剑。',
    },
    {
      key: 'conservation',
      label: '保护与共读',
      title: '留在原处观察',
      body: '保留产卵沙滩，减少踩踏，遇到活鲎时避免拖拽尾剑。IUCN 于 2016-02-17 评估全球易危（VU），标准 A3bd，记录的全球种群趋势为下降。各海区的种群情况有差异。',
    },
    {
      key: 'discovery-naming',
      label: '发现与命名',
      title: '名字描述背甲，它属于鲎类',
      body: '林奈在 1758 年发表了本种的科学描述，现用名为 Limulus polyphemus。英文通名 Atlantic Horseshoe Crab 中的 Horseshoe 对应马蹄状背甲，Atlantic 提示大西洋分布。它属于鲎类，尾剑帮助翻正身体；与东亚的中华鲎相比，需要分别了解分布和保护状况。',
    },
  ],
  "keyFacts": [
    '前方大背甲呈圆拱形，后方还有较小的甲片。',
    '尾剑能帮助被海浪掀翻的鲎翻正身体，观察时不要拖拽尾剑。',
    '繁殖季成体来到沙滩，雌体把卵埋进沙里。',
    '卵很小，常呈绿色，埋在沙里的卵需要免受踩踏。',
    '幼体在近岸潮间带生活，通过蜕壳长大；刚孵化的阶段尚无长尾剑。',
  ],
  "threats": [
    "捕捞和海岸栖息地变化。"
  ],
  "conservationActions": [
    "保留产卵沙滩，减少踩踏；遇到活鲎时远看，不拖拽尾剑。"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "habitat",
      "label": "栖息环境",
      "value": "近岸海底与产卵沙滩"
    },
    {
      "key": "observation",
      "label": "观察提示",
      "value": "拱起的背甲"
    },
    {
      "key": "status",
      "label": "全球保护等级",
      "value": "易危",
      "note": "IUCN 2016-02-17 全球评估，标准 A3bd，记录的全球种群趋势为下降。"
    }
  ],
  "media": {
    "image": "./images/species/atlantic-horseshoe-crab/01-cover.webp",
    "alt": "美洲剑尾鲎及其栖息环境，AI 生成科学情景重建",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学情景重建",
    "gallery": [
      {
        "image": "./images/species/atlantic-horseshoe-crab/02-observation.webp",
        "title": "拱起的背甲",
        "alt": "美洲剑尾鲎：拱起的背甲",
        "caption": "AI 生成科学情景重建。放大展示，非实测比例。前方大背甲呈圆拱形，后方还有较小的甲片。低角度图方便比较两部分轮廓。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/atlantic-horseshoe-crab/03-observation.webp",
        "title": "长长的尾剑",
        "alt": "美洲剑尾鲎：长长的尾剑",
        "caption": 'AI 生成科学情景重建。放大展示，非实测比例。尾剑从身体后端延伸出去，可帮助被海浪掀翻的鲎翻正。沿着图中尾剑看到末端，野外不抓尾剑。 ',
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/atlantic-horseshoe-crab/04-observation.webp",
        "title": "潮水边的成体",
        "alt": "美洲剑尾鲎：潮水边的成体",
        "caption": 'AI 生成科学情景重建。放大展示，非实测比例。繁殖季节成体来到沙滩，雌体把卵埋进沙里。图中展示潮水边的个体，不能仅凭相邻位置判断性别或正在产卵。 ',
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/atlantic-horseshoe-crab/05-observation.webp",
        "title": "沙里的小绿卵",
        "alt": "美洲剑尾鲎：沙里的小绿卵",
        "caption": 'AI 生成科学情景重建。放大展示，非实测比例。卵很小，常呈绿色。放大重建帮助观察形状，不表示沙滩表面总能看到卵，也不建议挖沙寻找。 ',
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/atlantic-horseshoe-crab/06-observation.webp",
        "title": "浅水里的幼体",
        "alt": "美洲剑尾鲎：浅水里的幼体",
        "caption": 'AI 生成科学情景重建。放大展示，非实测比例。幼体在近岸潮间带生活并通过蜕壳长大。图中幼体已长出尾剑，不与刚孵化、尚无长尾剑的阶段混淆。 ',
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      }
    ]
  },
  "sources": [
    {"title": "SeaLifeBase：IUCN 评估日期与标准转录", "url": "https://www.sealifebase.ca/summary/26", "kind": "conservation", "accessedAt": "2026-10-08"},
    {
      "title": "IUCN Red List — 美洲鲎全球物种评估",
      "url": "https://doi.org/10.2305/IUCN.UK.2016-1.RLTS.T11987A80159830.en",
      "kind": "conservation",
      "accessedAt": "2026-12-03"
    },
    {
      "title": "美国鱼类及野生动物管理局：形态、范围与生活史",
      "url": "https://www.fws.gov/species/atlantic-horseshoe-crab-limulus-polyphemus",
      "kind": "general",
      "accessedAt": "2026-10-08"
    },
    {
      "title": "IUCN SSC 鲎类专家组：全球保护等级",
      "url": "https://iucn.org/our-union/commissions/group/iucn-ssc-horseshoe-crab-specialist-group",
      "kind": "conservation",
      "accessedAt": "2026-12-03"
    },
    {
      title: 'GBIF：Limulus polyphemus 的描述作者与年份',
      url: 'https://www.gbif.org/species/1010610',
      kind: 'taxonomy',
      accessedAt: '2026-10-11',
    },
  ],
  "featured": true,
  "publishedAt": "2026-10-08",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
