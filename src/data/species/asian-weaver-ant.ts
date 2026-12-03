import type { Species } from '../../types/species.ts';

import { learningProfile } from '../learning/asian-weaver-ant.js';

const profile = {
  "id": "asian-weaver-ant",
  "slug": "asian-weaver-ant",
  "names": {
    "zh": "澳洲织叶蚁",
    "en": "Asian Weaver Ant"
  },
  "scientificName": "Oecophylla smaragdina",
  "taxonomy": {
    "kingdom": {
      "scientificName": "Animalia",
      "zhName": "动物界"
    },
    "phylum": {
      "scientificName": "Arthropoda",
      "zhName": "节肢动物门"
    },
    "class": {
      "scientificName": "Insecta",
      "zhName": "昆虫纲"
    },
    "order": {
      "scientificName": "Hymenoptera",
      "zhName": "膜翅目"
    },
    "family": {
      "scientificName": "Formicidae",
      "zhName": "蚁科"
    },
    "genus": {
      "scientificName": "Oecophylla",
      "zhName": "织叶蚁属"
    }
  },
  "conservation": {
    "system": "IUCN Red List",
    "code": "NE",
    "label": {
      "zh": "未评估",
      "en": "Not Evaluated"
    },
    "trend": "unknown",
    "assessor": '尚未核实本种的全球 IUCN 评估，种群变化趋势也不明确。'
  },
  "distribution": {
    "realms": [
      "terrestrial"
    ],
    "continents": [
      "亚洲",
      "大洋洲"
    ],
    "regions": [
      "亚洲热带地区与澳大利亚北部"
    ],
    "countries": [],
    "range": '分布跨越亚洲热带地区至澳大利亚北部，与非洲织叶蚁 Oecophylla longinoda 是不同物种。'
  },
  "habitats": [
    {
      "name": "热带树冠的叶巢",
      "realm": "terrestrial",
      "description": '利用亚洲热带至澳大利亚北部的树冠和枝叶，以活叶和幼虫吐出的丝制作树上的叶巢。',
      "isPrimary": true
    }
  ],
  "measurements": {},
  "diet": {
    "types": [
      "omnivore"
    ],
    "foods": [
      "小型节肢动物",
      "含糖液体"
    ],
    "description": "工蚁在树上捕食小型节肢动物，也收集含糖液体。树叶主要用于建巢。"
  },
  "tags": [
    "澳洲织叶蚁",
    "热带树冠的叶巢"
  ],
  "summary": '澳洲织叶蚁分布于亚洲热带至澳大利亚北部，工蚁拉拢活叶，再搬来幼虫用丝把叶缘粘成巢。',
  "description": '澳洲织叶蚁分布跨越亚洲热带地区和澳大利亚北部。工蚁身体细长、腰细，触角弯折，在枝叶间捕食小型节肢动物，也收集含糖液体。它们用仍连在树上的活叶建巢：工蚁先用大颚拉拢叶缘，再衔着幼虫，让幼虫吐出的丝连接叶片。同一蚁群可使用多个叶巢。澳大利亚个体常有绿色腹部，这种配色不代表整个分布区。',
  "learning": learningProfile,
  "storySections": [
    {
      key: 'observation-1',
      label: '生活与认识',
      title: '一起拉拢叶缘',
      body: '工蚁用大颚咬住叶缘，身体和足支撑在叶面上，将叶片拉近。',
    },
    {
      key: 'observation-2',
      label: '生活与认识',
      title: '丝来自幼虫',
      body: '工蚁衔着幼虫，让幼虫吐出的丝连接叶缘；丝来自幼虫。',
    },
    {
      key: 'observation-3',
      label: '生活与认识',
      title: '树叶组成的巢',
      body: '仍连在树上的活叶与丝组成巢室，同一蚁群可使用多个叶巢。',
    },
    {
      key: 'observation-4',
      label: '生活与认识',
      title: '细腰和弯折的触角',
      body: '工蚁身体细长、腰细，触角明显弯折，足帮助它们在枝叶上行走。',
    },
    {
      key: 'observation-5',
      label: '生活与认识',
      title: '沿着枝条往来',
      body: '工蚁沿枝条往返于巢和觅食地点，捕食小型节肢动物并收集含糖液体。',
    },
    {
      key: 'conservation',
      label: '保护与共读',
      title: '在原处观察',
      body: '从远处观察叶巢和蚁路，不掰开巢，也不要把活蚁带到新的地区。尚未核实本种的全球 IUCN 评估，种群变化趋势也不明确。',
    },
    {
      key: 'discovery-naming',
      label: '发现与命名',
      title: '“织叶”描述工蚁与幼虫合作建巢',
      body: 'Fabricius 在 1775 年发表了本种的科学描述，现用名为 Oecophylla smaragdina。“织叶”描述它用活叶建巢的习性，连接叶缝的丝由幼虫提供，工蚁负责拉叶和搬运幼虫。中文名称含“澳洲”，它的分布却也覆盖亚洲热带；非洲的 Oecophylla longinoda 是另一种织叶蚁。',
    },
  ],
  "keyFacts": [
    '工蚁用大颚咬住叶缘，身体和足支撑在叶面上，将叶片拉近。',
    '工蚁衔着幼虫，让幼虫吐出的丝连接叶缘；丝来自幼虫。',
    '仍连在树上的活叶与丝组成巢室，同一蚁群可使用多个叶巢。',
    '工蚁身体细长、腰细，触角明显弯折，足帮助它们在枝叶上行走。',
    '工蚁沿枝条往返于巢和觅食地点，捕食小型节肢动物并收集含糖液体。',
  ],
  "threats": [
    '栖息环境改变；全球种群趋势尚不明确。',
  ],
  "conservationActions": [
    "远处看叶巢和蚁路，不掰开叶巢，不用手拨动工蚁，也不把活蚁带到新的地区。"
  ],
  "metrics": {},
  "featuredStats": [
    {
      "key": "habitat",
      "label": "栖息环境",
      "value": "热带树冠的叶巢"
    },
    {
      "key": "observation",
      "label": "观察提示",
      "value": "一起拉拢叶缘"
    },
    {
      "key": "status",
      "label": "全球保护等级",
      "value": "未评估",
      "note": "所引资料未确认全球物种级 IUCN 评估，沿用项目 NE 占位口径；未评估不表示没有风险。"
    }
  ],
  "media": {
    "image": "./images/species/asian-weaver-ant/01-cover.webp",
    "alt": "澳洲织叶蚁及其栖息环境，AI 生成科学情景重建",
    "focalPoint": {
      "x": 0.7,
      "y": 0.5
    },
    "credit": "Fauna Atlas · AI 生成科学情景重建",
    "gallery": [
      {
        "image": "./images/species/asian-weaver-ant/02-observation.webp",
        "title": "一起拉拢叶缘",
        "alt": "澳洲织叶蚁：一起拉拢叶缘",
        "caption": "AI 生成科学情景重建。放大展示，非实测比例。工蚁用大颚咬住叶缘，身体和足支撑在叶面上，将叶片拉近。图片展示动作位置，不是连续实拍。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/asian-weaver-ant/03-observation.webp",
        "title": "丝来自幼虫",
        "alt": "澳洲织叶蚁：丝来自幼虫",
        "caption": "AI 生成科学情景重建。放大展示，非实测比例。工蚁衔着幼虫，让幼虫吐出的丝连接叶片。工蚁本身不从腹部吐丝；不要把这一过程画成蜘蛛结网。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/asian-weaver-ant/04-observation.webp",
        "title": "树叶组成的巢",
        "alt": "澳洲织叶蚁：树叶组成的巢",
        "caption": "AI 生成科学情景重建。放大展示，非实测比例。活叶和丝组成树上的巢室，同一蚁群可以使用多个叶巢。这里展示巢的外部，不拆开巢室观察。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/asian-weaver-ant/05-observation.webp",
        "title": "细腰和弯折的触角",
        "alt": "澳洲织叶蚁：细腰和弯折的触角",
        "caption": "AI 生成科学情景重建。放大展示，非实测比例。工蚁身体细长，触角有明显弯折，足帮助它们在枝叶上行走。放大图不是实际体型。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      },
      {
        "image": "./images/species/asian-weaver-ant/06-observation.webp",
        "title": "沿着枝条往来",
        "alt": "澳洲织叶蚁：沿着枝条往来",
        "caption": "AI 生成科学情景重建。放大展示，非实测比例。工蚁沿枝条在巢和觅食地点间往来。这种织叶蚁用活叶建巢，不把它与搬运叶片培育真菌的切叶蚁混为一谈。",
        "focalPoint": {
          "x": 0.5,
          "y": 0.5
        },
        "credit": "Fauna Atlas · AI 生成科学情景重建"
      }
    ]
  },
  "sources": [
    {
      "title": "加拿大自然博物馆：拉叶与幼虫吐丝",
      "url": "https://nature.ca/en/amazing-ants/",
      "kind": "ecology",
      "accessedAt": "2026-10-07"
    },
    {
      "title": "澳大利亚博物馆：蜥蜴岛织叶蚁及叶巢",
      "url": "https://lifg.australian.museum/HotShot.html?resourceId=bqVnJMH2",
      "kind": "general",
      "accessedAt": "2026-10-07"
    },
    {
      "title": "澳大利亚博物馆联合馆藏：本种记录及 NE 标记",
      "url": "https://ozcam.ala.org.au/occurrences/15d5279c-16ce-4db8-ae27-8c78aafa4a3c",
      "kind": "taxonomy",
      "accessedAt": "2026-10-07"
    },
    {
      "title": "马来西亚理科大学：织叶蚁食物选择与觅食研究",
      "url": "https://ejournal.usm.my/tlsr/article/view/tlsr_vol30-no-2-2019_12",
      "kind": "ecology",
      "accessedAt": "2026-10-07"
    },
    {
      "title": "Sociobiology — 澳洲织叶蚁的群落结构与发育阶段",
      "url": "https://periodicos.uefs.br/index.php/sociobiology/article/view/662",
      "kind": "ecology",
      "accessedAt": "2026-12-03"
    },
    {
      title: 'GBIF：Oecophylla smaragdina 的描述作者与年份',
      url: 'https://www.gbif.org/species/1317388',
      kind: 'taxonomy',
      accessedAt: '2026-10-11',
    },
  ],
  "featured": true,
  "publishedAt": "2026-10-07",
  "updatedAt": "2026-12-03"
} as const satisfies Species;

export default profile;
