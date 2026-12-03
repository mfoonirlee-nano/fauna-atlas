import type { Species } from '../../types/species.ts';
import { learningProfile, learningSources } from '../learning/oriental-fire-bellied-toad.js';

const profile = {
    "id": "oriental-fire-bellied-toad",
    "slug": "oriental-fire-bellied-toad",
    "names": {
      "zh": "东方铃蟾",
      "en": "Oriental Fire-bellied Toad",
      "aliases": []
    },
    "scientificName": "Bombina orientalis",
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
        "scientificName": "Amphibia",
        "zhName": "两栖纲"
      },
      "order": {
        "scientificName": "Anura",
        "zhName": "无尾目"
      },
      "family": {
        "scientificName": "Bombinatoridae",
        "zhName": "铃蟾科"
      },
      "genus": {
        "scientificName": "Bombina",
        "zhName": "铃蟾属"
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
      "assessedYear": 2019,
      "assessor": "IUCN 全球评估于 2019-06-20 完成，2020 年发布。"
    },
    "distribution": {
      "realms": [
        "freshwater",
        "terrestrial"
      ],
      "continents": [
        "亚洲"
      ],
      "regions": [
        "中国东北及邻近地区",
        "朝鲜半岛",
        "俄罗斯远东南部"
      ],
      "countries": [
        "中国",
        "朝鲜",
        "韩国",
        "俄罗斯"
      ],
      "range": "原生于中国东北及邻近地区、朝鲜半岛和俄罗斯远东南部，主要利用湿地及周边林地。",
      "center": {
        "lat": 42,
        "lng": 128
      }
    },
    "habitats": [
      {
        "name": "林地池塘与溪流边缘",
        "realm": "freshwater",
        "description": "在浅水、湿润岸边及周围林地间活动，繁殖和蝌蚪发育依赖水体。",
        "isPrimary": true
      }
    ],
    "measurements": {},
    "metrics": {},
    "diet": {
      "types": [
        "carnivore",
        "insectivore"
      ],
      "foods": [
        "昆虫",
        "蠕虫",
        "其他小型无脊椎动物"
      ],
      "description": "成体捕食小型无脊椎动物；蝌蚪的食物与成体不同。"
    },
    "tags": [
      "林地池塘与溪流边缘",
      "无危",
      "露腹警告"
    ],
    "summary": "东方铃蟾平时露出带黑斑的背部，受到威胁时会拱身抬起四肢，展示橙红色腹面作为警告。",
    "description": "这是一种体型小、背部布满疣粒的两栖动物。背色可呈绿色或褐色，腹面则有鲜艳底色和深色斑纹。",
    "storySections": [
      {
        key: 'identity',
        label: '认识铃蟾',
        title: '绿色背部下面藏着亮色',
        body: '东方铃蟾属于铃蟾科。不同个体的背色从褐色到绿色不等，腹面常见橙红色、黄色与黑色斑纹；背部疣粒不是毛发。',
      },
      {
        key: 'warning',
        label: '拱身警告',
        title: '把平时朝下的一面露出来',
        body: '受到威胁时，它可能拱起身体、抬起前后肢，让腹面和脚底的亮色更明显。这种姿势称为铃蟾反射，警告色与皮肤防御分泌物共同作用。',
      },
      {
        key: 'habitat',
        label: '水陆之间',
        title: '浅水边也是活动场所',
        body: '它常在池塘、溪流和湿润林地边缘活动，能停在浅水中，也会上岸。观察野生个体时留在岸边，避免翻动、抓握或刺激它展示腹部。',
      },
      {
        key: 'feeding',
        label: '捉小动物',
        title: '成体吃昆虫和其他小猎物',
        body: '成体捕食昆虫等小型无脊椎动物。蝌蚪在水中生活，食物与成体不同。',
      },
      {
        key: 'life',
        label: '蝌蚪长大',
        title: '先长腿，再逐渐失去尾巴',
        body: '雌性把卵产在浅水植物附近，卵在体外受精。蝌蚪孵化后在水中生活，随着变态发育长出四肢、吸收尾部，再转向水陆交界的生活。',
      },
      {
        key: 'conservation',
        label: '留下湿地',
        title: '池塘和周边林地一起保护',
        body: 'IUCN 于 2019 年完成全球评估，2020 年发布，等级为无危。局部湿地退化、水体污染和捕捉仍会影响种群，保留繁殖水体及相连的湿润岸带有助于它完成生活史。',
      },
      {
        key: 'discovery-naming',
        label: '发现与命名',
        title: '腹面的亮色是怎样显露的',
        body: 'Boulenger 于 1890 年描述了这个物种，现用学名为 Bombina orientalis。平时它露出带黑斑的背部，受威胁时可能拱身抬肢，让亮色腹部和脚底朝向对方。研究者把这个姿势称为“铃蟾反射”，亮色与皮肤防御分泌物共同参与警告。',
      },
    ],
    "keyFacts": [
      '背部有疣粒和黑斑，腹面有亮色与深色斑纹。',
      '受到威胁时可拱身抬肢，展示警告色。',
      '在浅水、湿润岸边和林地之间活动。',
      '成体捕食小型无脊椎动物。',
      '卵在水中发育，蝌蚪长出四肢后逐渐吸收尾部。',
    ],
    "threats": [
      "湿地退化与水体污染。",
      "野生个体捕捉。"
    ],
    "conservationActions": [
      "保护浅水繁殖地和周边植被。",
      "减少污染，不抓取野生铃蟾。"
    ],
    "featuredStats": [
      {
        "key": "trait",
        "label": "观察重点",
        "value": "露腹警告"
      },
      {
        "key": "habitat",
        "label": "主要环境",
        "value": "林地池塘与溪流边缘"
      }
    ],
    learning: learningProfile,
    "sources": [
      ...learningSources,
      {
        "title": "ADW — 东方铃蟾生活史",
        "url": "https://animaldiversity.org/accounts/Bombina_orientalis/",
        "kind": "ecology",
        "accessedAt": "2026-09-08"
      },
      {
        "title": "AMNH — 分类与分布",
        "url": "https://amphibiansoftheworld.amnh.org/Amphibia/Anura/Bombinatoridae/Bombina/Bombina-orientalis",
        "kind": "taxonomy",
        "accessedAt": "2026-09-08"
      },
      {
        "title": "Seneca Park Zoo — 东方铃蟾",
        "url": "https://senecaparkzoo.org/fire-bellied-toad/",
        "kind": "conservation",
        "accessedAt": "2026-09-08"
      },
      {
        title: 'GBIF：Bombina orientalis 的命名作者与年份',
        url: 'https://www.gbif.org/species/2423441',
        kind: 'taxonomy',
        accessedAt: '2026-10-11',
      },
    ],
    "media": {
      "image": "./images/species/oriental-fire-bellied-toad/01-cover.webp",
      "alt": "东方铃蟾位于画面右侧，完整主体周围保留环境。",
      "focalPoint": {
        "x": 0.95,
        "y": 0.4
      },
      "credit": "Fauna Atlas · AI 生成科学情景重建",
      "gallery": [
        {
          "image": "./images/species/oriental-fire-bellied-toad/02-body.webp",
          "title": "带黑斑的绿色背部",
          "alt": "东方铃蟾停在湿苔藓上，背部可见黑斑与疣粒。",
          "caption": "AI 生成科学情景重建，不对应定位野外照片。",
          "focalPoint": {
            "x": 0.5,
            "y": 0.5
          },
          "credit": "Fauna Atlas · AI 生成科学情景重建"
        },
        {
          "image": "./images/species/oriental-fire-bellied-toad/03-detail.webp",
          "title": "腹面的警告色",
          "alt": "东方铃蟾拱身抬肢，展示亮色腹面。",
          "caption": "AI 生成科学情景重建，不对应定位野外照片。",
          "focalPoint": {
            "x": 0.5,
            "y": 0.5
          },
          "credit": "Fauna Atlas · AI 生成科学情景重建"
        },
        {
          "image": "./images/species/oriental-fire-bellied-toad/04-behavior.webp",
          "title": "停在浅水中",
          "alt": "东方铃蟾身体浸在浅水中，头部露出水面。",
          "caption": "AI 生成科学情景重建，不对应定位野外照片。",
          "focalPoint": {
            "x": 0.5,
            "y": 0.5
          },
          "credit": "Fauna Atlas · AI 生成科学情景重建"
        },
        {
          "image": "./images/species/oriental-fire-bellied-toad/05-life.webp",
          "title": "水中的蝌蚪",
          "alt": "东方铃蟾蝌蚪在水草间游动。",
          "caption": "AI 生成科学情景重建，不对应定位野外照片。",
          "focalPoint": {
            "x": 0.5,
            "y": 0.5
          },
          "credit": "Fauna Atlas · AI 生成科学情景重建"
        },
        {
          "image": "./images/species/oriental-fire-bellied-toad/06-habitat.webp",
          "title": "温带林地池塘",
          "alt": "东亚温带林地内的池塘及湿润岸边。",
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
