import type { Species } from '../../types/species.ts';
import { learningProfile, learningSources } from '../learning/fleischmanns-glass-frog.js';

const profile = {
  "id": "fleischmanns-glass-frog",
  "slug": "fleischmanns-glass-frog",
  "names": {
    "zh": "弗氏玻璃蛙",
    "en": "Fleischmann’s Glass Frog"
  },
  "scientificName": "Hyalinobatrachium fleischmanni",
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
      "scientificName": "Centrolenidae",
      "zhName": "瞻星蛙科"
    },
    "genus": {
      "scientificName": "Hyalinobatrachium",
      "zhName": "玻璃蛙属"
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
    "assessor": 'IUCN 2019-09-04 完成全球评估，2020 年发布。该评估采用拆分前较宽的分类口径。'
  },
  "distribution": {
    "realms": [
      "terrestrial",
      "freshwater"
    ],
    "continents": [
      "北美洲"
    ],
    "regions": [
      "中美洲林间溪流旁的植被"
    ],
    "countries": [
      "洪都拉斯",
      "尼加拉瓜",
      "哥斯达黎加"
    ],
    "range": "按 2020 年修订后的物种范围，从洪都拉斯东部和尼加拉瓜的莫斯基蒂亚地区，向南至哥斯达黎加的蒂拉兰山地与中央谷地。"
  },
  "habitats": [
    {
      "name": "中美洲林间溪流旁的植被",
      "realm": "terrestrial",
      "description": "中美洲林间溪流旁的植被。",
      "isPrimary": true
    },
    {
      "name": "林间溪流",
      "realm": "freshwater",
      "description": "幼体在溪流中生活。"
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "insectivore"
    ],
    "foods": [
      "小型昆虫"
    ],
    "description": "食物包括小型昆虫。"
  },
  "tags": [
    "弗氏玻璃蛙",
    "半透明的肚皮"
  ],
  "summary": '弗氏玻璃蛙腹面皮肤半透明，内脏仍有白色覆盖。它在中美洲溪边植被生活，把卵产在水面上方叶片下。',
  "description": '弗氏玻璃蛙在中美洲溪流旁的植被生活，夜间雄蛙鸣叫。浅绿背部带小浅点，圆形趾垫帮助附着叶面，卵团在溪流上方叶片下方。腹面皮肤半透明，但内脏外面的白色覆盖仍会遮挡部分器官。2020 年修订后的范围从洪都拉斯、尼加拉瓜莫斯基蒂亚向南至哥斯达黎加部分山地。',
  "storySections": [
    {
      key: 'observation-1',
      label: '生活与认识',
      title: '半透明的肚皮',
      body: '从腹面能透过部分皮肤看到内部轮廓。白色覆盖仍会遮住一些器官；图像只说明外观，不用于辨认内部结构。',
    },
    {
      key: 'observation-2',
      label: '生活与认识',
      title: '叶子上的绿背',
      body: '浅绿背部带着小小的浅色斑点。图像放大了小蛙，叶脉提供环境参照，不是尺标。',
    },
    {
      key: 'observation-3',
      label: '生活与认识',
      title: '指尖的小圆垫',
      body: '沿着前腿找到指尖，末端有圆圆的小垫。它用四肢贴住叶面，也能抓住叶边。',
    },
    {
      key: 'observation-4',
      label: '生活与认识',
      title: '叶片下面的卵',
      body: '卵团附在溪流上方的叶片下面，卵粒排成一层。图中成蛙与卵团展示繁殖环境，不能仅凭这张图判断照护行为。',
    },
    {
      key: 'observation-5',
      label: '生活与认识',
      title: '溪边的叶丛',
      body: '成蛙在溪流旁的植被上生活，夜间可以听见雄蛙的叫声。溪流和两边的植物都是它生活环境的一部分。',
    },
    {
      key: 'conservation',
      label: '保护与共读',
      title: '保留生活的地方',
      body: '保护溪边植被和水质，观察时不要翻动有卵团的叶片。',
    },
    {
      key: 'discovery-naming',
      label: '发现与命名',
      title: '玻璃般腹面与重新核对的范围',
      body: 'Boettger 在 1893 年发表了弗氏玻璃蛙的科学描述，今天采用 Hyalinobatrachium fleischmanni。2020 年的修订重新区分了过去合并记录的类群，分布范围随之需要核对。“玻璃蛙”提示半透明腹面，不过白色覆盖仍遮住部分器官，整只蛙并非完全透明。',
    },
  ],
  "keyFacts": [
    "从腹面能透过部分皮肤看到内部轮廓。白色覆盖仍会遮住一些器官；图像只说明外观，不用于辨认内部结构。",
    "浅绿背部带着小小的浅色斑点。图像放大了小蛙，叶脉提供环境参照，不是尺标。",
    "沿着前腿找到指尖，末端有圆圆的小垫。它用四肢贴住叶面，也能抓住叶边。",
    "卵团附在溪流上方的叶片下面，卵粒排成一层。图中成蛙与卵团展示繁殖环境，不能仅凭这张图判断照护行为。",
    "成蛙在溪流旁的植被上生活，夜间可以听见雄蛙的叫声。溪流和两边的植物都是它生活环境的一部分。"
  ],
  "threats": [
    "溪边森林减少",
    "溪流水质受损"
  ],
  "conservationActions": [
    "保护溪边植被和水质，观察时不要翻动有卵团的叶片。"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "observation",
      "label": "观察重点",
      "value": "半透明的肚皮"
    },
    {
      "key": "habitat",
      "label": "生活环境",
      "value": "中美洲林间溪流旁的植被"
    }
  ],
  "media": {
    "image": "./images/species/fleischmanns-glass-frog/01-cover.webp",
    "alt": "弗氏玻璃蛙在栖息环境中的外形",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学情景重建",
    "gallery": [
      {
        "image": "./images/species/fleischmanns-glass-frog/02-observation.webp",
        "title": "半透明的肚皮",
        "alt": "弗氏玻璃蛙：半透明的肚皮",
        "caption": "AI 生成科学情景重建。从腹面能透过部分皮肤看到内部轮廓。白色覆盖仍会遮住一些器官；图像只说明外观，不用于辨认内部结构。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/fleischmanns-glass-frog/03-observation.webp",
        "title": "叶子上的绿背",
        "alt": "弗氏玻璃蛙：叶子上的绿背",
        "caption": "AI 生成科学情景重建。浅绿背部带着小小的浅色斑点。图像放大了小蛙，叶脉提供环境参照，不是尺标。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/fleischmanns-glass-frog/04-observation.webp",
        "title": "指尖的小圆垫",
        "alt": "弗氏玻璃蛙：指尖的小圆垫",
        "caption": "AI 生成科学情景重建。沿着前腿找到指尖，末端有圆圆的小垫。它用四肢贴住叶面，也能抓住叶边。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/fleischmanns-glass-frog/05-observation.webp",
        "title": "叶片下面的卵",
        "alt": "弗氏玻璃蛙：叶片下面的卵",
        "caption": "AI 生成科学情景重建。卵团附在溪流上方的叶片下面，卵粒排成一层。图中成蛙与卵团展示繁殖环境，不能仅凭这张图判断照护行为。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/fleischmanns-glass-frog/06-observation.webp",
        "title": "溪边的叶丛",
        "alt": "弗氏玻璃蛙：溪边的叶丛",
        "caption": "AI 生成科学情景重建。成蛙在溪流旁的植被上生活，夜间可以听见雄蛙的叫声。溪流和两边的植物都是它生活环境的一部分。",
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
      "title": "美国自然历史博物馆 ASW：接受学名和拆分后的分布",
      "url": "https://amphibiansoftheworld.amnh.org/Amphibia/Anura/Centrolenidae/Hyalinobatrachinae/Hyalinobatrachium/Hyalinobatrachium-fleischmanni",
      "kind": "taxonomy",
      "accessedAt": "2026-09-21"
    },
    {
      "title": "Mendoza-Henao 等 2020：物种复合群修订与自然史",
      "url": "https://www.joetownsendlab.org/uploads/2/0/1/8/20180767/2020_mendozaetal_fleischmanni-revision_final.pdf",
      "kind": "ecology",
      "accessedAt": "2026-09-21"
    },
    {
      "title": "IUCN/TRAFFIC：CITES CoP19 玻璃蛙评估分析中的 LC 引用",
      "url": "https://cites.org/sites/default/files/documents/E-CoP19-Inf-03.pdf",
      "kind": "conservation",
      "accessedAt": "2026-09-21"
    },
    {
      title: 'GBIF：弗氏玻璃蛙的科学命名记录',
      url: 'https://www.gbif.org/species/2429316',
      kind: 'taxonomy',
      accessedAt: '2026-10-11',
    },
  ],
  "featured": true,
  "publishedAt": "2026-09-21",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
