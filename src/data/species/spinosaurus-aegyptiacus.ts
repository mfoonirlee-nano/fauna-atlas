import type { Species } from '../../types/species.ts';
import { learningProfile, learningSources } from '../learning/spinosaurus-aegyptiacus.js';

const profile = {
  "id": "spinosaurus-aegyptiacus",
  "slug": "spinosaurus-aegyptiacus",
  "names": {
    "zh": "埃及棘龙",
    "en": "Spinosaurus aegyptiacus"
  },
  "scientificName": "Spinosaurus aegyptiacus",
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
      "scientificName": "Spinosauridae",
      "zhName": "棘龙科"
    },
    "genus": {
      "scientificName": "Spinosaurus",
      "zhName": "棘龙属"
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
      "非洲"
    ],
    "regions": [
      "北非，今埃及与摩洛哥化石产区（古地理范围）"
    ],
    "countries": [],
    "range": "晚白垩世曾生活在北非，今埃及与摩洛哥化石产区（古地理范围）。今天的地名用于定位化石产区，现无活体；此处不表示完整古地理分布。"
  },
  "habitats": [
    {
      "name": "北非河流与河岸",
      "realm": "terrestrial",
      "description": "研究者依据化石与沉积环境复原晚白垩世的北非河流与河岸。画中的植物、天气与活动姿态含推测。",
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "carnivore"
    ],
    "foods": [
      "鱼类及其他脊椎动物"
    ],
    "description": "细长颌部和圆锥形牙齿支持它摄食鱼类等动物。骨密度、尾形和浮力模型各提供一部分证据；研究者对它能否潜入水下追逐猎物仍有争论，不能把水中追猎当成定论。"
  },
  "tags": [
    "埃及棘龙",
    "已灭绝",
    "非鸟恐龙"
  ],
  "summary": "埃及棘龙有细长的吻部、高耸的背帆和上下较深的尾巴。研究者围绕它在水边怎样取食，提出了不同解释。",
  "description": "埃及棘龙有细长的吻部、高耸的背帆和上下较深的尾巴。研究者围绕它在水边怎样取食，提出了不同解释。先找背上高高的帆，再沿身体找到尾端。背帆内有延长的椎骨棘突，尾部骨骼也支持较深的轮廓；皮肤颜色、帆的花纹和完整软组织形状仍含推测。研究者结合埃及旧标本记录、摩洛哥骨骼与尾部化石复原身体。原始埃及标本在第二次世界大战中毁损，后来的复原依靠不同标本的比较，未发现一具保存所有部位的完整骨架。",
  "storySections": [
    {
      "key": "appearance",
      "label": "外形观察",
      "title": "看看身体比例",
      "body": "先找背上高高的帆，再沿身体找到尾端。背帆内有延长的椎骨棘突，尾部骨骼也支持较深的轮廓；皮肤颜色、帆的花纹和完整软组织形状仍含推测。"
    },
    {
      "key": "movement",
      "label": "活动与环境",
      "title": "历史环境中的活动",
      "body": "研究者依据化石与沉积环境复原晚白垩世的北非河流与河岸。画中的植物、天气与活动姿态含推测。"
    },
    {
      "key": "feeding",
      "label": "食物与身体",
      "title": "从身体与记录了解食物",
      "body": "细长颌部和圆锥形牙齿支持它摄食鱼类等动物。骨密度、尾形和浮力模型各提供一部分证据；研究者对它能否潜入水下追逐猎物仍有争论，不能把水中追猎当成定论。"
    },
    {
      "key": "evidence",
      "label": "遗存与复原",
      "title": "研究者依据什么复原",
      "body": "研究者结合埃及旧标本记录、摩洛哥骨骼与尾部化石复原身体。原始埃及标本在第二次世界大战中毁损，后来的复原依靠不同标本的比较，未发现一具保存所有部位的完整骨架。"
    },
    {
      "key": "conservation",
      "label": "灭绝记录",
      "title": "化石时期与灭绝记录",
      "body": "埃及棘龙的代表性化石记录来自晚白垩世，研究者依据地层与标本确认它属于已灭绝物种。代表时期不等于精确灭绝时间，也不能据此认定它与所有其他恐龙同时生活。"
    },
    {
      "key": "discovery-naming",
      "label": "发现与命名",
      "title": "埃及棘龙的名称与研究",
      "body": "Ernst Stromer 于 1915 年命名 Spinosaurus aegyptiacus，属名联系背部的长棘，种名联系埃及。2026 年描述的 Spinosaurus mirabilis 是另一个物种，本档案不把它的弯刀形大头冠移植到埃及棘龙上。"
    }
  ],
  "keyFacts": [
    "先找背上高高的帆，再沿身体找到尾端。背帆内有延长的椎骨棘突，尾部骨骼也支持较深的轮廓；皮肤颜色、帆的花纹和完整软组织形状仍含推测。",
    "研究者结合埃及旧标本记录、摩洛哥骨骼与尾部化石复原身体。原始埃及标本在第二次世界大战中毁损，后来的复原依靠不同标本的比较，未发现一具保存所有部位的完整骨架。",
    "埃及棘龙的代表性化石记录来自晚白垩世，研究者依据地层与标本确认它属于已灭绝物种。代表时期不等于精确灭绝时间，也不能据此认定它与所有其他恐龙同时生活。"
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
    "image": "./images/species/spinosaurus-aegyptiacus/01-cover.webp",
    "alt": "埃及棘龙科学复原示意，AI 生成",
    "focalPoint": {
      "x": 0.72,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学复原示意",
    "gallery": [
      {
        "image": "./images/species/spinosaurus-aegyptiacus/02-observation.webp",
        "title": "外形与比例",
        "alt": "埃及棘龙：外形与比例，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。先找背上高高的帆，再沿身体找到尾端。背帆内有延长的椎骨棘突，尾部骨骼也支持较深的轮廓；皮肤颜色、帆的花纹和完整软组织形状仍含推测。 颜色、花纹、软组织与布景含推测，不从生成图测量或推断精确趾数。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/spinosaurus-aegyptiacus/03-observation.webp",
        "title": "头部与颌部",
        "alt": "埃及棘龙：头部与颌部，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。头部局部观察，注意与身体比例的关系。 颜色、花纹、软组织与布景含推测，不从生成图测量或推断精确趾数。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/spinosaurus-aegyptiacus/04-observation.webp",
        "title": "外观模型示意",
        "alt": "埃及棘龙：外观模型示意，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。构想的涂装外观模型，不对应真实馆藏、化石或骨架。 颜色、花纹、软组织与布景含推测，不从生成图测量或推断精确趾数。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/spinosaurus-aegyptiacus/05-observation.webp",
        "title": "古环境示意",
        "alt": "埃及棘龙：古环境示意，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。研究者依据化石与沉积环境复原晚白垩世的北非河流与河岸。画中的植物、天气与活动姿态含推测。 颜色、花纹、软组织与布景含推测，不从生成图测量或推断精确趾数。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/spinosaurus-aegyptiacus/06-observation.webp",
        "title": "后侧观察方向",
        "alt": "埃及棘龙：后侧观察方向，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。同种动物从后侧观察的复原示意，姿态不代表已确认的行为。 颜色、花纹、软组织与布景含推测，不从生成图测量或推断精确趾数。",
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
      "title": "NHM · 埃及棘龙",
      "url": "https://www.nhm.ac.uk/discover/dino-directory/spinosaurus.html",
      "kind": "general",
      "accessedAt": "2026-10-21"
    },
    {
      "title": "研究机构 · 埃及棘龙研究与发现",
      "url": "https://www.nhm.ac.uk/discover/news/2022/march/spinosaurus-baryonyx-may-have-hunted-fish-underwater.html",
      "kind": "general",
      "accessedAt": "2026-10-21"
    },
    {
      "title": "论文 · 埃及棘龙骨骼与复原",
      "url": "https://doi.org/10.7554/eLife.80092",
      "kind": "general",
      "accessedAt": "2026-10-21"
    },
    {
      "title": "研究机构 · 埃及棘龙研究与发现",
      "url": "https://news.uchicago.edu/story/hell-heron-dinosaur-discovered-central-sahara",
      "kind": "general",
      "accessedAt": "2026-10-21"
    },
    {
      "title": "PBDB · Spinosaurus aegyptiacus 化石分类记录",
      "url": "https://paleobiodb.org/classic/checkTaxonInfo?taxon_no=53372",
      "kind": "conservation",
      "accessedAt": "2026-10-21"
    },
    {
      "title": "GBIF · Spinosaurus aegyptiacus 原始匹配",
      "url": "https://api.gbif.org/v1/species/match?name=Spinosaurus%20aegyptiacus",
      "kind": "taxonomy",
      "accessedAt": "2026-10-21"
    },
    ...learningSources
  ],
  "featured": true,
  "publishedAt": "2026-10-21",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
