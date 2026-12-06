---
title: "WquGuru：驯服视频 Agent——顶级创意工作者的 SKILL（cine-director）"
date: "2026-12-04"
source: "X/Twitter"
author: "WquGuru (@wquguru)"
url: "https://x.com/wquguru/status/2128741321909154030"
coverImage: "../images/wquguru-cine-director-skill-viral-video/001.jpg"
---

# WquGuru：驯服视频 Agent——顶级创意工作者的 SKILL（cine-director）

> 长文输出创意视频方法论 + 开源 SKILL（cine-director），花几天、上百刀算力实验，装进 Claude Code/Codex/Antigravity 一句话直出视频。核心：**表演因果**——爆款分镜讲究表情变化绑在外部事件上，如「自信亮相→看清题震惊→被墙推落水→浮出不服瞪镜头」，反应必须在机械声后才出现；**参考图是试金石**——视频按秒烧钱，定妆照→同脸换装→三格角色卡三步全过才进视频；归档 25 套提示词（生图 4/一镜到底 9/参考复刻 4/多镜分镜 8）。测试期网页端生成被审核卡住，换 OpenDesign Go 的 MAGI-2 API 原样发提示词顺利出片。3 条短链还原，8 张配图。

<!-- more -->

上篇[《驯服视频 Agent：一张图捏出可量产的 AI 女主》](https://x.com/wquguru/status/2122708509745885329?a=MFLBylyhmZ3fFNbZYRI&s=20)拿到 12 万浏览和上千点赞收藏，这篇我们专注创意视频，按照惯例，开源链接放在最后👇

2. 1 万关注者的 [@taoagou_X](https://x.com/taoagou_X) ，一条色卡变装跑出 75.7 万浏览、2 万+赞和收藏；2.8 万关注者的 [@johnAGI168](https://x.com/johnAGI168) ，一条水上综艺“螃蟹蹲”拿到 56.8 万浏览，这还只是他们爆款内容的冰山一角。

我花了几天时间，花费上百刀算力，做了各种实验，装进 Claude Code/Codex/Antigravity 里说一句话就能直出视频，这篇文章将全盘无保留输出完整方法论+开源 SKILL——从表演、参考图、审美，再到视频提示词。

有意思的是，测试期间网页端提交后，视频生成完毕，会被平台审核卡住；换成 [OpenDesign Go 的 MAGI-2 API ](https://go.open-design.ai/zh/?utm_source=twitter&utm_medium=creator&utm_campaign=261201_magi&utm_content=creator_090&ref=be5f618a3b9a48dd9514e46ce255d62b)把原版提示词原样发过去，就顺利出片。

引用推文：WquGuru (@wquguru)

MAGI-2 的真实感确实👍 https://x.com/wquguru/status/2128444173548413266

https://x.com/wquguru/status/2128444173548413266

推荐阅读顺序

- 只想直接用：直接跳到最后“SKILL：cine-director”，配好 API Key 并把安装指令丢给 Agent，说一句话就能出提示词并直接出图出片
- 想学写提示词：重点看“表演：事件驱动是关键”和“汇总：视频提示词”，摸清表演因果、第 0.0 秒动态开场和负面约束的写法
- 想选模型省钱：看 “参考图：视频好坏的试金石”，先生成完美的参考图
- 想做自己的 Skill：按顺序通读全文，参考第三节的审美基准和第五节的默认参数打包思路

## 表演：事件驱动是关键

我在仓库里归档了这 25 套提示词，包括生图 4 套、一镜到底导演 9 套、参考视频复刻 4 套和多镜分镜 8 套。最深的感受是，爆款分镜特别讲究“表演因果”：角色什么时候笑、什么时候慌，全都要绑在具体的外部事件上，不能无缘无故自己演起来，不然会很出戏。一个例子：

```
表演轨迹：自信亮相 → 看清题目后短暂震惊 → 急忙调整姿势 → 以为已经成功 → 察觉尺寸不合 → 被墙体推落水 → 浮出水面后不服气地瞪向镜头。
表演方式：偏真实综艺反应，不故意卖萌，不从第一秒就夸张；所有表情变化必须由墙体移动、身体接触和落水结果依次触发。
反应不能提前出现，必须在机械声响起之后才从自信变为意外。
```

![](../images/wquguru-cine-director-skill-viral-video/002.jpg)

## 参考图：视频好坏的试金石

视频生成按秒烧钱，如果人物脸崩了、袖口糊成一团，或者背面没交代清楚，进到视频阶段怎么调都救不回来。所以我定了个死规矩，参考图必须先过关。整条链路走 定妆照 → 同脸换装 → 三格角色卡，三步图片全过了才准进视频。平时这些长提示词都由 Skill 自动生成，不过摸清它的结构，出图翻车时能一眼看出问题在哪一层。

一条好生图提示词由三步组成，先把定妆照的脸和体态立住，再在同脸换装里锁死人物比例只换穿搭，最后用三格角色卡把领口剪裁、背面发型和特写五官一次交代清楚，下面这张图把每一步要锁的关键点拆了出来。

![](../images/wquguru-cine-director-skill-viral-video/003.jpg)

为了挑出好用的生图底座，我拿多组定妆照和三格角色卡，用同一套提示词对 gpt-image-2.6 和 nano-banana-2 做了同题对比。跑下来能明显感觉到，gpt-image-2.6 整体更亮更锐，蕾丝、缎面和绑带这些衣料细节也交代得更扎实，人物脸部紧致有朝气，所以直接把默认生图底座切到了 GPT Image。

## 审美：长相、体态和换装

工具顺手之后，真正拉开成片质感的是审美基准线。我在默认长相、体态和换装节奏上踩过不少坑，最后调出一套固定标准写进了默认参数。

默认长相上，我最早也照搬过网上的“高画质咒语”，往提示词里塞毛孔、绒毛和胶片颗粒，结果光线一斜，女主脸上立刻多出深法令纹和小痣。后来我做了质感隔离，毛孔和颗粒只留给衣料和 18% 灰底，脸部只留柔光和玫瑰色唇妆，也不写死具体年龄、不添加参考图里没有的痣。负面词里专门写了法令纹、熟龄妆、脸上毛孔这些，用来防老气和塑料感。

体态方面，定妆照阶段除了锁身材比例，还得补一句重心和姿态指令，体态写单侧承重、上身微微倾向镜头，人站出来的架势才自然。

换装节奏上，我最早写的脚本默认只有 2 套衣服来回切，成片看着很温吞。后来我直接把默认配置拉到 10 秒 8 套高定，用高密度的材质和剪裁变化铺满整条片子，就是开头那条成片的节奏。

![](../images/wquguru-cine-director-skill-viral-video/004.jpg)

## 终局：视频提示词

John 在 12-01 用 MAGI-2 复刻过一次螃蟹蹲，跑出 27.4 万浏览，他觉得效果还不错，就是人物有时候感觉脏脏的。看到后我也在 OpenDesign 上跑了一批测试，单段 5 秒约 $0.25，支持 4 到 5 秒和最高 1080p，反复试角度时很省钱。官方也注明了 MAGI-2 高峰期可能排队或偶发失败，我自己就排过十几分钟的队。

为了测指令遵循度，我用同一段 5 秒变装提示词，让 MiniMax H3 和 MAGI-2 跑了并排对比，左边是 MiniMax H3，右边是 MAGI-2：

引用推文：WquGuru (@wquguru)

再来一条，MAGI-2 无敌了👇 https://x.com/wquguru/status/2128492957636678118

https://x.com/wquguru/status/2128492957636678118

左边 H3 的光影和立体感还可以，但瑕疵仍然明显，动作也不够流畅；右边 MAGI-2 非常遵循提示词，保住了全身构图和道具位置。跑连续分镜时，模型乱改景别和遮挡非常关键，听话比偶尔惊艳更实用。

一条好视频提示词也一样有固定结构。先看 8 套变装前四拍的节奏拆解，从第 0.0 秒迈步进场到色卡横扫、快门白闪换装，再到推近定格收成杂志封面，每一拍的动作和遮挡都要在提示词里设定好。

![](../images/wquguru-cine-director-skill-viral-video/005.jpg)

- 参考图单次声明与重打光：多图参考时只在开头用 @图片 N 建一次索引，正文全用中文角色名防混淆，并让模型忽略三格卡的灰底白线，按实景棚重新打光并补出脚底阴影。

```
@图片1＝【林飒（基准身份与造型1）】……
@图片2＝【林飒（造型8·绯红高定礼服）】……
（@图片编号仅在此处声明一次，正文与负面约束一律使用中文名“林飒”指代。造型2至造型7通过下方分镜文字控制服装与发型切换。完全忽略参考图可能存在的三视图分栏、白线边框、18% 灰底与平光棚拍打光，全程按纯白高定摄影棚的顶部主光与柔和侧光重新打光，与白棚地面形成干净真实的接触阴影。）
```

- 第 0.0 秒动态开场与卡点遮挡：信息流前 3 秒决定留存，开场必须直接切入行进动作，每次变装都要写死第几秒、哪只手和前景道具遮挡的时长。

```
SHOT 1（0.0s–1.3s）第 0.0 秒开场时，林飒已处于迈步走向镜头的行进动态中，鞋底在纯白地面留下清晰接触阴影。1.1s 踩准节拍停步，右手抬起准备打响指。
SHOT 2（1.3s–2.5s）1.3s 重拍响指声落点瞬间，左手一张粉色潘通色卡从镜头前快速横扫遮挡 0.2s，零帧硬切为【造型2】……潘通色卡翻转为“02 HOT PINK”。
```

- 负面约束兜底：最后把静止开场、渐变叠化、残影混穿和脚底悬浮这些常见翻车点打包封死。

```
静止发呆开场，换装缓慢渐变叠化，两套服装残影混穿重叠，脚底悬浮无阴影，角色卡三视图分栏，白线边框，18%灰底反光，平光棚拍打光，跨造型换脸，手部穿模，法令纹，熟龄妆，脸上毛孔
```

单段 5 秒不够讲完一场秀，就用尾帧接力往下接。第一段验收过了，抽最后 1 帧高清图当下一段的起始参考，四段能接成 20 秒左右的长片。下面先放前两段 MAGI-2 直出的原始视频，方便对比第一段结尾和第二段开头是怎么接上的。

![](../images/wquguru-cine-director-skill-viral-video/006.jpg)

[video](https://video.twimg.com/amplify_video/2128705608950116352/vid/avc1/1080x1920/tLg-9JFrYPVPeTNI.mp4?tag=29)

## SKILL：cine-director

最终，我把生图底座偏好、审美基准、三格卡规范、尾帧接力和防翻车纪律打包成了 cine-director，开源在 github.com/wquguru/cine-director：

![](../images/wquguru-cine-director-skill-viral-video/007.jpg)

用起来很简单，生成提示词前它最多问你 3 个问题：手头有没有参考图、拍一镜到底还是多镜分镜、台词谁来写，剩下的全按默认标准补齐。这套工具目前能直接写出 9 类常见视频的提示词：

- 一镜到底，适合拍微表情、自拍视角和颜值展示，结尾接反差搞怪
- 多镜分镜，能拍 4–10 镜剧情、双人正反打对话和带画外解说的综艺挑战
- 参考视频复刻，换掉人物保留原动作和运镜，双人街采也能换成自己的台词
- 博主口播与街采，写 13–15 秒单人口播或双人街采，可用 MAGI-2 或 Wan 3.0 Prime
- 卡点变装，用色卡、登机牌、镜面或鼠标指针触发换装，跟着鼓点切
- 伪纪录片，拍监控、执法记录仪或行车记录仪质感的悬疑片段
- 风格化混搭，把定格黏土、羊毛毡微缩、2D 手绘和实拍混在一起
- 商业高速与 ASMR，拍 1000fps 高速微距、穿孔穿梭和重力反转
- 30 秒以上长片，靠多段接力拍完，并记下每段结束时的状态

## 一句话在 Agent 中做出顶级创意

直接把下面这段话发给任意 Agent，就能装好 Skill 并跑出第一条一镜到底提示词：

```
安装 https://github.com/wquguru/cine-director 里的 cine-director skill，然后帮我写一条 5 秒竖屏一镜到底，顶级创意的2个Cosplay变装。
```

想让 Agent 顺手把图和视频也生成出来，可以注册 [OpenDesign Go](https://go.open-design.ai/zh/?utm_source=twitter&utm_medium=creator&utm_campaign=261201_magi&utm_content=creator_090&ref=be5f618a3b9a48dd9514e46ce255d62b)，有个截止 12 月 11 日的活动，买任意年付套餐从购买起 7 天 MAGI-2 不限量，点“创建密钥”，把 Key 配进本地环境变量 OPENDESIGN_API_KEY。cine-director 里已经写了 OpenDesign API 的调用说明，配好后直接说视频需求就能出图出片。

你平时做 AI 视频，最常卡在参考图一致性、提示词结构，还是模型不听指挥这一步？欢迎在评论区聊聊，也欢迎去仓库试用 cine-director 并提 Issue。

相关链接：

1. 七天 MAGI-2 畅享：[OpenDesign Go](https://go.open-design.ai/zh/?utm_source=twitter&utm_medium=creator&utm_campaign=261201_magi&utm_content=creator_090&ref=be5f618a3b9a48dd9514e46ce255d62b)
2. cine-director 开源 SKILL：[wquguru/cine-director](https://github.com/wquguru/cine-director)
3. taoagou 陶阿狗君：[https://x.com/taoagou_X](https://x.com/taoagou_X)
4. JohnAGI：[https://x.com/johnAGI168](https://x.com/johnAGI168)

推荐阅读

1. 驯服视频 Agent：一张图捏出可量产的 AI 女主：[https://x.com/wquguru/status/2122708509745885329](https://x.com/wquguru/status/2122708509745885329)
2. Fable 5.2 从建模到 FPS 游戏完整教程 [https://x.com/wquguru/status/2120382704030261437](https://x.com/wquguru/status/2120382704030261437)
3. 1000+ 开源白模如何炼成 [https://x.com/wquguru/status/2115972037403713688](https://x.com/wquguru/status/2115972037403713688)
4. 人人都是单片机工程师：一文玩转 ESP32[https://x.com/wquguru/status/2110601298488021452](https://x.com/wquguru/status/2110601298488021452)
5. 普通人的 Claude 订阅方案（从 0 到 1 完整版，含支付和身份认证）[https://x.com/wquguru/status/2106041666922783181](https://x.com/wquguru/status/2106041666922783181)
6. 图解 KV Cache——DS V4.1-Flash 的制胜秘密[https://x.com/wquguru/article/2099119760248389730](https://x.com/wquguru/article/2099119760248389730)
7. 图解 ASR 和 TTS：HuggingFace 开源模型测评[https://x.com/wquguru/status/2096013016429211791](https://x.com/wquguru/status/2096013016429211791)
8. 图解大语言模型部署[https://x.com/wquguru/status/2093634146082152683](https://x.com/wquguru/status/2093634146082152683)
9. Agent Memory 架构全景：从规则文件、会话检索到反思与技能沉淀[https://x.com/wquguru/status/2069641926752780384](https://x.com/wquguru/status/2069641926752780384)
10. 成瘾者：色情、赌博与 Vibe Coding[https://x.com/wquguru/status/2022173077329871138](https://x.com/wquguru/status/2022173077329871138)

如果这篇教程对你有帮助，欢迎 关注 + 收藏 + 转发 👏🏻

持续分享新手友好的 AI Agent 教程和 AI 工具使用心得，关注

[@wquguru](https://x.com/intent/follow?screen_name=wquguru)

## 相关页面

- [[sources/ky-design-to-html-skill]]
- [[sources/taste-skill]]
