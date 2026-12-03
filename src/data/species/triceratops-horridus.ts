import type { Species } from '../../types/species.ts';
import { learningProfile, learningSources } from '../learning/triceratops-horridus.js';

const profile = {
  "id": "triceratops-horridus",
  "slug": "triceratops-horridus",
  "names": {
    "zh": "三角龙",
    "en": "Triceratops horridus"
  },
  "scientificName": "Triceratops horridus",
  "taxonomy": {
    "kingdom": {
      "scientificName": "Animalia",
      "zhName": "动物界"
    },
    "phylum": {
      "scientificName": "Chordata",
      "zhName": "脊索动物门"
    },
    "family": {
      "scientificName": "Ceratopsidae",
      "zhName": "角龙科"
    },
    "genus": {
      "scientificName": "Triceratops",
      "zhName": "三角龙属"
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
    "assessor": "依据所引博物馆资料与化石记录；未采用独立 IUCN 评估。"
  },
  "distribution": {
    "realms": [
      "terrestrial"
    ],
    "continents": [
      "北美洲"
    ],
    "regions": [
      "北美洲西部，今美国部分地区（古地理范围）"
    ],
    "countries": [],
    "range": "晚白垩世曾分布于北美洲西部，今美国部分地区；此处以今天的地名说明化石产区，现无活体。"
  },
  "habitats": [
    {
      "name": "植被丰富的平原与林地",
      "realm": "terrestrial",
      "description": "研究者根据化石和沉积环境复原晚白垩世的植被丰富的平原与林地。图中的具体植被、季节与天气含推测。",
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "herbivore"
    ],
    "foods": [
      "低矮植物"
    ],
    "description": "喙可剪取植物，颌后部密集的牙齿形成切割面。颈盾和角的展示、防御等用途仍须区分证据与推测。"
  },
  "tags": [
    "三角龙",
    "已灭绝",
    "非鸟恐龙"
  ],
  "summary": "三角龙头后有宽大的骨质颈盾，两根长眉角伸向前方，鼻子上还有一根较短的角。它用四肢支撑厚重身体，嘴前端呈喙状。",
  "description": "三角龙头后有宽大的骨质颈盾，两根长眉角伸向前方，鼻子上还有一根较短的角。它用四肢支撑厚重身体，嘴前端呈喙状。数一数两根眉角和一根鼻角，再观察颈盾轮廓。角外原有角质覆盖，骨芯不能代表角的完整外形；本种的鼻角较低。研究者用头骨、角芯、牙齿和皮肤印痕认识三角龙。不同头骨的大小和形状会随个体与生长阶段变化，不能看到一点差别就另立物种。",
  "learning": learningProfile,
  "storySections": [
    {
      "key": "appearance",
      "label": "外形观察",
      "title": "看看身体比例",
      "body": "三角龙头后有宽大的骨质颈盾，两根长眉角伸向前方，鼻子上还有一根较短的角。它用四肢支撑厚重身体，嘴前端呈喙状。数一数两根眉角和一根鼻角，再观察颈盾轮廓。角外原有角质覆盖，骨芯不能代表角的完整外形；本种的鼻角较低。"
    },
    {
      "key": "movement",
      "label": "活动与环境",
      "title": "历史环境中的活动",
      "body": "研究者根据化石和沉积环境复原晚白垩世的植被丰富的平原与林地。图中的具体植被、季节与天气含推测。"
    },
    {
      "key": "feeding",
      "label": "食物与身体",
      "title": "从身体与记录了解食物",
      "body": "喙可剪取植物，颌后部密集的牙齿形成切割面。颈盾和角的展示、防御等用途仍须区分证据与推测。"
    },
    {
      "key": "evidence",
      "label": "遗存与复原",
      "title": "研究者依据什么复原",
      "body": "研究者用头骨、角芯、牙齿和皮肤印痕认识三角龙。不同头骨的大小和形状会随个体与生长阶段变化，不能看到一点差别就另立物种。"
    },
    {
      "key": "conservation",
      "label": "灭绝记录",
      "title": "化石时期与灭绝记录",
      "body": "三角龙生活在晚白垩世。这里采用已灭绝物种的化石依据，不把某块骨骼出土的地层年龄写成精确灭绝日期。"
    },
    {
      "key": "discovery-naming",
      "label": "发现与命名",
      "title": "三角龙的名称与研究",
      "body": "Othniel Charles Marsh 于 1889 年命名本种。属名含三角面孔之意；本档案记录 Triceratops horridus，不将 Triceratops prorsus 的特征与名称混作同一个物种。"
    }
  ],
  "keyFacts": [
    "数一数两根眉角和一根鼻角，再观察颈盾轮廓。角外原有角质覆盖，骨芯不能代表角的完整外形；本种的鼻角较低。",
    "研究者用头骨、角芯、牙齿和皮肤印痕认识三角龙。不同头骨的大小和形状会随个体与生长阶段变化，不能看到一点差别就另立物种。",
    "三角龙生活在晚白垩世。这里采用已灭绝物种的化石依据，不把某块骨骼出土的地层年龄写成精确灭绝日期。"
  ],
  "threats": [],
  "conservationActions": [
    "保存化石及其地层、产地信息。",
    "区分原始化石、复制件与科学复原示意。"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "period",
      "label": "代表时期",
      "value": "晚白垩世"
    },
    {
      "key": "status",
      "label": "记录状态",
      "value": "已灭绝"
    }
  ],
  "media": {
    "image": "./images/species/triceratops-horridus/01-cover.webp",
    "alt": "三角龙科学复原示意，AI 生成",
    "focalPoint": {
      "x": 0.72,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学复原示意",
    "gallery": [
      {
        "image": "./images/species/triceratops-horridus/02-observation.webp",
        "title": "外形与比例",
        "alt": "三角龙：外形与比例，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。数一数两根眉角和一根鼻角，再观察颈盾轮廓。角外原有角质覆盖，骨芯不能代表角的完整外形；本种的鼻角较低。 姿势、颜色和软组织含推测，不从生成图测量。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/triceratops-horridus/03-observation.webp",
        "title": "头部与颌部",
        "alt": "三角龙：头部与颌部，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。头部外形与颌部供观察，颜色、软组织和姿态含推测。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/triceratops-horridus/04-observation.webp",
        "title": "外观模型示意",
        "alt": "三角龙：外观模型示意，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。构想的涂装外观模型，不对应真实馆藏、化石或骨架。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/triceratops-horridus/05-observation.webp",
        "title": "古环境示意",
        "alt": "三角龙：古环境示意，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。依据代表时期安排的环境，植物与活动姿态为示意，不对应真实观察。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/triceratops-horridus/06-observation.webp",
        "title": "两个观察方向",
        "alt": "三角龙：两个观察方向，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。同种成年动物的两个观察方向，不表示雌雄差别或共处事件。",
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
      "title": "Natural History Museum：triceratops",
      "url": "https://www.nhm.ac.uk/discover/dino-directory/triceratops.html",
      "kind": "general",
      "accessedAt": "2026-10-20"
    },
    {
      "title": "PBDB：Triceratops horridus",
      "url": "https://paleobiodb.org/classic/checkTaxonInfo?taxon_no=63766",
      "kind": "conservation",
      "accessedAt": "2026-10-20"
    },
    {
      "title": "GBIF taxonomy match：Triceratops horridus",
      "url": "https://api.gbif.org/v1/species/match?name=Triceratops%20horridus",
      "kind": "taxonomy",
      "accessedAt": "2026-10-20"
    },
    {
      "title": "研究与馆藏说明 1",
      "url": "https://www.si.edu/object/nmnhpaleobiology_3572783",
      "kind": "general",
      "accessedAt": "2026-10-20"
    },
    ...learningSources
  ],
  "featured": true,
  "publishedAt": "2026-10-20",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
