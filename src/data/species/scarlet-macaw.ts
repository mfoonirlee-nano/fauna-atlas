import type { Species } from '../../types/species.ts';
import { learningProfile, learningSources } from '../learning/scarlet-macaw.js';

const profile = {
  "id": "species-ara-macao",
  "slug": "scarlet-macaw",
  "names": {
    "zh": "绯红金刚鹦鹉",
    "en": "Scarlet Macaw",
    "aliases": [
      "红金刚鹦鹉"
    ]
  },
  "scientificName": "Ara macao",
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
      "scientificName": "Aves",
      "zhName": "鸟纲"
    },
    "order": {
      "scientificName": "Psittaciformes",
      "zhName": "鹦形目"
    },
    "family": {
      "scientificName": "Psittacidae",
      "zhName": "鹦鹉科"
    },
    "genus": {
      "scientificName": "Ara",
      "zhName": "金刚鹦鹉属"
    }
  },
  "conservation": {
    "system": "IUCN Red List",
    "code": "LC",
    "label": {
      "zh": "无危",
      "en": "Least Concern"
    },
    "trend": "decreasing",
    "assessor": "BirdLife International",
    "assessedYear": 2022
  },
  "distribution": {
    "realms": [
      "terrestrial"
    ],
    "continents": [
      "北美洲",
      "南美洲"
    ],
    "regions": [
      "墨西哥南部、中美洲与南美洲热带地区"
    ],
    "countries": [],
    "range": '原生范围从墨西哥南部经中美洲延伸到南美洲热带地区，利用森林及邻近林地。亚马孙地区只是其中一部分。',
    "center": {
      "lat": -3,
      "lng": -65
    }
  },
  "habitats": [
    {
      "name": "热带森林",
      "realm": "terrestrial",
      "description": '热带森林中的果实和种子提供食物，带洞的大树提供筑巢位置。',
      "isPrimary": true
    }
  ],
  "measurements": {
    "length": {
      "typical": 89,
      "unit": "cm",
      "note": "ADW 给出的近似体长，包含长尾；不是去尾后的躯干长度。"
    }
  },
  "diet": {
    "types": [
      "herbivore"
    ],
    "foods": [
      "果实",
      "种子与坚果"
    ],
    "description": "食物包括果实、种子与坚果。"
  },
  "tags": [
    "绯红金刚鹦鹉",
    "红黄蓝羽毛"
  ],
  "summary": "绯红金刚鹦鹉的头和身体多为红色，翅膀有黄色与蓝色羽毛，尾羽细长。弯曲的上喙配合下喙咬开坚果，它也吃果实和种子。",
  "description": '绯红金刚鹦鹉有细长尾羽和弯曲的上喙，脸部有白色裸皮。它能用一只脚抓住食物送到嘴边，另一只脚握住树枝。',
  "learning": learningProfile,
  "storySections": [
    {
      key: 'colors',
      label: '生活与认识',
      title: '在翅膀上找颜色',
      body: '绯红金刚鹦鹉的头和身体多为红色，翅膀上还能找到黄色和蓝色。',
    },
    {
      key: 'bill',
      label: '生活与认识',
      title: '弯嘴巴能打开坚果',
      body: '上喙向下弯，能和下喙配合咬开坚果。它也吃果实和种子。观察时找嘴巴的弧线，不要把手伸向鸟喙。',
    },
    {
      key: 'feet',
      label: '生活与认识',
      title: '一只脚抓着食物',
      body: '鹦鹉能用脚抓住食物，再送到嘴边。图中一只脚抓果实，另一只脚握住树枝；可以沿着脚趾看看它怎样抓握。',
    },
    {
      key: 'flight',
      label: '生活与认识',
      title: '长尾巴跟着身体飞',
      body: '飞起来时，两侧翅膀展开，长尾羽伸在身体后方。它常与伴侣一起活动，也会成群栖息；一张飞行图不能表现完整的振翅过程。',
    },
    {
      key: 'nest',
      label: '生活与认识',
      title: '大树洞里养幼鸟',
      body: '它会在树洞中筑巢，亲鸟照顾幼鸟。保留有洞的大树，才能留下合适的繁殖地点；图集展示洞口外的成鸟。',
    },
    {
      key: 'conservation',
      label: '生活与认识',
      title: '给鹦鹉留下森林',
      body: 'World Parrot Trust 列出的全球 IUCN 等级为无危，种群趋势为下降。栖息地丧失和捕捉贸易仍威胁部分种群，全球等级不能代替某个地区或亚种的状况。',
    },
    {
      key: 'discovery-naming',
      label: '发现与命名',
      title: '红色羽毛之外，还有黄与蓝',
      body: 'Linnaeus 于 1758 年描述了这个物种，现用学名为 Ara macao。它的中文名对应头和身体的红色，翅膀还带黄色与蓝色。取食时，一只脚握枝，另一只脚可以拿着果实送到嘴边，弯喙还能咬开坚果。',
    },
  ],
  "keyFacts": [
    '头和身体多为红色，翅膀还有黄色与蓝色。',
    '弯曲的上喙配合下喙咬开坚果。',
    '能用一只脚抓食物送到嘴边。',
    '常与伴侣活动，也会成群栖息。',
    '在树洞中繁殖并照顾幼鸟。',
  ],
  "threats": [
    "森林砍伐与巢树减少",
    "为贸易捕捉野鸟"
  ],
  "conservationActions": [
    "保护森林与巢树",
    "不购买来源不明的野生鹦鹉"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "observation",
      "label": "观察重点",
      "value": "红黄蓝羽毛"
    },
    {
      "key": "food",
      "label": "食物",
      "value": "果实"
    },
    {
      "key": "habitat",
      "label": "生活环境",
      "value": "热带森林"
    }
  ],
  "media": {
    "image": "./images/species/scarlet-macaw/01-cover.webp",
    "alt": "绯红金刚鹦鹉与周围生活环境的全身场景",
    "focalPoint": {
      "x": 0.78,
      "y": 0.35
    },
    "credit": "Fauna Atlas · AI 生成科学情景重建",
    "gallery": [
      {
        "image": "./images/species/scarlet-macaw/02-observation.webp",
        "alt": "侧身停在树枝上的绯红金刚鹦鹉，红色身体、黄色翼斑、蓝色飞羽和长尾可见",
        "title": "红黄蓝羽毛",
        "caption": "AI 生成科学情景重建。侧身停在树枝上的绯红金刚鹦鹉，红色身体、黄色翼斑、蓝色飞羽和长尾可见。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/scarlet-macaw/03-observation.webp",
        "alt": "绯红金刚鹦鹉头部侧面，浅色上喙向下弯，脸部有白色裸皮",
        "title": "弯弯的鸟喙",
        "caption": "AI 生成科学情景重建。绯红金刚鹦鹉头部侧面，浅色上喙向下弯，脸部有白色裸皮。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/scarlet-macaw/04-observation.webp",
        "alt": "绯红金刚鹦鹉一脚握枝，另一脚抓着果实送向嘴边",
        "title": "用脚抓果实",
        "caption": "AI 生成科学情景重建。绯红金刚鹦鹉一脚握枝，另一脚抓着果实送向嘴边。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/scarlet-macaw/05-observation.webp",
        "alt": "绯红金刚鹦鹉在森林上空飞行，双翼和长尾展开",
        "title": "张开翅膀",
        "caption": "AI 生成科学情景重建。绯红金刚鹦鹉在森林上空飞行，双翼和长尾展开。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/scarlet-macaw/06-observation.webp",
        "alt": "两只绯红金刚鹦鹉停在大树洞口附近",
        "title": "树洞旁的成鸟",
        "caption": "AI 生成科学情景重建。两只绯红金刚鹦鹉停在大树洞口附近。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      }
    ]
  },
  "sources": [
    ...learningSources,
    {
      "title": "Animal Diversity Web — Ara macao 形态与生活",
      "url": "https://animaldiversity.org/accounts/Ara_macao/",
      "kind": "ecology",
      "accessedAt": "2026-09-09"
    },
    {
      "title": "Animal Diversity Web — Ara macao 分类归属",
      "url": "https://animaldiversity.org/accounts/Ara_macao/#classification",
      "kind": "taxonomy",
      "accessedAt": "2026-09-09"
    },
    {
      "title": "World Parrot Trust — 绯红金刚鹦鹉保护",
      "url": "https://parrots.org/projects/scarlet-macaw-recovery/",
      "kind": "conservation",
      "accessedAt": "2026-09-09"
    },
    {
      title: 'GBIF：Ara macao 的命名作者与年份',
      url: 'https://www.gbif.org/species/5959227',
      kind: 'taxonomy',
      accessedAt: '2026-10-11',
    },
  ],
  "featured": true,
  "publishedAt": "2026-09-09",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
