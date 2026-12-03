import type { Species } from '../../types/species.ts';
import { learningProfile } from '../learning/deinosuchus-riograndensis.js';

const profile = {
  "id": "deinosuchus-riograndensis",
  "slug": "deinosuchus-riograndensis",
  "names": {
    "zh": "里奥格兰德恐鳄",
    "en": "Deinosuchus riograndensis",
    "aliases": [
      "恐鳄"
    ]
  },
  "scientificName": "Deinosuchus riograndensis",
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
      "scientificName": "Reptilia",
      "zhName": "爬行纲"
    },
    "genus": {
      "scientificName": "Deinosuchus",
      "zhName": "恐鳄属"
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
      "freshwater"
    ],
    "continents": [
      "北美洲"
    ],
    "regions": [
      "北美西部内陆海道沿岸（化石产区）"
    ],
    "countries": [],
    "range": "里奥格兰德恐鳄的代表性遗存范围为北美西部内陆海道沿岸（化石产区）。现代地名用于定位遗存，不表示完整古地理范围；现无活体分布，不提供当前代表坐标。"
  },
  "habitats": [
    {
      "name": "河口与沿岸水域",
      "realm": "freshwater",
      "description": "它的化石来自晚白垩世北美内陆海道附近的沿岸沉积。2025 年研究将恐鳄放在现生鳄类冠群之外；图中在河岸休息的姿态借鉴了鳄形类的身体结构，并非一次真实观察。",
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "carnivore"
    ],
    "foods": [
      "鱼类与其他脊椎动物（推断）"
    ],
    "description": "牙齿形状、颌骨和带有咬痕的骨骼帮助研究者讨论恐鳄的取食能力。它可能吃鱼及其他脊椎动物；有咬痕不等于能确认每次捕猎过程，也不能把全部猎物固定为恐龙。"
  },
  "tags": [
    "里奥格兰德恐鳄",
    "已灭绝",
    "古爬行动物"
  ],
  "summary": "里奥格兰德恐鳄有宽厚的吻部、粗壮牙齿和背部骨甲，研究者用头骨与骨甲认识它。",
  "description": "里奥格兰德恐鳄有宽厚的吻部、粗壮牙齿和背部骨甲，研究者用头骨与骨甲认识它。先看宽厚的吻部，再沿背部寻找排列成行的骨甲。粗壮牙齿与强健颌骨提示它能够处理较大的食物；全身长度仍需由不完整骨骼推算。恐鳄的头骨比例不同于现生短吻鳄。2025 年研究用头宽及系统发育方法重新估计体长，结果低于一些旧估计；因此这里不写一个没有误差的最大体长，也不按影视尺寸画体型比较。",
  "storySections": [
    {
      "key": "appearance",
      "label": "外形观察",
      "title": "从身体特征开始看",
      "body": "先看宽厚的吻部，再沿背部寻找排列成行的骨甲。粗壮牙齿与强健颌骨提示它能够处理较大的食物；全身长度仍需由不完整骨骼推算。"
    },
    {
      "key": "movement",
      "label": "活动与环境",
      "title": "化石产地与古环境",
      "body": "它的化石来自晚白垩世北美内陆海道附近的沿岸沉积。2025 年研究将恐鳄放在现生鳄类冠群之外；图中在河岸休息的姿态借鉴了鳄形类的身体结构，并非一次真实观察。"
    },
    {
      "key": "feeding",
      "label": "食物与身体",
      "title": "牙齿与食物线索",
      "body": "牙齿形状、颌骨和带有咬痕的骨骼帮助研究者讨论恐鳄的取食能力。它可能吃鱼及其他脊椎动物；有咬痕不等于能确认每次捕猎过程，也不能把全部猎物固定为恐龙。"
    },
    {
      "key": "evidence",
      "label": "遗存与复原",
      "title": "用遗存检查复原",
      "body": "恐鳄的头骨比例不同于现生短吻鳄。2025 年研究用头宽及系统发育方法重新估计体长，结果低于一些旧估计；因此这里不写一个没有误差的最大体长，也不按影视尺寸画体型比较。"
    },
    {
      "key": "conservation",
      "label": "灭绝记录",
      "title": "时期与末次记录的区别",
      "body": "晚白垩世地层保存了本种的代表性化石。化石记录支持已灭绝状态，但末次出土地层不能单独给出精确灭绝日期或原因。"
    },
    {
      "key": "discovery-naming",
      "label": "发现与命名",
      "title": "里奥格兰德恐鳄的发现与名称",
      "body": "Colbert 与 Bird 于 1954 年以 Phobosuchus riograndensis 命名相关材料，后来研究者将它移入 Deinosuchus。这里用“里奥格兰德恐鳄”区分具体物种，不把恐鳄属中不同物种的头骨和尺寸合并。"
    }
  ],
  "keyFacts": [
    "先看宽厚的吻部，再沿背部寻找排列成行的骨甲。粗壮牙齿与强健颌骨提示它能够处理较大的食物；全身长度仍需由不完整骨骼推算。",
    "恐鳄的头骨比例不同于现生短吻鳄。2025 年研究用头宽及系统发育方法重新估计体长，结果低于一些旧估计；因此这里不写一个没有误差的最大体长，也不按影视尺寸画体型比较。",
    "晚白垩世地层保存了本种的代表性化石。化石记录支持已灭绝状态，但末次出土地层不能单独给出精确灭绝日期或原因。"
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
      "value": "晚白垩世"
    },
    {
      "key": "status",
      "label": "记录状态",
      "value": "已灭绝"
    }
  ],
  "media": {
    "image": "./images/species/deinosuchus-riograndensis/01-cover.webp",
    "alt": "里奥格兰德恐鳄科学复原示意，AI 生成",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学复原示意",
    "gallery": [
      {
        "image": "./images/species/deinosuchus-riograndensis/02-observation.webp",
        "title": "全身侧面",
        "alt": "里奥格兰德恐鳄：全身侧面，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。先看宽厚的吻部，再沿背部寻找排列成行的骨甲。粗壮牙齿与强健颌骨提示它能够处理较大的食物；全身长度仍需由不完整骨骼推算。毛皮颜色、软组织、姿态与布景含推测，不从生成图测量标本。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/deinosuchus-riograndensis/03-observation.webp",
        "title": "头部外形",
        "alt": "里奥格兰德恐鳄：头部外形，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。观察鼻吻、头部及外部附属结构；图中不展示精确内部牙齿或骨骼。毛皮颜色、软组织、姿态与布景含推测，不从生成图测量标本。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/deinosuchus-riograndensis/04-observation.webp",
        "title": "前侧全身",
        "alt": "里奥格兰德恐鳄：前侧全身，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。恐鳄的头骨比例不同于现生短吻鳄。2025 年研究用头宽及系统发育方法重新估计体长，结果低于一些旧估计；因此这里不写一个没有误差的最大体长，也不按影视尺寸画体型比较。毛皮颜色、软组织、姿态与布景含推测，不从生成图测量标本。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/deinosuchus-riograndensis/05-observation.webp",
        "title": "古环境示意",
        "alt": "里奥格兰德恐鳄：古环境示意，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。它的化石来自晚白垩世北美内陆海道附近的沿岸沉积。2025 年研究将恐鳄放在现生鳄类冠群之外；图中在河岸休息的姿态借鉴了鳄形类的身体结构，并非一次真实观察。毛皮颜色、软组织、姿态与布景含推测，不从生成图测量标本。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/deinosuchus-riograndensis/06-observation.webp",
        "title": "后侧与尾部",
        "alt": "里奥格兰德恐鳄：后侧与尾部，AI 生成科学复原示意",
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
      "title": "Walter 等 2025 · 恐鳄亲缘与体长修订",
      "url": "https://www.nature.com/articles/s42003-025-07653-4",
      "kind": "general",
      "accessedAt": "2026-10-22"
    },
    {
      "title": "Cossette 与 Brochu 2020 · 恐鳄分类修订",
      "url": "https://doi.org/10.1080/02724634.2020.1767638",
      "kind": "general",
      "accessedAt": "2026-10-22"
    },
    {
      "title": "PBDB · 化石分类记录",
      "url": "https://paleobiodb.org/classic/checkTaxonInfo?taxon_no=193970",
      "kind": "conservation",
      "accessedAt": "2026-10-22"
    },
    {
      "title": "GBIF · 原始匹配，采用差异见研究记录",
      "url": "https://api.gbif.org/v1/species/match?name=Deinosuchus%20riograndensis",
      "kind": "taxonomy",
      "accessedAt": "2026-10-22"
    }
  ],
  "featured": true,
  "publishedAt": "2026-10-22",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
