import type { Species } from '../../types/species.ts';
import { learningProfile } from '../learning/great-auk.js';

const profile = {
  "id": "great-auk",
  "slug": "great-auk",
  "names": {
    "zh": "大海雀",
    "en": "Great Auk"
  },
  "scientificName": "Pinguinus impennis",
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
      "scientificName": "Charadriiformes",
      "zhName": "鸻形目"
    },
    "family": {
      "scientificName": "Alcidae",
      "zhName": "海雀科"
    },
    "genus": {
      "scientificName": "Pinguinus",
      "zhName": "大海雀属"
    }
  },
  "conservation": {
    "system": "IUCN Red List",
    "code": "EX",
    "assessedYear": 2016,
    "label": {
      "zh": "已灭绝",
      "en": "Extinct"
    },
    "trend": "unknown",
    "assessor": "BirdLife International；本字段采用 2016 年历史 IUCN 全球评估（EX），不声称代表最新评估版本；灭绝事件与末次记录见正文。"
  },
  "distribution": {
    "realms": [
      "marine",
      "terrestrial"
    ],
    "continents": [],
    "regions": [
      "北大西洋（历史分布）"
    ],
    "countries": [],
    "range": "历史上生活在北大西洋海域，在加拿大、格陵兰、冰岛及欧洲北部附近的离岸岩岛繁殖。海上活动范围与繁殖岛范围有所不同；图中海岸为环境示意。"
  },
  "habitats": [
    {
      "name": "海洋与岩石繁殖岛",
      "realm": "marine",
      "description": "历史上生活在北大西洋海域，在加拿大、格陵兰、冰岛及欧洲北部附近的离岸岩岛繁殖。海上活动范围与繁殖岛范围有所不同；图中海岸为环境示意。",
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "piscivore"
    ],
    "foods": [
      "鱼类"
    ],
    "description": "大海雀在海中潜水捕食鱼类。记录也提及其他海洋动物；由于缺乏系统的活体研究，本档案不填精确潜水深度、速度或完整食谱比例。"
  },
  "tags": [
    "大海雀",
    "已灭绝",
    "海洋与岩石繁殖岛"
  ],
  "summary": "大海雀用短翅潜水，在北大西洋的岩岛繁殖。它外形像企鹅，在分类上属于海雀科。",
  "description": "大海雀背部黑、腹部白，喙粗大并有沟纹，翅膀短小。繁殖羽的眼前白斑很醒目；图集采用这种羽色，季节不同，头部羽色也会变化。馆藏皮张、骨骼、鸟蛋与历史记录提供了外形和繁殖线索。图集的外观模型只示意复原方式，不对应某件真实馆藏，也不能据此量尺寸。",
  "learning": learningProfile,
  "storySections": [
    {
      "key": "appearance",
      "label": "外形观察",
      "title": "先看身体的线索",
      "body": "大海雀背部黑、腹部白，喙粗大并有沟纹，翅膀短小。繁殖羽的眼前白斑很醒目；图集采用这种羽色，季节不同，头部羽色也会变化。"
    },
    {
      "key": "movement",
      "label": "活动与环境",
      "title": "从记录认识生活",
      "body": "大海雀不能飞，借助短翅在水中游动，繁殖时登上岩岛。它属于鸻形目海雀科，与企鹅分属不同的目，外形相似不能直接说明分类归属相同。"
    },
    {
      "key": "feeding",
      "label": "食物与身体",
      "title": "历史食物线索",
      "body": "大海雀在海中潜水捕食鱼类。记录也提及其他海洋动物；由于缺乏系统的活体研究，本档案不填精确潜水深度、速度或完整食谱比例。"
    },
    {
      "key": "evidence",
      "label": "标本与复原",
      "title": "证据能告诉我们什么",
      "body": "馆藏皮张、骨骼、鸟蛋与历史记录提供了外形和繁殖线索。图集的外观模型只示意复原方式，不对应某件真实馆藏，也不能据此量尺寸。"
    },
    {
      "key": "conservation",
      "label": "保护与共读",
      "title": "对照图画与资料",
      "body": "这是一种已灭绝动物。本档案将其列为 19 世纪灭绝，分别说明这些记录，保留末次记录与确切灭绝时间的区别。共读时可以先找外形特征，再问图画依据什么资料；参观博物馆时，区分原始标本、模型和复原画。"
    },
    {
      "key": "discovery-naming",
      "label": "发现与命名",
      "title": "大海雀的名称与历史",
      "body": "林奈在 1758 年以 Alca impennis 命名大海雀，现用组合为 Pinguinus impennis。最后已知繁殖对在冰岛于 1844 年遭捕杀；自然历史博物馆还记载了 1852 年目击。本档案将其列为 19 世纪灭绝，分别说明这些记录，保留末次记录与确切灭绝时间的区别。"
    }
  ],
  "keyFacts": [
    "大海雀背部黑、腹部白，喙粗大并有沟纹，翅膀短小。繁殖羽的眼前白斑很醒目；图集采用这种羽色，季节不同，头部羽色也会变化。",
    "林奈在 1758 年以 Alca impennis 命名大海雀，现用组合为 Pinguinus impennis。最后已知繁殖对在冰岛于 1844 年遭捕杀；自然历史博物馆还记载了 1852 年目击。本档案将其列为 19 世纪灭绝，分别说明这些记录，保留末次记录与确切灭绝时间的区别。",
    "采用繁殖羽；骨骼示意不能代替馆藏标本研究，环境不代表某个确切繁殖地点。"
  ],
  "threats": [
    "为肉、羽毛与油脂进行的捕猎",
    "收藏成鸟、鸟蛋对残余种群的压力"
  ],
  "conservationActions": [
    "保护现生物种的栖息环境，避免捕猎与买卖野生动物。",
    "通过博物馆和原始研究认识灭绝动物，区分已知证据与复原推测。"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "extinction",
      "label": "历史记录",
      "value": "19 世纪灭绝"
    },
    {
      "key": "evidence",
      "label": "观察重点",
      "value": "外形与复原证据"
    }
  ],
  "media": {
    "image": "./images/species/great-auk/01-cover.webp",
    "alt": "大海雀科学复原示意，AI 生成",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学复原示意",
    "gallery": [
      {
        "image": "./images/species/great-auk/02-observation.webp",
        "title": "外形与比例",
        "alt": "大海雀：外形与比例，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。采用繁殖羽；骨骼示意不能代替馆藏标本研究，环境不代表某个确切繁殖地点。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/great-auk/03-observation.webp",
        "title": "关键外部特征",
        "alt": "大海雀：关键外部特征，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。可见外部细节用于辨认，不能从图中测量。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/great-auk/04-observation.webp",
        "title": "外观模型示意",
        "alt": "大海雀：外观模型示意，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。画面展示外观复原模型，非真实馆藏标本照片，不对应某件馆藏或展览。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/great-auk/05-observation.webp",
        "title": "历史生活环境",
        "alt": "大海雀：历史生活环境，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。描绘灭绝前的代表性环境，非当前活体观察或确切地点记录。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/great-auk/06-observation.webp",
        "title": "两个观察方向",
        "alt": "大海雀：两个观察方向，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。同种动物的两个观察方向，非雌雄比较，也不表示两个个体真实共处。",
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
      "url": "https://www.gbif.org/species/5229273",
      "kind": "taxonomy",
      "accessedAt": "2026-10-19"
    },
    {
      "title": "物种研究与历史记录",
      "url": "https://www.nhm.ac.uk/discover/worlds-collide-great-auk.html",
      "kind": "general",
      "accessedAt": "2026-10-19"
    },
    {
      "title": "研究与馆藏补充资料",
      "url": "https://animaldiversity.org/accounts/Pinguinus_impennis/",
      "kind": "ecology",
      "accessedAt": "2026-10-19"
    },
    {
      "title": "IUCN：已灭绝记录（历史评估）",
      "url": "https://doi.org/10.2305/IUCN.UK.2016-3.RLTS.T22694856A93472944.en",
      "kind": "conservation",
      "accessedAt": "2026-10-19"
    }
  ],
  "featured": true,
  "publishedAt": "2026-10-19",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
