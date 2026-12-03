import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  "version": 1,
  "introduction": "家蚕小时候吃桑叶。长大的幼虫吐丝织成茧，再在里面变成蛹。后来，带翅的家蚕蛾会从茧里出来。",
  "illustrations": [
    {
      "image": "./images/learning/domestic-silkworm/larva-cocoon-and-pupa.webp",
      "title": "幼虫、蚕茧和茧里的蛹",
      "alt": "AI 解说示意。左边是桑叶上的家蚕幼虫，中间是完整白茧，右边打开的茧里有一只棕色蛹。",
      "caption": "幼虫把自己包进丝茧，之后在里面化蛹。图中打开丝茧展示里面的蛹，各阶段按示意大小绘制。",
      "credit": "Fauna Atlas · AI 生成解说示意图"
    }
  ],
  "sections": [
    {
      "key": "identity",
      "title": "认识它",
      "paragraphs": [
        "家蚕是一种由人长期饲养、选育的昆虫，学名是 Bombyx mori。吐丝结茧的是幼虫，长成后的成虫叫家蚕蛾。",
        "家蚕和东亚野生的野桑蚕是近亲。研究支持，家蚕的主要驯化谱系在中国形成。"
      ],
      "sources": [
        "https://www.nature.com/articles/s41467-022-33366-x",
        "https://www.naro.go.jp/english/Information/laboratory/nias/165757.html",
        "https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=7091&lvl=0"
      ]
    },
    {
      "key": "body",
      "title": "看看它的身体",
      "paragraphs": [
        "蚕为了结茧会先把吐出的细丝固定到周围，再摆动头部，渐渐吐丝包住自己。"
      ],
      "sources": [
        "https://www.naro.go.jp/english/Information/laboratory/nias/165757.html",
        "https://www.fao.org/4/x2099e/x2099e03.htm"
      ],
      "images": [
        "./images/species/domestic-silkworm/04-larva-spinning-silk-scaffold.webp"
      ],
      "bodyParts": [
        {
          "name": "吐丝器",
          "explanation": "在幼虫头部，丝从这里出来，一圈圈铺成茧。"
        },
        {
          "name": "足",
          "explanation": "幼虫用足抓住桑叶或支架，方便取食和结茧。"
        },
        {
          "name": "成虫的翅",
          "explanation": "家蚕蛾有翅，可以振翅，通常无法靠翅持续飞行。"
        }
      ]
    },
    {
      "key": "habitat",
      "title": "家蚕住在哪里",
      "paragraphs": [
        "现在的家蚕靠人工供食和照料。桑园种桑树供幼虫吃，蚕室的蚕座给幼虫留出生长空间。人们也会提供可以挂住丝的支架，让熟蚕结茧。",
        "许多地方有养蚕或保存家蚕品种的设施。这些是人工饲养记录。"
      ],
      "sources": [
        "https://www.naro.go.jp/english/Information/laboratory/nias/165757.html",
        "https://www.nature.com/articles/s41467-022-33366-x",
        "https://www.fao.org/4/x2099e/x2099e02.htm"
      ],
      "images": [
        "./images/species/domestic-silkworm/06-germplasm-line-rearing.webp"
      ]
    },
    {
      "key": "foraging",
      "title": "它什么时候吃桑叶",
      "paragraphs": [
        "蚕宝宝在幼虫阶段会用口器咬下小片桑叶。幼虫一点点长大，需要越来越多食物。准备结茧时，它会停止进食。",
        "从茧里出来的家蚕蛾不再取食，依靠幼虫时积累的养分生活和繁殖。"
      ],
      "sources": [
        "https://www.naro.go.jp/english/Information/laboratory/nias/165757.html",
        "https://www.fao.org/4/x2099e/x2099e02.htm"
      ],
      "images": [
        "./images/species/domestic-silkworm/02-mature-larva-mulberry-feeding.webp"
      ]
    },
    {
      "key": "dailyLife",
      "title": "它怎样从叶片来到茧里",
      "paragraphs": [
        "幼虫大部分时间在能吃到桑叶的地方活动。长到最后一个阶段，会找能挂住丝的地方，用头部来回铺丝。茧里的蛹静静待着，身体还在发生变化。"
      ],
      "sources": [
        "https://www.naro.go.jp/english/Information/laboratory/nias/165757.html",
        "https://www.fao.org/4/x2099e/x2099e02.htm"
      ]
    },
    {
      "key": "growth",
      "title": "蚕茧里藏着哪一个阶段",
      "paragraphs": [
        "家蚕从卵孵成幼虫，幼虫通常蜕皮四次，共经历五个生长阶段。五龄幼虫在末期吐丝成茧，之后在茧里面变成蛹。",
        "蛹继续发育，成虫最后从茧中出来。外面的丝壳叫茧，里面发生变化的动物叫蛹。"
      ],
      "sources": [
        "https://www.naro.go.jp/english/Information/laboratory/nias/165757.html",
        "https://www.fao.org/4/x2099e/x2099e02.htm"
      ],
      "images": [
        "./images/learning/domestic-silkworm/larva-cocoon-and-pupa.webp",
        "./images/species/domestic-silkworm/03-first-instar-hatching-from-eggs.webp"
      ]
    },
    {
      "key": "ecology",
      "title": "桑树、人和家蚕",
      "paragraphs": [
        "桑树的叶子给幼虫提供食物，家蚕用幼虫期积累的养分结成丝茧。人们栽桑、养蚕，也利用茧丝做丝织品。",
        "人们还会保存不同家蚕品种，有些品种的茧色或丝的粗细有差别。"
      ],
      "sources": [
        "https://www.naro.go.jp/english/Information/laboratory/nias/165757.html",
        "https://www.fao.org/4/x2099e/x2099e02.htm",
        "https://www.nature.com/articles/s41467-022-33366-x"
      ]
    },
    {
      "key": "survival",
      "title": "现在为什么还需要人工饲养",
      "paragraphs": [
        "家蚕完全依赖人工饲养和繁殖维持。野外灭绝风险的评估框架不适用于这类完全驯化的品种，档案保留“未评估”（NE）的标记。",
        "养蚕和保存品种的人需要持续照料、繁育，才有下一代家蚕。野桑蚕的处境须看野生物种自己的资料。"
      ],
      "sources": [
        "https://www.nature.com/articles/s41467-022-33366-x",
        "https://www.naro.go.jp/english/Information/laboratory/nias/165757.html",
        "https://nrl.iucnredlist.org/about/faqs"
      ]
    }
  ],
  "observation": {
    "prompt": "先看白色幼虫正在做什么，再看打开的白茧中，看见的深色部分是什么。",
    "note": "两张图均为 AI 生成。打开的茧是为了展示通常藏在里面的蛹。",
    "images": [
      "./images/species/domestic-silkworm/02-mature-larva-mulberry-feeding.webp",
      "./images/species/domestic-silkworm/05-pupa-inside-opened-cocoon.webp"
    ],
    "questions": [
      {
        "question": "在桑叶上取食的是幼虫、蛹，还是蚕蛾？",
        "answer": "是幼虫。蛹在茧里发育，成虫也不再取食。"
      },
      {
        "question": "白色的茧和棕色的蛹有什么关系？",
        "answer": "茧是幼虫吐丝织成的外壳。蛹是家蚕在茧里发育时的一个生命阶段。"
      }
    ]
  }
} as const satisfies SpeciesLearningProfile;
