import type { Species } from '../../types/species.ts';
import { learningProfile, learningSources } from '../learning/crested-gecko.js';

const profile = {
  "id": "crested-gecko",
  "slug": "crested-gecko",
  "names": {
    "zh": "睫角守宫",
    "en": "Crested Gecko"
  },
  "scientificName": "Correlophus ciliatus",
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
    "order": {
      "scientificName": "Squamata",
      "zhName": "有鳞目"
    },
    "family": {
      "scientificName": "Diplodactylidae",
      "zhName": "梁指虎科"
    },
    "genus": {
      "scientificName": "Correlophus",
      "zhName": "睫角守宫属"
    }
  },
  "conservation": {
    "system": "IUCN Red List",
    "code": "VU",
    "label": {
      "zh": "易危",
      "en": "Vulnerable"
    },
    "trend": "decreasing",
    "assessor": 'IUCN 2017-12-11 完成全球评估，2021 年发布，记录数量与栖息地持续减少。',
    "assessedYear": 2017
  },
  "distribution": {
    "realms": [
      "terrestrial"
    ],
    "continents": [],
    "regions": [
      "新喀里多尼亚"
    ],
    "countries": [],
    "range": "新喀里多尼亚；主要见于潮湿森林及相邻植被。"
  },
  "habitats": [
    {
      "name": "潮湿森林及相邻植被",
      "realm": "terrestrial",
      "description": '新喀里多尼亚的潮湿森林及相邻植被。',
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "omnivore"
    ],
    "foods": [
      "昆虫",
      "果实"
    ],
    "description": "食物包括昆虫、果实。"
  },
  "tags": [
    "睫角守宫",
    "潮湿森林及相邻植被"
  ],
  "summary": '睫角守宫黄昏和夜间在植被间吃果实、昆虫。眼上的尖鳞像睫毛，宽趾和完整尾巴帮助抓握树枝。',
  "description": '睫角守宫在新喀里多尼亚湿润森林的植被中生活，白天隐蔽休息，黄昏和夜间活动，吃果实和昆虫。眼睛上方至背后的一排尖鳞像睫毛，宽趾和完整尾巴帮助攀附树枝。断尾后通常不会长出原样的新尾。',
  "storySections": [
    {
      key: 'observation-1',
      label: '生活与认识',
      title: '眼睛上方的小尖角',
      body: '眼睛上方的突起是鳞片，沿头部向背后延伸。它们看起来像睫毛，却不是毛发。',
    },
    {
      key: 'observation-2',
      label: '生活与认识',
      title: '贴住树皮的脚趾',
      body: '脚趾下面有帮助附着的结构。看看宽宽的趾端怎样接触树皮，不要把动物从树枝上拉开。',
    },
    {
      key: 'observation-3',
      label: '生活与认识',
      title: '卷在枝旁的尾巴',
      body: '完整的尾巴可以辅助抓握。睫角守宫失去尾巴后通常不会再长出一条原样的新尾巴，不能提拉尾巴。',
    },
    {
      key: 'observation-4',
      label: '生活与认识',
      title: '果实与昆虫',
      body: '它会取食果实和昆虫。图像展示取食方式，不作为家庭饲养配方或投喂建议。',
    },
    {
      key: 'observation-5',
      label: '生活与认识',
      title: '叶片间的休息处',
      body: '白天它常在植被中隐蔽休息，黄昏和夜间活动较多。看看叶片怎样遮住身体的一部分。',
    },
    {
      key: 'conservation',
      label: '保护与共读',
      title: '观察与保护',
      body: 'IUCN 与 Endemia 记录的全球评估为易危，于 2017 年评估、2021 年发布，数量与栖息地持续减少。野外观察时保留植被，不拉开趾端或提拉尾巴。',
    },
    {
      key: 'discovery-naming',
      label: '发现与命名',
      title: '曾经失去记录，后来再次找到',
      body: 'Guichenot 在 1866 年发表 Correlophus ciliatus 这个名称，种名来自拉丁语“睫毛”，对应眼上方的尖鳞。研究者一度认为它可能已灭绝，二十世纪九十年代又在松树岛找到野生个体。旧资料还会写作 Rhacodactylus ciliatus，现行属名回到 Correlophus。',
    },
  ],
  "keyFacts": [
    "眼睛上方的突起是鳞片，沿头部向背后延伸。它们看起来像睫毛，却不是毛发。",
    "脚趾下面有帮助附着的结构。看看宽宽的趾端怎样接触树皮，不要把动物从树枝上拉开。",
    "完整的尾巴可以辅助抓握。睫角守宫失去尾巴后通常不会再长出一条原样的新尾巴，不能提拉尾巴。",
    "它会取食果实和昆虫。图像展示取食方式，不作为家庭饲养配方或投喂建议。",
    "白天它常在植被中隐蔽休息，黄昏和夜间活动较多。看看叶片怎样遮住身体的一部分。"
  ],
  "threats": [],
  "conservationActions": [
    "观察时不捕捉、不投喂，保留它生活的环境。"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "habitat",
      "label": "生活环境",
      "value": "潮湿森林及相邻植被"
    },
    {
      "key": "observation",
      "label": "观察重点",
      "value": "眼睛上方的小尖角"
    },
    {
      "key": "conservation",
      "label": "保护等级",
      "value": "易危",
      "note": "接受名 Correlophus ciliatus，Rhacodactylus ciliatus 为旧组合。分类采用 Reptile Database 的梁指虎科；IUCN 2017 年评估为易危，2021 年发布，数量与栖息地持续减少。"
    }
  ],
  "media": {
    "image": "./images/species/crested-gecko/01-cover.webp",
    "alt": "睫角守宫及其栖息环境，AI 生成科学情景重建",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学情景重建",
    "gallery": [
      {
        "image": "./images/species/crested-gecko/02-observation.webp",
        "alt": "睫角守宫：眼睛上方的小尖角",
        "title": "眼睛上方的小尖角",
        "caption": "AI 生成科学情景重建。眼睛上方的突起是鳞片，沿头部向背后延伸。它们看起来像睫毛，却不是毛发。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/crested-gecko/03-observation.webp",
        "alt": "睫角守宫：贴住树皮的脚趾",
        "title": "贴住树皮的脚趾",
        "caption": "AI 生成科学情景重建。脚趾下面有帮助附着的结构。看看宽宽的趾端怎样接触树皮，不要把动物从树枝上拉开。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/crested-gecko/04-observation.webp",
        "alt": "睫角守宫：卷在枝旁的尾巴",
        "title": "卷在枝旁的尾巴",
        "caption": "AI 生成科学情景重建。完整的尾巴可以辅助抓握。睫角守宫失去尾巴后通常不会再长出一条原样的新尾巴，不能提拉尾巴。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/crested-gecko/05-observation.webp",
        "alt": "睫角守宫：果实与昆虫",
        "title": "果实与昆虫",
        "caption": "AI 生成科学情景重建。它会取食果实和昆虫。图像展示取食方式，不作为家庭饲养配方或投喂建议。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/crested-gecko/06-observation.webp",
        "alt": "睫角守宫：叶片间的休息处",
        "title": "叶片间的休息处",
        "caption": "AI 生成科学情景重建。白天它常在植被中隐蔽休息，黄昏和夜间活动较多。看看叶片怎样遮住身体的一部分。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      }
    ]
  },
  learning: learningProfile,
  "sources": [
    ...learningSources,
    {
      "title": "Reptile Database：Correlophus ciliatus",
      "url": "https://reptile-database.reptarium.cz/Correlophus/ciliatus",
      "kind": "taxonomy",
      "accessedAt": "2026-09-24"
    },
    {
      "title": "Endemia：Correlophus ciliatus",
      "url": "https://endemia.nc/faune/fiche1023",
      "kind": "conservation",
      "accessedAt": "2026-09-24"
    },
    {
      "title": "RSPCA：Crested gecko care sheet",
      "url": "https://www.rspca.org.uk/documents/1494939/7712578/Crested%2Bgecko%2Bcare%2Bsheet%2B%28PDF%2B676KB%29.pdf/4a4aab54-0a6b-b401-6ee4-c2f88fbd2ad3?download=true&t=1559127988608&version=3.0",
      "kind": "ecology",
      "accessedAt": "2026-09-24"
    }
  ],
  "featured": true,
  "publishedAt": "2026-09-24",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
