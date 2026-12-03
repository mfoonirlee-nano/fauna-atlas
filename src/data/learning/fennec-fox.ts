import type { SpeciesLearningProfile } from '../../types/species.js';

const zoo = "https://nationalzoo.si.edu/animals/fennec-fox";
const redList = "https://ascaris.org/uploads/s/8/e/d/8edzn3y4lrw0/file/zcJZDCQj.pdf";
const plate = "./images/learning/fennec-fox/large-ears-and-furred-feet.webp";
const body = "./images/species/fennec-fox/02-observation.webp";
const ears = "./images/species/fennec-fox/03-observation.webp";
const dusk = "./images/species/fennec-fox/04-observation.webp";
const den = "./images/species/fennec-fox/05-observation.webp";
const feet = "./images/species/fennec-fox/06-observation.webp";

export const learningProfile = {
  version: 1,
  introduction: "耳廓狐是生活在沙漠里的小狐狸。它的耳朵很大，脚掌周围也有毛。",
  sections: [
    {
      key: "identity", title: "认识它",
      paragraphs: ["耳廓狐属于犬科，是体型很小的狐狸。它有浅沙色的毛和一对显眼的大耳朵，尾巴末端通常较深。"],
      images: [body],
      sources: [zoo, redList],
    },
    {
      key: "body", title: "看看它的身体",
      paragraphs: ["耳廓狐的耳朵比头部其他特征大得多。耳廓内的血液流过时，可以从那里散出一些热。"],
      bodyParts: [
        { name: "宽大的耳廓", explanation: "耳廓帮它留意沙上的轻微响动，也能听见沙下藏着的小动物。" },
        { name: "脚掌附近的厚毛", explanation: "脚掌下方有毛，可以帮它踩住松沙，也能隔开一部分热沙。" },
      ],
      images: [plate],
      sources: [zoo],
    },
    {
      key: "habitat", title: "它的家在哪里",
      paragraphs: ["耳廓狐生活在北非的撒哈拉沙漠等干旱地区，常利用沙地和沙丘。它可以在沙里挖洞，有些洞口在灌木附近。"],
      images: [den],
      sources: [zoo, redList],
    },
    {
      key: "foraging", title: "它怎样找到和吃下食物",
      paragraphs: ["天暗后，耳廓狐常单独出去找食物。它可以先停下来听，再挖开松沙，找藏在里面的昆虫等小动物。它也吃果实、植物或小型脊椎动物。"],
      sources: [zoo],
    },
    {
      key: "dailyLife", title: "它怎样生活",
      paragraphs: ["耳廓狐多在夜里活动，白天通常进地下洞穴休息，避开地面最热的时候。同一个家庭的几只狐也可以一起利用洞穴。"],
      images: [dusk],
      sources: [zoo],
    },
    {
      key: "growth", title: "幼兽怎样长大",
      paragraphs: ["耳廓狐幼崽在洞里出生，早期靠母乳长大。过一段时间，它们会从洞口出来，再慢慢练习在沙地上活动和找食物。"],
      sources: [zoo],
    },
    {
      key: "ecology", title: "它和周围的生命有什么关系",
      paragraphs: ["沙漠里长灌木的地方给不少动物提供遮蔽。耳廓狐会在包括灌木附近的沙地上找食物和挖洞，它捕食的昆虫和小型哺乳动物也是当地食物网的一部分。"],
      sources: [redList, zoo],
    },
    {
      key: "survival", title: "它现在过得怎么样",
      paragraphs: ["世界自然保护联盟（IUCN）在 2015 年的全球评估中，将耳廓狐列为“无危”（LC）。有些地方会捕捉耳廓狐，部分沙漠栖息地也会受到开发等活动影响。"],
      sources: [redList],
    },
  ],
  observation: {
    images: [ears, feet, den],
    prompt: "先比较耳朵和脸的大小，再看看脚掌边上的毛。最后找一找洞口在哪里。",
    note: "这些都是 AI 场景示意。脚底有些部分被地面遮住，能看到哪些毛要看画面角度。",
    questions: [
      { question: "哪张图容易看出两只耳朵都伸得很高？", answer: "第一张。耳朵完整露在头顶，旁边能看到同一只狐的脸。" },
      { question: "第二张能看到脚边和脚底的全部毛吗？", answer: "能看到脚掌周围的毛，踩在地上的部分被沙挡住了。" },
    ],
  },
  illustrations: [
    {
      image: plate, title: "大耳朵和脚掌周围的毛",
      alt: "AI 水彩示意中，一只耳廓狐站在沙地上，头顶有一对很大的耳朵，脚掌边有浅毛。",
      caption: "在同一视角比一比，耳廓狐的耳朵相对头部很大。沙挡住了脚底，有些脚毛在脚边可见。",
      credit: 'Fauna Atlas · AI 生成解说示意图',
    },
  ],
} as const satisfies SpeciesLearningProfile;
