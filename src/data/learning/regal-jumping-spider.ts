import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  "version": 1,
  "introduction": "这种跳蛛的头前有一对特别大的眼睛。它能盯住附近的小虫，靠近后跳过去。",
  "illustrations": [
    {
      "image": "./images/learning/regal-jumping-spider/forward-facing-large-eyes.webp",
      "title": "头前中央的一对大眼睛",
      "alt": "AI 示意。成年雄性跳蛛的头部正面，中央一对黑色大眼睛，两侧露出较小的眼睛，下方有蓝绿色螯肢。",
      "caption": "比较正前方中央和两侧眼睛的大小，再找眼睛下方的螯肢。其他角度还可以看到更多小眼睛。示意不按比例。",
      "credit": "Fauna Atlas · AI 生成解说示意图"
    }
  ],
  "sections": [
    {
      "key": "identity",
      "title": "认识它",
      "paragraphs": [
        "这里的跳蛛指 Phidippus regius。它有八条足，头胸部和腹部之间收细。",
        "成年雄蛛常有黑白斑纹，螯肢可以反射蓝绿等颜色。雌蛛的颜色有橙褐、灰等变化。"
      ],
      "images": [
        "./images/species/regal-jumping-spider/06-observation.webp"
      ],
      "sources": [
        "https://ask.ifas.ufl.edu/publication/IN309",
        "https://www.gbif.org/species/5173161"
      ]
    },
    {
      "key": "body",
      "title": "大眼睛长在哪里",
      "paragraphs": [
        "头前朝向前方的中央一对眼睛特别大。它们的下方是能用来抓食物的螯肢。"
      ],
      "bodyParts": [
        {
          "name": "前方中央的大眼睛",
          "explanation": "帮助跳蛛看清面前的小猎物。"
        },
        {
          "name": "螯肢",
          "explanation": "在大眼睛下方。有时会呈现蓝绿一类会变亮的色泽。"
        }
      ],
      "images": [
        "./images/learning/regal-jumping-spider/forward-facing-large-eyes.webp"
      ],
      "sources": [
        "https://ask.ifas.ufl.edu/publication/IN309",
        "https://www.gbif.org/species/5173161"
      ]
    },
    {
      "key": "habitat",
      "title": "它的家在哪里",
      "paragraphs": [
        "它生活在美国东南部和加勒比海一些岛屿，在佛罗里达半岛的记录较多。",
        "灌木、棕榈和宽阔的树干表面，是成蛛可以行走和观察周围的地方。"
      ],
      "images": [
        "./images/species/regal-jumping-spider/01-cover.webp"
      ],
      "sources": [
        "https://ask.ifas.ufl.edu/publication/IN309",
        "https://www.gbif.org/species/5173161"
      ]
    },
    {
      "key": "foraging",
      "title": "它怎样捉到小动物",
      "paragraphs": [
        "它用眼睛找到小虫，再慢慢靠近。距离合适时，可以突然跳过去，用足和螯肢协助把猎物抓牢。"
      ],
      "images": [
        "./images/species/regal-jumping-spider/02-observation.webp"
      ],
      "sources": [
        "https://ask.ifas.ufl.edu/publication/IN309"
      ]
    },
    {
      "key": "dailyLife",
      "title": "跳出之前为什么要用丝",
      "paragraphs": [
        "它会先在身后固定一根丝，再跳到另一处。要是没跳中目标或滑下去，这根安全丝能帮助拦住身体。",
        "它也会在叶片缝隙等有遮蔽的地方，用丝做能休息的巢。"
      ],
      "images": [
        "./images/species/regal-jumping-spider/03-observation.webp",
        "./images/species/regal-jumping-spider/05-observation.webp"
      ],
      "sources": [
        "https://ask.ifas.ufl.edu/publication/IN309"
      ]
    },
    {
      "key": "growth",
      "title": "小跳蛛在哪里出生",
      "paragraphs": [
        "雌蛛把卵包在丝做的卵囊里。有的卵囊藏在卷叶附近或被保护起来的丝巢里。",
        "小蜘蛛从卵里出来，要经过多次蜕皮才长成。成年后，雌雄颜色也会有所差别。"
      ],
      "sources": [
        "https://ask.ifas.ufl.edu/publication/IN309"
      ]
    },
    {
      "key": "ecology",
      "title": "它和灌木上的小虫有什么关系",
      "paragraphs": [
        "它在树干或叶子上停留时，附近爬过和飞过的小动物里，有一部分可能成为它的食物。",
        "枝叶也能给跳蛛提供立足、躲藏和建丝巢的不同位置。"
      ],
      "sources": [
        "https://ask.ifas.ufl.edu/publication/IN309"
      ]
    },
    {
      "key": "survival",
      "title": "它现在过得怎么样",
      "paragraphs": [
        "全球等级在这份档案里标为“未评估”（NE）。佛罗里达有较多观察记录，其他地方的数量和变化还需要分别调查。",
        "从叶外就能找丝巢的边缘，也可以等跳蛛自己出现。"
      ],
      "sources": [
        "https://ask.ifas.ufl.edu/publication/IN309",
        "https://www.gbif.org/species/5173161"
      ]
    }
  ],
  "observation": {
    "prompt": "在一个近景里找最显眼的一对眼睛，再在另一幅看它站在枝叶上的姿态。",
    "note": "两幅是 AI 生成的科学情景。眼睛和脚的位置可以对照，起跳只能通过连续影像查看。",
    "images": [
      "./images/species/regal-jumping-spider/02-observation.webp",
      "./images/species/regal-jumping-spider/03-observation.webp"
    ],
    "questions": [
      {
        "question": "最显眼的大眼睛在头的什么位置？",
        "answer": "在头部正前方的中央，左右各一只。"
      },
      {
        "question": "安全丝能在什么时候起作用？",
        "answer": "跳蛛失足或没有跳到目标时，先固定的丝能帮它免于直接掉到下方。"
      }
    ]
  }
} as const satisfies SpeciesLearningProfile;
