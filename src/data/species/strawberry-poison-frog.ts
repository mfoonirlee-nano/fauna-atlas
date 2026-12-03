import type { Species } from '../../types/species.ts';
import { learningProfile, learningSources } from '../learning/strawberry-poison-frog.js';

const profile = {
  "id": "strawberry-poison-frog",
  "slug": "strawberry-poison-frog",
  "names": {
    "zh": "草莓箭毒蛙",
    "en": "Strawberry Poison Frog"
  },
  "scientificName": "Oophaga pumilio",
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
      "scientificName": "Amphibia",
      "zhName": "两栖纲"
    },
    "order": {
      "scientificName": "Anura",
      "zhName": "无尾目"
    },
    "family": {
      "scientificName": "Dendrobatidae",
      "zhName": "箭毒蛙科"
    },
    "genus": {
      "scientificName": "Oophaga",
      "zhName": "食卵箭毒蛙属"
    }
  },
  "conservation": {
    "system": "IUCN Red List",
    "code": "LC",
    "label": {
      "zh": "无危",
      "en": "Least Concern"
    },
    "trend": "unknown",
    "assessedYear": 2014,
    "assessor": "IUCN 全球评估于 2014-06-19 完成，2015 年发布，已标记需要更新。"
  },
  "distribution": {
    "realms": [
      "terrestrial",
      "freshwater"
    ],
    "continents": [
      "北美洲"
    ],
    "regions": [
      "中美洲加勒比海一侧"
    ],
    "countries": [
      "尼加拉瓜",
      "哥斯达黎加",
      "巴拿马"
    ],
    "range": "原生于中美洲加勒比海一侧，从尼加拉瓜东部到巴拿马西部的低地森林。",
    "center": {
      "lat": 10,
      "lng": -83
    }
  },
  "habitats": [
    {
      "name": "热带低地森林与落叶层",
      "realm": "terrestrial",
      "description": "原生于中美洲加勒比海一侧，从尼加拉瓜东部到巴拿马西部的低地森林。",
      "isPrimary": true
    },
    {
      "name": "植物积水育幼环境",
      "realm": "freshwater",
      "description": "蝌蚪在植物积水处发育。"
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "insectivore"
    ],
    "foods": [
      "蚂蚁",
      "螨类",
      "其他小型节肢动物"
    ],
    "description": "成体取食蚂蚁、螨类、其他小型节肢动物。"
  },
  "tags": [
    "草莓箭毒蛙",
    "红色的小身体"
  ],
  "summary": "草莓箭毒蛙体型小，不同地区的体色有差别。雌蛙把蝌蚪背到植物积水处，还会返回产下未受精卵供幼体取食。",
  "description": '草莓箭毒蛙生活在中美洲加勒比海一侧，从尼加拉瓜东部到巴拿马西部的低地森林。它白天在落叶层寻找蚂蚁、螨等小型节肢动物。常见色型呈红色，但各地颜色不同。雌蛙把蝌蚪背到植物积水处，再回来产下未受精卵供它们取食。野生蛙从部分猎物获得皮肤防御用的生物碱。',
  "storySections": [
    {
      key: 'observation-1',
      label: '生活与认识',
      title: '红色的小身体',
      body: '这组图展示红橙色个体。草莓箭毒蛙也有其他色型，不能只凭红色判断物种。',
    },
    {
      key: 'observation-2',
      label: '生活与认识',
      title: '落叶上的小脚',
      body: '它白天常在林地落叶层活动，寻找蚂蚁、螨类等小型节肢动物。',
    },
    {
      key: 'observation-3',
      label: '生活与认识',
      title: '背上的蝌蚪',
      body: '卵孵化后，雌蛙会把蝌蚪背到植物中积着水的小空间。',
    },
    {
      key: 'observation-4',
      label: '生活与认识',
      title: '叶间的小水池',
      body: '蝌蚪可在凤梨科植物的叶腋积水中发育。雌蛙会回来产未受精卵，让蝌蚪取食。',
    },
    {
      key: 'observation-5',
      label: '生活与认识',
      title: '食物与皮肤',
      body: '野生个体从某些猎物中获取防御用的生物碱，积存在皮肤中。看图观察颜色，不用手摸野生蛙。',
    },
    {
      key: 'conservation',
      label: '保护与共读',
      title: '保留生活的地方',
      body: 'IUCN 于 2014 年评估为全球无危，2015 年发布。这份评估已标记需要更新。保护低地森林及育幼环境，减少野生捕捉。',
    },
    {
      key: 'discovery-naming',
      label: '发现与命名',
      title: '从旧产地记录到今天的学名',
      body: 'Schmidt 在 1857 年把它命名为 Dendrobates pumilio，原始模式产地写作新格拉纳达，后来细化到今天巴拿马的一条路线附近。研究者随后采用 Oophaga pumilio 这个组合。动物名录还记录了“红蓝箭毒蛙”等俗名，不过这类颜色名称不能涵盖所有地区的色型。',
    },
  ],
  "keyFacts": [
    "这组图展示红橙色个体。草莓箭毒蛙也有其他色型，不能只凭红色判断物种。",
    "它白天常在林地落叶层活动，寻找蚂蚁、螨类等小型节肢动物。",
    "卵孵化后，雌蛙会把蝌蚪背到植物中积着水的小空间。",
    "蝌蚪可在凤梨科植物的叶腋积水中发育。雌蛙会回来产未受精卵，让蝌蚪取食。",
    "野生个体从某些猎物中获取防御用的生物碱，积存在皮肤中。看图观察颜色，不用手摸野生蛙。"
  ],
  "threats": [
    "森林栖息地改变",
    "野生个体捕捉与贸易"
  ],
  "conservationActions": [
    "保护低地森林及育幼微环境",
    "减少野生捕捉"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "observation",
      "label": "观察重点",
      "value": "红色的小身体"
    },
    {
      "key": "habitat",
      "label": "生活环境",
      "value": "热带低地森林与落叶层"
    }
  ],
  "media": {
    "image": "./images/species/strawberry-poison-frog/01-cover.webp",
    "alt": "草莓箭毒蛙的完整身体与生活环境",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学情景重建",
    "gallery": [
      {
        "image": "./images/species/strawberry-poison-frog/02-observation.webp",
        "title": "红色的小身体",
        "alt": "草莓箭毒蛙：红色的小身体",
        "caption": "AI 生成科学情景重建。这组图展示红橙色个体。草莓箭毒蛙也有其他色型，不能只凭红色判断物种。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/strawberry-poison-frog/03-observation.webp",
        "title": "落叶上的小脚",
        "alt": "草莓箭毒蛙：落叶上的小脚",
        "caption": "AI 生成科学情景重建。它白天常在林地落叶层活动，寻找蚂蚁、螨类等小型节肢动物。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/strawberry-poison-frog/04-observation.webp",
        "title": "背上的蝌蚪",
        "alt": "草莓箭毒蛙：背上的蝌蚪",
        "caption": "AI 生成科学情景重建。卵孵化后，雌蛙会把蝌蚪背到植物中积着水的小空间。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/strawberry-poison-frog/05-observation.webp",
        "title": "叶间的小水池",
        "alt": "草莓箭毒蛙：叶间的小水池",
        "caption": "AI 生成科学情景重建。蝌蚪可在凤梨科植物的叶腋积水中发育。雌蛙会回来产未受精卵，让蝌蚪取食。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/strawberry-poison-frog/06-observation.webp",
        "title": "食物与皮肤",
        "alt": "草莓箭毒蛙：食物与皮肤",
        "caption": "AI 生成科学情景重建。野生个体从某些猎物中获取防御用的生物碱，积存在皮肤中。看图观察颜色，不用手摸野生蛙。",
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
      "title": "ADW：草莓箭毒蛙",
      "url": "https://animaldiversity.org/accounts/Oophaga_pumilio/",
      "kind": "ecology",
      "accessedAt": "2026-09-19"
    },
    {
      "title": "Amphibian Species of the World：草莓箭毒蛙",
      "url": "https://amphibiansoftheworld.amnh.org/Amphibia/Anura/Dendrobatoidea/Dendrobatidae/Dendrobatinae/Oophaga/Oophaga-pumilio",
      "kind": "taxonomy",
      "accessedAt": "2026-09-19"
    },
    {
      "title": "ADW：草莓箭毒蛙全球等级",
      "url": "https://animaldiversity.org/accounts/Oophaga_pumilio/#conservation_status",
      "kind": "conservation",
      "accessedAt": "2026-09-19"
    },
    {
      "title": "JEB 2023：两种箭毒蛙的育幼水域与蝌蚪",
      "url": "https://doi.org/10.1242/jeb.245822",
      "kind": "ecology",
      "accessedAt": "2026-09-19"
    }
  ],
  "featured": true,
  "publishedAt": "2026-09-19",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
