import type { Species } from '../../types/species.ts';
import { learningProfile, learningSources } from '../learning/smilodon-fatalis.js';

const profile = {
  "id": "smilodon-fatalis",
  "slug": "smilodon-fatalis",
  "names": {
    "zh": "致命刃齿虎",
    "en": "Smilodon fatalis"
  },
  "scientificName": "Smilodon fatalis",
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
      "scientificName": "Carnivora",
      "zhName": "食肉目"
    },
    "family": {
      "scientificName": "Felidae",
      "zhName": "猫科"
    },
    "genus": {
      "scientificName": "Smilodon",
      "zhName": "刃齿虎属"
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
      "北美洲",
      "南美洲"
    ],
    "regions": [
      "北美、中美及南美西部（化石范围）"
    ],
    "countries": [],
    "range": "致命刃齿虎的代表性遗存范围为北美、中美及南美西部（化石范围）。现代地名用于定位遗存，不表示完整古地理范围；现无活体分布，不提供当前代表坐标。"
  },
  "habitats": [
    {
      "name": "开阔林地与草地",
      "realm": "terrestrial",
      "description": "它的化石见于北美、中美及南美西部。强壮前肢支持近距离制伏猎物的解释；林地里缓步活动的画面含推测，不能据姿态确定奔跑速度或狩猎分工。",
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "carnivore"
    ],
    "foods": [
      "大型食草哺乳动物"
    ],
    "description": "拉布雷亚地区的研究支持本种捕食野牛等大型食草动物。它的长犬齿与强壮前肢各有作用，但精确咬合方式仍需结合颌骨和力学研究，不能把犬齿当成刺穿骨头的固定武器。"
  },
  "tags": [
    "致命刃齿虎",
    "已灭绝",
    "古哺乳动物"
  ],
  "summary": "致命刃齿虎有刀片状上犬齿、强壮前肢和短尾，骨骼让我们看见它的身体比例。",
  "description": "致命刃齿虎有刀片状上犬齿、强壮前肢和短尾，骨骼让我们看见它的身体比例。两枚延长的上犬齿、厚实前肢和短尾是观察重点。它属于猫科中的已灭绝支系；中文名里的“虎”不表示它就是现代虎，身上也没有证据要求画虎纹。拉布雷亚保存大量骨骼，佛罗里达也有头骨与肢骨记录。愈合伤病曾用于讨论社会照料，这仍是研究解释；这里不将群居、照顾伤者或毛皮花纹写成已经确定的事实。",
  "storySections": [
    {
      "key": "appearance",
      "label": "外形观察",
      "title": "从身体特征开始看",
      "body": "两枚延长的上犬齿、厚实前肢和短尾是观察重点。它属于猫科中的已灭绝支系；中文名里的“虎”不表示它就是现代虎，身上也没有证据要求画虎纹。"
    },
    {
      "key": "movement",
      "label": "活动与环境",
      "title": "化石产地与古环境",
      "body": "它的化石见于北美、中美及南美西部。强壮前肢支持近距离制伏猎物的解释；林地里缓步活动的画面含推测，不能据姿态确定奔跑速度或狩猎分工。"
    },
    {
      "key": "feeding",
      "label": "食物与身体",
      "title": "牙齿与食物线索",
      "body": "拉布雷亚地区的研究支持本种捕食野牛等大型食草动物。它的长犬齿与强壮前肢各有作用，但精确咬合方式仍需结合颌骨和力学研究，不能把犬齿当成刺穿骨头的固定武器。"
    },
    {
      "key": "evidence",
      "label": "遗存与复原",
      "title": "用遗存检查复原",
      "body": "拉布雷亚保存大量骨骼，佛罗里达也有头骨与肢骨记录。愈合伤病曾用于讨论社会照料，这仍是研究解释；这里不将群居、照顾伤者或毛皮花纹写成已经确定的事实。"
    },
    {
      "key": "conservation",
      "label": "灭绝记录",
      "title": "时期与末次记录的区别",
      "body": "本种在更新世末消失。不同遗址的末次记录与测年误差需要分开看，不能用某地一件化石为整个物种规定一个无争议的灭绝年份。"
    },
    {
      "key": "discovery-naming",
      "label": "发现与命名",
      "title": "致命刃齿虎的发现与名称",
      "body": "Leidy 于 1868 年命名相关材料。佛罗里达博物馆将 Smilodon californicus 和 S. floridanus 等旧名作为异名讨论；本档案沿用该馆与 PBDB 的 Smilodon fatalis，不把这些名称另计为动物。"
    }
  ],
  "keyFacts": [
    "两枚延长的上犬齿、厚实前肢和短尾是观察重点。它属于猫科中的已灭绝支系；中文名里的“虎”不表示它就是现代虎，身上也没有证据要求画虎纹。",
    "拉布雷亚保存大量骨骼，佛罗里达也有头骨与肢骨记录。愈合伤病曾用于讨论社会照料，这仍是研究解释；这里不将群居、照顾伤者或毛皮花纹写成已经确定的事实。",
    "本种在更新世末消失。不同遗址的末次记录与测年误差需要分开看，不能用某地一件化石为整个物种规定一个无争议的灭绝年份。"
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
      "value": "更新世"
    },
    {
      "key": "status",
      "label": "记录状态",
      "value": "已灭绝"
    }
  ],
  "media": {
    "image": "./images/species/smilodon-fatalis/01-cover.webp",
    "alt": "致命刃齿虎科学复原示意，AI 生成",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学复原示意",
    "gallery": [
      {
        "image": "./images/species/smilodon-fatalis/02-observation.webp",
        "title": "全身侧面",
        "alt": "致命刃齿虎：全身侧面，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。两枚延长的上犬齿、厚实前肢和短尾是观察重点。它属于猫科中的已灭绝支系；中文名里的“虎”不表示它就是现代虎，身上也没有证据要求画虎纹。毛皮颜色、软组织、姿态与布景含推测，不从生成图测量标本。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/smilodon-fatalis/03-observation.webp",
        "title": "头部外形",
        "alt": "致命刃齿虎：头部外形，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。观察鼻吻、头部及外部附属结构；图中不展示精确内部牙齿或骨骼。毛皮颜色、软组织、姿态与布景含推测，不从生成图测量标本。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/smilodon-fatalis/04-observation.webp",
        "title": "前侧全身",
        "alt": "致命刃齿虎：前侧全身，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。拉布雷亚保存大量骨骼，佛罗里达也有头骨与肢骨记录。愈合伤病曾用于讨论社会照料，这仍是研究解释；这里不将群居、照顾伤者或毛皮花纹写成已经确定的事实。毛皮颜色、软组织、姿态与布景含推测，不从生成图测量标本。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/smilodon-fatalis/05-observation.webp",
        "title": "古环境示意",
        "alt": "致命刃齿虎：古环境示意，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。它的化石见于北美、中美及南美西部。强壮前肢支持近距离制伏猎物的解释；林地里缓步活动的画面含推测，不能据姿态确定奔跑速度或狩猎分工。毛皮颜色、软组织、姿态与布景含推测，不从生成图测量标本。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/smilodon-fatalis/06-observation.webp",
        "title": "后侧与尾部",
        "alt": "致命刃齿虎：后侧与尾部，AI 生成科学复原示意",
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
      "title": "佛罗里达博物馆 · 致命刃齿虎分类与化石",
      "url": "https://www.floridamuseum.ufl.edu/florida-vertebrate-fossils/species/smilodon-fatalis/",
      "kind": "general",
      "accessedAt": "2026-10-22"
    },
    {
      "title": "拉布雷亚沥青坑博物馆 · 刃齿虎与虎的区别",
      "url": "https://tarpits.org/stories/smilodon-saber-tooths-and-tigersoh-my",
      "kind": "general",
      "accessedAt": "2026-10-22"
    },
    {
      "title": "拉布雷亚沥青坑博物馆 · 食物研究",
      "url": "https://tarpits.org/stories/suiting-smilodon",
      "kind": "general",
      "accessedAt": "2026-10-22"
    },
    {
      "title": "PBDB · 化石分类记录",
      "url": "https://paleobiodb.org/classic/checkTaxonInfo?taxon_no=46515",
      "kind": "conservation",
      "accessedAt": "2026-10-22"
    },
    {
      "title": "GBIF · 原始匹配，采用差异见研究记录",
      "url": "https://api.gbif.org/v1/species/match?name=Smilodon%20fatalis",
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
