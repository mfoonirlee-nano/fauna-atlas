import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '厦门文昌鱼像一片细长的透明叶子。它常把身体藏进沙里，只让长着细触须的前端迎向水流。',
  illustrations: [
    {
      image: './images/learning/belchers-lancelet/oral-cirri-and-sand.webp',
      title: '沙面上露出的口笠触手',
      alt: '半透明的厦门文昌鱼斜着藏在细沙中，露出的前端朝向左方，嘴边垂着一簇短细触手。',
      caption: '口边的细丝叫口笠触手，能挡住太大的颗粒。图放大了露出沙面的前端，身体后部藏在沙下。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['厦门文昌鱼的学名是 Branchiostoma belcheri，属于头索动物。身体长而薄，半透明，背部有一条贯通前后的支撑结构。厦门水域还生活着外形相似的日本文昌鱼，研究者结合标本形态等资料区分它们。'],
      sources: ['https://www.marinespecies.org/aphia.php?p=taxdetails&id=214516', 'https://doi.org/10.2108/zsj.23.573', 'https://doi.org/10.3389/fcell.2021.668025'],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [],
      bodyParts: [
        { name: '背索', explanation: '一条有弹性的支撑结构，从身体前端向后延伸，帮身体在摆动时保持形状。' },
        { name: '一节节肌肉', explanation: '透过身体能看见重复排列的肌肉。两侧肌肉轮流收缩，身体就能弯起来游动。' },
        { name: '口笠触手', explanation: '长在嘴边的一圈细丝，能把较大的颗粒挡在外面。' },
      ],
      images: ['./images/species/belchers-lancelet/02-translucent-body-field-marks.webp'],
      sources: ['https://doi.org/10.3389/fcell.2021.668025', 'https://doi.org/10.1002/jez.b.21411'],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['厦门和香港的一些近岸水域有这种文昌鱼。香港的调查发现，它和几种近亲常出现在沙粒较粗、泥和积存腐屑较少的浅海底。这样的沙底留有水能流过的空隙。'],
      images: ['./images/species/belchers-lancelet/03-coarse-sand-habitat.webp'],
      sources: ['https://doi.org/10.1016/j.rsma.2022.102726', 'https://doi.org/10.2108/zsj.23.573'],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['水从露出沙面的口进入。嘴边的触手先拦住过大的东西，水中很小的食物颗粒被口后方的黏液留住，再由细小的纤毛慢慢送入肠道。纤毛像一排排来回摆动的微小细毛。'],
      images: ['./images/learning/belchers-lancelet/oral-cirri-and-sand.webp'],
      sources: ['https://doi.org/10.1002/jez.b.21411', 'https://doi.org/10.3389/fcell.2021.668025'],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['文昌鱼可以尾部先钻入沙里，让前端留在外面。离开沙底时，它会把身体左右来回弯曲，游过短短一段。单次看到它游动，难以判断它每天什么时候都会这样做。'],
      images: ['./images/species/belchers-lancelet/05-night-swimming-emergence.webp'],
      sources: ['https://doi.org/10.3389/fcell.2021.668025', 'https://doi.org/10.1016/j.rsma.2022.102726'],
    },
    {
      key: 'growth',
      title: '幼体怎样长大',
      paragraphs: ['卵和精子在海水里相遇，孵出的小幼体先在水中漂游。幼体长大时身体会改变形状，之后逐渐开始在沙底生活。实验室里见到的产卵时间，会受到饲养条件影响。'],
      sources: ['https://doi.org/10.3389/fcell.2021.668025', 'https://doi.org/10.1371/journal.pone.0075461'],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['香港的一项研究发现，水中的微小生物等食物能被文昌鱼滤出并变成身体的一部分。这把水里漂浮的食物和沙底生活的动物联系起来。同一片沙底也可能住着好几种文昌鱼。'],
      sources: ['https://doi.org/10.1017/S0025315408001951', 'https://doi.org/10.1016/j.rsma.2022.102726'],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: ['海洋生物资料库 SeaLifeBase 将它的全球保护状态列为“未评估”（NE）。它的中国野外种群列为国家二级重点保护野生动物。调查员会检查砂床和这里生活的物种，反复比较哪些地方发生了变化。'],
      sources: ['https://www.sealifebase.se/summary/Branchiostoma-belcheri', 'https://www.forestry.gov.cn/html/main/main_5461/20210205122418860831352/file/20210205151950336764982.pdf', 'https://doi.org/10.1016/j.rsma.2022.102726'],
    },
  ],
  observation: {
    prompt: '先在侧身图里找浅色的身体轴线，再比较藏进沙里的那张，看看哪一端露在水里。',
    images: ['./images/species/belchers-lancelet/02-translucent-body-field-marks.webp', './images/species/belchers-lancelet/04-buried-filter-feeding.webp'],
    note: '两张都是 AI 生成示意。可以观察身体形状和钻沙姿势，图中的线条不能用来数肌肉节或鉴定物种。',
    questions: [
      { question: '为什么把身体藏进沙里，还要把前端露出来？', answer: '水需要从前端的口流进去，文昌鱼才能从中取得小颗粒食物。' },
      { question: '最先挡住大颗粒的是哪个部位？', answer: '嘴边的口笠触手先把太大的颗粒挡在外面。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
