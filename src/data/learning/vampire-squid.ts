import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  "version": 1,
  "introduction": "幽灵蛸在深海水中伸出细丝，接住缓缓从上方落下的碎屑。它的八条腕之间连着一层柔软的薄膜。",
  "illustrations": [
    {
      "image": "./images/learning/vampire-squid/eight-webbed-arms.webp",
      "title": "看看宽阔的腕间膜",
      "alt": "AI 示意。幽灵蛸漂在水里，暗红色的几条腕之间连着展开的薄膜。",
      "caption": "顺着一条腕看到另一条腕，能看见相邻腕之间连着柔软的膜。透视下有些腕会重叠。示意不按比例。",
      "credit": "Fauna Atlas · AI 生成解说示意图"
    }
  ],
  "sections": [
    {
      "key": "identity",
      "title": "认识它",
      "paragraphs": [
        "幽灵蛸的学名是 Vampyroteuthis infernalis，是一种头足动物。远远看去，它有一个暗红或褐色的身体和几条细长的腕。",
        "它的身体两侧有一对小鳍，腕之间还有一层连起来的薄膜。"
      ],
      "images": [
        "./images/species/vampire-squid/02-body.webp"
      ],
      "sources": [
        "https://www.mbari.org/animal/vampire-squid/",
        "https://www.marinespecies.org/aphia.php?p=taxdetails&id=141887"
      ]
    },
    {
      "key": "body",
      "title": "八条腕怎样连在一起",
      "paragraphs": [
        "幽灵蛸的八条腕并排伸出，靠近身体的地方被腕间膜连起来。腕的末端可以伸到膜外。"
      ],
      "bodyParts": [
        {
          "name": "腕间膜",
          "explanation": "柔软的膜连接相邻的腕，张开时可在腕之间形成宽阔的薄面。"
        },
        {
          "name": "取食细丝",
          "explanation": "它还可以伸出一对很细的丝状结构，捞到碎屑后收回。"
        }
      ],
      "images": [
        "./images/learning/vampire-squid/eight-webbed-arms.webp"
      ],
      "sources": [
        "https://www.mbari.org/animal/vampire-squid/",
        "https://doi.org/10.1098/rspb.2012.1357"
      ]
    },
    {
      "key": "habitat",
      "title": "它的家在哪里",
      "paragraphs": [
        "它在远离海面的深水层活动，常生活在氧气含量很低的地方。上方落下的碎屑会经过这片水。",
        "蒙特雷湾水族研究所记录的不少个体生活在数百米深的水层，分布记录也来自其他海域。"
      ],
      "images": [
        "./images/species/vampire-squid/06-habitat.webp"
      ],
      "sources": [
        "https://www.mbari.org/animal/vampire-squid/",
        "https://obis.org/taxon/141887"
      ]
    },
    {
      "key": "foraging",
      "title": "它为什么要接海雪",
      "paragraphs": [
        "海雪是从上层水里向下落的细碎东西，比如小生物的残屑。幽灵蛸把很细的丝伸进水中，碎屑会粘在上面。",
        "它收回细丝，再把附着的颗粒聚成小团，带到嘴边。"
      ],
      "images": [
        "./images/species/vampire-squid/03-feeding.webp"
      ],
      "sources": [
        "https://doi.org/10.1098/rspb.2012.1357",
        "https://www.mbari.org/animal/vampire-squid/"
      ]
    },
    {
      "key": "dailyLife",
      "title": "遇到威胁会做什么",
      "paragraphs": [
        "遇到威胁时，幽灵蛸可以把连在一起的腕向身体后方翻起，像把自己裹住。腕内侧会露出柔软的小突起。",
        "它的腕尖有时也能亮起来，遇到强烈干扰时还能释放发光的黏液。"
      ],
      "images": [
        "./images/species/vampire-squid/04-cloak.webp",
        "./images/species/vampire-squid/05-light.webp"
      ],
      "sources": [
        "https://www.mbari.org/animal/vampire-squid/",
        "https://doi.org/10.1098/rspb.2012.1357"
      ]
    },
    {
      "key": "growth",
      "title": "幽灵蛸会分几次产卵吗",
      "paragraphs": [
        "研究人员观察了雌性幽灵蛸的标本，发现它有分多次产卵的迹象。每次产过之后，还可能有一段时间再产下一批。",
        "深海里很难连续追踪一只动物，这类发现主要来自研究者对标本的比较。"
      ],
      "sources": [
        "https://www.mbari.org/animal/vampire-squid/",
        "https://doi.org/10.1016/j.cub.2015.02.018"
      ]
    },
    {
      "key": "ecology",
      "title": "深海的食物从哪里来",
      "paragraphs": [
        "水面附近许多生物留下的碎片会往下落。幽灵蛸把经过身边的有机颗粒吃掉，正好用上了这些从更浅水层带下来的食物。",
        "研究者用遥控潜水器拍下它伸出细丝的样子，帮助辨认它的取食方法。"
      ],
      "sources": [
        "https://doi.org/10.1098/rspb.2012.1357",
        "https://www.mbari.org/animal/vampire-squid/",
        "https://www.mbari.org/news/mbari-researchers-discover-what-vampire-squids-eat-its-not-what-you-think/"
      ]
    },
    {
      "key": "survival",
      "title": "它现在过得怎么样",
      "paragraphs": [
        "这份档案将全球处境标为“未评估”（NE）。记录深海不同水层的动物、海雪和含氧量，有助于了解它生活的环境和种群变化。"
      ],
      "sources": [
        "https://obis.org/taxon/141887",
        "https://www.mbari.org/animal/vampire-squid/"
      ]
    }
  ],
  "observation": {
    "prompt": "找出水里很细的取食丝，再在另一幅图中找翻起来包住身体的腕间膜。",
    "note": "两幅是 AI 生成的科学情景，分别帮助辨认收集海雪的细丝和受干扰时的腕间膜。",
    "images": [
      "./images/species/vampire-squid/03-feeding.webp",
      "./images/species/vampire-squid/04-cloak.webp"
    ],
    "questions": [
      {
        "question": "幽灵蛸靠什么收集海雪？",
        "answer": "它伸出细长的取食丝，让有机碎屑粘上去。"
      },
      {
        "question": "腕间膜平时连在哪，翻起时又能做什么？",
        "answer": "膜连在相邻的腕之间。腕向后翻时，膜可以裹住头和柔软的躯干。"
      }
    ]
  }
} as const satisfies SpeciesLearningProfile;
