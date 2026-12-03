import type { SpeciesLearningProfile } from '../../types/species.js';

export const learningProfile = {
  version: 1,
  introduction: '鲸鲨是现存最大的鱼。它张开宽嘴游过海水，把很小的食物留在嘴里。',
  illustrations: [
    {
      image: './images/learning/whale-shark/filter-feeding.webp',
      title: '滤食时，海水从哪儿进出',
      alt: '鲸鲨滤食示意。一个箭头指向头前张开的宽嘴，旁边有浮游小动物。另一个箭头从头侧的鳃裂附近指向体外。',
      caption: '想象一口海水带着小食物进了嘴。嘴里的滤垫留下食物，海水从鳃裂流出。箭头只指示进水口和出水的位置，图中省略了身体内部的结构。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: [
        '鲸鲨是一种软骨鱼，和其他鲨鱼一样用鳃呼吸。它的头又宽又扁，深色的背和体侧排着浅色斑点和条纹。',
        '软骨鱼的骨架主要由软骨组成。轻轻捏一捏外耳的上部，就能摸到这种有弹性的组织。',
      ],
      sources: [
        'https://doi.org/10.2305/IUCN.UK.2025-2.RLTS.T19488A126673248.en',
        'https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/whale-shark/',
      ],
    },
    {
      key: 'body',
      title: '看看它的身体',
      lead: '从头往后看，宽嘴的后面是鳃裂，再往后可以看到胸鳍。',
      paragraphs: [],
      bodyParts: [
        { name: '宽嘴', explanation: '长在头的前端。鲸鲨张嘴向前游时，海水和里面的小动物一起进入嘴里。' },
        { name: '鳃和滤垫', explanation: '鳃能从经过的水中取得氧气，滤垫帮助留下食物。图里能看到鳃裂，鳃和滤垫藏在身体里。' },
        { name: '浅色斑点', explanation: '鳃裂后、胸鳍上方的一组斑点，可以帮助研究者从照片里再次认出同一条鲸鲨。' },
      ],
      images: ['./images/species/whale-shark/04-spot-pattern-photo-id.webp'],
      sources: [
        'https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/whale-shark/',
        'https://doi.org/10.1016/j.zool.2009.12.001',
        'https://doi.org/10.3354/meps13729',
      ],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: [
        '鲸鲨生活在大西洋、印度洋和太平洋的暖水海域。它能在远离海岸的外海游动，也会靠近浅海和岛礁。',
        '食物丰富时，鲸鲨常到海面附近取食。它也能游进更深的水层。',
      ],
      images: ['./images/species/whale-shark/03-shelf-edge-habitat.webp'],
      sources: [
        'https://doi.org/10.2305/IUCN.UK.2025-2.RLTS.T19488A126673248.en',
        'https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/whale-shark/',
      ],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: [
        '鲸鲨会去食物集中的水域，吃水中漂浮的小动物、鱼卵和刚孵出的幼鱼。它有时张着嘴向前游，有时反复把水吸进嘴里。',
        '海水经过咽部的滤垫，再从鳃裂流出去。小食物被留下、聚在一起，鲸鲨便能把它们吞下。这种进食办法叫滤食。',
      ],
      images: ['./images/learning/whale-shark/filter-feeding.webp'],
      sources: [
        'https://doi.org/10.1016/j.zool.2009.12.001',
        'https://doi.org/10.1371/journal.pone.0058255',
        'https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/whale-shark/',
      ],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: [
        '有时好几条鲸鲨会在同一片海域停留，那里往往恰好有很多食物。研究者比对鳃后的斑点，发现有些鲸鲨隔年还会回到同一片海域。',
        '卫星标记还记录过一条鲸鲨横跨太平洋。不同个体的路线可能不同，照片和卫星数据能互相补充。',
      ],
      sources: [
        'https://doi.org/10.1371/journal.pone.0058255',
        'https://doi.org/10.3354/meps13729',
        'https://doi.org/10.1186/s41200-018-0143-4',
      ],
    },
    {
      key: 'growth',
      title: '小鲸鲨怎样长大',
      paragraphs: [
        '鲸鲨宝宝先在母体内的卵里发育，孵出后再离开母体。科学家曾在一条怀孕雌性体内发现发育程度不同的胚胎，有的还在卵壳里，有的已经孵出来。',
        '研究者在一些靠岸的觅食地能遇到还没成年的鲸鲨。成年雌性常在哪里产仔，仍是待解的问题。',
      ],
      sources: [
        'https://doi.org/10.3354/esr00300',
        'https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/whale-shark/',
      ],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: [
        '在卡塔尔附近的海里，研究人员看到多条鲸鲨在水面附近滤食。他们取了水样，发现里面有许多小型鲣类的卵。别的鱼产卵，有时会给鲸鲨带来一阵集中的食物。',
        '鲸鲨也吃其他浮游动物。不同地方有什么食物，可以靠现场观察和水样一起判断。',
      ],
      images: ['./images/species/whale-shark/06-seasonal-aggregation.webp'],
      sources: [
        'https://doi.org/10.1371/journal.pone.0058255',
        'https://doi.org/10.1016/j.zool.2009.12.001',
      ],
    },
    {
      key: 'survival',
      title: '它现在安全吗',
      paragraphs: [
        '世界自然保护联盟（IUCN）在 2025 年的全球评估中把鲸鲨列为濒危（EN），指出它在野外面临很高的灭绝风险。这个等级说的是全球的生存处境，各海域的情况会有差别。',
        '渔船捕捞别的鱼时也可能误捕鲸鲨。鲸鲨常到水面附近，也容易和经过那里的大船相撞。有些地方要求观鲨船减速并保持距离，观察的人也应离鲸鲨远一点。',
      ],
      sources: [
        'https://doi.org/10.2305/IUCN.UK.2025-2.RLTS.T19488A126673248.en',
        'https://doi.org/10.1073/pnas.2117440119',
        'https://www.dbca.wa.gov.au/wildlife-and-ecosystems/marine/whale-shark-management-western-australia',
      ],
    },
  ],
  observation: {
    prompt: '先看张嘴滤食的鲸鲨，找找嘴长在头的哪个位置。再看侧面近图，沿着鳃裂往后找浅色斑点。',
    images: [
      './images/species/whale-shark/02-plankton-feeding.webp',
      './images/species/whale-shark/04-spot-pattern-photo-id.webp',
    ],
    note: '这两张是 AI 生成示意。可以用来找嘴、鳃裂和斑点的位置。辨认同一条野生鲸鲨需要实拍记录。',
    questions: [
      { question: '进了嘴的海水和小食物各去了哪里？', answer: '水从鳃裂流出，滤垫帮助留下小食物，鲸鲨再把食物吞下。' },
      { question: '下次看到一条鲸鲨，怎样判断它以前来过？', answer: '研究者会从同一侧拍下鳃裂后、胸鳍上方的图案，再和照片库里的斑点位置比对。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
