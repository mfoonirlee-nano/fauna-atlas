import type { SpeciesLearningProfile } from '../../types/species.js';

const museum = 'https://www.snhm.org.cn/cpjc/info.htm?eid=589';
const birdlife = 'https://datazone.birdlife.org/species/factsheet/green-peafowl-pavo-muticus';
const iucn = 'https://doi.org/10.2305/IUCN.UK.2018-2.RLTS.T22679440A131749282.en';
const habitat = 'https://doi.org/10.1016/S0006-3207(01)00182-3';
const breeding = 'https://li01.tci-thaijo.org/index.php/tjf/article/view/256671';
const courtship = 'https://www.sciencedirect.com/science/article/pii/S1978301916302054';
const china = 'https://doi.org/10.1186/s40657-018-0110-0';
const range = 'https://doi.org/10.1017/S003060531900005X';

export const learningProfile = {
  version: 1,
  introduction: '绿孔雀的头顶有一束高窄的冠羽，脖子上的绿羽像层层相叠的鳞片。展开大尾屏的是成年雄鸟。',
  sections: [
    {
      key: 'identity',
      title: '认识绿孔雀',
      paragraphs: ['绿孔雀的颈和胸有绿色的鳞状羽毛，脸侧能找到蓝色和黄色裸皮。雌雄都能长出窄冠羽，成年的雄鸟还有长尾屏。'],
      images: ['./images/species/green-peafowl/02-adult-female-field-marks.webp'],
      sources: [museum, birdlife],
    },
    {
      key: 'body',
      title: '头顶和颈部的羽毛各是什么形状',
      paragraphs: ['绿孔雀的冠羽聚成一束，向上立起。颈部羽毛比较短，带深色的边缘，整片看起来像有一块块绿色的鳞片。'],
      bodyParts: [
        { name: '窄冠羽', explanation: '羽毛从头顶集中向上伸。' },
        { name: '颈部羽毛', explanation: '许多片短羽互相覆盖，光线改变时，绿色会显得深一些或浅一些。' },
      ],
      images: ['./images/learning/green-peafowl/narrow-crest-and-green-neck.webp'],
      sources: [museum, birdlife],
    },
    {
      key: 'habitat',
      title: '沿着河谷找水和林地',
      paragraphs: ['中国的野生绿孔雀主要在云南的一些河谷。林地可以提供夜间休息的树，水边和草地上有能觅食与活动的开阔处。东南亚的部分地方也有绿孔雀。'],
      images: ['./images/species/green-peafowl/03-seasonal-river-valley-habitat.webp'],
      sources: [habitat, birdlife, china],
    },
    {
      key: 'foraging',
      title: '白天低头，在地上找吃的',
      paragraphs: ['绿孔雀会在地面找种子、植物嫩部和昆虫等小动物。草地、灌丛旁和林下能找到的食物有时候不一样，它会在这些地方之间走动。'],
      sources: [birdlife, breeding],
    },
    {
      key: 'dailyLife',
      title: '过夜的时候飞上树',
      paragraphs: ['绿孔雀常在地面行走，夜间能飞到较高的树枝上休息。到繁殖季，雄鸟还会在开阔处把长长的尾屏展开。'],
      images: ['./images/species/green-peafowl/04-male-courtship-train-display.webp'],
      sources: [breeding, courtship, birdlife],
    },
    {
      key: 'growth',
      title: '雌鸟在地面浅窝里孵卵',
      paragraphs: ['雌性绿孔雀会在地面隐蔽处筑出浅窝，把卵放在里面。孵化后，小鸟会跟随雌鸟出巢，学习在地面寻找食物。'],
      images: ['./images/species/green-peafowl/05-ground-scrape-and-four-eggs.webp'],
      sources: [breeding, birdlife],
    },
    {
      key: 'ecology',
      title: '停歇、饮水和吃食要用到不同地点',
      paragraphs: ['河边能饮水，开阔地能找食和展示，树林有能过夜的高树。相连的树林和草地让绿孔雀在这些地点之间移动。'],
      sources: [habitat, range, china],
    },
    {
      key: 'survival',
      title: '留下相连的林地和河谷',
      paragraphs: ['世界自然保护联盟（IUCN）2018 年的全球评估为濒危（EN），评估指出数量在下降。防止捕猎，保住林地与河谷的联系，有助于留住野外绿孔雀。'],
      images: ['./images/species/green-peafowl/06-distance-riverbank-monitoring.webp'],
      sources: [iucn, china, range],
    },
  ],
  illustrations: [
    {
      image: './images/learning/green-peafowl/narrow-crest-and-green-neck.webp',
      title: '高窄冠羽与绿色鳞状颈羽',
      alt: 'AI 教学示意。左边是合拢尾屏的成年雄性绿孔雀，右边放大它向上伸的窄冠羽和层层叠合的绿色颈羽。',
      caption: '从头顶往下看，比较冠羽与颈部羽毛的方向。头颈放大图不按比例。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/green-peafowl/02-adult-female-field-marks.webp', './images/species/green-peafowl/04-male-courtship-train-display.webp'],
    prompt: '先在两张图里找冠羽和绿颈，再看看哪只鸟展开尾屏。也可以比较蓝孔雀和绿孔雀冠羽的形状。',
    note: 'AI 生成情景示意。图中用不同个体说明外形与展示姿势，尾屏的姿势会随活动而改变。',
    questions: [
      { question: '有大尾屏的那只鸟是什么性别？', answer: '展开长尾屏的是成年雄性绿孔雀。' },
      { question: '雌鸟没有长尾屏，还能看到头颈的哪些特征？', answer: '能看到窄冠羽和绿色鳞状颈羽。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
