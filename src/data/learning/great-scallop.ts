import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  "version": 1,
  "introduction": "大扇贝有两片扇形的壳。一张开壳，就有机会看见壳边的许多小眼睛。",
  "illustrations": [
    {
      "image": "./images/learning/great-scallop/eyes-along-mantle-edge.webp",
      "title": "小眼睛排在软软的壳边",
      "alt": "AI 示意。大扇贝略张双壳，柔软的边缘露出一排细小的深蓝色眼点和细触手。",
      "caption": "沿两片壳张开的地方找排成小点的眼睛。它们长在柔软的外套膜上。图中将壳边放大，便于找眼睛的位置。",
      "credit": "Fauna Atlas · AI 生成解说示意图"
    }
  ],
  "sections": [
    {
      "key": "identity",
      "title": "认识它",
      "paragraphs": [
        "大扇贝的学名是 Pecten maximus。两片壳合在一起，呈扇子一样的轮廓，壳上的粗肋从窄处向外散开。",
        "它平常卧在海底，较平的一片在上方，鼓得更多的一片托住下方。"
      ],
      "images": [
        "./images/species/great-scallop/02-observation.webp"
      ],
      "sources": [
        "https://www.marlin.ac.uk/species/detail/1398",
        "https://www.gbif.org/species/2285980"
      ]
    },
    {
      "key": "body",
      "title": "壳边为什么有一排小点",
      "paragraphs": [
        "大扇贝张壳时，从壳缘可以看到柔软的外套膜。许多小眼睛长在膜的边缘，还有细细的触手伸出来。"
      ],
      "bodyParts": [
        {
          "name": "扇形双壳",
          "explanation": "左右两片壳在窄处铰接，能活动开合。"
        },
        {
          "name": "眼睛",
          "explanation": "许多细小的眼睛沿外套膜的边缘排列，能察觉附近明暗和移动。"
        }
      ],
      "images": [
        "./images/learning/great-scallop/eyes-along-mantle-edge.webp"
      ],
      "sources": [
        "https://www.marlin.ac.uk/species/detail/1398",
        "https://www.macduff-aquarium.org.uk/explore/fish-finder/king-scallop"
      ]
    },
    {
      "key": "habitat",
      "title": "它的家在哪里",
      "paragraphs": [
        "大扇贝生活在东北大西洋的许多沿岸海底。它常在沙砾底上，用较鼓的一片壳贴着浅凹处。",
        "栖息地会受到水流、底质和附近海域条件的影响。"
      ],
      "images": [
        "./images/species/great-scallop/04-observation.webp"
      ],
      "sources": [
        "https://www.marlin.ac.uk/species/detail/1398",
        "https://www.gbif.org/species/2285980"
      ]
    },
    {
      "key": "foraging",
      "title": "海水里怎样找食物",
      "paragraphs": [
        "海水带着许多肉眼难辨的小生物和细小颗粒。大扇贝让水从张开的壳口流过，把可以吃的颗粒筛出来。",
        "浮游植物和悬浮的有机颗粒都是它能取食的东西。"
      ],
      "sources": [
        "https://www.marlin.ac.uk/species/detail/1398",
        "https://www.macduff-aquarium.org.uk/explore/fish-finder/king-scallop"
      ]
    },
    {
      "key": "dailyLife",
      "title": "扇贝能游起来吗",
      "paragraphs": [
        "大扇贝大部分时间卧在海底。遇到干扰时，两片壳可以快速合拢，把水从靠近铰合处的两边排出。",
        "排水反推身体，能带它短距离游开。"
      ],
      "images": [
        "./images/species/great-scallop/05-observation.webp"
      ],
      "sources": [
        "https://www.marlin.ac.uk/species/detail/1398",
        "https://www.macduff-aquarium.org.uk/explore/fish-finder/king-scallop"
      ]
    },
    {
      "key": "growth",
      "title": "小扇贝一开始在哪里",
      "paragraphs": [
        "卵发育成幼体后，幼体可以在海水里漂一段时间。这个阶段的水流会影响它们被带到哪里。",
        "之后小扇贝逐渐到海底生活。成体常在适合的沙砾上停留。"
      ],
      "sources": [
        "https://www.marlin.ac.uk/species/detail/1398"
      ]
    },
    {
      "key": "ecology",
      "title": "海星靠近时会怎样",
      "paragraphs": [
        "有些海星会捕食扇贝。大扇贝的眼睛能感受附近的影子和移动，有时会闭壳或游走。",
        "滤食时流经身体的海水，带来了它需要的食物。"
      ],
      "sources": [
        "https://www.marlin.ac.uk/species/detail/1398",
        "https://www.macduff-aquarium.org.uk/explore/fish-finder/king-scallop"
      ]
    },
    {
      "key": "survival",
      "title": "它现在过得怎么样",
      "paragraphs": [
        "这份档案把全球等级标为“未评估”（NE）。一些地区有扇贝资源调查和渔业管理，能提供当地的记录。",
        "了解海底的状态，需要一起记录扇贝出现的地方和它常用的底质。"
      ],
      "sources": [
        "https://www.marlin.ac.uk/species/detail/1398",
        "https://www.macduff-aquarium.org.uk/explore/fish-finder/king-scallop"
      ]
    }
  ],
  "observation": {
    "prompt": "从张开的壳边找小眼睛，再用另一幅图看看它贴着海底的壳是哪一片。",
    "note": "两幅是 AI 生成的科学情景。眼睛和两片壳可用来寻找相对位置。",
    "images": [
      "./images/species/great-scallop/03-observation.webp",
      "./images/species/great-scallop/04-observation.webp"
    ],
    "questions": [
      {
        "question": "许多小眼睛长在硬壳上，还是长在软软的外套膜边？",
        "answer": "眼睛沿软软的外套膜边缘排列。"
      },
      {
        "question": "大扇贝卧在海底时，哪一片壳通常朝上？",
        "answer": "较平的一片朝上，较鼓的一片靠着海底。"
      }
    ]
  }
} as const satisfies SpeciesLearningProfile;
