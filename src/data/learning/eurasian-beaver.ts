import type { SpeciesLearningProfile } from '../../types/species.js';

const natureScot = 'https://www.nature.scot/plants-animals-and-fungi/mammals/land-mammals/eurasian-beaver';
const review = 'https://www.nature.scot/sites/default/files/2025-06/naturescot-review-86.pdf';
const riverbanks = 'https://www.gov.uk/guidance/protecting-trees-from-mammal-damage-technical-guidance/eurasian-beaver';
const redList = 'https://doi.org/10.2305/IUCN.UK.2021-1.RLTS.T4007A197499749.en';
const tail = './images/learning/eurasian-beaver/flat-tail-by-water.webp';
const anatomy = './images/species/eurasian-beaver/02-tail-and-hind-foot-anatomy.webp';
const wetland = './images/species/eurasian-beaver/03-beaver-wetland-habitat.webp';
const bark = './images/species/eurasian-beaver/04-woody-plant-feeding.webp';
const kits = './images/species/eurasian-beaver/05-adult-and-kit.webp';

export const learningProfile = {
  version: 1,
  introduction: '欧亚河狸会用大门牙啃树皮，也会用带蹼的后脚划水。它的尾巴宽而扁，游动时能帮它转向。',
  sections: [
    {
      key: 'identity', title: '认识它',
      paragraphs: ['欧亚河狸是啮齿目的一种哺乳动物。在岸边，可以留意它棕褐色的厚毛、小圆耳和伸向身后的宽扁尾巴。它既在水里活动，也会上岸。'],
      sources: [review, natureScot],
    },
    {
      key: 'body', title: '看看它的身体',
      paragraphs: ['它的后脚趾之间有蹼，也就是把脚趾连起来的薄皮。脚蹬开水时，宽大的脚掌像船桨。'],
      bodyParts: [
        { name: '宽扁的尾巴', explanation: '尾巴表面有鳞纹，游泳时能帮它控制方向。' },
        { name: '粗壮的门齿', explanation: '嘴前的牙能削下一口口树皮，也能咬断树枝。' },
      ],
      images: [tail],
      sources: [review, riverbanks],
    },
    {
      key: 'habitat', title: '它的家在哪里',
      paragraphs: ['欧亚河狸分布在欧洲和亚洲部分地区。它常住在有树木的淡水岸边，缓缓流动的小河和湖泊都能成为它的家。有些会在土质的河岸里掘洞休息。'],
      images: [wetland],
      sources: [redList, natureScot, review],
    },
    {
      key: 'foraging', title: '它怎样找到和吃下食物',
      paragraphs: ['它吃草本植物、树叶、嫩枝，也会啃食树皮。河狸可以用前脚捧住树枝，用门牙沿着枝条啃。被啃过的树干有时会留下齿痕和碎屑。'],
      images: [bark],
      sources: [natureScot, riverbanks],
    },
    {
      key: 'dailyLife', title: '它怎样生活',
      paragraphs: ['欧亚河狸常以家庭为单位生活，成年的父母和不同年龄的幼兽可以共用一段河岸及洞穴。有些家庭在溪流上用枝条和泥筑坝，让坝上游的水变深。水位合适的地方也可以直接在岸边居住。'],
      sources: [review, natureScot],
    },
    {
      key: 'growth', title: '幼兽怎样长大',
      paragraphs: ['雌河狸在岸边洞穴等遮蔽处生下幼兽。幼兽长大些会到水边活动，有时和前一年出生的哥哥姐姐住在一起。有些会在下一批幼兽出生前离家，到另一段水边找自己的住处。'],
      images: [kits],
      sources: [review, natureScot],
    },
    {
      key: 'ecology', title: '它和周围的生命有什么关系',
      paragraphs: ['河狸坝拦住一部分流动的水，上游可能出现池塘和湿地，给其他动物增添可以生活的地方。不同河流的变化不一样，比如有些鱼能越过河狸坝，有些鱼在某些水位下通过起来更困难。'],
      sources: [review, riverbanks],
    },
    {
      key: 'survival', title: '它现在过得怎么样',
      paragraphs: ['世界自然保护联盟（IUCN）在 2016 年完成、2021 年发布的全球评估中，将欧亚河狸列为“无危”（LC）。过去人们为取得毛皮等而大量捕捉它，欧洲一些地方曾失去河狸。后来的保护和重新引入，使它回到了一些原来生活过的河流。'],
      sources: [redList, natureScot, review],
    },
  ],
  observation: {
    images: [anatomy, bark],
    prompt: '先在上岸图里找宽扁的尾巴，再在啃食图里找它碰到树干的部位。你能指出哪些部位用于游泳，哪个部位用于取食？',
    note: '两张图都是 AI 生成的场景示意。可以观察身体各部分的位置和形状，画面里被水或泥遮住的脚趾不便数清。',
    questions: [
      { question: '后脚脚趾之间的蹼有什么用？', answer: '它让脚掌推到更多水，帮助河狸向前游。' },
      { question: '河狸坝怎样让溪流边出现一片湿地？', answer: '坝拦住一部分流动的水，上游的水面扩大，一些岸边土地也可能变湿。' },
    ],
  },
  illustrations: [
    {
      image: tail, title: '宽扁的尾巴',
      alt: 'AI 水彩示意中，棕褐色欧亚河狸从水边上岸，身后一条带鳞纹的宽扁尾巴贴近浅水。',
      caption: '欧亚河狸的尾巴像扁平的桨面，游泳时能帮它控制方向。留意尾根怎样接在身体后方。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
