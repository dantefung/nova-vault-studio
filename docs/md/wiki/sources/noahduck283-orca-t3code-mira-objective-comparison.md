---
title: "Orca、T3 Code、Mira 客观横评：定位、隐私、多 Agent 与 9 个场景"
date: "2026-12-07"
source: "X/Twitter"
author: "Noahduck (@noahduck283)"
url: "https://x.com/noahduck283/status/2129893285464518875"
coverImage: "../images/noahduck283-orca-t3code-mira-objective-comparison/001.jpg"
---

# Orca、T3 Code、Mira 客观横评：定位、隐私、多 Agent 与 9 个场景

> Noahduck 对 Orca、T3 Code、Mira 的客观横评：四张图覆盖定位/优劣/适合人群、数据收集与收费、AI 接入与多 agent 配合方式、9 个常见场景首选备选；结论偏向按需取用，个人从 T3 Code 转 Mira，重度开发尝试 Orca。

<!-- more -->

全网先吹后喷的 T3code，全网都在吹的 Orca 和新出的 Mira，客观横评

先说主观结论：不当精神股东，按需取用；个人原计划想用脱敏的 T3 Code，Mira 出之后转成 Mira，未来重度开发会尝试 Orca

说回正题：手里有 多家 Agent 订阅，想同时开一堆 AI 干活，Orca、T3 Code、Mira 这三个有什么区别

我按同样几个问题把三家官网、文档和源码对了一遍，把最关键的点做成四张图 👇

图 1：三家定位、优势、短板、适合谁，一张看完

图 2：三家各收集什么数据、怎么关，外加 Mira 五档收费

图 3：各自能接哪些 AI，多 agent 配合方式差在哪

图 4：9 个常见场景的首选和备选

01｜Orca：AI 工程工作站，押宝的是一个人并排开一整队

每个任务分一个隔离的工作副本（worktree），几个 AI 并排改代码互不打架，总指挥 agent 把活拆给几个帮手，干完再汇报

→ 要不要钱：MIT 开源全免费，GitHub 上 16.2 万星

→ 接几种 AI：说明文档列了 34 种，任何能在终端里跑的 CLI agent 都能接，三家里最广（名单见图 3）

→ 合上电脑跑不跑：自己挂一台远程 Orca 服务器，笔记本睡了 AI 照样干活，一分钱不花

02｜T3 Code：AI 控制中心，押宝的是从对话直通合并请求

每个线程自己一个分支，一个按钮提交、推送、在 GitHub 上开合并请求，标题、正文和 changelog 自动写好

→ 要不要钱：不要，同样 MIT 开源，9.2 万星，

→ 招牌：聊到一半可以换模型，或者把活转给另一个 agent，适合手里同时有好几家订阅的人

03｜Mira：AI 协作工作台，押宝的是写代码之外

前几天刚从 Mirasim 改名。在群里说一句要做什么，机器人群主 Mira Bot 把活拆给各个小组，做完回群里汇报，写文档、做内容、查资料也走这一套

→ 要不要钱：闭源，本体免费，内置 11 种 agent，送一个 3 人团队空间

→ 付费的招牌：35 个平台的实时数据（X、Reddit、Similarweb、亚马逊这些）19 美元/月，调用还要另扣额度；合盖续跑的云空间 49 美元/月起（五档价格见图 2）

04｜隐私：三家都有遥测，都能关（图 2 有完整关法）

→ Orca：设置 → 隐私 → 关掉匿名使用数据

→ T3 Code：环境变量 T3CODE_TELEMETRY_ENABLED=false，另外手机推送会把项目和线程标题传到它的中继，要在设置里单独关

→ Mira：设置里关掉 Help improve，或者 MIRASIM_ANALYTICS=0；

怎么选（按场景细分见图 4）

→ 拿来干正经开发、在意源码能不能查，Orca 当主力

→ 每天提合并请求、经常在几家模型之间换，T3 Code 最优

→ 想让一队 AI 同时帮你做内容、查数据、拉人协作，Mira 最值得试，先用免费档，云空间不急着买 🧭

https://x.com/noahduck283/status/2129825943594352698

这是我今年用过最屌的多 Agent 工作空间！！

  如果说第一代 AI IDE（Cursor、VS Code）解决的是单窗补全

  第二代本地多 Agent 外壳（Orca、T3 Code）解决的是本地多开

  那第三代 AI Agent 工作空间 Mira 直接杀死了比赛

  它把本地多 Agent 开发的爽感，和 Grok Bot 那套全自动拆分工作、造 bot、整合数据的创意，完美结合在了一起

  我深度体验下来，整理出最顶的 10 个核心能力，做成一套 10 阶渐变长卷档案图放在下面，建议先收藏慢慢刷 👇（实测体验见评论区，你们嘴可真严啊！）

1. 统一待审收件箱（For your review）
   以前开 N 个终端，得来回切屏找哪个卡在等授权，注意力全碎了。现在所有在跑的会话都收在一页里！

高危、不可逆的操作排在最前面，附带改动预览；常规授权一键批量通过。30 条线程，1 分钟批完

2. 跨窗口 @ 接力（Cross session handoffs）
   以前模型 A 审完补丁，得我自己复制报错，再粘贴给窗口 B 去修。

现在窗口之间直接 @，上下文跟着一起交过去。Gemini 审完 @ 给 Codex 修，不用再当人肉剪贴板了！

3. 不限并发，十二宫格看 Diff（Run unlimited agents）
   没有本地多开工具那种并发上限了。可以铺开 4×3 十二宫格，同时盯十二条代码 Diff；

也可以切到 Bot 模式，一次丢进去 20 到 50 个任务，让它们异步推进。

4. 只读导入，点一下就过来（Read only import）
   Cursor、Orca、T3 Code、Conductor 里的仓库、Git worktree 和历史线程，点一下就能拉进来。

你的 ~/.claude 和 ~/.codex 本地配置原样保留，已有的账号也能直接接入，免费。

省掉多份订阅，也不再被代码仓库框住（图 05–08）

5. 一个账号用遍旗舰模型
   顶级模型每周轮流登顶，不用再同时交四五份月费。官方满血的 Claude 5.5、DeepSeek、Kimi、GLM、Grok 都打 5 折，GPT 6.2 限时 1 折，Gemini 按官方原价。

同一个项目里随时换着用。如果自己有，则无需付费

6. Mira Bot 自动拆活，还有现成的角色包（Assistant market）
   用大白话说清总目标，Mira Bot 会自己拆成小任务，再从 8 套团队包和 19 个内置专业角色里挑人并行开干。

每块活单独一条线，跑偏了随时插话拉回来。

7. 不用密钥，直接拉实时商业数据（Agent Tools）
   以前的本地工具，代码合完就到头了。现在用大白话说要什么数据，它会自己从 35 个平台、128 个接口和 60 多个 MCP 工具里找路

拉回真实的流量和竞品数据，每次最低 0.001 美元。拉完就地分析、写代码、出看板，每月上千美元的数据 SaaS 账单也省了。

8. 聊几分钟，做出一个内部工具（Space Apps）
   说说你们团队怎么管客户线索、指标或反馈，几分钟后侧边栏里就多出一个能用的内部应用。

空间成员都能用，不额外收席位费。想加字段、接实时数据，接着聊，原地就改好了

从一个人单机干活，到多人接力、隐私看得见（图 09–10）

9. 多人协作、合盖续跑、手机审批（Multiplayer AI）
   本机共享空间最多 3 人免费一起用，谁改的都有记录。在文档里划一段留个评论，代理就在原文上改，改动标成绿色 Diff。

长任务交给云端空间通宵跑，出门在外也能用 iOS 或 Android 手机批权限，做完一键发成公网链接。

🔟 本地明文存储，隐私自己抓包验证（Local first privacy）

聊天、录音、本地转写、会话和文档，全部以明文存在自己的硬盘上，随时能 grep。

云端不留存任何内容，移动端同步走端到端加密中继，遥测一键就能关。不放心的话，自己开抓包工具验一下流量。

  以前多开 Agent 像在同时照顾十几个实习生，现在终于像在指挥一支正规军了 🚀

  下载体验：https://mirasim.ai/download

  快速上手：https://mirasim.ai/docs/quickstart

说实话，已经回不去了，CLI 可以扔了，太舒服了。

我原来纠结转 t3code 需要脱敏一下，转 Orca 又觉得对我太重，现在彻底不用纠结了！

![](../images/noahduck283-orca-t3code-mira-objective-comparison/001.jpg)

![](../images/noahduck283-orca-t3code-mira-objective-comparison/002.jpg)

![](../images/noahduck283-orca-t3code-mira-objective-comparison/003.jpg)

![](../images/noahduck283-orca-t3code-mira-objective-comparison/004.jpg)

## 相关页面

- [[sources/wquguru-mira-vs-orca-t3-ade]]
- [[sources/wquguru-orca-linux-t3-windows-mira-mac]]
