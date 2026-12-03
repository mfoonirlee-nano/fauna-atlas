import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  "version": 1,
  "introduction": "红胸水萤会在水边的夜色里发出一闪一闪的光。它的幼虫先在浅水里生活，后来会爬到土岸上化蛹。",
  "illustrations": [
    {
      "image": "./images/learning/heike-firefly/abdominal-lantern.webp",
      "title": "光从腹部末端亮起",
      "alt": "AI 解说示意。红胸水萤停在草叶边，红色前胸在头后，腹部后端下方有小片浅黄绿色。",
      "caption": "先沿触角找到头，再往另一头找发光的部位。图里只画出光亮的一刻。示意不按比例。",
      "credit": "Fauna Atlas · AI 生成解说示意图"
    }
  ],
  "sections": [
    {
      "key": "identity",
      "title": "认识它",
      "paragraphs": [
        "红胸水萤是萤火虫的一种，现用学名是 Aquatica lateralis。以前的资料也会用 Luciola lateralis 指它。",
        "成年红胸水萤的头后方有一块带红色的前胸背板，背上有两片深色鞘翅。"
      ],
      "images": [
        "./images/species/heike-firefly/02-body.webp"
      ],
      "sources": [
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC10817006/"
      ]
    },
    {
      "key": "body",
      "title": "光是从哪里发出来的",
      "paragraphs": [
        "成虫的腹部末端下方有能发光的器官。翅背靠前的一块红色，可以用来找到它的头朝向哪里。"
      ],
      "bodyParts": [
        {
          "name": "腹末的发光器官",
          "explanation": "在靠尾端的腹部下方，能发出短短的闪光。"
        },
        {
          "name": "深色鞘翅",
          "explanation": "背上的硬翅盖住下面用于飞行的翅。"
        }
      ],
      "images": [
        "./images/learning/heike-firefly/abdominal-lantern.webp"
      ],
      "sources": [
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC10817006/",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC9918520/"
      ]
    },
    {
      "key": "habitat",
      "title": "水和岸都是它的家",
      "paragraphs": [
        "在日本、朝鲜半岛和西伯利亚等地有红胸水萤的记录。幼虫住在稻田、池塘和湿地附近水流缓慢的浅水里。",
        "分类研究还记录了中国的相似种群。研究者仍在找当地幼虫，帮助确认它们的身份。"
      ],
      "images": [
        "./images/species/heike-firefly/06-habitat.webp"
      ],
      "sources": [
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC10817006/",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC6191289/"
      ]
    },
    {
      "key": "foraging",
      "title": "幼虫在水里找什么",
      "paragraphs": [
        "幼虫常在水底寻找淡水小螺。它的身体有一节节细小的结构，两侧可以看到帮助它在水里呼吸的外鳃。"
      ],
      "images": [
        "./images/species/heike-firefly/05-life.webp"
      ],
      "sources": [
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC6191289/",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC9918520/"
      ]
    },
    {
      "key": "dailyLife",
      "title": "夜里怎样找到同伴",
      "paragraphs": [
        "雌雄成虫都能用一闪一闪的光传递信号。闪一下多久、两下之间停多久，都可以是研究者观察的线索。",
        "一张静止的图能帮你找到哪里发光。想比较闪光的节奏，需要连续观察。"
      ],
      "images": [
        "./images/species/heike-firefly/04-behavior.webp"
      ],
      "sources": [
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC9918520/",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC10817006/"
      ]
    },
    {
      "key": "growth",
      "title": "从水里到土岸",
      "paragraphs": [
        "红胸水萤会经过卵、幼虫、蛹和成虫四个阶段。长大的幼虫爬出水，在水边湿润的土里化蛹。",
        "成虫出现后会在岸边和水边上方活动。这样，水下、土岸和水边的植物在它一生中各有用途。"
      ],
      "sources": [
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC6191289/",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC10817006/"
      ]
    },
    {
      "key": "ecology",
      "title": "为什么需要湿润的岸",
      "paragraphs": [
        "淡水小螺和水下幼虫都要在水里生活。岸上有湿润的泥土，才能给离水的幼虫提供化蛹的位置。",
        "保留浅水和土岸，可以让幼虫从水下长到会飞的阶段。"
      ],
      "sources": [
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC6191289/",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC9918520/"
      ]
    },
    {
      "key": "survival",
      "title": "它现在过得怎么样",
      "paragraphs": [
        "这份档案将全球处境标为“未评估”（NE）。研究者要比较记录，才知道各地稻田和湿地里的种群怎么变化。",
        "在水边观察时，可以留意哪些地段有浅水、软土和草丛。夜里给这些地方留一些暗处，也便于萤火虫用光交流。"
      ],
      "sources": [
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC10817006/",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC6191289/",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC9918520/"
      ]
    }
  ],
  "observation": {
    "prompt": "找成虫腹部末端亮起的位置，再找水面下的分节幼虫。",
    "note": "两幅是 AI 生成的生活场景。它们可以帮助比较成虫和幼虫的样子，也可以寻找图里成虫发光的位置。",
    "images": [
      "./images/species/heike-firefly/03-detail.webp",
      "./images/species/heike-firefly/05-life.webp"
    ],
    "questions": [
      {
        "question": "亮点靠近头部还是腹部末端？",
        "answer": "亮点靠近腹部末端。头前能找到细长的触角。"
      },
      {
        "question": "幼虫住在水里，在哪里化蛹？",
        "answer": "长大的幼虫会爬到岸上，在水边湿润的土里化蛹。"
      }
    ]
  }
} as const satisfies SpeciesLearningProfile;
