import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  "version": 1,
  "introduction": "双斑蟋蟀的深色翅背上有一对浅色斑。雄虫用前翅摩擦发声，双斑蟋蟀接收声音的器官则长在前腿。",
  "illustrations": [
    {
      "image": "./images/learning/two-spotted-cricket/paired-forewing-spots.webp",
      "title": "找找翅根的两块浅斑",
      "alt": "AI 教学示意。双斑蟋蟀的两片前翅合在背上，靠近头部的一端各有一个浅黄色斑点。",
      "caption": "沿背上两片前翅往头部看，看看两块浅斑分别在哪里。示意不按比例。",
      "credit": "Fauna Atlas · AI 生成解说示意图"
    }
  ],
  "sections": [
    {
      "key": "identity",
      "title": "认识它",
      "paragraphs": [
        "双斑蟋蟀的学名是 Gryllus bimaculatus。成虫的翅多为深色，靠近前翅根部能看到一对浅色斑。",
        "长触角和粗壮的后腿也能帮助你在草间认出蟋蟀的轮廓。"
      ],
      "images": [
        "./images/species/two-spotted-cricket/02-body.webp"
      ],
      "sources": [
        "https://orthoptera.speciesfile.org/otus/829311",
        "https://www.gbif.org/species/1713034"
      ]
    },
    {
      "key": "body",
      "title": "身体哪里最有辨识度",
      "paragraphs": [
        "它有三对足。靠前的一对足上有负责听声的鼓膜，粗壮的最后一对足能帮助它跳跃。"
      ],
      "bodyParts": [
        {
          "name": "前翅浅斑",
          "explanation": "左右两个浅色斑紧挨着前翅靠近头部的一端。"
        },
        {
          "name": "前腿的鼓膜",
          "explanation": "小小的膜能随声音振动，长在两只前腿上。"
        }
      ],
      "images": [
        "./images/learning/two-spotted-cricket/paired-forewing-spots.webp"
      ],
      "sources": [
        "https://orthoptera.speciesfile.org/otus/829311",
        "https://orthoptera.org.uk/species/gryllus-bimaculatus",
        "https://pubmed.ncbi.nlm.nih.gov/30828748/"
      ]
    },
    {
      "key": "habitat",
      "title": "它的家在哪里",
      "paragraphs": [
        "双斑蟋蟀见于南欧、非洲和亚洲等地。它常在温暖的草地和开阔地面活动，也能躲进石块下的缝隙。"
      ],
      "images": [
        "./images/species/two-spotted-cricket/06-habitat.webp"
      ],
      "sources": [
        "https://orthoptera.org.uk/species/gryllus-bimaculatus",
        "https://portals.iucn.org/library/sites/library/files/documents/rl-4-021.pdf",
        "https://www.gbif.org/species/1713034"
      ]
    },
    {
      "key": "foraging",
      "title": "它在地表找些什么",
      "paragraphs": [
        "它能吃不同种类的食物。植物碎屑、一些植物组织和小动物，都可能进入它的食谱。",
        "它在地表能遇到哪些食物，会随着周围有什么而改变。"
      ],
      "sources": [
        "https://orthoptera.org.uk/species/gryllus-bimaculatus"
      ]
    },
    {
      "key": "dailyLife",
      "title": "声音是怎么响起来的",
      "paragraphs": [
        "雄虫把两片前翅稍稍抬起。一片翅上的小齿擦过另一片翅上的边缘，引起的振动能发出声音。",
        "鸣叫能帮助同伴相互寻找。研究者记录到，争斗、招引同伴和求偶时的叫声节奏各有变化。"
      ],
      "images": [
        "./images/species/two-spotted-cricket/04-behavior.webp"
      ],
      "sources": [
        "https://www.sciencedirect.com/science/article/pii/S0022191021001098",
        "https://orthoptera.org.uk/species/gryllus-bimaculatus"
      ]
    },
    {
      "key": "growth",
      "title": "小蟋蟀会变成蛹吗",
      "paragraphs": [
        "从卵里出来的小蟋蟀叫若虫，有六条腿和长触角。它会多次蜕皮，翅从短翅芽渐渐长成。",
        "若虫接着长成有翅的成虫，中间没有蛹期。图里大小两只分别展示不同的生长阶段。"
      ],
      "images": [
        "./images/species/two-spotted-cricket/05-life.webp"
      ],
      "sources": [
        "https://www.nature.com/articles/s41467-022-28624-x",
        "https://pubmed.ncbi.nlm.nih.gov/30828748/"
      ]
    },
    {
      "key": "ecology",
      "title": "地上的缝隙有什么用",
      "paragraphs": [
        "地面有种子、落叶和昆虫等食物。草根、石块底下和地面缝隙还能成为它的藏身处。",
        "它能靠两条粗壮后腿跳开。留意它落在哪里，比追着抓更容易观察它怎样用腿。"
      ],
      "sources": [
        "https://orthoptera.org.uk/species/gryllus-bimaculatus",
        "https://orthoptera.speciesfile.org/otus/829311"
      ]
    },
    {
      "key": "survival",
      "title": "它现在过得怎么样",
      "paragraphs": [
        "世界自然保护联盟（IUCN）2016 年出版的欧洲直翅目红色名录，把双斑蟋蟀列为欧洲区域“无危”（LC）。",
        "这一等级来自欧洲调查。亚洲和非洲种群的处境需要看当地资料。"
      ],
      "sources": [
        "https://portals.iucn.org/library/sites/library/files/documents/rl-4-021.pdf"
      ]
    }
  ],
  "observation": {
    "prompt": "先在伏在地面的成虫背上找浅色斑。再看另一幅，找雄虫抬起的是翅还是腿。",
    "note": "两幅是 AI 生成的生活场景，可以帮助对比前翅合起和抬起的位置，也能寻找浅色斑。",
    "images": [
      "./images/species/two-spotted-cricket/02-body.webp",
      "./images/species/two-spotted-cricket/04-behavior.webp"
    ],
    "questions": [
      {
        "question": "“双斑”长在蟋蟀的哪个部位？",
        "answer": "两个浅斑都在背上，分别靠近两片前翅的根部。"
      },
      {
        "question": "鸣叫的雄虫会摩擦什么部位？",
        "answer": "两片前翅的结构相互摩擦发声。"
      }
    ]
  }
} as const satisfies SpeciesLearningProfile;
