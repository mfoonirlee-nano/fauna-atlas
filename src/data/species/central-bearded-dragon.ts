import type { Species } from '../../types/species.ts';
import { learningProfile } from '../learning/central-bearded-dragon.js';

const profile = {
    "id": "central-bearded-dragon",
    "slug": "central-bearded-dragon",
    "names": {
      "zh": "中部鬃狮蜥",
      "en": "Central Bearded Dragon",
      "aliases": []
    },
    "scientificName": "Pogona vitticeps",
    "featured": true,
    "publishedAt": "2026-09-08",
    "updatedAt": "2026-12-03",
    "taxonomy": {
      "kingdom": {
        "scientificName": "Animalia",
        "zhName": "动物界"
      },
      "phylum": {
        "scientificName": "Chordata",
        "zhName": "脊索动物门"
      },
      "class": {
        "scientificName": "Reptilia",
        "zhName": "爬行纲"
      },
      "order": {
        "scientificName": "Squamata",
        "zhName": "有鳞目"
      },
      "family": {
        "scientificName": "Agamidae",
        "zhName": "鬣蜥科"
      },
      "genus": {
        "scientificName": "Pogona",
        "zhName": "鬃狮蜥属"
      }
    },
    "conservation": {
      "system": "IUCN Red List",
      "code": "LC",
      "label": {
        "zh": "无危",
        "en": "Least Concern"
      },
      "trend": "unknown",
      "assessedYear": 2017,
      "assessor": "Melville 与 Wilson 的 IUCN 全球评估于 2017-06-15 完成，2018 年发布。"
    },
    "distribution": {
      "realms": [
        "terrestrial"
      ],
      "continents": [
        "大洋洲"
      ],
      "regions": [
        "澳大利亚内陆"
      ],
      "countries": [
        "澳大利亚"
      ],
      "range": "原生于澳大利亚中部和东部的干旱至半干旱内陆；不把海外宠物饲养地点计入自然分布。",
      "center": {
        "lat": -28,
        "lng": 139
      }
    },
    "habitats": [
      {
        "name": "半干旱灌丛与疏林",
        "realm": "terrestrial",
        "description": "在地面觅食，也会爬上低枝、倒木等位置晒太阳和观察周围。",
        "isPrimary": true
      }
    ],
    "measurements": {
      "length": {
        "max": 55,
        "unit": "cm",
        "note": "澳大利亚博物馆给出的总长，包含尾巴；不作为成年长度范围。"
      }
    },
    "metrics": {},
    "diet": {
      "types": [
        "omnivore"
      ],
      "foods": [
        "叶片",
        "果实",
        "蚂蚁",
        "甲虫",
        "其他小动物"
      ],
      "description": "既吃植物，也捕食能捉到的无脊椎动物及少量小型脊椎动物。"
    },
    "activity": [
      "日行性"
    ],
    "tags": [
      "半干旱灌丛与疏林",
      "无危",
      "喉部展示"
    ],
    "summary": "中部鬃狮蜥会撑开喉部带棘鳞的皮肤，让“胡子”变黑，以参与威吓或求偶展示。",
    "description": "宽三角形头部、粗壮四肢和喉部棘鳞组成它的轮廓，野生个体常呈沙褐色，长尾逐渐变细。",
    "storySections": [
      {
        key: 'identity',
        label: '认识鬃狮蜥',
        title: '胡子其实是带棘的皮肤',
        body: '中部鬃狮蜥属于鬣蜥科，原生于澳大利亚内陆。所谓胡子由喉部皮肤和棘状鳞片形成，并不是毛发。',
      },
      {
        key: 'beard',
        label: '撑开黑胡子',
        title: '把喉部展示给对方',
        body: '受到威胁或进行社会展示时，它能撑开并加深喉部颜色。雌雄都能展示，不能单靠一次黑胡子判断性别或情绪。',
      },
      {
        key: 'signals',
        label: '点头与挥臂',
        title: '用身体动作传递信号',
        body: '它会点头，也会抬起一条前肢缓慢画圈。挥臂可出现在顺从等社会情境中，不能直接理解成人类的打招呼。',
      },
      {
        key: 'feeding',
        label: '杂食生活',
        title: '叶片和昆虫都能入口',
        body: '野外食物包括叶片、果实和能捕到的小动物。发现食物时，它可以伸舌把食物带入口中，再用颌部处理。',
      },
      {
        key: 'temperature',
        label: '选择温度',
        title: '倒木上晒太阳，热时躲避',
        body: '它借助日照和环境温度调节体温。炎热季节的活动常集中在早晨和傍晚，树荫和遮蔽物也是生活所需。',
      },
      {
        key: 'conservation',
        label: '野生与圈养',
        title: '保留灌丛和栖息位置',
        body: 'IUCN 于 2017 年完成中部鬃狮蜥的全球评估，2018 年发布，等级为无危，种群趋势为未知。野生个体需要干旱灌丛及疏林中的日照、倒木和隐蔽处。宠物经选育产生的特殊颜色与野生外形有所不同。',
      },
      {
        key: 'discovery-naming',
        label: '发现与命名',
        title: '“胡子”由棘鳞皮肤组成',
        body: 'Ahl 于 1926 年描述了这个物种，现用学名为 Pogona vitticeps。中部鬃狮蜥的喉部皮肤带棘状鳞片，撑开后像一圈胡子。雌雄都能展示黑色喉部，还会点头或抬起一条前肢画圈，在社会交往中传递信号。',
      },
    ],
    "keyFacts": [
      '喉部的“胡子”由皮肤和棘状鳞片组成。',
      '雌雄都能撑开喉部、加深颜色进行展示。',
      '会点头，也会抬起一条前肢画圈。',
      '吃植物和能捕到的小动物。',
      '在倒木上晒太阳，炎热时利用阴影和遮蔽物。',
    ],
    "threats": [
      "局部生境改变。",
      "非法捕捉野生个体。"
    ],
    "conservationActions": [
      "保留灌丛、倒木和躲避处。",
      "避免捕捉野生个体，不将宠物放生。"
    ],
    "featuredStats": [
      {
        "key": "length",
        "label": "总长可达约",
        "value": "55",
        "unit": "厘米",
        "note": "包含尾巴"
      },
      {
        "key": "trait",
        "label": "观察重点",
        "value": "喉部展示"
      }
    ],
    learning: learningProfile,
    "sources": [
      {
        "title": "Animal Diversity Web — 中部鬃狮蜥",
        "url": "https://animaldiversity.org/accounts/Pogona_vitticeps/",
        "kind": "general",
        "accessedAt": "2026-09-08"
      },
      {
        "title": "Australian Museum — 中部鬃狮蜥",
        "url": "https://australian.museum/learn/animals/reptiles/central-bearded-dragon/",
        "kind": "ecology",
        "accessedAt": "2026-09-08"
      },
      {
        "title": "The Reptile Database — 中部鬃狮蜥分类",
        "url": "https://reptile-database.reptarium.cz/Pogona/vitticeps",
        "kind": "taxonomy",
        "accessedAt": "2026-09-08"
      },
      {
        "title": "Melville 与 Wilson — 中部鬃狮蜥 IUCN 全球评估（2017 年评估、2018 年发布）",
        "url": "https://doi.org/10.2305/IUCN.UK.2018-1.RLTS.T83494364A83494440.en",
        "kind": "conservation",
        "accessedAt": "2026-09-08"
      },
      {
        "title": "Wikipedia — IUCN 评估引文",
        "url": "https://en.wikipedia.org/wiki/Central_bearded_dragon",
        "kind": "conservation",
        "accessedAt": "2026-09-08"
      },
      {
        title: 'GBIF：Pogona vitticeps 的命名作者与年份',
        url: 'https://www.gbif.org/species/2465641',
        kind: 'taxonomy',
        accessedAt: '2026-10-11',
      },
    ],
    "media": {
      "image": "./images/species/central-bearded-dragon/01-cover.webp",
      "alt": "中部鬃狮蜥位于画面右侧，完整身体及尾部周围保留环境。",
      "focalPoint": {
        "x": 0.95,
        "y": 0.4
      },
      "credit": "Fauna Atlas · AI 生成科学情景重建",
      "gallery": [
        {
          "image": "./images/species/central-bearded-dragon/02-body.webp",
          "title": "沙褐色的身体",
          "alt": "中部鬃狮蜥完整站在倒木上，足部和尾尖可见。",
          "caption": "AI 生成科学情景重建，不对应定位野外照片。",
          "focalPoint": {
            "x": 0.5,
            "y": 0.5
          },
          "credit": "Fauna Atlas · AI 生成科学情景重建"
        },
        {
          "image": "./images/species/central-bearded-dragon/03-detail.webp",
          "title": "展开的黑色喉部",
          "alt": "中部鬃狮蜥展开带棘鳞的黑色喉部皮肤。",
          "caption": "AI 生成科学情景重建，不对应定位野外照片。",
          "focalPoint": {
            "x": 0.5,
            "y": 0.5
          },
          "credit": "Fauna Atlas · AI 生成科学情景重建"
        },
        {
          "image": "./images/species/central-bearded-dragon/04-behavior.webp",
          "title": "抬起前肢",
          "alt": "中部鬃狮蜥用三条腿支撑，抬起一条前肢。",
          "caption": "AI 生成科学情景重建，不对应定位野外照片。",
          "focalPoint": {
            "x": 0.5,
            "y": 0.5
          },
          "credit": "Fauna Atlas · AI 生成科学情景重建"
        },
        {
          "image": "./images/species/central-bearded-dragon/05-life.webp",
          "title": "地面取食",
          "alt": "中部鬃狮蜥在沙地植被间吃绿叶。",
          "caption": "AI 生成科学情景重建，不对应定位野外照片。",
          "focalPoint": {
            "x": 0.5,
            "y": 0.5
          },
          "credit": "Fauna Atlas · AI 生成科学情景重建"
        },
        {
          "image": "./images/species/central-bearded-dragon/06-habitat.webp",
          "title": "澳大利亚干旱灌丛",
          "alt": "澳大利亚内陆稀疏灌木间散布倒木和沙地。",
          "caption": "AI 生成科学情景重建，不对应定位野外照片。",
          "focalPoint": {
            "x": 0.5,
            "y": 0.5
          },
          "credit": "Fauna Atlas · AI 生成科学情景重建"
        }
      ]
    }
  } as const satisfies Species;

export default profile;
