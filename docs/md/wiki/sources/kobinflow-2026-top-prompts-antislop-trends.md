---
title: "Kobin：2026 X 顶级提示词年度盘点——反 AI 味与神贴天梯图"
date: "2026-12-04"
source: "X/Twitter"
author: "Kobin (@KobinFlow)"
url: "https://x.com/KobinFlow/status/2128756603302326439"
coverImage: "../images/kobinflow-2026-top-prompts-antislop-trends/001.jpg"
---

# Kobin：2026 X 顶级提示词年度盘点——反 AI 味与神贴天梯图

> KobinFlow 长 thread，盘点 2026 年 X 上最疯传的 4 句提示词并预告 7 期年度盘点：① 写代码——土豆姐 @poteto「提示词要带点神经病」（3.5 万赞）让 AI 提速、删一半代码不报错；② 做网页——@luinlee 在 AGENTS.md 加「Avoid unnecessary secondary labels and descriptions. Let the layout do the explaining.」去 UI 塑料味；③ 写中文——@gkxspace 六字真言「禁止使用状语」去 AI 模板腔；④ 拍视频——反电影感「像邻居拿手机随手拍」（1500 万播）。核心判断：2026 顶级玩法不是背角色扮演长咒语，而是工程约束、反 AI 味审美、逐秒视频分镜、去 AI 味写作、大厂系统提示词底牌五块。最值得先装的 3 个开源仓：mattpocock/skills（338k 星，/grill-me 连环追问逼清需求）、multica-ai/andrej-karpathy-skills（238k 星，65 行防擅自重构）、anthropics/skills（203k 星，frontend-design 杀紫色渐变）。另附 Google 5 个官方前端开源库流水线（stitch-skills → design.md → gemini-frontend-design → modern-web-guidance → chrome-devtools-mcp a11y-debugging）总控指令。8 条 t.co 全部还原。

<!-- more -->

今年 X 上最疯传的 4 句提示词，全在打脸 2024 年的教程：

1. 写代码：土豆姐 @poteto 拿 3.5 万赞那句“提示词要带点神经病”，直接让 AI 提速 100 倍、删一半代码不报错。

2. 做网页：@luinlee 拿 8,000 赞的一句话，别加多余副标题解释，让排版自己说话，塑料味立刻少一半。

3. 写中文：@gkxspace 拿 60 万读的六字真言，写作只加一句“禁止使用状语”，AI 模板腔当场消失。

4. 拍视频：1,500 万播放的 Seedance 2.5 爆款，提示词第一句写的是“不要电影感、不要调色，像邻居拿手机随手拍的”。

发现没？2026 年的顶级玩法，早就不是背什么角色扮演长咒语了。

年底我把今年 X 上破万赞的神贴，连同 GitHub 累计 160 万星的顶级提示词和 Skills 仓全扒了一遍，整理成了下面这张实时核验天梯图。

真正拉开普通人和高手差距的，全落在这 5 块：工程约束、反 AI 味审美、逐秒视频分镜、去 AI 味写作、大厂系统提示词底牌。

接下来把这堆一手干货拆成年度盘点连更，不讲虚理论，每期只留能直接装、直接抄的硬核模板。

4 条原推直达、最值得先装的 3 个开源仓，以及 7 期连更目录全放评论区。

![](../images/kobinflow-2026-top-prompts-antislop-trends/001.jpg)

主贴提到的 4 条一手原推，直接点进去看原文或收藏：

1. 写代码｜@poteto 神经病式 Prompt（3.5 万赞 / 3 万藏）
   https://x.com/poteto/status/2126754224843473374

2. 做网页｜@luinlee 一句话去 UI 塑料味（8,032 赞）
   https://x.com/luinlee/status/2113085361836744764

3. 写中文｜@gkxspace 六字真言“禁止使用状语”（60 万读）
   https://x.com/gkxspace/status/2095481039133286502

4. 拍视频｜@techhalla 反电影感手机实拍 30 秒脚本（1,541 万播，评论区有完整原文）
   https://x.com/techhalla/status/2093364330985136572

最近用 Opus 和 Astra 写了不少 UI，发现一个避免 AI slop 并且让界面更好看的秘诀：

在 AGENTS.md 里加上 “Avoid unnecessary secondary labels and descriptions. Let the layout do the explaining.”

附图里今天最值得先装的 3 个开源仓库（gh CLI 实时核验）：

1. mattpocock/skills（338k 星）：先用里面的 /grill-me，动手写代码前让 AI 连环追问把模糊需求逼清
   https://github.com/mattpocock/skills

2. multica-ai/andrej-karpathy-skills（238k 星）：基于 Karpathy 准则的 65 行社区封装，专治 AI 擅自重构隔壁代码
   https://github.com/multica-ai/andrej-karpathy-skills

3. anthropics/skills（203k 星）：官方标准库，内置专杀紫色渐变 AI 味的 frontend-design
   https://github.com/anthropics/skills

《2026 X 顶级提示词年度盘点》7 期连更目录（EP00 开篇）：

EP01 土豆姐 12 词与卡兹克架构降熵

EP02 百万星 Skills 与防屎山基建

EP03 60 万星围剿紫蓝渐变：反 AI 味审美全盘点

EP04 千万播 Seedance 伪手机实拍与逐秒分镜

EP05 第二大脑 LLM Wiki 与六字去 AI 味

EP06 偷看大厂底牌：为什么 Coding 砍 80%，Web 却涨到 190 万字符

https://x.com/KobinFlow/status/2128856632360935728

吹爆 Google 这套累计超 5 万星的官方前端开源武器库！不用懂配色、不用手写 CSS，把 5 个库串进 Antigravity，甩个网址就能一键扒出 DESIGN.md 复刻大厂质感 👇

写代码大家都知道在根目录放份 AGENTS.md 锁架构，可一到写页面，99% 的人还在聊天框里靠嘴喊「高级一点、极简一点、像苹果官网」。

模型根本靠形容词记不住你的视觉系统。真正缺的，是一份像 AGENTS.md 一样把色板、字体层级、留白和动效节奏全部写死的 DESIGN.md。

Google 在 GitHub 上悄悄凑齐了整条闭环（5 个官方开源库累计超 5 万星），按「扒审美 → 立规矩 → 写页面 → 加动效 → 做质检」直接串成一条流水线：

1. 先扒审美：google-labs-code/stitch-skills（16.4k⭐）
   Google Labs 按开放标准做的 Agent 技能库，Antigravity、Claude Code、Cursor 全通用。最绝的是里面的 /extract-design-md 和 /enhance-prompt：看到惊艳的网站，直接把网址或代码甩进去，一键反向抽成结构化设计规范，顺手把你随口说的大白话需求扩成完整设计稿。

2. 再立规矩：google-labs-code/design.md（29.4k⭐）
   Google Labs 官方开源的 DESIGN.md 格式规范，专门用来给 Coding Agent 持久化锁死整套视觉语言。懒得自己扒的话，仓库里还自带 Atmospheric Glass 这类官方成品模板，丢进根目录就能直接起飞。

3. 干掉模板脸：google-gemini/demolab 里的 gemini-frontend-design（4.5k⭐）
   Google 自己做 Gemini 官方演示用的前端设计 Skill，专治大模型偷懒狂堆居中大圆角卡片的毛病，逼着它按真实产品的信息密度去排层级和呼吸感。

4. 拉满大厂动效：GoogleChrome/modern-web-guidance
   Chrome 团队整理的现代 CSS 实战指南，覆盖 View Transitions 丝滑转场和原生滚动驱动动画。以后彻底告别 AI 手搓一堆卡顿又臃肿的 JS 动画。

5. 上线前自动体检：ChromeDevTools/chrome-devtools-mcp 里的 a11y-debugging
   页面跑出来别光靠肉眼扫，直接让 Agent 自动过一遍文字对比度、48x48 触控热区和键盘焦点，把那些一眼露怯的细节全抹平。

把这 5 个库装好后，不管做 SaaS 官网、产品发布页还是个人作品集，直接把下面这段总控指令粘进 Antigravity 或 Claude Code 就能一键出片：

---

先用 stitch-skills 里的 extract-design-md，对照我给的参考站（或当前仓库）在根目录生成一份 DESIGN.md；接着调用 enhance-prompt 补全页面交互规格，加载 gemini-frontend-design 与 modern-web-guidance 严格按 DESIGN.md 重构前端界面与现代动效；完成后用 a11y-debugging 自检对比度、触控区和键盘焦点并直接修完。

---

5 个 Google 官方 GitHub 仓库直链，按上面 1 到 5 的流水线顺序全放 1 楼 👇

## 相关页面

- [[sources/poteto-12-words-change-how-you-build-software]]
- [[sources/dotey-12-words-explained-by-name-you-can-ask]]
- [[sources/taste-skill]]
- [[sources/zachary-ai-frontend-design-rules]]
