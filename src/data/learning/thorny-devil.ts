import type { SpeciesLearningProfile } from '../../types/species.js';

const park = 'https://uluru.gov.au/discover/nature/animals/reptiles/thorny-devil/';
const survey = 'https://www.nespthreatenedspecies.edu.au/media/rleffeyx/azm_species-profile_thorny-devil_v1.pdf';
const waterStudy = 'https://doi.org/10.1242/jeb.148791';
const eggStudy = 'https://www.biodiversitylibrary.org/part/299168';
const assessment = 'https://doi.org/10.2305/IUCN.UK.2017-3.RLTS.T83492011A83492039.en';

const diagram = './images/learning/thorny-devil/spiny-neck-knob.webp';
const head = './images/species/thorny-devil/02-full-body-diagnostic-profile.webp';
const rain = './images/species/thorny-devil/03-rain-water-collection.webp';
const trail = './images/species/thorny-devil/04-ant-trail-feeding.webp';
const lowered = './images/species/thorny-devil/05-false-head-defense.webp';
const nest = './images/species/thorny-devil/06-nesting-burrow.webp';

export const learningProfile = {
  version: 1,
  introduction: '澳洲棘蜥背着一身带尖棘的鳞。它把真头低下去时，颈背一块圆圆的隆起就露得更多了。',
  illustrations: [
    {
      image: diagram,
      title: '真头后方的带棘隆起',
      alt: 'AI 绘制的澳洲棘蜥头颈侧面，近前端的真头有眼睛和嘴，后方颈背有一块圆圆的带棘隆起。',
      caption: '眼和嘴都在真头上。真头后方还有一块带棘的圆隆起。它低下头时，隆起会变得更显眼。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: ['澳洲棘蜥是澳大利亚干旱地区的一种小蜥蜴。头、背和身体两侧布满了带尖棘的鳞。'],
      sources: [park, survey],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: ['真正的头在身体前端，能找到眼睛和嘴。后面的颈背长着一块带棘隆起，有时叫作“假头”。'],
      bodyParts: [
        { name: '颈背隆起', explanation: '真头后方的圆隆起，表面也有尖棘。' },
        { name: '眼睛', explanation: '长在真头的位置，能帮它观察靠近的蚂蚁和周围。' },
      ],
      images: [diagram],
      sources: [park, survey],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: ['它生活在澳大利亚内陆和西部的一些干旱沙地。有稀疏草丛、灌木和松软沙土的地方，能提供蚁道和可挖掘的沙地。'],
      sources: [survey, assessment],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: ['澳洲棘蜥以蚂蚁为食。它常待在蚁道旁，等蚂蚁经过，就迅速伸出舌头逐只拾取。'],
      images: [trail],
      sources: [park, survey],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: ['皮肤的鳞之间有细小的沟。水碰到皮肤时，可以沿沟移动到嘴边，再被蜥蜴喝进去。'],
      images: [rain],
      sources: [waterStudy],
    },
    {
      key: 'growth',
      title: '澳洲棘蜥怎样长大',
      paragraphs: ['雌蜥会利用沙地挖巢，把卵产在地下。小蜥蜴在卵里发育，出壳后可以从沙穴里爬出来。'],
      images: [nest],
      sources: [eggStudy, survey],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: ['蚂蚁是澳洲棘蜥的食物，猛禽等动物也可能捕捉它。受惊时，它可能低下真头，露出颈背的带棘隆起。'],
      images: [lowered],
      sources: [park, survey],
    },
    {
      key: 'survival',
      title: '它现在怎么样',
      paragraphs: ['世界自然保护联盟在 2017 年把澳洲棘蜥评为全球无危。它主要依靠原生沙地，以及仍有蚂蚁活动的干旱生境。'],
      sources: [assessment, survey],
    },
  ],
  observation: {
    images: [head, lowered],
    prompt: '从侧面先找带眼睛的真头，再看看第二幅里低下真头后哪一块更加突出。',
    note: '两幅都是 AI 生成的场景示意，用来比较真头和颈背隆起的位置。',
    questions: [
      { question: '真头上可以找到哪两个部位？', answer: '眼睛和嘴。' },
      { question: '带棘的圆隆起在真头的前方还是后方？', answer: '在真头后方的颈背。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
