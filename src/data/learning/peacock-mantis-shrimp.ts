import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  "version": 1,
  "introduction": "雀尾螳螂虾常从礁石间的洞口探出两只带柄的眼睛。靠近身前的一对捕捉足长着硬锤，可以敲开猎物的壳。",
  "illustrations": [
    {
      "image": "./images/learning/peacock-mantis-shrimp/stalked-compound-eyes.webp",
      "title": "眼睛和触角从哪里伸出",
      "alt": "AI 解说示意。雀尾螳螂虾从礁石缝中探头，两只复眼各由一根短柄托着，细长的触角从头部前方伸出。",
      "caption": "先找两只圆圆的复眼，再沿着眼柄看到它们接在头上的位置。细长的触角也往外伸，却没有顶端的复眼。示意不按比例。",
      "credit": "Fauna Atlas · AI 生成解说示意图"
    }
  ],
  "sections": [
    {
      "key": "identity",
      "title": "认识它",
      "paragraphs": [
        "雀尾螳螂虾的学名是 Odontodactylus scyllarus，属于口足目。它的身体由一节节硬壳保护，腹部末端是宽宽的尾扇。",
        "常能见到带绿、红或蓝色的个体。辨认时，身体和附肢的形状也能提供线索。"
      ],
      "images": [
        "./images/species/peacock-mantis-shrimp/02-external-morphology.webp"
      ],
      "sources": [
        "https://www.marinespecies.org/aphia.php?p=taxdetails&id=220297",
        "https://kmweb.moa.gov.tw/subject/subject.php?id=38515"
      ]
    },
    {
      "key": "body",
      "title": "看一看它的眼睛和足",
      "paragraphs": [
        "它的两只复眼各长在一根能转动的眼柄上，两只眼睛可以分别调整方向。"
      ],
      "bodyParts": [
        {
          "name": "带柄的复眼",
          "explanation": "两只复眼伸在头部上方，每只都由许多小的感光结构组成。"
        },
        {
          "name": "触角",
          "explanation": "两根显眼的长触角从眼睛旁边伸出，形状像细丝。"
        },
        {
          "name": "捕捉足",
          "explanation": "折在头部下方，末端有能撞击硬壳的硬锤。"
        }
      ],
      "images": [
        "./images/learning/peacock-mantis-shrimp/stalked-compound-eyes.webp"
      ],
      "sources": [
        "https://kmweb.moa.gov.tw/subject/subject.php?id=38515",
        "https://doi.org/10.1038/ncomms12140",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC3886321/"
      ]
    },
    {
      "key": "habitat",
      "title": "它的家在哪里",
      "paragraphs": [
        "在印度洋和西太平洋的一些海域，可以在珊瑚礁、岩石和碎石之间找到它。",
        "礁底下的洞穴可以藏住大部分身体。图中洞口旁的碎石和沙底显示了它可能活动的环境。"
      ],
      "images": [
        "./images/species/peacock-mantis-shrimp/05-burrow-maintenance.webp"
      ],
      "sources": [
        "https://obis.org/taxon/220297",
        "https://kmweb.moa.gov.tw/subject/subject.php?id=38515"
      ]
    },
    {
      "key": "foraging",
      "title": "它怎样敲开螺壳",
      "paragraphs": [
        "它用一对捕捉足末端的硬锤敲开猎物的硬壳。先看图里的螺壳在哪里，再找向前伸出的捕捉足。",
        "高速影像还显示，撞击时水里会出现小气泡，气泡迅速塌下时也会推挤周围的水。"
      ],
      "images": [
        "./images/species/peacock-mantis-shrimp/03-raptorial-club-strike.webp"
      ],
      "sources": [
        "https://doi.org/10.1038/428819a",
        "https://kmweb.moa.gov.tw/subject/subject.php?id=38515"
      ]
    },
    {
      "key": "dailyLife",
      "title": "为什么要回到洞口",
      "paragraphs": [
        "洞穴能提供掩护。它可以从洞口探出头，用伸出来的眼睛查看周围，也能把身子缩回去。",
        "它的复眼能接收多种光的信息。研究者仍在了解这些信息在野外分别有什么作用。"
      ],
      "sources": [
        "https://kmweb.moa.gov.tw/subject/subject.php?id=38515",
        "https://doi.org/10.1038/ncomms12140",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC3886321/"
      ]
    },
    {
      "key": "growth",
      "title": "小螳螂虾从哪里来",
      "paragraphs": [
        "雌螳螂虾可以用前部的附肢抱住一团卵。在图里，卵团紧贴身前，靠近附肢。",
        "雀尾螳螂虾的一些幼体曾在海水中被采到。它们在漂游的阶段，生活方式与住在洞里的成体很不一样。"
      ],
      "images": [
        "./images/species/peacock-mantis-shrimp/06-egg-mass-care.webp"
      ],
      "sources": [
        "https://ocean.si.edu/ocean-life/invertebrates/mantis-shrimp-carries-eggs",
        "https://horizon.documentation.ird.fr/exl-doc/pleins_textes/cahiers/oceanographie/19584.pdf"
      ]
    },
    {
      "key": "ecology",
      "title": "礁石底下也有一张食物网",
      "paragraphs": [
        "它会捕食底部生活的螺和其他有壳小动物。这些猎物、藏身的洞穴和周围的水体，一起构成它生活的环境。",
        "礁石缝里只出现过一次的个体，可以留下分布记录。要了解有多少只，还需要在多个地点反复观察。"
      ],
      "sources": [
        "https://kmweb.moa.gov.tw/subject/subject.php?id=38515",
        "https://doi.org/10.1038/428819a",
        "https://obis.org/taxon/220297"
      ]
    },
    {
      "key": "survival",
      "title": "它现在过得怎么样",
      "paragraphs": [
        "这份档案把全球处境标为“未评估”（NE）。动物在不少地点有记录，种群在不同海域怎么变化，还需要调查。",
        "保护珊瑚礁和碎石底，也能保留螳螂虾可以躲藏的海底缝隙。"
      ],
      "sources": [
        "https://www.iucnredlist.org/search?query=Odontodactylus%20scyllarus&searchType=species",
        "https://obis.org/taxon/220297",
        "https://kmweb.moa.gov.tw/subject/subject.php?id=38515"
      ]
    }
  ],
  "observation": {
    "prompt": "先在近景中沿眼柄找到眼睛，再看看靠近螺壳的图里，哪只附肢伸到了前面。",
    "note": "两幅是 AI 生成的生活场景，适合寻找眼柄和捕捉足的位置。打击的速度和水里的变化需要用高速影像观察。",
    "images": [
      "./images/species/peacock-mantis-shrimp/04-compound-eye-midband.webp",
      "./images/species/peacock-mantis-shrimp/03-raptorial-club-strike.webp"
    ],
    "questions": [
      {
        "question": "眼睛最明显长在哪个位置？",
        "answer": "两只复眼分别在头部上方伸出的短柄末端。"
      },
      {
        "question": "哪对足帮它敲开有壳猎物？",
        "answer": "靠前的一对捕捉足。它们折起来时靠近头部下方，末端有坚硬的锤。"
      }
    ]
  }
} as const satisfies SpeciesLearningProfile;
