import type { Species } from '../../types/species.ts';
import { learningProfile } from '../learning/bluebuck.js';

const profile = {
  "id": "bluebuck",
  "slug": "bluebuck",
  "names": {
    "zh": "蓝马羚",
    "en": "Bluebuck"
  },
  "scientificName": "Hippotragus leucophaeus",
  "learning": learningProfile,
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
      "scientificName": "Mammalia",
      "zhName": "哺乳纲"
    },
    "order": {
      "scientificName": "Artiodactyla",
      "zhName": "偶蹄目"
    },
    "family": {
      "scientificName": "Bovidae",
      "zhName": "牛科"
    },
    "genus": {
      "scientificName": "Hippotragus",
      "zhName": "马羚属"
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
    "assessor": "依据所引博物馆、政府或原始研究确认已灭绝。本档案未采用独立 IUCN 评估，不填写评估年份。"
  },
  "distribution": {
    "realms": [
      "terrestrial"
    ],
    "continents": [],
    "regions": [
      "南非南部开普地区（历史分布）"
    ],
    "countries": [],
    "range": "近代蓝马羚局限于南非南部开普地区的草地。更早化石提示它曾占据更广区域；研究者区分化石范围和欧洲殖民时期的残存分布。"
  },
  "habitats": [
    {
      "name": "南非沿海开阔草地",
      "realm": "terrestrial",
      "description": "化石与环境研究支持蓝马羚利用开阔草地。研究者讨论过季节性迁移，但完整路线与每个种群的活动仍难确定，图集只画静止观察姿态。",
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "herbivore"
    ],
    "foods": [
      "草本植物"
    ],
    "description": "化石和分类比较支持蓝马羚以草为主。它用嘴唇和牙齿处理植物；我们没有活体连续观察，不能列出每天摄入多少草或偏爱某种草的精确数据。"
  },
  "tags": [
    "蓝马羚",
    "已灭绝",
    "南非沿海开阔草地"
  ],
  "summary": "蓝马羚有向后弯曲的环纹角，身体呈灰色调。研究者用古 DNA 重新核验稀少馆藏，发现有些旧标签认错了动物。",
  "description": "蓝马羚的角向后弯，角面有一道道环纹。资料描述它的毛色带蓝灰调，腹侧偏浅，眼前有浅色斑。蓝灰不等于鲜蓝色；保存、光照与绘画都会改变我们看到的颜色。皮张、角和少量骨骼帮助复原蓝马羚。2023 年论文指出历史画作可能出自记忆，且部分旧馆藏曾混淆物种，因此不能只凭一张旧画确定全部外形。",
  "storySections": [
    {
      "key": "appearance",
      "label": "外形观察",
      "title": "认一认身体特征",
      "body": "蓝马羚的角向后弯，角面有一道道环纹。资料描述它的毛色带蓝灰调，腹侧偏浅，眼前有浅色斑。蓝灰不等于鲜蓝色；保存、光照与绘画都会改变我们看到的颜色。"
    },
    {
      "key": "movement",
      "label": "活动与环境",
      "title": "在什么环境里生活",
      "body": "化石与环境研究支持蓝马羚利用开阔草地。研究者讨论过季节性迁移，但完整路线与每个种群的活动仍难确定，图集只画静止观察姿态。"
    },
    {
      "key": "feeding",
      "label": "食物与身体",
      "title": "从资料寻找食物线索",
      "body": "化石和分类比较支持蓝马羚以草为主。它用嘴唇和牙齿处理植物；我们没有活体连续观察，不能列出每天摄入多少草或偏爱某种草的精确数据。"
    },
    {
      "key": "evidence",
      "label": "标本与复原",
      "title": "依据什么画出来",
      "body": "皮张、角和少量骨骼帮助复原蓝马羚。2023 年论文指出历史画作可能出自记忆，且部分旧馆藏曾混淆物种，因此不能只凭一张旧画确定全部外形。"
    },
    {
      "key": "conservation",
      "label": "灭绝记录",
      "title": "区分记录中的时间",
      "body": "研究者一般采用约 1799 至 1800 年作为蓝马羚灭绝时期。2023 年的古 DNA 研究确认一对伦敦馆藏角属于本种，并将其他候选归入马羚；这是重新鉴定标本，没有发现活体。"
    },
    {
      "key": "discovery-naming",
      "label": "发现与命名",
      "title": "蓝马羚的名称与研究",
      "body": "Pallas 于 1766 年以 Antilope leucophaea 描述蓝马羚，当前采用 Hippotragus leucophaeus。它与现生马羚、黑马羚同属，但 DNA 研究支持蓝马羚为独立物种。研究者一般采用约 1799 至 1800 年作为蓝马羚灭绝时期。2023 年的古 DNA 研究确认一对伦敦馆藏角属于本种，并将其他候选归入马羚；这是重新鉴定标本，没有发现活体。"
    }
  ],
  "keyFacts": [
    "蓝马羚的角向后弯，角面有一道道环纹。资料描述它的毛色带蓝灰调，腹侧偏浅，眼前有浅色斑。蓝灰不等于鲜蓝色；保存、光照与绘画都会改变我们看到的颜色。",
    "研究者一般采用约 1799 至 1800 年作为蓝马羚灭绝时期。2023 年的古 DNA 研究确认一对伦敦馆藏角属于本种，并将其他候选归入马羚；这是重新鉴定标本，没有发现活体。",
    "毛色采用保守灰褐调，精确色调未知；不把生成的外观模型冒充 DNA 已验证馆藏，也不从图中测量角长。"
  ],
  "threats": [
    "人类过度捕猎",
    "栖息环境变化与家畜压力可能叠加"
  ],
  "conservationActions": [
    "保护现生野生动物及其栖息环境，避免购买野生动物制品。",
    "查阅博物馆与原始研究，区分历史实物、模型和复原画。"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "extinction",
      "label": "历史记录",
      "value": "灭绝时期：约 1799–1800 年"
    },
    {
      "key": "evidence",
      "label": "观察重点",
      "value": "外形与复原证据"
    }
  ],
  "media": {
    "image": "./images/species/bluebuck/01-cover.webp",
    "alt": "蓝马羚科学复原示意，AI 生成",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学复原示意",
    "gallery": [
      {
        "image": "./images/species/bluebuck/02-observation.webp",
        "title": "外形与比例",
        "alt": "蓝马羚：外形与比例，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。毛色采用保守灰褐调，精确色调未知；不把生成的外观模型冒充 DNA 已验证馆藏，也不从图中测量角长。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/bluebuck/03-observation.webp",
        "title": "关键外部特征",
        "alt": "蓝马羚：关键外部特征，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。特征局部图用于辨认外形，不能从图中测量。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/bluebuck/04-observation.webp",
        "title": "外观模型示意",
        "alt": "蓝马羚：外观模型示意，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。画面为构想的外观模型，不对应真实馆藏、标本或展览。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/bluebuck/05-observation.webp",
        "title": "历史生活环境",
        "alt": "蓝马羚：历史生活环境，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。仅示意灭绝前的代表环境，不对应某次真实观察。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/bluebuck/06-observation.webp",
        "title": "两个观察方向",
        "alt": "蓝马羚：两个观察方向，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。同种成年动物的两个方向，非雌雄或自然共处场景。",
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
      "title": "GBIF：接受学名与分类路径",
      "url": "https://www.gbif.org/species/2441032",
      "kind": "taxonomy",
      "accessedAt": "2026-10-19"
    },
    {
      "title": "蓝马羚古 DNA 馆藏鉴定原始研究",
      "url": "https://link.springer.com/article/10.1007/s42991-023-00373-4",
      "kind": "conservation",
      "accessedAt": "2026-10-19"
    },
    {
      "title": "NHM：外形与馆藏复核",
      "url": "https://www.nhm.ac.uk/discover/news/2023/september/horns-in-museum-collection-from-extinct-bluebuck-antelope.html",
      "kind": "general",
      "accessedAt": "2026-10-19"
    }
  ],
  "featured": true,
  "publishedAt": "2026-10-19",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
