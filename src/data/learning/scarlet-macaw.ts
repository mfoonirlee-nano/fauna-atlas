import type { SpeciesLearningProfile, SpeciesSource } from '../../types/species.js';

const account = 'https://animaldiversity.org/accounts/Ara_macao/';
const trust = 'https://parrots.org/projects/scarlet-macaw-recovery/';
const birdlife = {
  title: 'BirdLife DataZone：绯红金刚鹦鹉全球评估',
  url: 'https://datazone.birdlife.org/species/factsheet/scarlet-macaw-ara-macao',
  kind: 'conservation',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;

const assessment = {
  title: 'IUCN：绯红金刚鹦鹉 2022 年 8 月 19 日全球评估',
  url: 'https://www.iucnredlist.org/species/22685563/163778999',
  kind: 'conservation',
  accessedAt: '2026-12-03',
} as const satisfies SpeciesSource;

export const learningSources = [birdlife, assessment];

export const learningProfile = {
  version: 1,
  introduction: '绯红金刚鹦鹉披着红羽，翅上还能找到黄色和蓝色。它也会用脚握住坚果，送向弯弯的喙。',
  sections: [
    {
      key: 'identity',
      title: '认识绯红金刚鹦鹉',
      paragraphs: ['这是一种来自美洲热带地区的大型鹦鹉。头、胸和大部分身体鲜红，翅膀上有黄色和蓝色，身后拖着长尾。'],
      images: ['./images/species/scarlet-macaw/02-observation.webp'],
      sources: [account, birdlife.url],
    },
    {
      key: 'body',
      title: '找翅上的黄蓝和脸上的白色',
      paragraphs: ['黄色羽毛在翅膀上成带，外侧较长的飞羽常为蓝色。眼周和脸前有一片白色皮肤，羽毛很少。'],
      bodyParts: [
        { name: '弯喙', explanation: '上喙向下弯，加上下喙能夹住和破开一些硬壳。' },
        { name: '握物的脚', explanation: '它能用一只脚握食物，另一只脚继续抓住树枝。' },
      ],
      images: ['./images/learning/scarlet-macaw/wing-colors-and-bare-cheek.webp'],
      sources: [account],
    },
    {
      key: 'habitat',
      title: '果树和树洞都在热带林间',
      paragraphs: ['绯红金刚鹦鹉从墨西哥南部经中美洲分布到南美洲热带地区的一些森林。果树提供食物，粗壮的老树可能留下适合筑巢的洞。'],
      images: ['./images/species/scarlet-macaw/06-observation.webp'],
      sources: [account, trust, birdlife.url],
    },
    {
      key: 'foraging',
      title: '一只脚把果实送向喙',
      paragraphs: ['绯红金刚鹦鹉会吃果实、种子和坚果。在树枝上取食时，一只脚可以抓着食物，弯喙则撬开能吃到的部分。'],
      images: ['./images/species/scarlet-macaw/04-observation.webp'],
      sources: [account, trust],
    },
    {
      key: 'dailyLife',
      title: '在树间飞行时看见长尾',
      paragraphs: ['绯红金刚鹦鹉在树间飞动找吃的和休息的位置。常能看见成对或成群的鸟，也能听见它们响亮的叫声。张翼时，红、黄、蓝羽毛会从不同角度露出来。'],
      images: ['./images/species/scarlet-macaw/05-observation.webp'],
      sources: [account, trust],
    },
    {
      key: 'growth',
      title: '幼鸟在高处的树洞里长大',
      paragraphs: ['亲鸟常选高处的树洞筑巢。小鹦鹉刚孵出时需要亲鸟喂食，继续长出羽毛，活动能力增强以后才会离开洞口。'],
      sources: [account, trust],
    },
    {
      key: 'ecology',
      title: '鹦鹉的食物跟着果树变化',
      paragraphs: ['林中不同植物不总在同一时间结果。绯红金刚鹦鹉可以在不同树木之间换地方找果实或种子；留下多种会结果的树，能给它提供更多觅食地点。'],
      sources: [account, trust],
    },
    {
      key: 'survival',
      title: '保护森林里的鹦鹉和树洞',
      paragraphs: ['世界自然保护联盟（IUCN）2022 年全球评估为无危（LC），评估指出数量在下降。一些地方的种群受森林减少和非法捕捉影响。保育人员保护有树洞的林地，也会监护受偷捕威胁的巢。'],
      sources: [assessment.url, birdlife.url, trust],
    },
  ],
  illustrations: [
    {
      image: './images/learning/scarlet-macaw/wing-colors-and-bare-cheek.webp',
      title: '翅的黄蓝和白色脸皮',
      alt: 'AI 教学示意。左边是停在枝上的成鸟，红色身体旁有黄色翼带和蓝色长羽。右边放大白色脸皮与上下两部分颜色不同的弯喙。',
      caption: '在收拢的翅膀上找黄色羽带和蓝色飞羽，再到右边看脸部的白色裸皮。头部放大图不按比例。',
      credit: 'Fauna Atlas · AI 生成教学示意',
    },
  ],
  observation: {
    images: ['./images/species/scarlet-macaw/02-observation.webp', './images/species/scarlet-macaw/04-observation.webp'],
    prompt: '找翅膀上的黄羽与蓝羽，再看看握食物的是喙还是脚。可以和啄羊鹦鹉比较两种鹦鹉弯喙的形状。',
    note: 'AI 生成情景示意。用这些场景比较羽色、姿势和脚的动作。',
    questions: [
      { question: '鸟已经站在树枝上，仍能用脚拿食物吗？', answer: '可以。一只脚抓树枝，另一只脚可以把食物握住并送向喙。' },
      { question: '红色身体旁，还有哪两种醒目的翅羽？', answer: '黄色和蓝色。' },
    ],
  },
} as const satisfies SpeciesLearningProfile;
