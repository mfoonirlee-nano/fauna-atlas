import type { Species } from '../../types/species.ts';
import { learningProfile } from '../learning/dunkleosteus-terrelli.js';

const profile = {
  "id": "dunkleosteus-terrelli",
  "slug": "dunkleosteus-terrelli",
  "names": {
    "zh": "泰瑞尔邓氏鱼",
    "en": "Dunkleosteus"
  },
  "scientificName": "Dunkleosteus terrelli",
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
    "family": {
      "scientificName": "Dunkleosteidae",
      "zhName": "邓氏鱼科"
    },
    "genus": {
      "scientificName": "Dunkleosteus",
      "zhName": "邓氏鱼属"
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
      "marine"
    ],
    "continents": [
      "北美洲"
    ],
    "regions": [
      "美国俄亥俄州克利夫兰页岩（代表化石产区）"
    ],
    "countries": [],
    "range": "泰瑞尔邓氏鱼的代表性遗存范围为美国俄亥俄州克利夫兰页岩（代表化石产区）。现代地名用于定位遗存，不表示完整古地理范围；现无活体分布，不提供当前代表坐标。"
  },
  "habitats": [
    {
      "name": "古海洋水域",
      "realm": "marine",
      "description": "本种代表材料来自克利夫兰地区的晚泥盆世海相地层。骨甲保存好于身体后段，研究者要结合骨骼比例重建游动身体。图中水下巡游只是姿态示意，不给出没有证据的速度或潜水深度。",
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "carnivore"
    ],
    "foods": [
      "鱼类",
      "其他海生动物"
    ],
    "description": "颌板和颌关节结构支持它处理动物性食物的解释。研究者可用关节位置和肌肉模型检验开口、闭口机制；模型结果受复原条件影响，画中的张口不代表实测咬合力或已知攻击方式。"
  },
  "tags": [
    "泰瑞尔邓氏鱼",
    "已灭绝",
    "古鱼类"
  ],
  "summary": "泰瑞尔邓氏鱼头胸部覆盖骨甲，用锋利的骨质颌板处理食物。",
  "description": "泰瑞尔邓氏鱼头胸部覆盖骨甲，用锋利的骨质颌板处理食物。先看大而钝的头，再看头胸部相接的骨甲。口缘锋利的切割结构主要由颌板形成，不能画成鲨鱼那样成排的独立牙齿。身体后半段保存不完整，尾部和软组织轮廓需要比较复原。体长估算会随比较方法变化。2023 年研究指出直接套用大型鲨鱼口部比例可能高估本种体长，并提出更紧凑的身体复原。本档案保留这一不确定性，不将旧版超长身体或某个最大数值当作完整化石实测。",
  "storySections": [
    {
      "key": "appearance",
      "label": "外形观察",
      "title": "从身体特征开始看",
      "body": "先看大而钝的头，再看头胸部相接的骨甲。口缘锋利的切割结构主要由颌板形成，不能画成鲨鱼那样成排的独立牙齿。身体后半段保存不完整，尾部和软组织轮廓需要比较复原。"
    },
    {
      "key": "movement",
      "label": "活动与环境",
      "title": "化石产地与古环境",
      "body": "本种代表材料来自克利夫兰地区的晚泥盆世海相地层。骨甲保存好于身体后段，研究者要结合骨骼比例重建游动身体。图中水下巡游只是姿态示意，不给出没有证据的速度或潜水深度。"
    },
    {
      "key": "feeding",
      "label": "食物与身体",
      "title": "牙齿与食物线索",
      "body": "颌板和颌关节结构支持它处理动物性食物的解释。研究者可用关节位置和肌肉模型检验开口、闭口机制；模型结果受复原条件影响，画中的张口不代表实测咬合力或已知攻击方式。"
    },
    {
      "key": "evidence",
      "label": "遗存与复原",
      "title": "用遗存检查复原",
      "body": "体长估算会随比较方法变化。2023 年研究指出直接套用大型鲨鱼口部比例可能高估本种体长，并提出更紧凑的身体复原。本档案保留这一不确定性，不将旧版超长身体或某个最大数值当作完整化石实测。"
    },
    {
      "key": "conservation",
      "label": "灭绝记录",
      "title": "时期与末次记录的区别",
      "body": "泰瑞尔邓氏鱼属于晚泥盆世已灭绝鱼类。地层记录说明它出现过的时期，不能确定最后个体，也不能只凭年代相邻就指定单一灭绝原因。"
    },
    {
      "key": "discovery-naming",
      "label": "发现与命名",
      "title": "泰瑞尔邓氏鱼的发现与名称",
      "body": "Newberry 于 1873 年描述的种后来采用 Dunkleosteus terrelli 组合。旧资料可能以 Dinichthys terrelli 记录。研究者复核头甲和颌板后调整了属级归属，本档案用现行组合区分本种与其他邓氏鱼。"
    }
  ],
  "keyFacts": [
    "先看大而钝的头，再看头胸部相接的骨甲。口缘锋利的切割结构主要由颌板形成，不能画成鲨鱼那样成排的独立牙齿。身体后半段保存不完整，尾部和软组织轮廓需要比较复原。",
    "体长估算会随比较方法变化。2023 年研究指出直接套用大型鲨鱼口部比例可能高估本种体长，并提出更紧凑的身体复原。本档案保留这一不确定性，不将旧版超长身体或某个最大数值当作完整化石实测。",
    "泰瑞尔邓氏鱼属于晚泥盆世已灭绝鱼类。地层记录说明它出现过的时期，不能确定最后个体，也不能只凭年代相邻就指定单一灭绝原因。"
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
      "value": "晚泥盆世"
    },
    {
      "key": "status",
      "label": "记录状态",
      "value": "已灭绝"
    }
  ],
  "media": {
    "image": "./images/species/dunkleosteus-terrelli/01-cover.webp",
    "alt": "泰瑞尔邓氏鱼科学复原示意，AI 生成",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学复原示意",
    "gallery": [
      {
        "image": "./images/species/dunkleosteus-terrelli/02-observation.webp",
        "title": "全身侧面",
        "alt": "泰瑞尔邓氏鱼：全身侧面，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。先看大而钝的头，再看头胸部相接的骨甲。口缘锋利的切割结构主要由颌板形成，不能画成鲨鱼那样成排的独立牙齿。身体后半段保存不完整，尾部和软组织轮廓需要比较复原。毛皮颜色、软组织、姿态与布景含推测，不从生成图测量标本。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/dunkleosteus-terrelli/03-observation.webp",
        "title": "头部外形",
        "alt": "泰瑞尔邓氏鱼：头部外形，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。观察鼻吻、头部及外部附属结构；图中不展示精确内部牙齿或骨骼。毛皮颜色、软组织、姿态与布景含推测，不从生成图测量标本。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/dunkleosteus-terrelli/04-observation.webp",
        "title": "前侧全身",
        "alt": "泰瑞尔邓氏鱼：前侧全身，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。体长估算会随比较方法变化。2023 年研究指出直接套用大型鲨鱼口部比例可能高估本种体长，并提出更紧凑的身体复原。本档案保留这一不确定性，不将旧版超长身体或某个最大数值当作完整化石实测。毛皮颜色、软组织、姿态与布景含推测，不从生成图测量标本。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/dunkleosteus-terrelli/05-observation.webp",
        "title": "古环境示意",
        "alt": "泰瑞尔邓氏鱼：古环境示意，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。本种代表材料来自克利夫兰地区的晚泥盆世海相地层。骨甲保存好于身体后段，研究者要结合骨骼比例重建游动身体。图中水下巡游只是姿态示意，不给出没有证据的速度或潜水深度。毛皮颜色、软组织、姿态与布景含推测，不从生成图测量标本。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/dunkleosteus-terrelli/06-observation.webp",
        "title": "后侧与尾部",
        "alt": "泰瑞尔邓氏鱼：后侧与尾部，AI 生成科学复原示意",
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
      "title": "Engelman 2023 · 邓氏鱼体长重建方法与偏差",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10100833/",
      "kind": "general",
      "accessedAt": "2026-10-22"
    },
    {
      "title": "邓氏鱼功能解剖与颌部机制研究",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13549283/",
      "kind": "general",
      "accessedAt": "2026-10-22"
    },
    {
      "title": "PBDB · 化石分类记录",
      "url": "https://paleobiodb.org/classic/checkTaxonInfo?taxon_no=421176",
      "kind": "conservation",
      "accessedAt": "2026-10-22"
    },
    {
      "title": "GBIF · 原始匹配，采用差异见研究记录",
      "url": "https://api.gbif.org/v1/species/match?name=Dunkleosteus%20terrelli",
      "kind": "taxonomy",
      "accessedAt": "2026-10-22"
    }
  ],
  "featured": true,
  "publishedAt": "2026-10-22",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
