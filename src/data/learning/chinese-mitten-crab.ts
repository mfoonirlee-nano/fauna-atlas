import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  "version": 1,
  "introduction": "中华绒螯蟹的两只螯看起来像戴了毛手套。它小的时候在淡水生长，长大后又来到较咸的河口繁殖。",
  "illustrations": [
    {
      "image": "./images/learning/chinese-mitten-crab/hairy-claws-and-bare-tips.webp",
      "title": "像毛手套的螯和较浅的螯尖",
      "alt": "AI 示意。中华绒螯蟹张开两只螯，螯上有浓密的深色刚毛，尖端露出浅色硬壳。",
      "caption": "找出螯上深色的刚毛，再顺着螯看到浅色的尖端。示意不按比例。",
      "credit": "Fauna Atlas · AI 生成解说示意图"
    }
  ],
  "sections": [
    {
      "key": "identity",
      "title": "认识它",
      "paragraphs": [
        "中华绒螯蟹的学名是 Eriocheir sinensis。它的身体比较扁，两只螯上可以看到浓密的刚毛。",
        "英文名里的“手套”，说的就是这两只毛绒绒的螯。"
      ],
      "images": [
        "./images/species/chinese-mitten-crab/02-observation.webp"
      ],
      "sources": [
        "https://animaldiversity.org/accounts/Eriocheir_sinensis/",
        "https://www.gbif.org/species/2225776"
      ]
    },
    {
      "key": "body",
      "title": "找找两只螯和八条步足",
      "paragraphs": [
        "它有两只在身前开合的螯。螯后面有四对步足，可以站在底上或踩过岸边。"
      ],
      "bodyParts": [
        {
          "name": "刚毛螯",
          "explanation": "两只螯上都有一片深色的刚毛，螯尖露着浅色的硬壳。"
        },
        {
          "name": "步足",
          "explanation": "和螯分开，关节能弯曲，帮助它越过泥岸和石块。"
        }
      ],
      "images": [
        "./images/learning/chinese-mitten-crab/hairy-claws-and-bare-tips.webp"
      ],
      "sources": [
        "https://animaldiversity.org/accounts/Eriocheir_sinensis/",
        "https://www.gbif.org/species/2225776"
      ]
    },
    {
      "key": "habitat",
      "title": "它的家在哪里",
      "paragraphs": [
        "中华绒螯蟹原生在中国和朝鲜半岛等地的淡水和河口水域。河道、泥岸和河口都可能在它一生中用到。",
        "部分个体会在岸边的泥里挖洞，也能沿水路或潮湿岸边移动。"
      ],
      "images": [
        "./images/species/chinese-mitten-crab/05-observation.webp"
      ],
      "sources": [
        "https://animaldiversity.org/accounts/Eriocheir_sinensis/",
        "https://www.gbif.org/species/2225776"
      ]
    },
    {
      "key": "foraging",
      "title": "在水底能找到什么吃的",
      "paragraphs": [
        "水生植物、小动物和有机碎屑，都是中华绒螯蟹可以吃的东西。",
        "它能用螯在底部夹取食物，再送到嘴边。"
      ],
      "images": [
        "./images/species/chinese-mitten-crab/06-observation.webp"
      ],
      "sources": [
        "https://animaldiversity.org/accounts/Eriocheir_sinensis/"
      ]
    },
    {
      "key": "dailyLife",
      "title": "它为什么会离开泥洞",
      "paragraphs": [
        "河岸的泥洞能让它躲藏。到了迁移的时候，中华绒螯蟹可以下水沿河移动，有时也会爬过岸边的一段路。"
      ],
      "images": [
        "./images/species/chinese-mitten-crab/04-observation.webp"
      ],
      "sources": [
        "https://animaldiversity.org/accounts/Eriocheir_sinensis/"
      ]
    },
    {
      "key": "growth",
      "title": "它长大后要去哪里",
      "paragraphs": [
        "较小的蟹可以进入上游的淡水，在那里长大。成熟后，它们会向下游移动，到较咸的河口水域繁殖。",
        "刚孵出的幼体会先在水里漂游，之后才逐渐变成带螯和步足的小蟹。"
      ],
      "sources": [
        "https://animaldiversity.org/accounts/Eriocheir_sinensis/"
      ]
    },
    {
      "key": "ecology",
      "title": "它到新的水域会怎样",
      "paragraphs": [
        "一些中华绒螯蟹曾被带到原生地之外。它们能在新的水道挖洞、取食，并与当地动物争用食物或空间。",
        "原生地的种群和后来进入其他水道的种群，可以从各地的记录分别了解。"
      ],
      "sources": [
        "https://animaldiversity.org/accounts/Eriocheir_sinensis/",
        "https://animaldiversity.org/accounts/Eriocheir_sinensis/#conservation_status"
      ]
    },
    {
      "key": "survival",
      "title": "它现在过得怎么样",
      "paragraphs": [
        "全球保护等级在这份档案里标为“未评估”（NE）。观察和管理时要先分清地点属于原生范围还是引入范围。",
        "在原来的水域观察，可以少干扰它和当地的小动物。"
      ],
      "sources": [
        "https://animaldiversity.org/accounts/Eriocheir_sinensis/",
        "https://animaldiversity.org/accounts/Eriocheir_sinensis/#conservation_status"
      ]
    }
  ],
  "observation": {
    "prompt": "先从近景找两只螯上的刚毛，再在另一幅图里找蟹踩着泥面的步足。",
    "note": "两幅是 AI 生成的科学情景。螯和步足的位置可比较，绒毛和足的大小不按比例。",
    "images": [
      "./images/species/chinese-mitten-crab/03-observation.webp",
      "./images/species/chinese-mitten-crab/04-observation.webp"
    ],
    "questions": [
      {
        "question": "“像戴手套”的是步足还是螯？",
        "answer": "两只螯上长着密密的刚毛，看起来像戴了毛手套。"
      },
      {
        "question": "哪些足用来在泥地上走？",
        "answer": "带大螯的一对足后面，有四对步足可以支撑身体和走动。"
      }
    ]
  }
} as const satisfies SpeciesLearningProfile;
