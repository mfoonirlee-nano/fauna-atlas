import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  "version": 1,
  "introduction": "仿刺参是一种住在海底的海参。背上有红褐色小突起，肚子下面有能贴住岩石的小管足。",
  "illustrations": [
    {
      "image": "./images/learning/japanese-sea-cucumber/tube-feet-and-papillae.webp",
      "title": "背面凸起和腹面的管足",
      "alt": "AI 解说示意。红褐色仿刺参趴在一块石上，背面可见尖圆的凸起，腹面几只浅色管足贴着岩面。",
      "caption": "先看身体上方的红褐色凸起，再沿贴着石头的一侧找浅色管足。两处外形和作用不同。图只展示一部分管足，不按比例。",
      "credit": "Fauna Atlas · AI 生成解说示意图"
    }
  ],
  "sections": [
    {
      "key": "identity",
      "title": "认识它",
      "paragraphs": [
        "仿刺参的学名是 Apostichopus japonicus，和海星、海胆同属棘皮动物。它的身体长圆，背面常见红色到红褐色的圆锥状凸起。",
        "2017 年的分类修订把以前同名的绿色、黑色型归到另一种。可靠识别还需要检查身体里很小的硬片等特征。"
      ],
      "images": [
        "./images/species/japanese-sea-cucumber/01-rocky-reef-red-adult-portrait.webp"
      ],
      "sources": [
        "https://www.marinespecies.org/aphia.php?p=taxdetails&id=241776",
        "https://doi.org/10.11646/zootaxa.4350.1.7"
      ]
    },
    {
      "key": "body",
      "title": "看看它的身体",
      "paragraphs": [
        "从侧面看，接触岩石的是较平的一面。有些管足会伸出来，尖圆的背部凸起则留在身体上方。"
      ],
      "bodyParts": [
        {
          "name": "管足",
          "explanation": "长在较平的腹面，能一伸一缩，贴住海底帮助移动。"
        },
        {
          "name": "背面凸起",
          "explanation": "背部和侧面有大大小小的肉质小突起，和腹面的管足外形不同。"
        },
        {
          "name": "口边的触手",
          "explanation": "口边有一圈短触手，末端可以碰触海床上的细小颗粒。"
        }
      ],
      "images": [
        "./images/learning/japanese-sea-cucumber/tube-feet-and-papillae.webp"
      ],
      "sources": [
        "https://doi.org/10.11646/zootaxa.4350.1.7",
        "https://www.marinespecies.org/aphia.php?p=taxdetails&id=241776"
      ]
    },
    {
      "key": "habitat",
      "title": "它的家在哪里",
      "paragraphs": [
        "仿刺参生活在西北太平洋温带海岸。日本沿岸的标本给研究者留下了确认记录，邻近海域的旧记录有些需要按照新分类再核对。",
        "这种偏红的海参常在石块和砾石较多的海床上活动。岩石缝隙也能挡住较强的光线、水流或扰动。"
      ],
      "images": [
        "./images/species/japanese-sea-cucumber/01-rocky-reef-red-adult-portrait.webp"
      ],
      "sources": [
        "https://doi.org/10.11646/zootaxa.4350.1.7",
        "https://doi.org/10.2331/suisan.27.97"
      ]
    },
    {
      "key": "foraging",
      "title": "它怎么吃到海床上的小颗粒",
      "paragraphs": [
        "靠近嘴的一圈触手能接触海底。在沿用旧名称的观察中，科学家看到这类海参用触手抓起颗粒再送到嘴里。",
        "沉积物就是积在海底的松散颗粒，里面常混有微小藻类或腐解碎屑。海参可以从其中获得食物。"
      ],
      "images": [
        "./images/species/japanese-sea-cucumber/02-peltate-tentacle-sediment-feeding.webp"
      ],
      "sources": [
        "https://doi.org/10.11646/zootaxa.4350.1.7",
        "https://doi.org/10.1016/j.physbeh.2014.11.051",
        "https://doi.org/10.3354/aei00248"
      ]
    },
    {
      "key": "dailyLife",
      "title": "海水变暖时它怎样活动",
      "paragraphs": [
        "它平时可以靠管足缓慢爬行。日本的研究观察到，一些红色型海参在水温较高的夏季移到遮蔽处，活动和取食变少。",
        "这种高温时活动减少的状态叫夏眠。它在何时开始、持续多久，要看当地条件。"
      ],
      "images": [
        "./images/species/japanese-sea-cucumber/04-summer-aestivation-rock-shelter.webp"
      ],
      "sources": [
        "https://doi.org/10.11646/zootaxa.4350.1.7",
        "https://doi.org/10.2331/suisan.27.97"
      ]
    },
    {
      "key": "growth",
      "title": "它小时候也会在海底爬吗",
      "paragraphs": [
        "养殖观察记录过红色型海参从卵开始发育。很小的幼体先在水中游动，身体透明，形状和成参差别很大。",
        "幼体继续变形，后来过渡到能停在海底的稚参。各阶段多长时间会随水温和食物改变。"
      ],
      "images": [
        "./images/species/japanese-sea-cucumber/06-auricularia-larva-microscopy.webp"
      ],
      "sources": [
        "https://doi.org/10.1111/j.1365-2109.2011.03078.x",
        "https://doi.org/10.11646/zootaxa.4350.1.7"
      ]
    },
    {
      "key": "ecology",
      "title": "海参吃过的沙会去哪儿",
      "paragraphs": [
        "海底颗粒被这类海参拾起、吞入，再有一部分排回海床。经过身体的颗粒会重新落到周围，改变附近沉积物。",
        "早期的实验曾用同一学名称呼多种颜色的海参，研究中测到的速度或影响大小需要分清用的是哪一类。"
      ],
      "sources": [
        "https://doi.org/10.1016/j.physbeh.2014.11.051",
        "https://doi.org/10.3354/aei00248",
        "https://doi.org/10.11646/zootaxa.4350.1.7"
      ]
    },
    {
      "key": "survival",
      "title": "它现在过得怎么样",
      "paragraphs": [
        "世界自然保护联盟（IUCN）的全球评估于 2010 年完成，2013 年发布，列为濒危（EN）。当时采用的物种范围比 2017 年修订后的红色型更宽，等级保留了那次评估的口径。",
        "采捕和海床环境变化会影响这些海参。要了解红色型现在的情况，还需要按修订后的物种范围重新调查。"
      ],
      "sources": [
        "https://doi.org/10.2305/IUCN.UK.2013-1.RLTS.T180424A1629389.en",
        "https://doi.org/10.11646/zootaxa.4350.1.7"
      ]
    }
  ],
  "observation": {
    "prompt": "先找石头边的成参，再看体形透明的水中幼体。观察两张图中身体的形状有哪些差别。",
    "note": "两图均为 AI 生成示意，展示不同阶段的形态。幼体放大图的显示大小不能与成体直接相比。",
    "images": [
      "./images/species/japanese-sea-cucumber/01-rocky-reef-red-adult-portrait.webp",
      "./images/species/japanese-sea-cucumber/06-auricularia-larva-microscopy.webp"
    ],
    "questions": [
      {
        "question": "贴住海底帮助活动的是背上的凸起，还是腹面的小管足？",
        "answer": "腹面的小管足可以伸缩和贴住石面。背上的凸起在身体另一侧。"
      },
      {
        "question": "为什么说旧评估的范围和现行仿刺参有差别？",
        "answer": "早期把红色、绿色和黑色型放在同一名称下。后来的研究把绿、黑色型归到近缘的另一种。"
      }
    ]
  }
} as const satisfies SpeciesLearningProfile;
