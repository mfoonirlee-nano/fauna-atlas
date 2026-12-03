import type { SpeciesLearningProfile } from '../../types/species.js';

const taxonomy = 'https://www.marinespecies.org/aphia.php?p=taxdetails&id=213289';
const review = 'https://doi.org/10.1007/s00227-023-04355-5';
const maldives = 'https://doi.org/10.1371/journal.pone.0228796';
const traits = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9023020/';
const coral = 'https://doi.org/10.1038/srep34720';
const outbreak = 'https://doi.org/10.1007/s10661-018-6661-z';
const assessment = 'https://www.iucnredlist.org/search?query=Acanthaster%20planci&searchType=species';

const diagram = './images/learning/crown-of-thorns-starfish/central-disc-arms-and-spines.webp';
const back = './images/species/crown-of-thorns-starfish/02-dorsal-disc-arms-and-spines.webp';
const feeding = './images/species/crown-of-thorns-starfish/03-everted-stomach-coral-feeding.webp';
const crowded = './images/species/crown-of-thorns-starfish/04-reef-high-density-mosaic.webp';
const spawn = './images/species/crown-of-thorns-starfish/05-broadcast-spawning-plume.webp';
const young = './images/species/crown-of-thorns-starfish/06-five-arm-juvenile-coralline-algae.webp';

export const learningProfile = {
  version: 1,
  introduction: '棘冠海星从中央伸出很多条腕，背上竖着长棘。成年海星能趴在珊瑚上，用身体下面的胃消化珊瑚的软组织。',
  sections: [
    {
      key: 'identity',
      title: '认识棘冠海星',
      paragraphs: ['这份档案里的棘冠海星学名是 Acanthaster planci，生活在印度洋北部。它的近亲外形也有很多腕和长棘。旧书常把多个地方的近亲都写成这个名字，读到某项观察时，可以先找找观察发生在哪片海。'],
      sources: [taxonomy, review],
    },
    {
      key: 'body',
      title: '多条腕从同一个中央盘伸出',
      paragraphs: ['从背面看，可以找到中间较宽的中央盘，周围伸出去的一条条叫腕。盘和腕的背面都能看到突起的棘。腕下面排着小管足，能贴住礁石，让海星慢慢移动。'],
      images: [diagram],
      sources: [review, maldives],
    },
    {
      key: 'habitat',
      title: '它的家在怎样的礁里',
      paragraphs: ['这种棘冠海星见于印度洋北部的一些珊瑚礁。成体能在礁石和珊瑚间活动，小海星可在有壳状珊瑚藻的礁面长大。海星能找到的藏身处和食物会随礁的形状改变。'],
      images: [young],
      sources: [review, traits],
    },
    {
      key: 'foraging',
      title: '海星怎样取食珊瑚',
      paragraphs: ['成年海星会爬到活珊瑚上，从身体下面的口把一部分胃翻出来，贴在珊瑚表面。珊瑚的软组织被消化后，底下的白色骨骼就可能露出来。图里可找海星覆盖的位置和旁边的浅色斑。'],
      images: [feeding],
      sources: [review, maldives],
    },
    {
      key: 'dailyLife',
      title: '什么时候容易看见它',
      paragraphs: ['研究者在马尔代夫观察到，那里的棘冠海星白天常藏在礁缝或珊瑚下，夜间更常出来活动和取食。礁体的形状和海星的大小，都会影响它藏在哪里。'],
      sources: [maldives, review],
    },
    {
      key: 'growth',
      title: '从海水里的幼体到礁上的小海星',
      paragraphs: ['棘冠海星属的成体会向海水释放卵或精子。早期幼体在水里漂游，后来落到礁面。刚变成小海星时常只有五条腕，长大时会添上更多腕，食物也会逐渐从藻类转向珊瑚。'],
      images: [spawn, young],
      sources: [traits, review],
    },
    {
      key: 'ecology',
      title: '同一片礁里的海星变多会怎样',
      paragraphs: ['马尔代夫有一些礁记录过棘冠海星数量集中增加，许多海星同时吃珊瑚。礁能否恢复，还和原有珊瑚种类以及后来有没有发生别的扰动有关。想知道影响有多大，研究者会在不同时间重访同一片礁。'],
      images: [crowded],
      sources: [outbreak, coral, review],
    },
    {
      key: 'survival',
      title: '分别读全球评估和珊瑚礁调查',
      paragraphs: ['这份档案将它的全球 IUCN 等级记为未评估（NE）。马尔代夫珊瑚礁调查记录了当地数量变化。有些常见的防治资料来自澳大利亚海域，研究的多是棘冠海星的近亲，引用时要带上地点和物种。'],
      sources: [assessment, outbreak, review],
    },
  ],
  observation: {
    images: [back, feeding],
    prompt: '从第一幅图的中央盘往外沿一条腕看到末端，再到第二幅找海星盖住的珊瑚和露在旁边的浅色斑。',
    note: '两幅是棘冠海星属的 AI 科学情景示意。可以观察位置和形状，野外确认是哪一种还需要对应的标本、海区和物种鉴定证据。',
    questions: [
      { question: '许多条腕是从哪里向外伸的？', answer: '它们都从身体中部较宽的中央盘向外伸。' },
      { question: '第二幅图的浅色斑是在海星背上，还是在它旁边的珊瑚上？', answer: '在旁边的珊瑚表面。' },
    ],
  },
  illustrations: [
    {
      image: diagram,
      title: '中央盘、腕和背上的长棘',
      alt: '从略高处看一只多腕棘冠海星，腕从一块共同的中央盘伸出，背面长出许多尖棘。',
      caption: '从宽宽的中央盘沿一条腕看到末端，再找从背面竖起的棘。图示为棘冠海星属的共同特征。',
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
