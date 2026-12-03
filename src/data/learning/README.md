# 儿童讲解数据

当前接入 244 种。每种动物的完整物种档案通过可选的 `learning` 字段引用对应模块；没有该字段的动物继续使用原有详情页。

- 首批为大熊猫、帝企鹅、帝王蝶、普通章鱼、真猛犸象，随后接入雪豹。
- 2026-12-03 接入中华穿山甲、丹顶鹤、绿海龟、墨西哥钝口螈、鲸鲨、海月水母、中华鲎、巨砗磲、渡渡鸟和霸王龙。各物种的资料与选图见[十种动物更新记录](../../../todo/learning-refactor/ten-animal-update-2026-12-03.md)。
- 同日继续接入鸭嘴兽、针鼹、中国大鲵、棱皮龟、巨骨舌鱼、蓝鲸、普通海星、独角仙、朱鹮和大海雀。各物种的资料与配图见[第二批十种动物更新记录](../../../todo/learning-refactor/ten-more-animals-2026-12-03.md)。
- 第三批再接入二十种，包括虎、亚洲象、儒艮、科莫多巨蜥、鸮鹦鹉和三角龙。[完整物种名单与更新记录](../../../todo/learning-refactor/twenty-more-animals-2026-12-03.md)
- 第四批再接入三十种，包括欧亚河狸、川金丝猴、中华鲟、皇帝蜻蜓、北极燕鸥和始祖鸟。[完整物种名单与更新记录](../../../todo/learning-refactor/thirty-more-animals-2026-12-03.md)
- 第五批再接入三十种，包括考拉、红眼树蛙、座头鲸、雀尾螳螂虾、鲸头鹳和巨型甲龙。[完整物种名单与更新记录](../../../todo/learning-refactor/fifth-batch-thirty-animals-2026-12-03.md)
- 第六批再接入三十种，包括美洲野牛、大鳄龟、独角鲸、月蛾、鸳鸯和埃及棘龙。[完整物种名单与更新记录](../../../todo/learning-refactor/sixth-batch-thirty-animals-2026-12-03.md)
- 第七批再接入五十八种，包括霍加狓、饼干龟、叶海龙、欧洲锹甲、王企鹅和泰瑞尔邓氏鱼。[完整物种名单与更新记录](../../../todo/learning-refactor/seventh-batch-fifty-eight-animals-2026-12-03.md)
- 第八批再接入五十种，包括水獭、球蟒、加州海狮、双角犀鸟、棘冠海星和蒙古伶盗龙。[完整物种名单与更新记录](../../../todo/learning-refactor/eighth-batch-fifty-animals-2026-12-03.md)

正式展示文案以这些 TypeScript 模块为准。[最初的五种编辑稿](../../../todo/learning-refactor/samples/README.md)作为内容研究记录保留，不在运行时解析，不作为第二份需要同步构建的内容源。

## 内容结构

`SpeciesLearningProfile` 定义在 `src/types/species.ts`。`sections` 按下列顺序记录，测试检查顺序与完整性：

1. identity：认识动物。
2. body：身体结构和功能，可用 `bodyParts` 表达；`lead` 放在结构说明之前。
3. habitat：栖息地和分布。
4. foraging：食物与取得食物的方式。
5. dailyLife：活动和交流。
6. growth：繁殖与成长。
7. ecology：生态关系及资料限制。
8. survival：保护或灭绝，保留评估范围与年份。

`curiosity` 是可展开的深入解释。`sources` 记录本节引用的 URL，必须能在该物种的 `sources` 中找到。新增来源只补入缺少的记录，不替换旧的分类、命名或评估证据。

`observation` 包含提示、现有图片路径、图片性质说明及理解题的参考回答。路径必须来自公开 `media.image` 或 `media.gallery`，不能使用 `pendingMedia`；新素材须另行授权、核对资料及验收。图像放大复用现有查看器。

## 正文配图

`illustrations` 登记单独验收的 AI 解说图，提供路径、标题、替代文本、图注和来源标识。`sections[].images` 引用该登记或现有公开图集，在对应章节内展示并复用查看器放大。解说图保存在 `public/images/learning/<slug>/`，验收记录在 `src/assets/source/learning/<slug>/acceptance.json`；不计入封面与五张图集，不读取待修复图片。

首批各一张：熊猫前掌与臼齿、帝企鹅脚背托卵、帝王蝶生命周期、章鱼八腕和吸盘、真猛犸象象牙与臼齿。示意不按比例，猛犸象明确标为科学复原。

2026-12-03 接入的 238 种动物各增加一张正文解说图。图注解释观察点，灭绝动物的配图标明科学复原。[解说图验收目录](../../assets/source/learning/README.md)

雪豹于 2026-11-22 接入八节讲解及五张现有生活场景图。新增高山适应图已在对话生成，受执行环境失败影响尚未完成 WebP 转换和验收，因此未登记为公开解说图；进度见 [雪豹记录](../../../todo/learning-refactor/snow-leopard.md)。

## 加载与兼容

每个物种仅导入自己的学习模块。构建继续把完整档案按需加载，浏览摘要不携带 `learning`。讲解组件也单独延迟加载，避免增加首页脚本预算。

原有 `description`、`storySections`、数据和来源保留为延伸阅读，不以这次接入替换独立专业复核或亲子试读。图片验收记录见[解说图目录](../../assets/source/learning/README.md)，首批后续候选见[素材待办](../../../todo/learning-refactor/samples/media-todo.md)。

## 验证

- `npm run test:species-learning`：检查已接入动物的数据、证据范围、图片引用、目录焦点、问题展开、放大与返回，以及旧档案展示。
- `npm run test:dist-subpath`：检查构建、资源、按需加载的完整数据与首页预算。
- `npm run audit:learning`：内容变化后刷新全量盘点；结构化讲解只增加内容候选，不自动授予审核通过状态。
