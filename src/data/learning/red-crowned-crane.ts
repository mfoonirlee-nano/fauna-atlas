import type { SpeciesLearningProfile } from '../../types/species.js';

const zoo = 'https://nationalzoo.si.edu/animals/red-crowned-crane';
const strategy = 'https://savingcranes.org/wp-content/uploads/2024/10/crane_conservation_strategy_red-crowned_crane.pdf';
const duetStudy = 'https://doi.org/10.1007/s00265-018-2485-7';
const redList = 'https://www.iucnredlist.org/species/22692167/213488064';

const adultImage = './images/species/red-crowned-crane/01-red-crown-marsh-portrait.webp';
const chickImage = './images/species/red-crowned-crane/03-shallow-water-nest-and-chicks.webp';
const adultAndChickPlumage = './images/learning/red-crowned-crane/adult-and-chick-plumage.webp';

export const learningProfile = {
  version: 1,
  introduction: '丹顶鹤用长腿在湿地里行走。成年鸟头顶有一小块红色皮肤，刚出壳的幼鸟则披着浅棕色的绒毛。',
  illustrations: [
    {
      image: adultAndChickPlumage,
      title: '丹顶鹤的红顶和幼鸟的绒毛',
      alt: '左边是丹顶鹤成鸟，头顶有一小块红色皮肤，身上是黑白羽毛。右侧放大框里是披着棕黄色绒毛的幼鸟，绒毛盖住头顶。',
      caption: '左边成鸟的红顶是一块裸露的皮肤，右边幼鸟的头顶还有绒毛。幼鸟经过放大，方便看清绒毛。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  sections: [
    {
      key: 'identity',
      title: '认识它',
      paragraphs: [
        '丹顶鹤是一种鹤科鸟类。成年丹顶鹤大部分羽毛呈白色，脸部和脖子前面有黑色羽毛，头顶裸露着一小块红色皮肤。身体两侧的翅膀收起来时，靠后的黑羽会垂在身体后方。',
      ],
      sources: [zoo],
    },
    {
      key: 'body',
      title: '看看它的身体',
      paragraphs: [
        '它站在浅水中时，脚可以踩进水里，身体仍在水面上方。',
      ],
      bodyParts: [
        { name: '细长的腿', explanation: '方便在浅水和泥滩上行走。' },
        { name: '又直又尖的喙', explanation: '能伸到水里或泥滩表面，捉小动物或啄取食物。' },
      ],
      images: [adultImage],
      sources: [zoo, strategy],
    },
    {
      key: 'habitat',
      title: '它的家在哪里',
      paragraphs: [
        '丹顶鹤生活在东亚。有些在中国东北和俄罗斯远东的湿地繁殖，到了越冬季节便飞往中国东部沿海或朝鲜半岛。日本北海道的丹顶鹤主要全年留居，在当地寻找季节合适的栖息地。',
        '河流、芦苇沼泽、海边潮滩和稻田都可能出现在丹顶鹤的生活范围内。不同地方的鹤用到的环境会随季节变化。看迁飞图的两只鹤，它们都把脖子伸向前、双腿伸向后。',
      ],
      images: ['./images/species/red-crowned-crane/04-continental-wetland-migration.webp'],
      sources: [strategy, zoo],
    },
    {
      key: 'foraging',
      title: '它怎样找到和吃下食物',
      paragraphs: [
        '丹顶鹤吃小鱼、蛙、螺，也吃植物和谷粒。它会在浅水、泥滩上边走边找，用长喙捉住小动物。在一些越冬地，它也会走进收割后的稻田，啄起落在地上的稻谷。',
      ],
      images: ['./images/species/red-crowned-crane/05-coastal-winter-foraging.webp'],
      sources: [strategy, zoo],
    },
    {
      key: 'dailyLife',
      title: '它怎样生活',
      paragraphs: [
        '繁殖时，一对丹顶鹤会守住用来筑巢、生活的一片湿地。有时两只鹤会一起鸣叫，也会伸展翅膀、跳跃。两只鹤互相配合的鸣叫叫作“合鸣”。',
      ],
      curiosity: '研究者在日本观察到，冬天一些鹤也会在鸟群争取食物时合鸣。所以只看到两只鹤昂头鸣叫，还不能知道它们当时正在做什么。',
      images: ['./images/species/red-crowned-crane/02-hokkaido-snow-courtship-duet.webp'],
      sources: [strategy, duetStudy, zoo],
    },
    {
      key: 'growth',
      title: '幼鸟怎样长大',
      paragraphs: [
        '丹顶鹤会在有水护着的草垫或植被堆上筑巢，雌鸟通常产两枚卵，两只亲鸟都会孵卵。幼鸟出壳后，头顶还有羽毛，身上带棕色，不像成鸟那样有醒目的红顶和黑白羽毛。',
        '幼鸟长大一些会跟着亲鸟到湿地觅食，慢慢学会自己生活。巢周的水位很重要，突然涨水可能淹到巢。',
      ],
      images: [adultAndChickPlumage],
      sources: [zoo, strategy],
    },
    {
      key: 'ecology',
      title: '它和周围的生命有什么关系',
      paragraphs: [
        '潮滩里的小鱼、螺等动物为丹顶鹤提供食物。研究者也发现，朝鲜半岛一些越冬地点的鹤会吃农田里的落谷。因而在这些地方，保留潮滩和让鹤能安全觅食的稻田都很重要。',
      ],
      sources: [strategy],
    },
    {
      key: 'survival',
      title: '它现在过得怎么样',
      paragraphs: [
        '世界自然保护联盟（IUCN）在 2021 年的全球评估中将丹顶鹤列为“易危”（VU），表示它在野外面临较高的灭绝风险。这份评估在 2022 年发布过更正。',
        '湿地被填掉、水位变化和飞行时撞上电力线，都会威胁丹顶鹤。保护人员会照顾筑巢地的水位，也会保护鹤在迁徙路上休息和过冬的地方。观察野鸟时，可以在远处用望远镜看。',
      ],
      images: ['./images/species/red-crowned-crane/06-distance-conservation-monitoring.webp'],
      sources: [redList, strategy],
    },
  ],
  observation: {
    images: [adultImage, chickImage],
    prompt: '对照独自站立的成鸟和巢边的幼鸟。你能从头顶和身体的颜色，指出哪一只是成鸟吗？',
    note: '这些配图是 AI 生成的场景示意。可以比较画出的外形，不能用它判断真实地点的巢数、幼鸟年龄或孵化结果。',
    questions: [
      {
        question: '成鸟的“红帽子”是什么？刚孵出的幼鸟有吗？',
        answer: '红色来自头顶裸露的皮肤。刚出壳的幼鸟头顶有绒毛，还没有醒目的红顶。',
      },
      {
        question: '只保护丹顶鹤筑巢的沼泽，够不够保护会迁徙的丹顶鹤？',
        answer: '它们还需要能在途中休息和补充食物的地方，以及用来过冬的潮滩、河流或农田。',
      },
    ],
  },
} as const satisfies SpeciesLearningProfile;
