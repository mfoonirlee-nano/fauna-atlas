import type { Species } from '../../types/species.ts';
import { learningProfile } from '../learning/giant-deer.js';

const profile = {
  "id": "giant-deer",
  "slug": "giant-deer",
  "names": {
    "zh": "大角鹿",
    "en": "Giant deer"
  },
  "scientificName": "Megaloceros giganteus",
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
      "scientificName": "Cervidae",
      "zhName": "鹿科"
    },
    "genus": {
      "scientificName": "Megaloceros",
      "zhName": "大角鹿属"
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
      "欧亚大陆（化石分布）"
    ],
    "countries": [],
    "range": "大角鹿的化石见于欧亚大陆。欧洲西部的种群较早消失，俄罗斯中部的较晚遗存约距今 8,000 年；这些化石地点代表不同时段，不能合成某一年的活体分布。"
  },
  "habitats": [
    {
      "name": "草地与疏林相间的环境",
      "realm": "terrestrial",
      "description": "研究者结合角的宽度与环境记录，推断大角鹿利用草地和疏林相间的空间。雄鹿会脱落旧角，再生长新角；不能把一件保存的角当成终生不变的武器。",
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "herbivore"
    ],
    "foods": [
      "草",
      "树叶"
    ],
    "description": "研究者观察化石牙齿上的细小磨痕，判断大角鹿会吃草和树叶。牙齿能保留取食线索，具体到某一天吃了哪一种植物仍难以确定。"
  },
  "tags": [
    "大角鹿",
    "已灭绝",
    "草地与疏林相间的环境"
  ],
  "summary": "雄性大角鹿有向两侧伸展的掌状鹿角。研究者通过骨骼、牙齿与洞穴绘画，寻找它的体形和生活线索。",
  "description": "雄性大角鹿的角向左右展开，宽阔部分像手掌，边缘伸出角尖。厚实的头骨、颈椎与肩部结构支撑大角；雌鹿没有这对大角，图集采用成年雄鹿复原。研究者依据头骨和鹿角确定硬组织形状，结合洞穴绘画讨论肩部隆起和身体标记。图集用保守的棕色毛被示意，确切毛色和软组织细节仍有不确定性。",
  "storySections": [
    {
      "key": "appearance",
      "label": "外形观察",
      "title": "认一认身体特征",
      "body": "雄性大角鹿的角向左右展开，宽阔部分像手掌，边缘伸出角尖。厚实的头骨、颈椎与肩部结构支撑大角；雌鹿没有这对大角，图集采用成年雄鹿复原。"
    },
    {
      "key": "movement",
      "label": "活动与环境",
      "title": "在什么环境里生活",
      "body": "研究者结合角的宽度与环境记录，推断大角鹿利用草地和疏林相间的空间。雄鹿会脱落旧角，再生长新角；不能把一件保存的角当成终生不变的武器。"
    },
    {
      "key": "feeding",
      "label": "食物与身体",
      "title": "从资料寻找食物线索",
      "body": "研究者观察化石牙齿上的细小磨痕，判断大角鹿会吃草和树叶。牙齿能保留取食线索，具体到某一天吃了哪一种植物仍难以确定。"
    },
    {
      "key": "evidence",
      "label": "标本与复原",
      "title": "依据什么画出来",
      "body": "研究者依据头骨和鹿角确定硬组织形状，结合洞穴绘画讨论肩部隆起和身体标记。图集用保守的棕色毛被示意，确切毛色和软组织细节仍有不确定性。"
    },
    {
      "key": "conservation",
      "label": "灭绝记录",
      "title": "区分记录中的时间",
      "body": "伦敦自然历史博物馆介绍的较晚化石约距今 8,000 年。末次已知化石给出目前掌握的时间线索，不能当作最后一只死亡的精确日期；不同地区的种群并非同时消失。"
    },
    {
      "key": "discovery-naming",
      "label": "发现与命名",
      "title": "大角鹿的名称与研究",
      "body": "Megaloceros giganteus 的命名作者为 Blumenbach，年份为 1799 年。英语旧称 Irish elk 源于爱尔兰丰富的遗存；它在其他欧亚地区也有记录，中文采用大角鹿。伦敦自然历史博物馆介绍的较晚化石约距今 8,000 年。末次已知化石给出目前掌握的时间线索，不能当作最后一只死亡的精确日期；不同地区的种群并非同时消失。"
    }
  ],
  "keyFacts": [
    "雄性大角鹿的角向左右展开，宽阔部分像手掌，边缘伸出角尖。厚实的头骨、颈椎与肩部结构支撑大角；雌鹿没有这对大角，图集采用成年雄鹿复原。",
    "伦敦自然历史博物馆介绍的较晚化石约距今 8,000 年。末次已知化石给出目前掌握的时间线索，不能当作最后一只死亡的精确日期；不同地区的种群并非同时消失。",
    "图集示意成年雄鹿，毛色与软组织保守复原；没有把鹿角模型当作真实化石照片或展示精确骨骼计数。"
  ],
  "threats": [
    "气候和植被变化带来的生境压力",
    "可能叠加的人类活动影响"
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
      "value": "较晚化石：约距今 8,000 年"
    },
    {
      "key": "evidence",
      "label": "观察重点",
      "value": "外形与复原证据"
    }
  ],
  "media": {
    "image": "./images/species/giant-deer/01-cover.webp",
    "alt": "大角鹿科学复原示意，AI 生成",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学复原示意",
    "gallery": [
      {
        "image": "./images/species/giant-deer/02-observation.webp",
        "title": "外形与比例",
        "alt": "大角鹿：外形与比例，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。图集示意成年雄鹿，毛色与软组织保守复原；没有把鹿角模型当作真实化石照片或展示精确骨骼计数。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/giant-deer/03-observation.webp",
        "title": "关键外部特征",
        "alt": "大角鹿：关键外部特征，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。特征局部图用于辨认外形，不能从图中测量。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/giant-deer/04-observation.webp",
        "title": "外观模型示意",
        "alt": "大角鹿：外观模型示意，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。画面为构想的外观模型，不对应真实馆藏、标本或展览。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/giant-deer/05-observation.webp",
        "title": "历史生活环境",
        "alt": "大角鹿：历史生活环境，AI 生成科学复原示意",
        "caption": "科学复原示意，AI 生成。仅示意灭绝前的代表环境，不对应某次真实观察。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学复原示意"
      },
      {
        "image": "./images/species/giant-deer/06-observation.webp",
        "title": "两个观察方向",
        "alt": "大角鹿：两个观察方向，AI 生成科学复原示意",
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
      "title": "大角鹿分类与化石记录原始研究",
      "url": "https://www.nature.com/articles/nature04134",
      "kind": "taxonomy",
      "accessedAt": "2026-10-19"
    },
    {
      "title": "GBIF：接受学名与分类路径",
      "url": "https://www.gbif.org/species/5846758",
      "kind": "taxonomy",
      "accessedAt": "2026-10-19"
    },
    {
      "title": "NHM：大角鹿化石、牙齿与年代",
      "url": "https://www.nhm.ac.uk/discover/irish-elk-giant-deer.html",
      "kind": "conservation",
      "accessedAt": "2026-10-19"
    }
  ],
  "featured": true,
  "publishedAt": "2026-10-19",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
