import type { Species } from '../../types/species.ts';
import { learningProfile, learningSources } from '../learning/american-alligator.js';

const profile = {
  "id": "american-alligator",
  "slug": "american-alligator",
  "names": {
    "zh": "美洲短吻鳄",
    "en": "American Alligator"
  },
  "scientificName": "Alligator mississippiensis",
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
      "scientificName": "Crocodylia",
      "zhName": "鳄目"
    },
    "family": {
      "scientificName": "Alligatoridae",
      "zhName": "短吻鳄科"
    },
    "genus": {
      "scientificName": "Alligator",
      "zhName": "短吻鳄属"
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
    "assessor": "Elsey, R.、Woodward, A. 和 Balaguera-Reina, S. A.，IUCN 2018 年评估、2019 年发布",
    "assessedYear": 2018
  },
  "distribution": {
    "realms": [
      "freshwater",
      "terrestrial"
    ],
    "continents": [
      "北美洲"
    ],
    "regions": [
      "美国东南部"
    ],
    "countries": [],
    "range": "原生于美国东南部，主要生活在淡水湿地和缓流河道，不能长期生活在海水中。"
  },
  "habitats": [
    {
      "name": "淡水沼泽、湖泊与缓流河道",
      "realm": "freshwater",
      "description": '淡水沼泽、湖泊和缓流河道提供食物与隐蔽位置，岸边供短吻鳄晒太阳。它不能长期在海水中生活。',
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "carnivore"
    ],
    "foods": [
      "鱼类",
      "龟类",
      "鸟类",
      "小型哺乳动物"
    ],
    "description": "取食鱼类、龟类、鸟类、小型哺乳动物。"
  },
  "tags": [
    "美洲短吻鳄",
    "眼睛和鼻孔露出来"
  ],
  "summary": "美洲短吻鳄的吻部宽圆，鼻孔朝上。身体大部分浸在水里时，眼睛和鼻孔仍能露出水面。",
  "description": '美洲短吻鳄用粗壮长尾在水中推进，在岸边晒太阳、回水中降温，以周围环境调节体温。背部皮肤嵌有骨板，幼鳄身带黄色横带，成年后通常颜色更深。它是野生捕食者，应从安全观景位置观察。',
  "storySections": [
    {
      key: 'observation-1',
      label: '生活与认识',
      title: '眼睛和鼻孔露出来',
      body: '身体大部分藏在水里时，头顶眼睛和吻端鼻孔仍能露出水面。',
    },
    {
      key: 'observation-2',
      label: '生活与认识',
      title: '到岸边晒太阳',
      body: '它在岸边晒太阳，也回到水里，借周围环境调节体温。',
    },
    {
      key: 'observation-3',
      label: '生活与认识',
      title: '长尾巴划水',
      body: '粗壮长尾在水中摆动，推动身体前进。',
    },
    {
      key: 'observation-4',
      label: '生活与认识',
      title: '背上的鳞甲',
      body: '背部皮肤中嵌有骨板，成排凸起保护身体。',
    },
    {
      key: 'observation-5',
      label: '生活与认识',
      title: '幼鳄身上的黄条纹',
      body: '幼鳄有黄色横带，尾部尤其明显，长大后通常颜色更深。',
    },
    {
      key: 'conservation',
      label: '保护与共读',
      title: '留住它的生活环境',
      body: '美洲短吻鳄全球属无危。保护淡水湿地，遵守当地观察规定，给鳄鱼留出安全距离。',
    },
    {
      key: 'discovery-naming',
      label: '发现与命名',
      title: '水面上的眼睛与鼻孔',
      body: 'Daudin 于 1801 年描述了这个物种，现用学名为 Alligator mississippiensis。美洲短吻鳄的宽圆吻与朝上的鼻孔适合半浸水活动，身体隐在水里仍能观察、呼吸。幼鳄有黄色横带，成年颜色更深；它主要利用美国东南部淡水，不能长期生活在海水中。',
    },
  ],
  "keyFacts": [
    '身体大部分藏在水里时，头顶眼睛和吻端鼻孔仍能露出水面。',
    '它在岸边晒太阳，也回到水里，借周围环境调节体温。',
    '粗壮长尾在水中摆动，推动身体前进。',
    '背部皮肤中嵌有骨板，成排凸起保护身体。',
    '幼鳄有黄色横带，尾部尤其明显，长大后通常颜色更深。',
  ],
  "threats": [
    "局地栖息环境改变与人为干扰"
  ],
  "conservationActions": [
    "保护湿地与岸边植被",
    "远距离观察，不投喂"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "observation",
      "label": "观察重点",
      "value": "眼睛和鼻孔露出来"
    },
    {
      "key": "habitat",
      "label": "生活环境",
      "value": "淡水沼泽、湖泊与缓流河道"
    }
  ],
  "media": {
    "image": "./images/species/american-alligator/01-cover.webp",
    "alt": "美洲短吻鳄的完整身体与生活环境",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学情景重建",
    "gallery": [
      {
        "image": "./images/species/american-alligator/02-observation.webp",
        "title": "眼睛和鼻孔露出来",
        "alt": '眼睛和鼻孔露出来',
        "caption": "AI 生成科学情景重建。身体藏在水里，头顶的眼睛和吻端的鼻孔还露在水面上。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/american-alligator/03-observation.webp",
        "title": "到岸边晒太阳",
        "alt": '到岸边晒太阳',
        "caption": "AI 生成科学情景重建。它会在岸边晒太阳，也会回到水里。它借助周围环境调节体温。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/american-alligator/04-observation.webp",
        "title": "长尾巴划水",
        "alt": '长尾巴划水',
        "caption": "AI 生成科学情景重建。粗壮的尾巴帮助它在水里推进。静态图只能看见姿势，不能展示完整摆动过程。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/american-alligator/05-observation.webp",
        "title": "背上的鳞甲",
        "alt": '背上的鳞甲',
        "caption": "AI 生成科学情景重建。看看背上一排排凸起。皮肤里嵌着骨板，为身体提供保护。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/american-alligator/06-observation.webp",
        "title": "幼鳄身上的黄条纹",
        "alt": '幼鳄身上的黄条纹',
        "caption": "AI 生成科学情景重建。幼鳄身上有黄色横带，尾部尤其清楚。长大后的体色更深。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      }
    ]
  },
  learning: learningProfile,
  "sources": [
    ...learningSources,
    {
      "title": "Smithsonian 国家动物园：美洲短吻鳄",
      "url": "https://nationalzoo.si.edu/animals/american-alligator",
      "kind": "ecology",
      "accessedAt": "2026-09-17"
    },
    {
      "title": "Animal Diversity Web：美洲短吻鳄",
      "url": "https://animaldiversity.org/accounts/Alligator_mississippiensis/",
      "kind": "conservation",
      "accessedAt": "2026-09-17"
    },
    {
      title: 'GBIF：Alligator mississippiensis 的命名作者与年份',
      url: 'https://www.gbif.org/species/2441370',
      kind: 'taxonomy',
      accessedAt: '2026-10-11',
    },
  ],
  "featured": true,
  "publishedAt": "2026-09-17",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
