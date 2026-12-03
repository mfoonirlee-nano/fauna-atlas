import type { Species } from '../../types/species.ts';
import { learningProfile, learningSources } from '../learning/common-coqui.js';

const profile = {
  "id": "common-coqui",
  "slug": "common-coqui",
  "names": {
    "zh": "科基蛙",
    "en": "Common Coqui"
  },
  "scientificName": "Eleutherodactylus coqui",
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
      "scientificName": "Eleutherodactylidae",
      "zhName": "离趾蟾科"
    },
    "genus": {
      "scientificName": "Eleutherodactylus",
      "zhName": "离趾蟾属"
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
    "assessedYear": 2020,
    "assessor": 'IUCN 2020-06-24 完成全球评估，2021 年发布，等级为无危。'
  },
  "distribution": {
    "realms": [
      "terrestrial"
    ],
    "continents": [
      "北美洲"
    ],
    "regions": [
      "波多黎各（原生分布）"
    ],
    "countries": [
      "美国"
    ],
    "range": '原生波多黎各；夏威夷等地有引入种群。'
  },
  "habitats": [
    {
      "name": "湿润林地的叶面与落叶层",
      "realm": "terrestrial",
      "description": '波多黎各湿润林地的叶面、落叶层和隐蔽空隙；引入地区也需区分当地记录。',
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "insectivore",
      "carnivore"
    ],
    "foods": [
      "昆虫",
      "蜘蛛等小型无脊椎动物"
    ],
    "description": '吃昆虫、蜘蛛等小型无脊椎动物，食物随个体大小变化。'
  },
  "tags": [
    "科基蛙",
    "湿润林地的叶面与落叶层"
  ],
  "summary": '科基蛙雄性发出两段叫声，并守护陆地卵。孵出的是有四肢的小蛙；它原生波多黎各，夏威夷种群来自引入。',
  "description": '科基蛙原生于波多黎各湿润林地，利用叶面、落叶和隐蔽空隙，捕食昆虫、蜘蛛等小动物。褐色到灰褐身体有不同深浅花纹，趾端有趾垫，趾间没有宽蹼。雄性守护陆地湿处的卵，胚胎在卵里完成发育，孵出有四肢的小蛙，没有自由游泳蝌蚪阶段。',
  "storySections": [
    {
      key: 'appearance',
      label: '外形观察',
      title: '趾垫与两段式鸣声',
      body: '科基蛙体色常为褐色至灰褐色，背部有深浅不同的花纹，足趾末端有趾垫，趾间没有游泳蛙那样宽大的蹼。英文名称来自雄性两段式鸣声。',
    },
    {
      key: 'ecology',
      label: '生活环境',
      title: '湿润林地的叶面与落叶层',
      body: '原生波多黎各，利用湿润林地叶面、落叶层与隐蔽空隙。夏威夷等地属于引入分布，引入地区状况与全球等级的范围不同。',
    },
    {
      key: 'feeding',
      label: '食物与身体',
      title: '寻找食物',
      body: '它吃昆虫、蜘蛛等小型无脊椎动物，食物随个体大小变化。叶面姿态图不能证明一次真实捕食或鸣叫。',
    },
    {
      key: 'life-cycle',
      label: '生活史',
      title: '繁殖与幼体',
      body: '卵在湿润陆地隐蔽处发育，雄性护卵。胚胎在卵中完成发育，孵出有四肢的小蛙，没有自由游泳蝌蚪阶段。',
    },
    {
      key: 'taxonomy',
      label: '分类与范围',
      title: '名称对应的物种',
      body: '本种为 Eleutherodactylus coqui，属于无尾目、离趾蟾科。分类图谱说明归属，不表示演化发生的时间。',
    },
    {
      key: 'conservation',
      label: '保护与共读',
      title: '先找图中可见的特点',
      body: 'IUCN 在 2020 年评估为全球无危，2021 年发布。保留原生林地的落叶层与陆地卵发育空间，避免把动物带到其他地区。雄性鸣声要用有声影像听，护卵与新孵幼蛙需要分阶段观察。',
    },
    {
      key: 'discovery-naming',
      label: '发现与命名',
      title: '两段叫声成为名称',
      body: 'Thomas 在 1966 年发表 Eleutherodactylus coqui 的科学描述，此前它常与近似的 Eleutherodactylus portoricensis 混淆。Coqui 这个名称模仿雄性的两段式叫声“ko-KEE”，中文“科基”也保留这条声音线索。夏威夷等地的记录来自引入，不能当作原生家园。',
    },
  ],
  "keyFacts": [
    '科基蛙体色常为褐色至灰褐色，背部有深浅不同的花纹，足趾末端有趾垫，趾间没有游泳蛙那样宽大的蹼。英文名称来自雄性两段式鸣声。',
    '卵在湿润陆地隐蔽处发育，雄性护卵。胚胎在卵中完成发育，孵出有四肢的小蛙，没有自由游泳蝌蚪阶段。',
    '图片为 AI 科学情景重建，尺度非实测；静图不代表连续动作。',
  ],
  "threats": [
    "原生林地栖息环境改变；引入地区的生态影响另作说明"
  ],
  "conservationActions": [
    "保留原生湿润林地",
    "避免跨地区运输动物及携带动物的植物材料"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "observation",
      "label": "观察重点",
      "value": "从卵中孵出的幼蛙"
    }
  ],
  "media": {
    "image": "./images/species/common-coqui/01-cover.webp",
    "alt": "科基蛙及其栖息环境，AI 生成科学情景重建",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学情景重建",
    "gallery": [
      {
        "image": "./images/species/common-coqui/02-observation.webp",
        "title": "叶面上的成蛙",
        "alt": "科基蛙：叶面上的成蛙，AI 生成科学情景重建",
        "caption": "AI 生成科学情景重建。成体外形重建，观察圆形趾垫。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/common-coqui/03-observation.webp",
        "title": "雄性的鸣叫姿态",
        "alt": "科基蛙：雄性的鸣叫姿态，AI 生成科学情景重建",
        "caption": "AI 生成科学情景重建。雄性声囊重建；声音与鸣叫过程需用有声自然影像观察。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/common-coqui/04-observation.webp",
        "title": "落叶层的隐蔽处",
        "alt": "科基蛙：落叶层的隐蔽处，AI 生成科学情景重建",
        "caption": "AI 生成科学情景重建。成体日间栖息情景，性别未判定。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/common-coqui/05-observation.webp",
        "title": "雄性守护卵团",
        "alt": "科基蛙：雄性守护卵团，AI 生成科学情景重建",
        "caption": "AI 生成科学情景重建。雄性护卵教学重建，卵内发育不按实测比例。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/common-coqui/06-observation.webp",
        "title": "新孵出的幼蛙",
        "alt": "科基蛙：新孵出的幼蛙，AI 生成科学情景重建",
        "caption": "AI 生成科学情景重建。幼蛙与空卵囊重建；本种没有自由游泳的蝌蚪阶段。",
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
      "title": "USGS：科基蛙识别、原生与引入分布",
      "url": "https://nas.er.usgs.gov/queries/factsheet.aspx?SpeciesID=60",
      "kind": "distribution",
      "accessedAt": "2026-10-10"
    },
    {
      "title": "密歇根大学 ADW：分类、趾垫、直接发育与雄性护卵",
      "url": "https://animaldiversity.org/accounts/Eleutherodactylus_coqui/",
      "kind": "general",
      "accessedAt": "2026-10-10"
    },
    {
      title: 'USGS：科基蛙名称来自鸣声',
      url: 'https://nas.er.usgs.gov/queries/FactSheet.aspx?speciesID=60',
      kind: 'general',
      accessedAt: '2026-10-11',
    },
    {
      title: 'USGS：科基蛙与旧近似种名称混淆',
      url: 'https://nas.er.usgs.gov/Queries/FactSheet.aspx?SpeciesID=63',
      kind: 'taxonomy',
      accessedAt: '2026-10-11',
    },
  ],
  "featured": true,
  "publishedAt": "2026-10-10",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
