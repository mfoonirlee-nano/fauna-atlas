import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  "version": 1,
  "introduction": "采到花粉的东方蜜蜂会把花粉聚成团，带回蜂巢。找到食物的工蜂还会用摆尾舞指路。",
  "illustrations": [
    {
      "image": "./images/learning/eastern-honey-bee/worker-pollen-basket.webp",
      "title": "工蜂后腿的花粉篮",
      "alt": "AI 解说示意。东方蜜蜂工蜂停在浅色花朵上，一条后腿外侧带有金黄色花粉团。",
      "caption": "花粉团贴在后腿较宽的一节外侧。沿这条腿往下看，还能找到伸向花瓣的细脚。示意不按比例。",
      "credit": "Fauna Atlas · AI 生成解说示意图"
    }
  ],
  "sections": [
    {
      "key": "identity",
      "title": "认识它",
      "paragraphs": [
        "东方蜜蜂的学名是 Apis cerana。一个蜂群里有负责产卵的蜂王、承担采集和育幼等工作的工蜂，也有参与繁殖的雄蜂。",
        "“中华蜜蜂”通常指东方蜜蜂里的一个亚种，也就是这个物种里的一类地方种群。"
      ],
      "images": [
        "./images/species/eastern-honey-bee/02-body.webp"
      ],
      "sources": [
        "https://www.gbif.org/species/1341979",
        "https://labs.biology.ucsd.edu/nieh/papers/ThaiHoneybeesPageProofs.pdf"
      ]
    },
    {
      "key": "body",
      "title": "花粉篮藏在哪里",
      "paragraphs": [
        "工蜂访花时，身上的细毛会沾上花粉。它用腿把花粉梳到一起，再把花粉团带在后腿上。"
      ],
      "bodyParts": [
        {
          "name": "细毛",
          "explanation": "花粉容易沾在细毛上。"
        },
        {
          "name": "后腿的花粉篮",
          "explanation": "外侧较宽的一节和边缘的长毛能托住采来的花粉团。"
        }
      ],
      "images": [
        "./images/learning/eastern-honey-bee/worker-pollen-basket.webp"
      ],
      "sources": [
        "https://labs.biology.ucsd.edu/nieh/papers/ThaiHoneybeesPageProofs.pdf"
      ]
    },
    {
      "key": "habitat",
      "title": "蜂群在哪里安家",
      "paragraphs": [
        "东方蜜蜂原生在亚洲多地。野生蜂群常利用树洞等有遮蔽的空腔，在里面筑起一片片蜡脾。",
        "泰国一些红树林也有东方蜜蜂。那里的树木提供巢址，开花植物提供食物。"
      ],
      "images": [
        "./images/species/eastern-honey-bee/06-habitat.webp"
      ],
      "sources": [
        "https://www.gbif.org/species/1341979",
        "https://labs.biology.ucsd.edu/nieh/papers/ThaiHoneybeesPageProofs.pdf",
        "https://iucn.org/news/asia/201612/bees-income-generator-and-mangrove-conservation-tool-community-thailand"
      ]
    },
    {
      "key": "foraging",
      "title": "在花里找些什么",
      "paragraphs": [
        "工蜂从花中获取花蜜和花粉。花蜜能给蜂群提供能量，花粉也为育幼提供养分。",
        "花粉在回巢前可以聚成紧实的小团。顺着这只工蜂的身体从头往后看，能找到它伸在腹部旁的后腿。"
      ],
      "images": [
        "./images/species/eastern-honey-bee/03-detail.webp"
      ],
      "sources": [
        "https://labs.biology.ucsd.edu/nieh/papers/ThaiHoneybeesPageProofs.pdf"
      ]
    },
    {
      "key": "dailyLife",
      "title": "怎样告诉同伴食物在哪",
      "paragraphs": [
        "工蜂发现食物后，有时会回巢走出重复的路线，一边走一边快速摆动腹部，这叫摆尾舞。",
        "摆尾的方向能传递食物相对于太阳的方向。每次摆尾持续多久，也能提供距离线索。"
      ],
      "sources": [
        "https://link.springer.com/article/10.1007/s13592-023-00990-5",
        "https://labs.biology.ucsd.edu/nieh/papers/ThaiHoneybeesPageProofs.pdf"
      ]
    },
    {
      "key": "growth",
      "title": "小蜜蜂在什么地方长大",
      "paragraphs": [
        "蜂王把卵产在小小的巢房里。卵孵成幼虫后，工蜂会送来食物。",
        "幼虫继续长大，在巢房里化蛹。长成的蜜蜂离开巢房后，才会和成年同伴一起活动。"
      ],
      "images": [
        "./images/species/eastern-honey-bee/05-life.webp"
      ],
      "sources": [
        "https://labs.biology.ucsd.edu/nieh/papers/ThaiHoneybeesPageProofs.pdf"
      ]
    },
    {
      "key": "ecology",
      "title": "花粉也会搭一程",
      "paragraphs": [
        "工蜂飞到另一朵花上时，身上散落的花粉有机会碰到新的花。这能帮助一些植物结出果实和种子。",
        "泰国有社区把保留红树林和照顾当地的东方蜜蜂结合起来。"
      ],
      "sources": [
        "https://labs.biology.ucsd.edu/nieh/papers/ThaiHoneybeesPageProofs.pdf",
        "https://iucn.org/news/asia/201612/bees-income-generator-and-mangrove-conservation-tool-community-thailand"
      ]
    },
    {
      "key": "survival",
      "title": "它现在过得怎么样",
      "paragraphs": [
        "全球处境在本档案里标为“未评估”（NE）。泰国红树林的社区记录讲的是一个地区，判断各地野生蜂群的变化还需要当地调查。",
        "不同季节开花的本地植物和适合筑巢的地方，都能给蜂群留下生活空间。"
      ],
      "sources": [
        "https://labs.biology.ucsd.edu/nieh/papers/ThaiHoneybeesPageProofs.pdf",
        "https://iucn.org/news/asia/201612/bees-income-generator-and-mangrove-conservation-tool-community-thailand"
      ]
    }
  ],
  "observation": {
    "prompt": "在花上找找东方蜜蜂的后腿，再看看巢脾上的一格格小房。",
    "note": "两幅是 AI 生成的生活场景，适合找后腿花粉团和蜂巢的巢房。",
    "images": [
      "./images/species/eastern-honey-bee/03-detail.webp",
      "./images/species/eastern-honey-bee/05-life.webp"
    ],
    "questions": [
      {
        "question": "黄色花粉团靠近哪一对腿？",
        "answer": "靠近后腿。工蜂把采来的花粉团聚在后腿的花粉篮上。"
      },
      {
        "question": "蜂巢里的小房能做什么？",
        "answer": "有些巢房可以让卵、幼虫和蛹在里面成长。蜂群也会用一些巢房储存食物。"
      }
    ]
  }
} as const satisfies SpeciesLearningProfile;
