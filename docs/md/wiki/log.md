---
title: "Wiki Log"
date: "2026-05-29"
source: "llm-wiki"
---

## [2027-01-02] ingest: 万字长文复盘：一周时间增长百万的网站是如何裂变起来的

- 来源：`https://mp.weixin.qq.com/s/unzsS81Rm8S9ScYe0KzhTg`（微信公众号：AI工具进化论，作者 Ben）
- 归档《万字长文复盘：一周时间增长百万的网站是如何裂变起来的》至 `sources/xcircle-me-viral-growth-case-study.md`
- 配图本地化：`images/xcircle-me-viral-growth-case-study/`（24 张，JPEG 压缩至 500KB 内）
- 内容摘要：独立开发者 Ben 复盘 Xcircle.me——2026 年最后一天上线的 X 年度回顾工具，8 天（12/24–12/31）105 万独立访客、35 万单日峰值、57 万份回顾、读约 2 亿条公开帖子，无 KOL、无投流。起点是 10/30 刷到 Blank 老师的一条推文，5 小时内买下域名；12/24 凌晨让 agents 调研出「X 年度回顾」方向，一句话（免费抽样、付费完整获取数据）后 47 分钟出第一版。爆发来自 6 个产品设计：主角是「我和朋友」、结果自带 12 个收件人可 @、一张图看懂、名次引发对话、零门槛免登录、年底时间窗口；互动圈缺第 4 和第 6 条所以两个月没传开。只盯一个指标 K = 分享率 × 每个分享者带来的打开人数 × 打开后也做一份的比例；K 从 0.7 掉到 0.31（12/26）时只改分享环节（月份→全年前 12 名、@ 从 5 个到 12 个、重做分享图、文案参考真实帖子、加快打开速度），分享者带来打开数从 3.2 升到 5.8。用户四分之三来自 X、三分之二来自日本（接入 PayPay、LINE、13 种语言），韩国 K=0.89。流量承接：官方 X API 读 2 亿条约 100 万美元所以走免费接口 + VPS 线路最多 32 条、把 VPS 厂商 API 交给 Claude Code 按流量自动开关机、最长排队 8 分钟、峰值 15 小时服务器花 76 美元（优化后降到三分之一）。一个人带一群 agents：12/24–12/31 共 453 次提交、405 次带 Claude 署名；agents 负责开发/增长/多语言/运维/客服/商务；技巧：派上下文干净的子 agent review、能做成工作流的都做成工作流、自建 30 秒刷新的数据面板、把哥飞与良辰美的经验直接喂给 agents。商业化：广告联盟 + pvEarn + 小额付费约 1000 美元/天，品牌赞助靠 agent 对 agent 对接（Manus 赞助）。复盘教训：必须在用户真实路径（X 内置浏览器）走一遍、早点压缩 4MB JS（首屏 JS 1MB→200KB）、流量大时实验更激进但要先写停止线。已删付费版引流、推荐链接、评论区/点赞在看转发、赞助致谢等广告内容。

## [2026-12-14] ingest: 讲透企业级 Agent 权限落地：从提示词防越权，到数据库引擎硬锁死

- 来源：`https://x.com/szw666888/status/2132435983140532720`（X/Twitter：shane wei (@szw666888)）
- 归档《讲透企业级 Agent 权限落地：从提示词防越权，到数据库引擎硬锁死》至 `sources/shane-wei-enterprise-agent-permission-four-layer-architecture.md`
- 配图本地化：`images/shane-wei-enterprise-agent-permission-four-layer-architecture/`（4 张）
- 内容摘要：shane wei 的生产实战长文，拆企业级 Agent 权限落地。先把权限划成三层：认证（你是谁，只能由应用网关做）、粗粒度授权（工具和表让不让碰）、细粒度数据过滤（表里哪几行哪几列能看）。底线是模型层默认不可信、零安全裁决权。生产里最容易翻车的 3 个越权坑：拿系统提示词求模型「守规矩」（概率性引导早晚穿帮）、图省事给 AI 开一个全能服务账号（Uber Vibe 平台的做法是应用绝不保存凭证、必须经 MCP 网关带真实身份）、在网关里靠正则或硬拼 WHERE 做行过滤（子查询/CTE/视图嵌套极易漏防）。给出生产跑通的四层权限架构：模型层只管「想查什么」、MCP 网关查身份证和门口安检、会话注入层把身份干净塞进连接用完擦干净、数据库引擎（RLS）负责金库最后一道门锁。附多归属角色索引失效、会话分享与跨人交接二次泄露等暗坑。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-12-31] ingest: 2026 年我和团队的开源项目攒了 1.2 万星：6 个代表项目、4 个网站、11 篇教程

- 来源：`https://x.com/FiniYang/status/2138635337635434920`（X/Twitter：Fini.Yang (@FiniYang)）
- 归档《2026 年我和团队的开源项目攒了 1.2 万星：6 个代表项目、4 个网站、11 篇教程》至 `sources/finiyang-2026-open-source-40-projects-11-tutorials.md`
- 配图本地化：`images/finiyang-2026-open-source-40-projects-11-tutorials/`（1 张）
- 内容摘要：Fini.Yang 的 2026 年终答卷：全年 40+ 开源项目攒了 1.2 万多颗星（其中全能 AI 设计工具 OP Studio 8.2k Star），X 上写了 30 多篇长文、11 篇教程合计被收藏 1.2 万多次。从 UI 框架到 AI 设计工具、游戏引擎、协同办公软件：OP Studio（原名 OpenPencil，2 月 24 日发的 0.0.1，12 月改名；可让 Codex/Claude Code 先画一版界面再自己改图层调布局做交互、导出代码，还能画 CAD 图、搭 3D 场景、剪视频）、OP Nova（做游戏）、OpenLark（写文档），三个项目共用 Rust 写的 UI 框架 Jian · 简（界面/状态/交互写在 .op 文件里，AI 可直接操作控件做自动化测试）。整理 6 个代表项目、4 个可直接体验的网站、11 篇教程。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 2027 最重要的第一件事：把项目里的 AGENTS.md、CLAUDE.md、Skills 和 MCP 彻底清理一遍

- 来源：`https://x.com/nanyuan0412/status/2138827466202550567`（X/Twitter：南鸢 nuyoah (@nanyuan0412)）
- 归档《2027 最重要的第一件事：把项目里的 AGENTS.md、CLAUDE.md、Skills 和 MCP 彻底清理一遍》至 `sources/nanyuan-2027-clean-up-agent-config-declutter.md`
- 配图本地化：`images/nanyuan-2027-clean-up-agent-config-declutter/`（1 张）
- 内容摘要：南鸢 nuyoah 的观点：2027 年第一件事是把项目里的 AGENTS.md、CLAUDE.md 以及 .claude/skills/、.cursor/rules/ 和 MCP 彻底清理一遍，能删的通通删掉——现在的 AI 已不需要 2026 年那些「拐杖」，过去一年塞进去的 Skill、防呆规则和凑数 MCP 不仅每次开局白吞几万上下文 Token，还会把新模型的原生推理上限锁死。附完整指令（结合 git log 逐一排查过去一年添加的所有 Skills、MCP 与规则文件修改，移除为弥补旧模型缺陷写的防呆补丁、通用方法论 Skill、原生工具/CLI 已能替代的冗余 MCP，保留并精简项目独有业务逻辑、架构红线与必须连接外部系统的核心工具；在新分支更新并创建 Draft PR 列出每项删留建议与理由）。使用条件：已切到最新一代主力模型、且之前一直到处找 Skill 缝缝补补。补充：GEMINI.md 也漏了。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 对年轻人来说，最重要的不是多卷几个技能，而是跳出老登们制定规则的游戏

- 来源：`https://x.com/MetaHunter168/status/2138877902544683273`（X/Twitter：小人物 (@MetaHunter168)）
- 归档《对年轻人来说，最重要的不是多卷几个技能，而是跳出老登们制定规则的游戏》至 `sources/meta-hunter-young-people-skip-old-guys-game.md`
- 配图本地化：`images/meta-hunter-young-people-skip-old-guys-game/`（0 张）
- 内容摘要：小人物 的观点：年轻人往上走的最大阻力是 60 后 70 后坐着的核心位置与规则制定权（画饼、PUA、让你熬 5 年 10 年，熬到那个位置行业红利也差不多结束了）。他的结论是「永远不进老登设计的游戏里玩，我不入你的局，反而要让你来我们年轻人设计的游戏里玩」，并以币圈为例（足够新、足够自由、阻力小）。核心建议：寻找那些大趋势已经出来了、但游戏规则还没有完全建立起来的领域，先有这种思维方式才会主动去找机会。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: AI 视频的下一个竞争壁垒是审美｜第三弹：拆解 10 部爆款国漫画风，附完整提示词

- 来源：`https://x.com/HaileyAILabs/status/2138853597349892097`（X/Twitter：Hailey (@HaileyAILabs)）
- 归档《AI 视频的下一个竞争壁垒是审美｜第三弹：拆解 10 部爆款国漫画风，附完整提示词》至 `sources/hailey-10-guoman-art-styles-ai-prompts.md`
- 配图本地化：`images/hailey-10-guoman-art-styles-ai-prompts/`（11 张）
- 内容摘要：Hailey 的 AI 视频审美系列第三弹：挑 10 部被市场验证过的爆款国漫研究其美术风格——雾山五行（重彩水墨）、剑来（东方写意三维）、中国奇谭·鹅鹅鹅（中式志怪）、镖人（硬派武侠）、一人之下（现代异能）、伍六七（极简功夫喜剧）、罗小黑战记（清新治愈手绘）、大理寺日志（唐风拟人美学）、时光代理人（都市青春光影）、灵笼（末世科幻 CG）。用 AI 重新绘制代表角色与场景，逐一拆解角色造型、色彩搭配、构图、光影、材质和镜头语言。共 10 部国漫、10 种美术风格、10 张高清参考图、40 组中文提示词（通用风格提示词 + 完整绘画提示词 + 视频动态提示词）。三期累计 42 种风格、43 张参考图、143 组中文提示词，整理在在线审美图鉴 FRAME ATLAS。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 空格.space 把平时用 AI 剪视频的方法整理成一套开源 Skill：一共九个，从写稿到发布

- 来源：`https://x.com/kongge_space/status/2138813209565946016`（X/Twitter：空格.space (@kongge_space)）
- 归档《空格.space 把平时用 AI 剪视频的方法整理成一套开源 Skill：一共九个，从写稿到发布》至 `sources/kongge-9-open-source-ai-video-editing-skills.md`
- 配图本地化：`images/kongge-9-open-source-ai-video-editing-skills/`（0 张）
- 内容摘要：空格.space 把平时用 AI 剪视频的方法整理成一套开源 Skill，从写稿子到最后发布都有，一共九个，这条里讲每个是干什么用的。九个是分开的，想用哪个装哪个；会改文件的那几个要等你说确认执行才会动，改之前会先备份一份；第一次用可以先装脚本检测和抽帧检测，这两个只检查不改文件。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 治好 Codex「不擦屁股、爱瞎编、磨洋工」：把这段规则写进 AGENTS.md

- 来源：`https://x.com/ai_suxiaole/status/2138820001239052546`（X/Twitter：苏乐 (@ai_suxiaole)）
- 归档《治好 Codex「不擦屁股、爱瞎编、磨洋工」：把这段规则写进 AGENTS.md》至 `sources/sule-codex-anti-sloppy-4-rules-agents-md.md`
- 配图本地化：`images/sule-codex-anti-sloppy-4-rules-agents-md/`（1 张）
- 内容摘要：苏乐 给出一段可直接复制进 Codex 对话、写进 AGENTS.md 与长期记忆的规则，治「不擦屁股、爱瞎编、磨洋工」：① 磁盘垃圾零残留（严禁遗留临时帧文件、原始渲染产物、废弃重构副本、临时浏览器配置、重复媒体、一次性构建缓存；任务结束前强制清理检查）；② 严格管控宿主机硬件资源、散热与进程（禁止盲目并行高负载进程、浏览器实例、模拟器、渲染器；限制并发度；每步完成后终止临时进程并核实无孤儿/僵尸进程）；③ 零幻觉原则（严禁猜测臆断捏造文件状态、路径、测试结果或性能指标，必须查验实际文件或命令输出）；④ 果断作出工程判断（结果已压倒性优势时立即停止拖延，150 对 20 这种明显胜出就选定继续）。Claude Code 把 AGENTS.md 换成 CLAUDE.md 同样适用。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 大佬 Matt Pocock 休陪产假：顺手给 AI 搭了个包工头看板、把代码评审给废了，还把 X 给戒了

- 来源：`https://x.com/etneng1/status/2138932470712328210`（X/Twitter：SUN搞搞震 (@etneng1)）
- 归档《大佬 Matt Pocock 休陪产假：顺手给 AI 搭了个包工头看板、把代码评审给废了，还把 X 给戒了》至 `sources/sun-gaogao-matt-pocock-paternity-leave-ai-list.md`
- 配图本地化：`images/sun-gaogao-matt-pocock-paternity-leave-ai-list/`（0 张）
- 内容摘要：SUN搞搞震 翻译并扒皮 Matt Pocock 晒的「陪产假折腾清单」7 条：① 形式化验证 + 属性测试（TLA+、Quint 实操全是坑，真香的是规范驱动开发 SDD 变体 + 属性测试防「规范漂移」）；② 手搓 AI 包工头看板 Cookout（给本地或远程 Agent 当协作看板，人和 Agent 共用频道和消息串，多数 Agent 会话靠它在跑）；③ 废掉卡进度的 Code Review，改审「决策」（Decision Reviews，审查最小单位从一行行代码变成方案决策）；④ 上下文自动压缩实测摸出甜点窗口，把「幕僚长」指令改名成「行政助理」；⑤ 推出 VECTOR 方法论，把写代码之外的杂活全甩给 AI（细节待公布）；⑥ 戒掉 X 一段时间反而更懂行——靠 Cookout 挂的 Agent 自动扒精选技术演讲塞进 YouTube 播放列表；⑦ 2027 年搞大事预警。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 2026 收官：这一年 X 上刷到的 10 篇最值得反复回看的长文

- 来源：`https://x.com/zhouluobo/status/2138809936943665373`（X/Twitter：zhouluobo (@zhouluobo)）
- 归档《2026 收官：这一年 X 上刷到的 10 篇最值得反复回看的长文》至 `sources/zhouluobo-2026-10-high-density-long-articles.md`
- 配图本地化：`images/zhouluobo-2026-10-high-density-long-articles/`（10 张）
- 内容摘要：zhouluobo 把 2026 年在 X 上刷到的高密度内容筛了一遍，挑出 10 篇最值得反复回看的长文：@thorstenball《How I work with Agents》别微操步骤、给完整工具链和验收标准；@addyosmani《How the Claude Code team does code review》自动化接管机械读代码、人退回系统架构与最终责任；@poteto《别微操 Agent，去改塑造它行为的环境（/correct）》改底层规则脚本与检查机制；@mitchellh《Defining Taste》品味是可定义可训练的核心护城河；@op7418《做了些爆款 Skills 以后，我对 Skills 的看法》Skill 是把专家经验封装成可分发的中间层；@thedankoe《How to fix your entire life in 1 day》先挖「反愿景」再倒推；@levelsio 用 Vibe Coding 换掉一堆 SaaS（约省 $25k/月）；@gregisenberg《If your website says "AI powered,"...》用户买的是结果不是「AI 驱动」；@Nicolascole77 把 David Ogilvy 的写作规则做成 AI 写作教练；@Alfred_Lin《No Defaults》定期主动重审默认选项。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 不会 UI 设计也能让 AI 做出漂亮网页：Google 开源的 Stitch Skills

- 来源：`https://x.com/guochen622/status/2138812702701322566`（X/Twitter：投喂猫 (@guochen622)）
- 归档《不会 UI 设计也能让 AI 做出漂亮网页：Google 开源的 Stitch Skills》至 `sources/touweimao-google-stitch-skills-ai-designer.md`
- 配图本地化：`images/touweimao-google-stitch-skills-ai-designer/`（0 张）
- 内容摘要：投喂猫 介绍 Google 开源的 Stitch Skills：直接给 AI Agent 配了个设计师，把设计需求交给 Agent，让 AI 帮你处理界面设计工作流。落地页、App 界面、产品原型都可以拿来尝试。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 别再自己熬夜盯着 Codex 写代码了！ChatGPT Dot 实战指南：让 AI 管理 AI，自动推进项目

- 来源：`https://x.com/Jackmudr/status/2138682638743609571`（X/Twitter：Jack (@Jackmudr)）
- 归档《别再自己熬夜盯着 Codex 写代码了！ChatGPT Dot 实战指南：让 AI 管理 AI，自动推进项目》至 `sources/jackmudr-chatgpt-dot-ai-project-manager-codex.md`
- 配图本地化：`images/jackmudr-chatgpt-dot-ai-project-manager-codex/`（1 张）
- 内容摘要：Jack 的 ChatGPT Dot 实战指南：让一个长期在线的 AI 负责管理项目、调度工具、跟踪进度、安排后续任务。分工：GPT 做技术分析与方案设计、Codex 做代码实现、Dot 做目标拆解与任务分配与进度跟踪与交付验收。含 Plus/Pro 用户可用性说明、双电脑配置教程、多 Agent 并行开发方案、AI 资讯雷达、完整实战提示词，以及「Dot 不会凭空增加 Codex 额度」的边界提醒。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 装修前最怕买回家才发现放不下：开源项目 Digitize Home，先把家电子化成 3D 模型

- 来源：`https://x.com/armstronglu6/status/2138970063894175954`（X/Twitter：Armstrong (@armstronglu6)）
- 归档《装修前最怕买回家才发现放不下：开源项目 Digitize Home，先把家电子化成 3D 模型》至 `sources/armstrong-digitize-home-3d-space-before-buying-furniture.md`
- 配图本地化：`images/armstrong-digitize-home-3d-space-before-buying-furniture/`（0 张）
- 内容摘要：Armstrong 推荐开源项目 Digitize Home（电子化自己的家）：配套 AI 助手使用的家庭空间数字化工具，用手机扫描房间、核对尺寸，就能把家里的空间建立成 3D 模型。装修或买家具之前，可以先把家具放进「数字化的家」里看尺寸是否合适、动线是否拥挤，不用先学专业 3D 建模。记录时 167 个 GitHub Star（相比之前记录的 140 个增加 27 个）；作者注明商用需另外获得授权。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: PostHog 的 tastelab：编码助手动手之前，先在浏览器里并排甩出界面草图等你拍板

- 来源：`https://x.com/tutukeke22/status/2138762623005200600`（X/Twitter：可可图图 (@tutukeke22)）
- 归档《PostHog 的 tastelab：编码助手动手之前，先在浏览器里并排甩出界面草图等你拍板》至 `sources/tutukeke22-posthog-tastelab-ai-design-sketch-decisions.md`
- 配图本地化：`images/tutukeke22-posthog-tastelab-ai-design-sketch-decisions/`（0 张）
- 内容摘要：可可图图 介绍 PostHog 开源的 tastelab：卡在编码助手动手之前，它遇到的界面抉择会先在浏览器标签里并排甩出草图等你拍板——两种布局、几条文案选项或一个短问题，你点选、改措辞、在草图上钉评论甚至自己画一笔，它读完再推进下一步；确认「就做这个」之后才按选定版本写进代码库。几款主流编码智能体都能接。每张草图可标成接受、待定或拒绝，方向不对就点「换个方向」再出一批，顶部步骤条能翻回任一步，草图还能套用项目自己的颜色和字体。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 2027 年值得继续坚持的 8 个好习惯

- 来源：`https://x.com/ooeli_eth/status/2138946511048482950`（X/Twitter：OōEli.eth (@ooeli_eth)）
- 归档《2027 年值得继续坚持的 8 个好习惯》至 `sources/ooeli-2027-8-habits-worth-keeping.md`
- 配图本地化：`images/ooeli-2027-8-habits-worth-keeping/`（1 张）
- 内容摘要：OōEli.eth 列了 2027 年值得继续坚持的 8 个好习惯：① 每晚列出第二天待办（工作、家务、周末活动都写），避免无所事事刷手机；② 每天固定 30-60 分钟专注一件事，状态不好也别中断；③ 不要把自己逼太狠，每天只做一点保持长期稳定；④ 卸载容易沉迷的 APP（抖音、游戏）；⑤ 写下人生目标，每天早晨醒来看一眼；⑥ 每天晒太阳、散步、坚持力量训练，晚上早睡；⑦ 停止与别人攀比，多表达感激、对自己宽容；⑧ 建立人际关系的边界，让别人自己解决自己的问题，说话更直接清楚。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-12-19] ingest: 一文讲透我是如何用 Claude Code + Obsidian 治理我的 3000 维基页的个人知识库

- 来源：`https://x.com/svskywalker/status/2134180518459539470`（X/Twitter：Valley Life (@svskywalker)）
- 归档《一文讲透我是如何用 Claude Code + Obsidian 治理我的 3000 维基页的个人知识库》至 `sources/valley-life-claude-code-obsidian-3000-wiki-governance.md`
- 配图本地化：`images/valley-life-claude-code-obsidian-3000-wiki-governance/`（1 张）
- 内容摘要：Valley Life 把 Karpathy 的 LLM Wiki 模式扩展到近 20 个主题库、约 3,000 个 Wiki 页面之后建立的治理机制。起点：一周前让 AI 横向扫描 19 个知识库找共同机制，发现 13 处事实问题——其中三个数字在原始资料里根本不存在，还有把 2024/2025 年数据标成 2026 年的错标。基础三层架构（Raw 原始资料 / Wiki 结构化知识 / Schema 运行规则），另加两个目录：idea_museum/ 洞察候选区、待证伪假设。给出逐字引用规范、事实核查与质疑机制、跨领域知识发现流程。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 微软开源 Skill Recorder：亲自演示一遍电脑操作，就把工作流程变成可复用的 Agent Skill

- 来源：`https://x.com/EeAkkzdtv/status/2138848929802543188`（X/Twitter：薛猫 (@EeAkkzdtv)）
- 归档《微软开源 Skill Recorder：亲自演示一遍电脑操作，就把工作流程变成可复用的 Agent Skill》至 `sources/xuemiao-microsoft-skill-recorder-demo-to-skill.md`
- 配图本地化：`images/xuemiao-microsoft-skill-recorder-demo-to-skill/`（0 张）
- 内容摘要：薛猫 介绍微软开源的 Skill Recorder（GitHub 突破 6100 Star，MIT 免费可商用）：只需亲自演示一遍电脑操作，它就能把工作流程转化为 Agent 可重复使用的 Skill。记录鼠标操作、窗口切换、网页访问，还支持一边操作一边用语音解释为什么这么做；随后 AI 把操作还原成有序执行步骤，人工确认后生成可复用的 SKILL.md。三个特点：操作录制（不用手写 SOP）、智能技能生成（理解操作意图、优先调用 Agent 自身工具）、自动化执行（可设为定时或条件触发）。以前录制的教学视频符合格式及大小要求也能直接导入。提醒：模型调用可能产生费用，分析录屏时会向所选模型服务商发送数据，不要录入密码、密钥等敏感信息。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 从 Matt Pocock 的反问法开始，我给 AI 加了 4 道关

- 来源：`https://x.com/ecmoment/status/2138776663781679322`（X/Twitter：NathanWu AI 工作流 (@ecmoment)）
- 归档《从 Matt Pocock 的反问法开始，我给 AI 加了 4 道关》至 `sources/nathanwu-matt-pocock-grill-me-4-gates-for-ai-code.md`
- 配图本地化：`images/nathanwu-matt-pocock-grill-me-4-gates-for-ai-code/`（5 张）
- 内容摘要：NathanWu 复盘一次自动审核系统上线：第一次把真实数据放进测试环境，跑完结果清一色写着「待核」，顺着往回查揪出 3 个平时很难看出来的数据问题。借鉴 @mattpocockuk 的 /grill-me，把 4 道关串成工作流：开工前预留 1 分钟让 AI 反问、把打回标准写成 1 页 TASTE.md、拿二元 Eval 出考题（19 道）、真跑起来缺了关键证据就用 fail-closed 拦住相关判断。文末附可直接复制的提示词。核心是「资料没拿到却填了 0」和「没拿到 vs 确实为 0 要分开显示」这类断点。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 关于 2027 年投资怎么做到每天精力充沛？（深度思考）

- 来源：`https://x.com/DtDt666/status/2139010004225249557`（X/Twitter：看不懂的SOL (@DtDt666)）
- 归档《关于 2027 年投资怎么做到每天精力充沛？（深度思考）》至 `sources/sol-2027-investment-daily-energy-20-tips.md`
- 配图本地化：`images/sol-2027-investment-daily-energy-20-tips/`（0 张）
- 内容摘要：看不懂的SOL 列了 20 条 2027 年投资时保持每天精力充沛的方法：睡好 8 小时打底 12 小时封顶（下午 3-4 点超日节律与近日节律最低潮）、吃好七分饱（低 GI 食物、两餐间零食 100-150 卡）、旁观者意识、钝感力+屏蔽力、接纳不完美、三种心态（没人在意我 / 我可以不用那么完美 / 一切问题都有解法）、不与他人情绪对立、向内求索、内核稳定、不抱怨、不回应大脑、不在意别人怎么看、升维让问题消失、森田疗法减少精神内耗、晒太阳抱树、情绪稳定是最简单的养生、若干冷知识、强大肠胃与随时随地入睡的能力、允许一切发生、以及投资的格局（先守住本金=先睡好觉，少看行情=屏蔽力，买宽基指数定投、拿得住比看得准更重要）。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 开源免费 SSH 终端直接把 Termius 干碎了：Motty，纯 Go 零 Electron 套壳

- 来源：`https://x.com/quietpartsx/status/2138978191868047778`（X/Twitter：言外 Quiet (@quietpartsx)）
- 归档《开源免费 SSH 终端直接把 Termius 干碎了：Motty，纯 Go 零 Electron 套壳》至 `sources/yanwai-motty-open-source-ssh-terminal.md`
- 配图本地化：`images/yanwai-motty-open-source-ssh-terminal/`（1 张）
- 内容摘要：言外 Quiet 推荐 GitHub 热榜 6500+ 星的开源 SSH 终端 Motty：纯 Go 写的原生桌面端，零 Electron 套壳，一个窗口塞进 SSH、SFTP 传文件、端口转发和 VNC/RDP 远程桌面；右边顺手挂着 AI 助手和 MCP，不用复制粘贴，让它读完满屏日志秒查报错。替代每年续费的 Termius。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 一个后台，九个聊天软件：LangBot 把 AI 助手接进 QQ、微信、飞书、钉钉

- 来源：`https://x.com/sitinme/status/2138813709699231819`（X/Twitter：sitin (@sitinme)）
- 归档《一个后台，九个聊天软件：LangBot 把 AI 助手接进 QQ、微信、飞书、钉钉》至 `sources/sitin-langbot-one-dashboard-nine-chat-platforms.md`
- 配图本地化：`images/sitin-langbot-one-dashboard-nine-chat-platforms/`（4 张）
- 内容摘要：sitin 的 LangBot 深度长文（6 条 Thread）：把 AI 助手接进 QQ、微信、飞书、钉钉这些大家本来就在用的聊天软件，让机器人在群里答疑、查文档、回答客户问题。后端 Python，前端是浏览器里的 Web 面板，配机器人、选模型、建知识库、拖工作流都在页面上点，不用手改配置文件。官方维护 9 个平台接入（QQ、微信、企业微信、飞书、钉钉、Discord、Telegram、Slack、LINE），社区补了 KOOK、Matrix、Mattermost、WhatsApp、Zalo 等。核心能力：多平台接入、多模型支持（GPT/Claude/Gemini/DeepSeek + Ollama/LM Studio 本地模型）、知识库问答、外部应用接入（Dify/n8n/Coze/Langflow）、能力扩展（插件/MCP/Skills）、自动化工作流（Beta）、统一管理（权限控制、消息记录、调用量统计、运行监控、多用户协作）。安装：一键脚本装 lbctl、自动准备 Python 或切 Docker，跑完打开 http://localhost:5300，升级用 lbctl upgrade。仓库带 llms.txt 和 AGENTS.md。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: Claude Code 至少应装的 5 个技能

- 来源：`https://x.com/gbox679/status/2138907527697912260`（X/Twitter：范跑跑 (@gbox679)）
- 归档《Claude Code 至少应装的 5 个技能》至 `sources/fanpaopao-5-claude-code-must-install-skills.md`
- 配图本地化：`images/fanpaopao-5-claude-code-must-install-skills/`（0 张）
- 内容摘要：范跑跑 列了 Claude Code 至少应装的 5 个技能（补的是没规矩、没记忆、审美还飘这些短板）：① addyosmani/agent-skills（从写规格到上线一整套工程流程，12 月 30 日刚发 0.6.22）；② DietrichGebert/ponytail（「懒人高级工程师」模式，用最小改动把问题真解决、不堆代码）；③ thedotmack/claude-mem（跨会话记忆，上次干了什么压缩存好下次接着来）；④ Leonxlnx/taste-skill（管审美，页面别再一眼 AI 味）；⑤ blader/humanizer（管文字，把 AI 腔改成人话）。提醒装之前先看权限和脚本，别整包无脑全装；再养成让智能体每天自动扒过去 24 小时新技能、按用途打分、每天最多推 5 个的习惯。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 不必硬学土豆姐：6 个社区高星开源项目（合计 75 万⭐），$20 订阅也能搭出「睡后」一人公司

- 来源：`https://x.com/leaf_sanren/status/2138900532651811143`（X/Twitter：Leaf Yeah! (@leaf_sanren)）
- 归档《不必硬学土豆姐：6 个社区高星开源项目（合计 75 万⭐），$20 订阅也能搭出「睡后」一人公司》至 `sources/leaf-sanren-6-open-source-projects-one-person-company.md`
- 配图本地化：`images/leaf-sanren-6-open-source-projects-one-person-company/`（4 张）
- 内容摘要：Leaf Yeah! 把整套架构、跨平台 6 件套和一键搭建提示词压成 4 张图解手册（Claude Code / Codex / Antigravity 全通用）：① 多车间总控 + 手机审批 Agent Orchestrator（1.6 万⭐）；② 写码纪律（先方案再 TDD）Superpowers（34.6 万⭐）；③ 实时拉最新官方库文档 Context7（6.7 万⭐）；④ 独立审查 + 防删库护栏 gstack（14.6 万⭐）；⑤ 轻量真机点网页验货 agent-browser（5.7 万⭐）；⑥ 跨会话自动记错题 claude-mem（12.4 万⭐）。经验提醒别一口气全装（上下文撑爆），图 4 附 3 阶段上车顺序和可直接复制的搭建提示词。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 独立站转化低？派 AI 假装海外买家逛店抓漏：3 个必藏开源 AI Skills

- 来源：`https://x.com/ZBaishan3076/status/2138994769112252463`（X/Twitter：白衫 (@ZBaishan3076)）
- 归档《独立站转化低？派 AI 假装海外买家逛店抓漏：3 个必藏开源 AI Skills》至 `sources/baishan-3-shopify-independent-site-cro-ai-skills.md`
- 配图本地化：`images/baishan-3-shopify-independent-site-cro-ai-skills/`（1 张）
- 内容摘要：白衫 推荐 3 个做 Shopify 和独立站必藏的开源 AI Skills（所属仓库合计超 12.6 万 Star，Vercel 官方那款单项安装超 230 万次，Codex 与 Claude Code 都能跑）：① Agent Browser（Vercel 官方，57.1K）模拟手机端买家选规格、加购、一路走到结账页并截图；② CRO（69.5K）诊断转化流失卡点，如卖点与首屏对不上、包邮门槛藏太深、加购按钮不好找；③ Copywriting（69.5K）按美国买家习惯重写首屏标题、卖点和配送提示，引用麦肯锡调查「超 95% 美国买家宁愿慢点收货也要包邮」，建议把真实包邮门槛和送达天数放到加购按钮旁。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 给 Coding Agent 搭纯 Markdown 的 LLM Wiki，最管用的 5 个工程组件

- 来源：`https://x.com/XiaotiaoWang/status/2138950407510507552`（X/Twitter：Pei (@XiaotiaoWang)）
- 归档《给 Coding Agent 搭纯 Markdown 的 LLM Wiki，最管用的 5 个工程组件》至 `sources/xiaotiaowang-markdown-llm-wiki-5-components.md`
- 配图本地化：`images/xiaotiaowang-markdown-llm-wiki-5-components/`（0 张）
- 内容摘要：Pei 认为把几千篇笔记切碎塞进向量库，搜具体配置照样飘；2027 年给 Coding Agent 搭纯 Markdown 的 LLM Wiki，亲手做 5 个工程组件最管用：① 根目录极薄 AGENTS.md 路由表（≤120 行）映射子目录，实测两跳定位目标文件 Token 消耗降 70%；② 每篇笔记配 YAML Frontmatter（status/owner），用 Node 脚本把日期日志与稳定正文分离，杜绝过期文档覆盖；③ 封 ripgrep（rg --json）加 tree-sitter 符号提取做检索工具，30 条实测对比向量 RAG，精准配置项 Recall@5 拉到 95%+；④ 写确定性审计脚本 audit-wiki.mjs，提交前自动扫断链、孤儿文档与超期草稿，报错直接拦提交；⑤ 接 Git Hook 自动刷新索引树，零数据库容器即可支撑长期复利。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 别再乱装 skills 了：给 AI 做一次大扫除，省 80% Token

- 来源：`https://x.com/goan999999/status/2138867540109787625`（X/Twitter：govin.eth | G哥 (@goan999999)）
- 归档《别再乱装 skills 了：给 AI 做一次大扫除，省 80% Token》至 `sources/govin-skills-mcp-cleanup-token-sweep.md`
- 配图本地化：`images/govin-skills-mcp-cleanup-token-sweep/`（1 张）
- 内容摘要：govin.eth 提醒：疯狂收藏 GitHub 给 AI 装上百个 Skills，真正常用的只有几个，多余技能描述占上下文、重复指令干扰判断。给出五步清理法：检查各工具 skills 目录（~/.codex/skills、~/.claude/skills、~/.gemini/skills、~/.agents/skills）→ du -sh 看占用 → 把闲置/重复的移入 ~/skills-backup 备份目录 → 用 codex/claude/gemini mcp list 清闲置 MCP → 清理过时的全局指令文件（AGENTS.md / CLAUDE.md / GEMINI.md）。精准调用 10 个核心 Skills 远比堆砌 100 个更有价值。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: zhouluobo：GitHub 上 9 个好用的开源 PPT Skill

- 来源：`https://x.com/zhouluobo/status/2138915631286325320`（X/Twitter：zhouluobo (@zhouluobo)）
- 归档《zhouluobo：GitHub 上 9 个好用的开源 PPT Skill》至 `sources/zhouluobo-9-open-source-ppt-skills.md`
- 配图本地化：`images/zhouluobo-9-open-source-ppt-skills/`（0 张）
- 内容摘要：zhouluobo 列了 9 个 GitHub 上比较好用的开源 PPT Skill：luobo-ppt（中文社区、可编辑原生 PPT）、ppt-master（体量最大，支持原生形状可编辑 PPTX、48 种翻页切换、203 种对象动画预设）、frontend-slides（零依赖单文件网页幻灯片，12 套主题）、anthropics/skills · pptx（官方参考实现，PptxGenJS）、ppt-agent-skills（代码驱动工程化路线）、slides_maker（论文/代码仓库/文档转原生 PPTX）、ppt-agent-workflow-san（渐进交互式中文生成）、PPT-Design-Skill（面向 OpenCode/Claude Code/Codex）、Mck-ppt-design-skill（麦肯锡风格，70 种版式）。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 字节跳动把一整支 AI 团队开源了：DeerFlow，91.8K Stars

- 来源：`https://x.com/jiege2288/status/2138692158735392800`（X/Twitter：刘小杰 (@jiege2288)）
- 归档《字节跳动把一整支 AI 团队开源了：DeerFlow，91.8K Stars》至 `sources/jiege2288-bytedance-deerflow-ai-team-open-source.md`
- 配图本地化：`images/jiege2288-bytedance-deerflow-ai-team-open-source/`（0 张）
- 内容摘要：刘小杰 介绍字节跳动开源的 DeerFlow（GitHub 91.8K Stars，MIT）：你只负责提需求，任务拆解、分工、协同执行全丢给 AI——一个管市场调研、一个管数据分析、一个管竞品调查、一个管报告撰写、一个管 PPT 制作，几个 AI 同时开工，成品最后送到你手上。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 如何用 AI 复刻写作风格？公众号单篇 100 万阅读选手倾情相授（附提示词）

- 来源：`https://x.com/waterkk0720/status/2138895444411650402`（X/Twitter：草木沛沛 (@waterkk0720)）
- 归档《如何用 AI 复刻写作风格？公众号单篇 100 万阅读选手倾情相授（附提示词）》至 `sources/waterkk-ai-writing-style-replication-4-layers.md`
- 配图本地化：`images/waterkk-ai-writing-style-replication-4-layers/`（1 张）
- 内容摘要：草木沛沛 复盘用 AI 模仿张爱玲失败的原因：AI 不知道「尺度」，学到表层词藻最多是「画皮」，到不了「画骨」。给出「四层基因法」和两段提示词：① 准备「3+1」类核心素材（5 篇左右标杆样本、风格拆解清单等），样本要去噪、别混不同时期风格；② 用拆解清单把规则写明白（人称、句式长短、修辞、语气）；③ 按架构拆解再生成。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-12-31] ingest: 不用 AE！一段文案自动做出抖音 300w 爆款「Vibe 知识短片」（附开源 Skill + 4 步实操）

- 来源：`https://x.com/Tanghulu188/status/2138600662036341025`（X/Twitter：夏木GROW (@Tanghulu188)）
- 归档《不用 AE！一段文案自动做出抖音 300w 爆款「Vibe 知识短片」（附开源 Skill + 4 步实操）》至 `sources/tanghulu188-script-to-film-vibe-knowledge-short-video.md`
- 配图本地化：`images/tanghulu188-script-to-film-vibe-knowledge-short-video/`（14 张）
- 内容摘要：夏木GROW 拆解抖音「Vibe 知识短片」赛道（16:9 横屏、无配音、底部一行字幕 + 强视觉画面 + 踩点音乐，单条动辄几十万赞）的做法：核心是代码驱动画面，把少量关键生图抠出来按远近拆层打光，最后在浏览器里导出 1080p MP4，不用打开 AE 也不抽视频模型的卡。整套工作流打包成免费开源 Agent Skill script-to-film（Claude Code、Codex、Antigravity 都能装），全文拿一条 48 镜成片《没有调查，没有发言权》演示 4 步流程。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: Agent Infra 系列 · LayerFS：Coding Agent 工作区的快照与回退

- 来源：`https://x.com/FishWoWaterA/status/2138985528183922925`（X/Twitter：我喜欢秋天 (@FishWoWaterA)）
- 归档《Agent Infra 系列 · LayerFS：Coding Agent 工作区的快照与回退》至 `sources/fishwowatera-layerfs-coding-agent-snapshot-rollback.md`
- 配图本地化：`images/fishwowatera-layerfs-coding-agent-snapshot-rollback/`（4 张）
- 内容摘要：我喜欢秋天 实测 Coding Agent 回退的坑：Git 只管理被跟踪的文件，node_modules 和 dist 在 .gitignore 里，退回第 5 步后有 5 个文件对不上、一个依赖文件被删后仍缺失，而 git status 干净、测试也通过。LayerFS（Ephemeral AI Lab 开源，Rust + MIT）沿用 Git 的分支与提交，但管理范围扩大到整个项目目录（含 .git、依赖和构建产物）：先导入 Store（SQLite 或 PostgreSQL），把分支挂载成 Workspace 目录，按内容切块、相同块只存一份。同样步骤 15,847 个文件全部一致，回退 0.06 秒。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 谷歌官方出手提升 AI 前端开发能力：Modern Web Guidance，测试通过率 51%→91%

- 来源：`https://x.com/lwssfxhj/status/2138774702747435450`（X/Twitter：小洛~(努力赚钱) (@lwssfxhj)）
- 归档《谷歌官方出手提升 AI 前端开发能力：Modern Web Guidance，测试通过率 51%→91%》至 `sources/xiaoluo-google-modern-web-guidance-skill.md`
- 配图本地化：`images/xiaoluo-google-modern-web-guidance-skill/`（0 张）
- 内容摘要：小洛 介绍谷歌开源的 Modern Web Guidance（GitHub 3.2 万 Star）：把最新的前端开发规范做成 Skill，一行命令 npx modern-web-guidance@latest install 就能给项目装上 200 多份现代 Web 开发指南。覆盖现代 CSS 布局与响应式、原生动画与交互、JS 性能优化、移动端适配与兼容、加载速度优化、自动扫描老旧代码给重构建议。附一段可直接丢给 Muse + Codex 的审查提示词。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-12-31] ingest: 别再让 Claude 和 Codex 徒手搓游戏：20 个游戏开发开源项目

- 来源：`https://x.com/JamesDa55049936/status/2138417351460864376`（X/Twitter：路遥 (@JamesDa55049936)）
- 归档《别再让 Claude 和 Codex 徒手搓游戏：20 个游戏开发开源项目》至 `sources/luchao-20-game-dev-open-source-projects.md`
- 配图本地化：`images/luchao-20-game-dev-open-source-projects/`（0 张）
- 内容摘要：路遥 提醒别再让 Claude 和 Codex 徒手搓游戏——花几十万 Token 从零写的碰撞系统、光影、地图生成，GitHub 上早就有更成熟方案。整理了 20 个游戏开发项目按需组合：画面质感（Postprocessing、LYGIA、00GameDevs VFX、WebGL Fluid Simulation）、自动生成世界（WaveFunctionCollapse、EZ-Tree、Procedural Terrains、Spark）、引擎框架（Three.js、Babylon.js、PlayCanvas、LittleJS、Q1K3），以及音频、物理、输入、相机控制、单文件打包等。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 从脚手架到确定性运行时：Agent Harness 2026 复盘与 2027 架构演进

- 来源：`https://x.com/sedibuilds/status/2138990239066866175`（X/Twitter：Sedi (@sedibuilds)）
- 归档《从脚手架到确定性运行时：Agent Harness 2026 复盘与 2027 架构演进》至 `sources/sedi-agent-harness-2026-review-2027-architecture.md`
- 配图本地化：`images/sedi-agent-harness-2026-review-2027-architecture/`（5 张）
- 内容摘要：Sedi 复盘 2026 年把长程 Agent 推上生产环境踩穿的四堵墙：① Harness 是概率世界与确定性世界之间的「阻抗匹配器」，不是脚手架——删掉所有 LLM Judge，因为误差乘以误差只会制造更隐蔽的灾难；② 上下文不是内存，「沉没成本幻觉」说明滚动 Compaction 治不了已证伪假设的鬼打墙，要做外科手术式遗忘；③ ④ 另两堵墙。并给出 2027 年 Harness 架构的演进观点。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 土豆姐又把让 AI 自我反思、不断进化的「大脑」开源了：Brainmaxxing

- 来源：`https://x.com/Jackmudr/status/2138846953626898819`（X/Twitter：Jack (@Jackmudr)）
- 归档《土豆姐又把让 AI 自我反思、不断进化的「大脑」开源了：Brainmaxxing》至 `sources/jackmudr-poteto-brainmaxxing-five-commands.md`
- 配图本地化：`images/jackmudr-poteto-brainmaxxing-five-commands/`（0 张）
- 内容摘要：Jack 介绍土豆姐开源的 Brainmaxxing（MIT 免费）：在项目里给 AI 建一个持续积累经验的本地知识库 + 自我反思机制。五个核心指令：/reflect 复盘当前对话把错误与解决方案写入长期记忆、/ruminate 翻阅历史聊天找出遗漏知识和反复强调的要求、/meditate 清理过时记忆与知识冲突并发现 Skills 改进空间、/plan 结合过去工程经验制定分阶段方案、/review 按工程原则审查架构/质量/测试/性能。所有记忆以 Markdown 存本地，可用 Obsidian 查看编辑，新会话自动加载记忆索引。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 混用 Cursor / Claude Code / Codex 最烦切工具就失忆：开源 Personal Context

- 来源：`https://x.com/zmwl1978/status/2138996089546326143`（X/Twitter：zmwl1978 (@zmwl1978)）
- 归档《混用 Cursor / Claude Code / Codex 最烦切工具就失忆：开源 Personal Context》至 `sources/zmwl1978-personal-context-cross-tool-memory.md`
- 配图本地化：`images/zmwl1978-personal-context-cross-tool-memory/`（0 张）
- 内容摘要：zmwl1978 开源 Personal Context：五端互通的本地 Markdown 记忆库（0 依赖、0 常驻进程）。区分「我的决定」与「AI 提议」，每条必带原话出处；Obsidian 直开，每周自动找反例复盘。3 秒免安装试玩：uvx personal-context demo --lang zh。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 森Eason：14 部搞钱纪录片，每部的知识点都拆成图了

- 来源：`https://x.com/yttySs/status/2138957238094139560`（X/Twitter：森Eason (@yttySs)）
- 归档《森Eason：14 部搞钱纪录片，每部的知识点都拆成图了》至 `sources/ytty-14-money-documentaries-breakdown.md`
- 配图本地化：`images/ytty-14-money-documentaries-breakdown/`（14 张）
- 内容摘要：森Eason 把 14 部搞钱纪录片做成 14 张图，每部最有价值的知识点都拆出来了并结合今天中国的情况：《经济机器是如何运行的》《无节制消费的元凶》《货币崛起：世界金融史》《成为沃伦·巴菲特》《安然：房间里最聪明的人》《隐形亿万富翁》《金钱与我》《富哥哥穷弟弟》《金钱通解》《超级顾客》《十分钟速成课：经济学》《致富之道》《美国商业大亨传奇》《为什么贫穷》。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: Open WebUI 本地私密 AI 创作工作台搭建教程

- 来源：`https://x.com/zzuurn/status/2138792667698155942`（X/Twitter：字母圈之主 (@zzuurn)）
- 归档《Open WebUI 本地私密 AI 创作工作台搭建教程》至 `sources/zzuurn-open-webui-local-private-ai-workbench.md`
- 配图本地化：`images/zzuurn-open-webui-local-private-ai-workbench/`（5 张）
- 内容摘要：zzuurn 的本地私密 AI 创作工作台搭建教程：从零安装 Docker、Ollama 与 Open WebUI，跑起适合中文创作的模型，建立懂你设定的小说资料库，接上 ComfyUI 绘图与语音合成，并做好断网运行与数据备份。含 Open WebUI 与 Ollama 的分工比喻、按显存/内存选模型体量的对照表（8GB→1.5B-3B、16GB+8GB→7B/8B 量化、32GB+16GB→14B、64GB+24GB→32B）、Windows 下 Docker Desktop + WSL2 部署与容器通信桥梁。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 让 AI 写前端别再重复造轮子：抖音开源的 Semi Design（10.9K Stars）

- 来源：`https://x.com/frcpph/status/2138869829339668901`（X/Twitter：无颜祖 (@frcpph)）
- 归档《让 AI 写前端别再重复造轮子：抖音开源的 Semi Design（10.9K Stars）》至 `sources/frcpph-douyin-semi-design-react-system.md`
- 配图本地化：`images/frcpph-douyin-semi-design-react-system/`（1 张）
- 内容摘要：无颜祖 推荐抖音开源的 Semi Design（GitHub 10.9K Stars）：80+ 高质量 React 组件、3000+ 可配置设计变量、Figma 设计稿一键转代码、内置 AI 对话相关组件、官方 MCP 和 Skills 都提供、支持暗色模式与自定义主题。与其让 AI 一次次重复造轮子，不如直接给它一套成熟的设计系统。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-12-27] ingest: 李尚龙：很久没自己剪视频了，开源竖屏口播剪辑 skill

- 来源：`https://x.com/lishanglongmic/status/2136947359368233231`（X/Twitter：李尚龙 (@lishanglongmic)）
- 归档《李尚龙：很久没自己剪视频了，开源竖屏口播剪辑 skill》至 `sources/lishanglong-koubou-vertical-talking-head-edit-skill.md`
- 配图本地化：`images/lishanglong-koubou-vertical-talking-head-edit-skill/`（0 张）
- 内容摘要：李尚龙 首次来 X 送干货：很久做视频都没自己剪辑了，都是 AI 剪的。开源第一套工具——竖屏口播剪辑 skill，适合抖音、视频号、推特、TikTok 等平台（github.com/lishanglong90/koubou-video-edit）。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 写给每个人的学习手册（一）方法篇：顺应大脑规律，用清晰、专注、反馈与匹配告别无效努力

- 来源：`https://x.com/longhaiqwe123/status/2139009531887898927`（X/Twitter：龙海 (@longhaiqwe123)）
- 归档《写给每个人的学习手册（一）方法篇：顺应大脑规律，用清晰、专注、反馈与匹配告别无效努力》至 `sources/longhaiqwe-learning-handbook-methods-brain-rules.md`
- 配图本地化：`images/longhaiqwe-learning-handbook-methods-brain-rules/`（19 张）
- 内容摘要：龙海 的《写给每个人的学习手册》方法篇：以周岭《认知觉醒（青少年学习版）》为蓝本，结合脑科学与认知心理学一手研究重新梳理。第一部分讲清大脑与能力成长的四条底层原理（本能脑/情绪脑/理智脑的力量对比与演化跨度、节能天性等），解释为什么越盲目刻苦越难进步；第二部分从原理推导出四套核心技法，对应明确目标、保持专注、获取反馈、把握难度四个日常环节；最后用普通一天的串联方式与排查对照表收束。全系列分方法篇、心法篇、环境篇三篇。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-12-31] ingest: 一人公司只适合在 Muse 上开：这是我半个月的全部心得体会

- 来源：`https://x.com/oragnes/status/2138449491816837223`（X/Twitter：比特币橙子 | AI & Crypto (@oragnes)）
- 归档《一人公司只适合在 Muse 上开：这是我半个月的全部心得体会》至 `sources/chengzi-muse-one-person-company-half-month.md`
- 配图本地化：`images/chengzi-muse-one-person-company-half-month/`（10 张）
- 内容摘要：比特币橙子 复盘半个月用 Muse 跑一人公司：Muse 坐在中枢位置，通过命令行指挥 Gemini 和 GPT 干活（谁写剧本、谁看视频、谁做图、谁写代码），干完回读验收、不合格打回重做，人醒来只做批准、验收、拍板。为什么中枢必须是 Muse 的五条：记忆是基础设施、有主动性（定时任务按排班表自己开工）、旁聊就是组织架构（总台谈战略专窗干生产，上下文互不污染）、有执行权（能进电脑落文件开浏览器）、技能沉淀成资产。后文给出六套方法搭出这家公司的全部骨架。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 别再拿纯提示词硬搓 AI 动漫：20 个二次元动画开源仓库（合计 39 万星）

- 来源：`https://x.com/mugen_drift/status/2139010255656726998`（X/Twitter：mugen (@mugen_drift)）
- 归档《别再拿纯提示词硬搓 AI 动漫：20 个二次元动画开源仓库（合计 39 万星）》至 `sources/mugen-20-anime-3d-animation-open-source-repos.md`
- 配图本地化：`images/mugen-20-anime-3d-animation-open-source-repos/`（0 张）
- 内容摘要：mugen 整理 20 个做二次元动画的开源仓库（合计超 39 万星），包括 ToonCrafter（两张动漫关键帧自动补中间帧）、FramePack（单张 6GB 显存显卡生成 60 秒连贯视频）、AnimateDiff、OpenToonz（吉卜力用过的 2D 动画软件开源版）、Tahoma2D、ComfyUI、ControlNet、LivePortrait、LatentSync、IC-Light、StoryDiffusion、RIFE、Real-ESRGAN、video2x、Anime4K、style2paints、talking-head-anime-3、Style-Bert-VITS2、ACE-Step、MMAudio。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 想系统学 AI Agent 开发：Datawhale 开源的 Agent-Learning-Hub（破万星）

- 来源：`https://x.com/baibaikei/status/2138846915529974036`（X/Twitter：藤原拖孩 (@baibaikei)）
- 归档《想系统学 AI Agent 开发：Datawhale 开源的 Agent-Learning-Hub（破万星）》至 `sources/tengyuan-datawhale-agent-learning-hub.md`
- 配图本地化：`images/tengyuan-datawhale-agent-learning-hub/`（0 张）
- 内容摘要：藤原拖孩 推荐 Datawhale 开源的 Agent-Learning-Hub（已破 1 万星）：把社区高赞工程经验和官方文档整理成一张照着做就能落地的学习清单。只押真生产力方向（Coding Agent、Harness 工程、个人常驻 Agent、Skills/MCP/A2A 协议、评测与安全）；做成可打勾的 Todo List（从 Stage 0 区分工作流和 Agent，到循环、工具调用、上下文压缩）；配套 Project Ladder 实战项目阶梯，新手和有 LLM 开发经验的人都能切入对应档位。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 让 Claude 学会做 3D 网页：装这 12 个 Skill

- 来源：`https://x.com/awe0_io/status/2138879575375688007`（X/Twitter：阿零 (@awe0_io)）
- 归档《让 Claude 学会做 3D 网页：装这 12 个 Skill》至 `sources/aling-12-threejs-3d-web-skills.md`
- 配图本地化：`images/aling-12-threejs-3d-web-skills/`（0 张）
- 内容摘要：阿零 列出 12 个让 Claude 做 3D 网页的 Skill：3D 基础（threejs-skills）、滚动 3D 页面（open-3d-skills）、光影质感（Threejs-Awesome-Graphics-Agent-Skills）、着色器（shader-skills）、粒子（webgl-animation-skills）、一张图变 3D（immersive-section-skill）、建模（blender-skills）、古建筑（threejs-architecture-effects）、网页游戏（threejs-game-skills）、动效视频变代码（motion2code）、动效审美（genjutsu）、滚动体验打分（web-design-studio）。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-12-30] ingest: 如何领取甲骨文永久免费的东京 VPS 服务器，去搭建 VPN 机场

- 来源：`https://x.com/xiping_ai/status/2138167591625515184`（X/Twitter：希平 (@xiping_ai)）
- 归档《如何领取甲骨文永久免费的东京 VPS 服务器，去搭建 VPN 机场》至 `sources/xiping-oracle-free-vps-tokyo-vpn-guide.md`
- 配图本地化：`images/xiping-oracle-free-vps-tokyo-vpn-guide/`（25 张）
- 内容摘要：希平 的甲骨文免费 VPS 全流程教程：为什么建议升级 PAYG 付费计划（免费额度内仍 0 元，月免费流量 10TB）、注册前准备、注册免费账号、登录控制台、升级 PAYG、设置扣费提醒、手动开 ARM 服务器、绑定固定公网 IP、让 AI 搭建 VPN、扩容。附实例名 oracle-tokyo-arm / 东京区域 / AD-1 的部署脚本说明，以及 Oracle 禁止同一人创建多个免费账号的提醒。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 外链很快就发完了？分享一个大家都在用的免费外链找法

- 来源：`https://x.com/ting_267/status/2138870088006865052`（X/Twitter：听｜月入万刀版 (@ting_267)）
- 归档《外链很快就发完了？分享一个大家都在用的免费外链找法》至 `sources/ting-267-free-backlink-finding-method.md`
- 配图本地化：`images/ting-267-free-backlink-finding-method/`（0 张）
- 内容摘要：外链找不完的 6 步方法：从 3-5 个对手站导出 Semrush 活跃外链 → 合并按域名出现次数排序 → 筛 WordPress/开放评论区/谷歌收录/月流量 1k+ 的可发页面 → 正文自然带 dofollow 链接 → 评论区继续挖竞品域名循环 → 建表跟踪状态。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 土豆姐把培养 AI 员工的记忆系统开源了：Brainmaxxing（Claude Code 长期记忆）

- 来源：`https://x.com/Tanghulu188/status/2138796636927320173`（X/Twitter：夏木GROW (@Tanghulu188)）
- 归档《土豆姐把培养 AI 员工的记忆系统开源了：Brainmaxxing（Claude Code 长期记忆）》至 `sources/tanghulu188-poteto-brainmaxxing-claude-code-memory.md`
- 配图本地化：`images/tanghulu188-poteto-brainmaxxing-claude-code-memory/`（2 张）
- 内容摘要：土豆姐（@poteto）开源 Brainmaxxing——为 Claude Code 打造的长期记忆系统：/reflect 写工作总结、/ruminate 翻历史旧账、/meditate 自我反思与改进，所有记忆以 Markdown 存本地、可用 Obsidian 查看，附两张拆解长图与评论区安装提示词。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-12-31] ingest: Alma 把 Karpathy 的演化搜索工作流做进看板：多个 Coding Agent 并行试错

- 来源：`https://x.com/yetone/status/2138421135159230594`（X/Twitter：yetone (@yetone)）
- 归档《Alma 把 Karpathy 的演化搜索工作流做进看板：多个 Coding Agent 并行试错》至 `sources/yetone-alma-evolutionary-search-coding-agents.md`
- 配图本地化：`images/yetone-alma-evolutionary-search-coding-agents/`（0 张）
- 内容摘要：受 Karpathy 软件工厂（autoresearch）启发，Alma v0.4.3210 把「演化搜索」工作流做进看板和 Legion：人定目标与边界，多个 Coding Agent 在独立 worktree 并行试错，看门狗防早停，宿主机真实校验 + 独立代码审查裁判，更优且更简洁的保留推进、失败自动回退归档到 Git ref，主分支全程零污染。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-12-31] ingest: 程序员的新工作：资深程序员负责搭建 AI 软件工厂

- 来源：`https://x.com/JamesDa55049936/status/2138606122248368561`（X/Twitter：路遥 (@JamesDa55049936)）
- 归档《程序员的新工作：资深程序员负责搭建 AI 软件工厂》至 `sources/jamesda-ai-software-factory-programmer-new-job.md`
- 配图本地化：`images/jamesda-ai-software-factory-programmer-new-job/`（0 张）
- 内容摘要：国外开发者 @enunomaduro 提出激进观点：若你还需花大量时间深入审查 AI 写的代码，说明开发流程出了问题；理想情况下任何人都能通过 Agent 交付高质量代码，资深程序员负责搭建「AI 软件工厂」——经验封装成 Skills、规范写进 Rules、历史 Bug 转自动化测试、架构约束写进 Lint、高风险操作纳入审批，让 Agent 自己验证修复交付。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-12-31] ingest: 找词能做，能赚钱么？——白宦成谈 SEO 找词、知识付费与护城河

- 来源：`https://x.com/xiqingongzi/status/2138644509517136361`（X/Twitter：Bestony | 白宦成 (@xiqingongzi)）
- 归档《找词能做，能赚钱么？——白宦成谈 SEO 找词、知识付费与护城河》至 `sources/xiqingongzi-seo-keyword-hunt-and-moat.md`
- 配图本地化：`images/xiqingongzi-seo-keyword-hunt-and-moat/`（0 张）
- 内容摘要：白宦成谈找词与知识付费：找词能做也能赚，但绝大多数人赚不到钱，因为「在里面」和「真的做事」是两码事；每个付费要想清楚你要什么——绝大多数知识付费只给信息，能否赚钱看商业认知与执行力；长期稳定赚钱要回归自身经历，找到「什么是我不同于他人的」才是护城河。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 暴力 AI 编程玩法：让 Codex 激进重构整个项目（提示词）

- 来源：`https://x.com/JJBondBuilds/status/2138840134309306865`（X/Twitter：JJBond (@JJBondBuilds)）
- 归档《暴力 AI 编程玩法：让 Codex 激进重构整个项目（提示词）》至 `sources/jjbondbuilds-violent-ai-refactor-prompt.md`
- 配图本地化：`images/jjbondbuilds-violent-ai-refactor-prompt/`（0 张）
- 内容摘要：把写了几个月的项目丢给 Codex（GPT-6.3 Astra，推理拉满）让它推翻自己写的屎山：一段 5 部分激进重构提示词——榨干性能（内存-70%/加载-90%/速度+200%，须实测）、消灭屎山（删冗余/高内聚低耦合/补测试）、重塑用户体验（Apple 克制感+Awwwards 水准）、推翻你自己（最多追加两轮）、拿结果说话（性能对比表/UI 对比图/回归报告）。用前务必先 Git Commit。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-12-31] ingest: 土豆姐的高信念提示词：你对你的建议有足够高的信念吗？

- 来源：`https://x.com/poteto/status/2138460115108057535`（X/Twitter：lauren (@poteto)）
- 归档《土豆姐的高信念提示词：你对你的建议有足够高的信念吗？》至 `sources/poteto-high-conviction-prompt.md`
- 配图本地化：`images/poteto-high-conviction-prompt/`（0 张）
- 内容摘要：土豆姐分享的一个新提示词：「你对你的建议有足够高的信念吗？你愿意为这些决定冒生命危险吗？」她补充：这也是一个值得问队友的好问题。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 如果 2027 年从零开始赚美金，第一周只做这 8 件事（实盘复盘）

- 来源：`https://x.com/ChainEpic/status/2138804394984710613`（X/Twitter：Roland (@ChainEpic)）
- 归档《如果 2027 年从零开始赚美金，第一周只做这 8 件事（实盘复盘）》至 `sources/chainepic-2027-first-week-8-things-overseas.md`
- 配图本地化：`images/chainepic-2027-first-week-8-things-overseas/`（6 张）
- 内容摘要：2027 出海第一周准备清单：①Wise+香港银行卡打通收款 ②美国手机卡+iPhone 备用机 ③高性价比海外 VPS 做试验田 ④按量计费需求调研 API ⑤把 X 账号当优先级最高的产品养 ⑥多调研多上不同行业项目（询单站/垂直 SaaS/海外 AFF/长线游戏）⑦给工作流配 AI / Personal Agent 杠杆 ⑧把个人信息铺进搜索引擎与 AI 搜索视野。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-12-31] ingest: 一燊Builds：有人把实战复盘做得如此精准还开源了

- 来源：`https://x.com/YishenBuilds/status/2138623095468589199`（X/Twitter：一燊Builds (@YishenBuilds)）
- 归档《一燊Builds：有人把实战复盘做得如此精准还开源了》至 `sources/yishenbuilds-natupy-open-source.md`
- 配图本地化：`images/yishenbuilds-natupy-open-source/`（0 张）
- 内容摘要：一燊Builds 推荐一个开源项目（NatuPy），称赞它把每次起伏都复刻得精准，并附上项目链接与演示视频。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 雷达站动作很快：Cloudflare NS、GeFeiSite 新站都有了（含新站聚类信号）

- 来源：`https://x.com/ejfkdev/status/2138894149546094702`（X/Twitter：ejfkdev (@ejfkdev)）
- 归档《雷达站动作很快：Cloudflare NS、GeFeiSite 新站都有了（含新站聚类信号）》至 `sources/ejfkdev-new-site-radar-gefeisite.md`
- 配图本地化：`images/ejfkdev-new-site-radar-gefeisite/`（4 张）
- 内容摘要：ejfkdev 观察到雷达站动作很快：Cloudflare NS、GeFeiSite 新站都有了，并附引用 @aikenhk1 的补充视角——公布网站解决的是「他做了什么」而非「我现在该做什么」，真正有信号的是新站聚类（同一主题 7 天内 3 个以上独立新站扎堆），做成每 4 小时更新的 10.5 万域名库工具。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-12-31] ingest: 路遥：搭建私人 AI 软件工厂的 6 个步骤（10 个 GitHub 资源 + 提示词）

- 来源：`https://x.com/JamesDa55049936/status/2138666240369360909`（X/Twitter：路遥 (@JamesDa55049936)）
- 归档《路遥：搭建私人 AI 软件工厂的 6 个步骤（10 个 GitHub 资源 + 提示词）》至 `sources/jamesda-private-ai-software-factory-6-steps.md`
- 配图本地化：`images/jamesda-private-ai-software-factory-6-steps/`（0 张）
- 内容摘要：让一个 AI Agent 自己跑了 126 次实验（23 次保留、102 次淘汰、1 次跑崩），结合 Karpathy 公开项目整理出搭建私人「AI 软件工厂」的 6 步方案：明确任务目标、建立长期记忆、研究开源项目、多 Agent 并行、通宵自动优化、多模型匿名互评，每步附可复制提示词与 GitHub 资源。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-12-31] ingest: 2026 年终总结：一个失业又失恋的普通人的逆袭故事（一个月赚了之前的年薪）

- 来源：`https://x.com/AdrianPunk115/status/2138625200732491917`（X/Twitter：Adrian Punk (@AdrianPunk115)）
- 归档《2026 年终总结：一个失业又失恋的普通人的逆袭故事（一个月赚了之前的年薪）》至 `sources/adrianpunk-2026-annual-review-ai-comeback.md`
- 配图本地化：`images/adrianpunk-2026-annual-review-ai-comeback/`（10 张）
- 内容摘要：2026 年终总结：一个完全不会代码的工科生从五月开始做自媒体/AI，经历被裁、分手、封号后一个月万粉，靠重度使用 Agent 搭工作流与 B 端业务实现「一个月赚过去一年」，并总结「成事七力」（学习力/执行力/心力/判断力/连接力/整合力/定力）与给不同阶段的 4 点建议。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 阿里开源 Page Agent：不用重写后端就能给现有网站装上 AI Agent

- 来源：`https://x.com/Linwzot/status/2138851459315961951`（X/Twitter：搬砖阿灿 (@Linwzot)）
- 归档《阿里开源 Page Agent：不用重写后端就能给现有网站装上 AI Agent》至 `sources/linwzot-alibaba-page-agent.md`
- 配图本地化：`images/linwzot-alibaba-page-agent/`（0 张）
- 内容摘要：阿里开源 Page Agent（2.98 万 Star、MIT 允许商用）：通过网页 DOM 读取界面信息、直接用文本模型理解并操作网页，无需截图识别；JavaScript 集成、后端不必重写、可嵌进现有 SaaS，兼容主流大模型/本地模型、MCP 外部控制。附安装命令、Agent 提示词与商业场景思考。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 虹安：到 2027 年真正要自己写的 Skill 可能就 3 个

- 来源：`https://x.com/yaohongan2025/status/2139001195096404380`（X/Twitter：虹安 (@yaohongan2025)）
- 归档《虹安：到 2027 年真正要自己写的 Skill 可能就 3 个》至 `sources/yaohongan-2027-3-skills-principle-goal-research.md`
- 配图本地化：`images/yaohongan-2027-3-skills-principle-goal-research/`（0 张）
- 内容摘要：虹安转述土豆姐（@poteto）的判断：到 2027 年真正要自己写的 Skill 可能就 3 个——一个写原则（碰到两条路怎么选）、一个写目标（做成什么样才算完）、一个管调研（想加新功能得查过跑过有结果再动手）。工具类 Skill 该装还得装，两者不冲突；初期仍要人在旁边盯着边干边补。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-12-29] ingest: D.总：土豆姐的 3 个基础 Skill 拆解（附 3 张可直喂 AI 的卡片）

- 来源：`https://x.com/DDz9999/status/2137853633626518002`（X/Twitter：D.总 (@DDz9999)）
- 归档《D.总：土豆姐的 3 个基础 Skill 拆解（附 3 张可直喂 AI 的卡片）》至 `sources/ddz9999-poteto-3-elemental-skills-cards.md`
- 配图本地化：`images/ddz9999-poteto-3-elemental-skills-cards/`（3 张）
- 内容摘要：D.总 拆解土豆姐（@poteto）「2027 年只需要 3 个最底层 Skill」的判断：/design-principles（教 AI 怎么拍板）、/project-goals（给 AI 一把硬验收尺）、/empirical-research（先实证再动手）。同时强调绝不是写三份空文件就能躺平，前期人必须 stay in the loop。附 3 张可直接喂给 Claude Code / Codex 的卡片。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 薛猫：土豆姐开源的 Noodle——用 Skills 编排一支 AI 开发团队

- 来源：`https://x.com/EeAkkzdtv/status/2138795064122126673`（X/Twitter：薛猫 (@EeAkkzdtv)）
- 归档《薛猫：土豆姐开源的 Noodle——用 Skills 编排一支 AI 开发团队》至 `sources/eeakkzdtv-poteto-noodle-multi-agent-team.md`
- 配图本地化：`images/eeakkzdtv-poteto-noodle-multi-agent-team/`（0 张）
- 内容摘要：薛猫推荐土豆姐开源的 Noodle（MIT，支持商用）：一个 Agent 拆解需求安排任务，其余 Agent 并行开发、测试和审查，用 Skills 定义职责与执行条件，Noodle 负责调度。附可直接丢给 Claude Code / Codex 的提示词。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 土豆姐这一年的 AI 编程三步进化：从 deepcoding 到只留 3 个决策技能

- 来源：`https://x.com/Ai_SoloWalker/status/2138679308743004548`（X/Twitter：特立独行 (@Ai_SoloWalker)）
- 归档《土豆姐这一年的 AI 编程三步进化：从 deepcoding 到只留 3 个决策技能》至 `sources/aisolowalker-poteto-year-of-ai-coding-evolution.md`
- 配图本地化：`images/aisolowalker-poteto-year-of-ai-coding-evolution/`（0 张）
- 内容摘要：汇总土豆姐（@poteto）这一年的 AI 编程演进：第一阶段把随便聊聊变成工程（deepcoding、Coding is Dead，开源 brainmaxxing/noodle/how）；第二阶段验证为王（自动验证放第一、7 层确定性清单、Grok Bot 五条铁律）；第三阶段极端左移，只留 3 个决策技能，全队只有 Lander 能写主分支，7 天 5,386 次提交仅回滚 3 次。附全部原帖与 GitHub 链接。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 除了打工，至少还有 16 种赚钱的办法

- 来源：`https://x.com/Bondy_888/status/2138678569236619703`（X/Twitter：Bondy (@Bondy_888)）
- 归档《除了打工，至少还有 16 种赚钱的办法》至 `sources/bondy-16-ways-to-make-money-besides-job.md`
- 配图本地化：`images/bondy-16-ways-to-make-money-besides-job/`（0 张）
- 内容摘要：Bondy 列举除打工外的 16 种赚钱方式：倒腾差价、流量钱、稀缺钱、抽成钱、地域差、认知差、品牌钱、规模钱、时间差、模仿钱、投资钱、广告钱、包装钱、细分钱、人设钱、链接钱。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: Jack：土豆姐「通宵软件工厂」——一个月合并 3127 个 PR 的 4 个设计

- 来源：`https://x.com/Jackmudr/status/2138796345519652905`（X/Twitter：Jack (@Jackmudr)）
- 归档《Jack：土豆姐「通宵软件工厂」——一个月合并 3127 个 PR 的 4 个设计》至 `sources/jackmudr-poteto-software-factory-3127-prs.md`
- 配图本地化：`images/jackmudr-poteto-software-factory-3127-prs/`（0 张）
- 内容摘要：Jack 拆解土豆姐 Lauren Tan 的「通宵软件工厂」（去年 10 月个人合并 3127 个 PR、团队 10926 个、回滚率约 0.5%）的 4 个设计：专门安排一个不写代码的 AI 当主管、谁写的代码谁负责证明能用、让整个团队记住犯过的错（Lint 从 7 条涨到 167 条）、睡觉前给团队安排夜班。附 7 个核心 GitHub 仓库与一段提示词。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 小游戏「从 0 到上线」的保姆级 SOP

- 来源：`https://x.com/songsong/status/2138918640057766112`（X/Twitter：宋宋 (@songsong)）
- 归档《小游戏「从 0 到上线」的保姆级 SOP》至 `sources/songsong-wechat-minigame-launch-sop.md`
- 配图本地化：`images/songsong-wechat-minigame-launch-sop/`（8 张）
- 内容摘要：宋宋复盘自己做微信小游戏（《好神奇的葫芦》）上线踩过的坑：不要等代码写完才去办资质——ICP 备案、备案过的 HTTPS 域名、隐私指引、AppID 都应在玩法确认后立刻并行起跑；个人小游戏变现只能靠广告、只需备案不强制软著；起名避免英文/「软件」字样。按真实推进顺序给出 6 大准备步骤。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 记忆也是数据：把 Agent 长期记忆当成数据库治理

- 来源：`https://x.com/thilon/status/2138803058951991758`（X/Twitter：Thilon (@thilon)）
- 归档《记忆也是数据：把 Agent 长期记忆当成数据库治理》至 `sources/thilon-agent-memory-as-database-governance.md`
- 配图本地化：`images/thilon-agent-memory-as-database-governance/`（2 张）
- 内容摘要：Thilon 讲 Agent 记忆工程治理：为什么「塞满窗口」治不好周四失忆（成本线性放大、中间信息衰减、跨会话无法沉淀）；分层存储（工作记忆 / 会话检查点 / 跨会话长期记忆）与全量塞 Prompt 的成本与可靠性对比；数据库治理的四条硬规矩——写什么、什么时候写、怎么删/过期、如何防记忆投毒。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-12-31] ingest: Ember 余烬：看完土豆姐的演讲，我发现咱们用的可能不是同一种 AI

- 来源：`https://x.com/EmberBuilds8/status/2138649524570644934`（X/Twitter：Ember 余烬 (@EmberBuilds8)）
- 归档《Ember 余烬：看完土豆姐的演讲，我发现咱们用的可能不是同一种 AI》至 `sources/emberbuilds8-poteto-software-factory-7-repos.md`
- 配图本地化：`images/emberbuilds8-poteto-software-factory-7-repos/`（0 张）
- 内容摘要：Ember 余烬 复盘土豆姐（@poteto）的软件工厂：个人一个月合并 3,127 个 PR，Grok Bot 团队 4 个月内月合并 PR 从 809 涨到 10,926、贡献人数从 15 涨到 227、回滚率反从 0.98% 降到 0.47%。拆解 4 个玩法（给 AI 招项目经理、别让写代码的 AI 给自己打分、让错误成为下一批 AI 的入职培训、给 AI 安排夜班）+ 7 个 GitHub 项目 + 一段可复用的提示词。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 2027 年推荐关注的 10 个女性 AI 宝藏博主

- 来源：`https://x.com/KinGao476942/status/2138985145285624159`（X/Twitter：Kin (@KinGao476942)）
- 归档《2027 年推荐关注的 10 个女性 AI 宝藏博主》至 `sources/kingao-10-female-ai-bloggers-to-follow-2027.md`
- 配图本地化：`images/kingao-10-female-ai-bloggers-to-follow-2027/`（1 张）
- 内容摘要：Kin 推荐 2027 年 X 上值得关注的 10 位女性 AI 博主：Jijing（Orca 创始人）、土豆女神 poteto、eliza_huang（Google DeepMind）、Cat Wu（OpenAI 核心产品）、Lilian Weng（OpenAI 研究员）、Mira Murati（Thinking Machines 创始人）、Fei-Fei Li、小晚老师（AI 自媒体顾问）、木渡川（独立设计师）、JKL（AI 活动组织者）。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 良子：顺着土豆姐的项目挖出的 10 个 GitHub 项目（分 5 层）

- 来源：`https://x.com/xuliang198241/status/2138862793281642951`（X/Twitter：@良子 (@xuliang198241)）
- 归档《良子：顺着土豆姐的项目挖出的 10 个 GitHub 项目（分 5 层）》至 `sources/xuliang-poteto-software-factory-10-github-projects.md`
- 配图本地化：`images/xuliang-poteto-software-factory-10-github-projects/`（4 张）
- 内容摘要：良子 顺着土豆姐公开的 AI 软件工厂项目挖出 10 个 GitHub 项目，分 5 层：第一层先让 AI 学会正确开发（pstack、how）；第二层多 Agent 协作（noodle、brainmaxxing）；第三层更高效代码（React Compiler）；第四层自我检查（verification-skill-example、Playwright、Bombadil）；第五层严格验证（TLA+、Lean）。核心不是项目本身，而是背后思路。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: Matt Pocock 开源了自己每天在用的 6 个 Agent Skills（36.4 万 Star）

- 来源：`https://x.com/Ethan_xhlin/status/2138854252768362872`（X/Twitter：Mr. Burger 汉堡 (@Ethan_xhlin)）
- 归档《Matt Pocock 开源了自己每天在用的 6 个 Agent Skills（36.4 万 Star）》至 `sources/ethanxhlin-mattpocock-6-agent-skills.md`
- 配图本地化：`images/ethanxhlin-mattpocock-6-agent-skills/`（0 张）
- 内容摘要：前 Vercel 工程师 Matt Pocock 把自己每天使用的 AI Agent Skills 开源（36.4 万 Star）：/grill-me（反复追问明确需求）、/tdd（先写测试再写代码）、/diagnosing-bugs（系统化排查 Bug）、/code-review（审查代码质量）、/improve-codebase-architecture（优化代码架构）、/handoff（跨 Agent 交接工作）。兼容 Claude Code、Codex、Cursor。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 路遥：10 个设计 Skills 和资源库，给 AI 配齐一支设计团队

- 来源：`https://x.com/JamesDa55049936/status/2138983580588253327`（X/Twitter：路遥 (@JamesDa55049936)）
- 归档《路遥：10 个设计 Skills 和资源库，给 AI 配齐一支设计团队》至 `sources/jamesda-10-design-skills-resources.md`
- 配图本地化：`images/jamesda-10-design-skills-resources/`（0 张）
- 内容摘要：路遥整理 10 个设计 Skills 和资源库，解决用 Codex/Claude Code 做网页「一股 AI 味」：Taste Skill（审美）、UI UX Pro Max（用户体验）、Awesome Design MD（品牌设计）、Logo Design Skill、Hallmark（落地页）、Anthropic Frontend Design、GSAP Skills（动效）、Emil Design Engineering（细节打磨）、Dimensional Drawing（设计标注）、Impeccable（设计质检）。附一段提示词与「只装三个」的优先建议。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 半醒：OpenFactory 把买过的 Claude / ChatGPT / Grok 账号全收编进一个终端

- 来源：`https://x.com/banxing_Nox/status/2138837353271865741`（X/Twitter：半醒_Nox (@banxing_Nox)）
- 归档《半醒：OpenFactory 把买过的 Claude / ChatGPT / Grok 账号全收编进一个终端》至 `sources/banxing-openfactory-unify-ai-subscriptions.md`
- 配图本地化：`images/banxing-openfactory-unify-ai-subscriptions/`（0 张）
- 内容摘要：半醒 推荐刚开源 6 天就 1500+ star 的 OpenFactory：把买过的 Claude、ChatGPT、Grok 账号收编进一个黑框终端，直接榨干现成的月卡订阅而不用另烧 API，面板实时显示各家剩余额度（Claude 71% / ChatGPT 38% / Grok 19%）；安排一个写代码、另一个审代码，整条流水线用纯文本配置，MIT 开源。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 不想露脸当网红，内向者怎么做个人品牌？Dan Koe 最新完整手册

- 来源：`https://x.com/BIANHAI123/status/2138670241060196817`（X/Twitter：黑皮K (@BIANHAI123)）
- 归档《不想露脸当网红，内向者怎么做个人品牌？Dan Koe 最新完整手册》至 `sources/bianhaik-dan-koe-introvert-personal-brand.md`
- 配图本地化：`images/bianhaik-dan-koe-introvert-personal-brand/`（4 张）
- 内容摘要：黑皮K 精译 Dan Koe（@thedankoe）跨年夜长文《How to build a personal brand as an introvert》：AI 时代为什么必须重视个人品牌（6 条底层逻辑）、拆掉内向者的 3 个借口、第一步建立「思想签名（Intellectual Signature）」。附 3 张速查图、2 套可复制提示词与内向者 0 粉冷启动的 4 个坑。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 2 万粉复盘：大专的我在县城坐班，如何凭下班副业做自媒体月增收 3 万+

- 来源：`https://x.com/cgnot996/status/2138937129342472627`（X/Twitter：铁柱AGI (@cgnot996)）
- 归档《2 万粉复盘：大专的我在县城坐班，如何凭下班副业做自媒体月增收 3 万+》至 `sources/cgnot996-20k-followers-county-town-side-hustle.md`
- 配图本地化：`images/cgnot996-20k-followers-county-town-side-hustle/`（13 张）
- 内容摘要：铁柱AGI 2 万粉复盘：浙江小县城稳定工作、无大厂履历、英语 B 级都没过，七月中旬认真做 X，100 天破 1 万粉、再 63 天破 2 万粉，全年 48 篇长文，靠业余时间月增收 3 万+。拆解三阶段时间线、主业待机节能、选题与产能（附 2 段可复制 Agent 指令）、互动抱团与线下、踩过的 3 个坑、2027 计划与 6 条避坑 QA。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 让 Codex 帮 Mac 清理出几十 G 硬盘空间（提示词）

- 来源：`https://x.com/CodeYuSheng/status/2139008222346530903`（X/Twitter：代码余生 (@CodeYuSheng)）
- 归档《让 Codex 帮 Mac 清理出几十 G 硬盘空间（提示词）》至 `sources/codeyusheng-codex-mac-disk-cleanup-prompt.md`
- 配图本地化：`images/codeyusheng-codex-mac-disk-cleanup-prompt/`（1 张）
- 内容摘要：代码余生 分享一段提示词：让 Codex 全面扫描电脑磁盘空间，排查 12 类可清理内容（废弃 node_modules、Node 历史版本、Maven/Gradle 缓存、npm/yarn/pnpm 缓存、Docker 镜像与构建缓存、Xcode 构建产物与模拟器、IDEA/VS Code 缓存、Python venv 与 pip 缓存、Homebrew 历史版本、软件卸载残留、重复文件与 >1GB 大文件、历史日志），按可释放空间排序并列出路径、大小、用途、删除风险与是否会重新生成。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 浅水虾：跨模型独立评审这招我现在几乎天天用

- 来源：`https://x.com/qianshuixia2026/status/2138889295545114909`（X/Twitter：浅水虾 (@qianshuixia2026)）
- 归档《浅水虾：跨模型独立评审这招我现在几乎天天用》至 `sources/qianshuixia-cross-model-independent-review.md`
- 配图本地化：`images/qianshuixia-cross-model-independent-review/`（0 张）
- 内容摘要：浅水虾 分享跨模型独立评审的做法：同一个模型顺着聊天记录自己查自己大概率会帮着圆过去；换另一个模型开干净上下文、只给事实和成品，挑刺狠多了，昨天发推前就拦下三处事实口径偏差。引用雪瑜（@xueyu1125）的同类做法。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-12-31] ingest: 雪瑜：做了个 skill 把 Gemini 上下文扔给 Codex 来 review

- 来源：`https://x.com/xueyu1125/status/2138631287187669155`（X/Twitter：雪瑜 (@xueyu1125)）
- 归档《雪瑜：做了个 skill 把 Gemini 上下文扔给 Codex 来 review》至 `sources/xueyu-cross-model-gemini-codex-review-skill.md`
- 配图本地化：`images/xueyu-cross-model-gemini-codex-review-skill/`（1 张）
- 内容摘要：雪瑜 为了减少 Gemini 降智反杀，做了个 skill 把 Gemini 的上下文扔给 Codex 来 review，再叠加土豆姐最新提示词「你对自己的建议有十足的把握吗？你愿意为这些决定冒生命危险吗？」。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 杨潇潇：土豆姐目前最高频的 3 个提示词

- 来源：`https://x.com/Vivienyxxx/status/2138926924529631555`（X/Twitter：杨潇潇 (@Vivienyxxx)）
- 归档《杨潇潇：土豆姐目前最高频的 3 个提示词》至 `sources/vivienyxxx-poteto-3-most-used-prompts.md`
- 配图本地化：`images/vivienyxxx-poteto-3-most-used-prompts/`（0 张）
- 内容摘要：杨潇潇 列出土豆姐目前最常被用到的 3 个提示词：目标对齐（让 AI 复述它理解的你的目标和待解决的问题）、激进优化（要求提速 100 倍、删一半代码不破坏原有功能）、反向采访（需求模糊时先问清关键信息再输出）。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 1 天 7 轮多 Agent 重做白泽 v7.0：砍掉 9656 行代码、首页提速 49 倍

- 来源：`https://x.com/waterxig/status/2138821612803936288`（X/Twitter：梁朝伟Jason (@waterxig)）
- 归档《1 天 7 轮多 Agent 重做白泽 v7.0：砍掉 9656 行代码、首页提速 49 倍》至 `sources/waterxig-7-swarm-rounds-baize-v7-refactor-sop.md`
- 配图本地化：`images/waterxig-7-swarm-rounds-baize-v7-refactor-sop/`（6 张）
- 内容摘要：梁朝伟Jason 用 7 轮多 Agent（/swarm）把私有闭源桌面工作台白泽 v6.0.0 重做成 v7.0.0：全仓净减 9,656 LOC、前端包体 -34%、首页 list_author_research 从 119.49ms 压到 2.43ms（49.2×）、memory_recall 34.9× 提速、165/165 Rust 单测 0 warnings。公开重构 SOP、压测实测账与 6 次真翻车，含两个反直觉发现（亲手加的索引把查询拖慢一倍、LIMIT 200 悄悄丢掉 96% 老文章）。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 20 天外贸连续剧第二阶段速查包：选品、找厂、谈价、算运费与报价总卡

- 来源：`https://x.com/ZhuYiheng36033/status/2138916363460853906`（X/Twitter：小八大王 (@ZhuYiheng36033)）
- 归档《20 天外贸连续剧第二阶段速查包：选品、找厂、谈价、算运费与报价总卡》至 `sources/zhuyiheng-trade-stage2-quick-reference-card.md`
- 配图本地化：`images/zhuyiheng-trade-stage2-quick-reference-card/`（1 张）
- 内容摘要：小八大王 把过去 9 天（Day 11–19）的外贸实操精华重组成「外贸防爆盾」速查包：选品与微定制快筛（4 类必死红海、$3,000–$15,000 黄金缝隙带、FOB×4 ≤ 零售价、5 招 0 开模微定制）、1688 找厂与 6 招扒皮贸易商、「1 主 + 2 备」三家工厂池，以及 7 个官方查询工具。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-12-31] ingest: Viking 推荐《How LLMs work》：带交互例子的 LLM 原理长文

- 来源：`https://x.com/vikingmute/status/2138604506342629645`（X/Twitter：Viking (@vikingmute)）
- 归档《Viking 推荐《How LLMs work》：带交互例子的 LLM 原理长文》至 `sources/vikingmute-how-llms-work-interactive-article.md`
- 配图本地化：`images/vikingmute-how-llms-work-interactive-article/`（1 张）
- 内容摘要：Viking 推荐一篇讲 LLM 原理的文章《How LLMs work》：全程有交互式例子，从最简单的 bigram 语言模型开始逐步推到 Transformer 架构，用极小的数字把每一步都可视化出来，通俗易懂。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 把微信变成程序可调用的自动化入口：Agent WeChat 的商业化四步

- 来源：`https://x.com/RachidSettas/status/2138691655578357961`（X/Twitter：MX狗哥 (@RachidSettas)）
- 归档《把微信变成程序可调用的自动化入口：Agent WeChat 的商业化四步》至 `sources/rachidsettas-agent-wechat-automation-business.md`
- 配图本地化：`images/rachidsettas-agent-wechat-automation-business/`（0 张）
- 内容摘要：MX狗哥 挖到开源项目 Agent WeChat（5700+ stars、2300+ forks、MIT 可商用）：把微信客户端能力封装成程序接口，读取联系人、处理私聊与群聊、搜索聊天记录，结合 AI 做自动化工作流。给出商业化四步：锁定垂直高频场景（电商/教培/美容院/房产中介/汽车服务/私域代运营）、把开源项目包装成商业产品（6 步）、四层收费模式（部署费 1999–3999 元等）、用功能演示内容获客。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: goncy：Orca 协调者 Bot 的 SOUL.md（西语原文）

- 来源：`https://x.com/goncy/status/2138726496013361405`（X/Twitter：goncy.tsx (@goncy)）
- 归档《goncy：Orca 协调者 Bot 的 SOUL.md（西语原文）》至 `sources/goncy-orca-coordinator-soul-md.md`
- 配图本地化：`images/goncy-orca-coordinator-soul-md/`（0 张）
- 内容摘要：goncy 公开自己 Orca 协调者 Bot 的 SOUL.md（西班牙语原文）：用 rioplatense 西语协调项目，把项目工作委派给 Orca 原生 workers；按可独立交付/验证的结果拆分 Item 与会话，兼容工作并行启动、明确文件/端口/数据边界；只在用户要求范围内授权变更与部署；通过共享 Board 读 channel、post 汇报。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 观默：几百万人看过的去 AI 味视频，现在它的 skill 来了

- 来源：`https://x.com/guanmo_ai/status/2138943061791019302`（X/Twitter：观默 (@guanmo_ai)）
- 归档《观默：几百万人看过的去 AI 味视频，现在它的 skill 来了》至 `sources/guanmo-unslop-dashboard-de-ai-flavor-skill.md`
- 配图本地化：`images/guanmo-unslop-dashboard-de-ai-flavor-skill/`（0 张）
- 内容摘要：观默 推荐去 AI 味项目 unslop-dashboard（yasirnoori/unslop-dashboard）的开源 skill 版，附演示视频。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-12-31] ingest: Acbox：花一天让 Codex 用照片 + 户型图做完整个新房设计

- 来源：`https://x.com/AcboxLiu/status/2138665669877248147`（X/Twitter：📦Acbox (@AcboxLiu)）
- 归档《Acbox：花一天让 Codex 用照片 + 户型图做完整个新房设计》至 `sources/acboxliu-codex-home-interior-design.md`
- 配图本地化：`images/acboxliu-codex-home-interior-design/`（4 张）
- 内容摘要：Acbox 租了新房，花一天时间让 Codex 根据房屋现有照片、户型图、MUJI 和 IKEA 官网以及小红书设计思路笔记，完成整房设计 / 插线板布线 / 饮水机扫地机器人上下水改造，之后只需按清单去 IKEA 和 MUJI 买来摆。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-12-31] ingest: 夏木GROW：顺着土豆姐的 AI 软件工厂挖出的 10 个 GitHub 项目（5 个层次）

- 来源：`https://x.com/Tanghulu188/status/2138455107775631477`（X/Twitter：夏木GROW (@Tanghulu188)）
- 归档《夏木GROW：顺着土豆姐的 AI 软件工厂挖出的 10 个 GitHub 项目（5 个层次）》至 `sources/tanghulu188-poteto-software-factory-10-projects-5-layers.md`
- 配图本地化：`images/tanghulu188-poteto-software-factory-10-projects-5-layers/`（4 张）
- 内容摘要：夏木GROW 顺着土豆姐的 AI 软件工厂整理出 10 个 GitHub 项目，分 5 个层次解决「同一个错误反复犯 / 换窗口就忘 / 修一个 Bug 制造三个 / 嘴上说修好了 / 折腾一晚积分扣完没做完」：pstack+how、noodle+brainmaxxing、React Compiler、verification-skill-example/Playwright/Bombadil、TLA+/Lean。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 00 后做 AI 工具站半年月入万刀拆解

- 来源：`https://x.com/TraceJie/status/2138842933608743300`（X/Twitter：Traceward (@TraceJie)）
- 归档《00 后做 AI 工具站半年月入万刀拆解》至 `sources/tracejie-00s-ai-tool-site-10k-month-deep-dive.md`
- 配图本地化：`images/tracejie-00s-ai-tool-site-10k-month-deep-dive/`（3 张）
- 内容摘要：Traceward 复盘据哥飞 2026 年 7 月文章转述的深圳分享内容：无大厂背景的 2025 届 00 后本科毕业生 Asnull，2025 年 4 月起步做 AI 出海上站，6 月 12 日赚到第一美元，9 月做到月入万刀。全文区分月度毛收入与净利润，拆解底层逻辑、首站练手与次站抢新词节奏、复用基建、去 AI 演示感的信任排查、外链 5 条筛查经验、三档定价设计与假设成本利润账。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: Roland：两句话让 Codex 把网站构建速度提升 64 倍

- 来源：`https://x.com/ChainEpic/status/2138763341694906624`（X/Twitter：Roland (@ChainEpic)）
- 归档《Roland：两句话让 Codex 把网站构建速度提升 64 倍》至 `sources/chainepic-codex-64x-website-speedup-prompt.md`
- 配图本地化：`images/chainepic-codex-64x-website-speedup-prompt/`（1 张）
- 内容摘要：Roland 用两句话让 Codex 把网站构建速度提升 64 倍，附提示词：设定资深性能优化专家 / 后端架构师 / DevOps 工程师角色，要求深入分析整个网站项目及服务器环境，直接检查真实代码、配置文件、服务器资源、构建日志和运行数据，不要只给通用优化建议。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 哥飞 2026 年终唠嗑：这门技能像导航，能实时纠偏

- 来源：`https://x.com/gefei55/status/2138674271627128869`（X/Twitter：哥飞 (@gefei55)）
- 归档《哥飞 2026 年终唠嗑：这门技能像导航，能实时纠偏》至 `sources/gefei55-2026-year-end-chat-navigation-skill.md`
- 配图本地化：`images/gefei55-2026-year-end-chat-navigation-skill/`（0 张）
- 内容摘要：哥飞 2026 年终唠嗑：大家进群学的是一门不需要再给别人打工就能自己谋生的技能——不只是 SEO，还包含需求挖掘、需求理解、产品开发、体验打磨、商业策略设计、运营宣传、广告投放、红人营销、社媒裂变、收单收款。这门技能靠大量练习才能掌握，所以短时间可见效的正反馈特别重要；他用「导航实时纠偏」比喻这种正反馈机制。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-12-31] ingest: 土豆姐 12 年全网 56 篇封神干货合集（分平台 × 场景 × 带解读）

- 来源：`https://x.com/LanGeNiu/status/2138619869272973429`（X/Twitter：LanGe (Rebuild) (@LanGeNiu)）
- 归档《土豆姐 12 年全网 56 篇封神干货合集（分平台 × 场景 × 带解读）》至 `sources/langeniu-poteto-12-years-56-pieces-collection.md`
- 配图本地化：`images/langeniu-poteto-12-years-56-pieces-collection/`（16 张）
- 内容摘要：LanGe 把土豆姐（Lauren Tan，@poteto）跨度 12 年、散落在 5 大平台上百份一手资料翻了个底朝天，剔除重复切片、补齐 12 月中下旬到 12 月 30 日的最新神帖，精选出最值得反复翻阅的 56 篇/场/项代表作，按「5 大平台 × 实战场景分类」排成可当案头字典查的总目录，并附「按痛点反查」速查表。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: Yoe：整理了土豆姐的 41 条 AI 编程提示词（4 张长图）

- 来源：`https://x.com/Yeeooc3/status/2138989598714089965`（X/Twitter：Yoe (@Yeeooc3)）
- 归档《Yoe：整理了土豆姐的 41 条 AI 编程提示词（4 张长图）》至 `sources/yeeooc3-poteto-41-ai-coding-prompts.md`
- 配图本地化：`images/yeeooc3-poteto-41-ai-coding-prompts/`（4 张）
- 内容摘要：Yoe 整理了土豆姐（@poteto）的 41 条 AI 编程提示词，并挑出几条有意思的：把代码量砍掉一半但不能破坏任何功能；列出最常见的 10 种设计方案然后全部避开；找出你做决策时依赖的隐含假设；我想让这个任务做得更深而不是更大。从需求沟通、代码重构到自动化工作流，做成了 4 张长图。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 小墨同学：Pi 联创年终长文——靠工程化约束 AI，和土豆姐不谋而合

- 来源：`https://x.com/xiaomovps/status/2138805154237346226`（X/Twitter：小墨同学 (@xiaomovps)）
- 归档《小墨同学：Pi 联创年终长文——靠工程化约束 AI，和土豆姐不谋而合》至 `sources/xiaomovps-pi-armin-engineering-constraints-ai.md`
- 配图本地化：`images/xiaomovps-pi-armin-engineering-constraints-ai/`（2 张）
- 内容摘要：小墨同学 读 Pi 联创 Armin 的年终长文《Endings and Beginnings》，发现判断与土豆姐不谋而合：后面要靠工程化约束 AI，尽可能减少提示词；真正让效率变低的是低效的构建和验证系统，瓶颈已从人变成验证速度。文中三个点：Blood 语言两个月写出 150 万行代码且真能跑、语言和文档不再主要给人看、开源社区的割裂（Rust 社区卡在两难）。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 哥飞网站被公布后社群吵翻：Aiken Helen 做了个「活的」新站雷达

- 来源：`https://x.com/aikenhk1/status/2138940093117448327`（X/Twitter：Aiken Helen｜生财·AI副业 (@aikenhk1)）
- 归档《哥飞网站被公布后社群吵翻：Aiken Helen 做了个「活的」新站雷达》至 `sources/aikenhk1-new-tool-radar-gefei-debate.md`
- 配图本地化：`images/aikenhk1-new-tool-radar-gefei-debate/`（0 张）
- 内容摘要：哥飞网站被公布后社群吵翻，Aiken Helen 认为两边都没说到点子上：上站本身不值钱，值钱的是判断哪群人正在同一时间同一方向扎堆上站。她做了 New Tool Radar：每 4 小时扫一轮全球新站、库里 105,922 个域名只增不删、119 个付费意图词根过滤、聚类评分（同一主题扎堆才高分）、站群反查（同一 Cloudflare 账号下藏了多少站）、API 与 MCP 接口开放。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-12-31] ingest: Leaf：2026 年 49 篇长文带来 810 万阅读、5.6 万收藏

- 来源：`https://x.com/leaf_sanren/status/2138617418004177325`（X/Twitter：Leaf Yeah! (@leaf_sanren)）
- 归档《Leaf：2026 年 49 篇长文带来 810 万阅读、5.6 万收藏》至 `sources/leaf-sanren-2026-49-long-posts-collection.md`
- 配图本地化：`images/leaf-sanren-2026-49-long-posts-collection/`（5 张）
- 内容摘要：Leaf Yeah! 按「AI 视频 → 榨干大模型与 Agent → Claude 防封与 DSH 平替 → 涨粉变现收美金 → 极客折腾外挂」拆成 5 大模块，把 2026 年写的 49 篇长文（810 万阅读、5.6 万收藏、2 万+ 粉）的原帖链接全部整理出来。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-12-30] ingest: 破除选题荒：从 YouTube 挖 X 爆款，0→1 完整教程（附 6 个 Agent 提示词）

- 来源：`https://x.com/leaf_sanren/status/2138248225450840141`（X/Twitter：Leaf Yeah! (@leaf_sanren)）
- 归档《破除选题荒：从 YouTube 挖 X 爆款，0→1 完整教程（附 6 个 Agent 提示词）》至 `sources/leaf-sanren-youtube-to-x-viral-topics-tutorial.md`
- 配图本地化：`images/leaf-sanren-youtube-to-x-viral-topics-tutorial/`（16 张）
- 内容摘要：Leaf Yeah! 提出 Write from YouTube：把 YouTube 上爆过的题换到 X 再爆一次。拿自己最近一个月的爆帖去对了一遍，对上 7 条、合计 298 万曝光。教程拆 6 节：对答案、YouTube 搜索/字幕/评论免费翻、短推怎么写、长文怎么写、怎么不算抄、6 个 Agent 提示词。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: Ian：170 万浏览那条去 AI 味仪表盘，作者把 Skill 开源了

- 来源：`https://x.com/ianneo_ai/status/2138917374481039637`（X/Twitter：Ian (伊恩) (@ianneo_ai)）
- 归档《Ian：170 万浏览那条去 AI 味仪表盘，作者把 Skill 开源了》至 `sources/ianneo-unslop-dashboard-skill-open-source.md`
- 配图本地化：`images/ianneo-unslop-dashboard-skill-open-source/`（0 张）
- 内容摘要：Ian 分享：前两天 170 万浏览那条去 AI 味仪表盘，作者把 Skill 开源了（yasirnoori/unslop-dashboard），附演示视频。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: Agent 记忆正在变成「操作系统内核」：从外挂插件走向 OS 级底座

- 来源：`https://x.com/thilon/status/2138871063744528476`（X/Twitter：Thilon (@thilon)）
- 归档《Agent 记忆正在变成「操作系统内核」：从外挂插件走向 OS 级底座》至 `sources/thilon-agent-memory-os-kernel.md`
- 配图本地化：`images/thilon-agent-memory-os-kernel/`（2 张）
- 内容摘要：Thilon 讲 Agent 记忆从外挂 RAG 补丁走向 OS 级底座：多 Agent 协作下外挂记忆会崩盘（状态流转断链与重复劳动、脏记忆污染与级联幻觉、并发写冲突与权限失控），这正是传统单机走向多进程操作系统时解决过的问题——需要内核级的地址空间隔离、系统调用边界、同步原语与存储分级。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: Vince：Claude Code 写的页面一眼 AI 味？5 个开源设计 Skills

- 来源：`https://x.com/vincemask/status/2138888835958444418`（X/Twitter：Vince 聊开发 (@vincemask)）
- 归档《Vince：Claude Code 写的页面一眼 AI 味？5 个开源设计 Skills》至 `sources/vincemask-5-open-source-design-skills.md`
- 配图本地化：`images/vincemask-5-open-source-design-skills/`（1 张）
- 内容摘要：Vince 推荐 5 个开源设计 Skills 治 AI 页面「渐变标题、满屏卡片、换项目同一套布局」：Taste Skill（定视觉方向）、UI/UX Pro Max（配色字体间距与组件规范）、Hallmark（官网落地页，检查 AI 设计套路/移动端/可访问性）、Impeccable（做完审查）、Emil Kowalski Skills（交互细节打磨）。建议不必一次装齐。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 30 个独立站被爬虫打穿：Pinterestbot 无头浏览器 + Cloudflare WAF 大小写坑

- 来源：`https://x.com/MarvinTangAI/status/2138801890406314085`（X/Twitter：Marvin Tang (@MarvinTangAI)）
- 归档《30 个独立站被爬虫打穿：Pinterestbot 无头浏览器 + Cloudflare WAF 大小写坑》至 `sources/marvintang-pinterestbot-crawler-cloudflare-520.md`
- 配图本地化：`images/marvintang-pinterestbot-crawler-cloudflare-520/`（1 张）
- 内容摘要：Marvin Tang 名下 30 个独立站的 Cloudflare Workers 每天 10 万次免费额度 6 小时被打爆、PHP 源站狂报 520。扒日志发现 80% 以上请求不是真人：Pinterestbot 开一堆 HeadlessChrome 抓页面，连 HTML、图片、JS、Service Worker 和统计脚本都完整跑一遍，抓 1 个网页放大成 4~10 次请求；而 GA 里 Pinterest 真实流量几乎为 0。另一个坑是 Cloudflare WAF 的 contains 区分大小写，写 Meta-ExternalAgent 拦不住全小写的 meta-externalagent/1.1。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 土豆姐的 41 条提示词（分 4 页）

- 来源：`https://x.com/dmts_hu4195/status/2138890316723994999`（X/Twitter：L (@dmts_hu4195)）
- 归档《土豆姐的 41 条提示词（分 4 页）》至 `sources/dmts-poteto-41-prompts-four-pages.md`
- 配图本地化：`images/dmts-poteto-41-prompts-four-pages/`（0 张）
- 内容摘要：L 整理了土豆姐（@poteto）共 41 条提示词、分 4 页：第 1 页对齐目标、探索更好的方案（用自己的话复述目标；提速 100 倍 / 删掉一半代码但不破坏功能 / 把修过的每个 bug 变成属性测试 / 找出所有隐含不变量并给形式化证明或反例）。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-12-31] ingest: 服务器 0 成本，我搭了个 AI 代充独立站：全流程教程

- 来源：`https://x.com/chen_toms613/status/2138665659882217776`（X/Twitter：TOMS CHEN (@chen_toms613)）
- 归档《服务器 0 成本，我搭了个 AI 代充独立站：全流程教程》至 `sources/chen-toms-ai-subscription-resale-site-tutorial.md`
- 配图本地化：`images/chen-toms-ai-subscription-resale-site-tutorial/`（1 张）
- 内容摘要：TOMS CHEN 拆解自己搭 AI 代充独立站（肥鱼小卖铺）的全流程：服务器用 Google Cloud 新人 300 美元赠金（头 90 天 0 成本）、.xyz 域名首年十几块、Cloudflare 免费版管解析与限流、Antigravity/Codex/Gemini 配 gcloud CLI、开源独角数卡或自研代码、USDT 收款（Bitget Wallet + 币安 + NodeReal/Alchemy 扫链）、人民币聚合支付 ZPay、Resend 邮件、上游 API 进货。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 细读 Lucene 底层：搜索和分布式数据库是工程里最复杂的两个领域

- 来源：`https://x.com/antiAIvo/status/2138880548412215555`（X/Twitter：纳米AI (@antiAIvo)）
- 归档《细读 Lucene 底层：搜索和分布式数据库是工程里最复杂的两个领域》至 `sources/antiaivo-lucene-es-core-difficulty.md`
- 配图本地化：`images/antiaivo-lucene-es-core-difficulty/`（0 张）
- 内容摘要：纳米AI 细读 Elasticsearch 内核 Lucene 后意识到这套东西在工程里难度非常靠前：Lucene 之于 ES，就像 InnoDB 之于 MySQL。搜索是互联网技术里皇冠级领域，剥到最底层核心思路全是倒排索引；除了搜索，另一块最难的大概是分布式数据库。文中列出 Lucene 底层四块技术：FST 词典压缩、id 差值压缩 + 跳表/位图列表求交、类 LSM-Tree 不可变段 + mmap、以及分词/BM25/HNSW 向量融合。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 老圈：2027 年一人公司最好的 15 个建站神器

- 来源：`https://x.com/laoquan_ai/status/2138855286328975403`（X/Twitter：老圈啊 (@laoquan_ai)）
- 归档《老圈：2027 年一人公司最好的 15 个建站神器》至 `sources/laoquan-2027-15-website-building-tools.md`
- 配图本地化：`images/laoquan-2027-15-website-building-tools/`（0 张）
- 内容摘要：老圈按建站 15 个环节列出 2027 年一人公司可用的开源工具：设计 Penpot、品味 Anthropic Skills、页面 Astro、样式 Tailwind、按钮 shadcn/ui、字体 Google Fonts、图标 Lucide、动画 GSAP、3D three.js、滚动 Lenis、数据库 Supabase、测试 Playwright、速度 Lighthouse、托管 Cloudflare Workers、分析 Umami。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 夏木GROW：土豆姐的 AI 软件工厂被拆解成 7 个 GitHub 项目

- 来源：`https://x.com/Tanghulu188/status/2138817498157908025`（X/Twitter：夏木GROW (@Tanghulu188)）
- 归档《夏木GROW：土豆姐的 AI 软件工厂被拆解成 7 个 GitHub 项目》至 `sources/tanghulu188-poteto-ai-software-factory-7-github-projects.md`
- 配图本地化：`images/tanghulu188-poteto-ai-software-factory-7-github-projects/`（6 张）
- 内容摘要：夏木GROW 拆解土豆姐（@poteto）的 AI 软件工厂：7 个 GitHub 项目覆盖从派活到验收的整个过程——Noodle（AI 项目经理）、pstack（AI 员工技能包）、How（新员工入职培训）、Verification（质检员）、Playwright（测试员）、Bombadil（专门找茬）、Brainmaxxing（长期记忆）。最让人震惊的是她给 AI 员工安排了一个不写一行代码的 AI 主管，晚上睡觉整个团队继续上夜班；AI 说修好了不算数，必须跑起来模拟真人操作录屏证明。附 6 张长图拆解整套工作流。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 得否：Anthropic 官方《提示词最佳实践》里真正好使的 4 招

- 来源：`https://x.com/wangdefou/status/2138893485860380797`（X/Twitter：得否 (@wangdefou)）
- 归档《得否：Anthropic 官方《提示词最佳实践》里真正好使的 4 招》至 `sources/wangdefou-anthropic-prompting-best-practices-4-moves.md`
- 配图本地化：`images/wangdefou-anthropic-prompting-best-practices-4-moves/`（1 张）
- 内容摘要：得否 通读 Anthropic 官方《提示词最佳实践》：2027 年第一天 Anthropic 收掉旧版独立提示词库，统一指路到这份文档。真正好使的四招：当成派活给新同事（先问完全不懂背景的人能不能一次做对）、给信息分好抽屉（用尖括号标签把背景和指令隔开）、少讲空话直接给 2-3 个样板、难活先让它打草稿。附一段可直接复制给 AI 的需求改写提示词。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-11-01] ingest: 万字长文｜Cloudflare 从 0 到 1：域名、邮箱、存储、AI 一站式全攻略

- 来源：`https://x.com/AdrianPunk115/status/2116848372854267963`（X/Twitter：Adrian Punk (@AdrianPunk115)）
- 归档《万字长文｜Cloudflare 从 0 到 1：域名、邮箱、存储、AI 一站式全攻略》至 `sources/adrianpunk-cloudflare-0-to-1-full-guide.md`
- 配图本地化：`images/adrianpunk-cloudflare-0-to-1-full-guide/`（25 张）
- 内容摘要：Adrian Punk 万字长文拆解 Cloudflare 从 0 到 1：从 DNS 记录开始，讲域名邮箱与发验证码、Workers 处理表单发邮件、存图片放资料、加速与更新可见、减少攻击与垃圾留言、定时整理数据、加资料问答或内容摘要、查看访问与查错、后台权限控制，最后按当前需求选一个开始。全文不要求会写代码，需要写代码的功能教你怎么交给 Codex/Claude Code。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-12-30] ingest: 知识猫：给一人爆款工作台装上全自动爆款雷达（10 大平台 + 零主号风控）

- 来源：`https://x.com/GeekCatX/status/2138224586307379673`（X/Twitter：知识猫 (@GeekCatX)）
- 归档《知识猫：给一人爆款工作台装上全自动爆款雷达（10 大平台 + 零主号风控）》至 `sources/geekcatx-viral-radar-studio-10-platforms.md`
- 配图本地化：`images/geekcatx-viral-radar-studio-10-platforms/`（15 张）
- 内容摘要：知识猫 手把手搭一套零主号风控的全自动跨平台爆款扫描雷达：Antigravity + Glasser 服务端数据层 + FxTwitter 免费复查 + 开源 popost，串进本地零依赖工作台 viral-radar-studio（MIT 开源）。不登个人社媒账号、不读本地 Cookie、按平台半衰期定时巡检；一次实跑扫完 10 大平台抓回 219 条真实数据，自动清掉 125 条老帖水帖、留下 94 条近期起量黑马。附分平台控窗策略、端到端实战案例、2.1 版算法监控升级与可直接复制的 Prompt。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-12-31] ingest: h100envy：2027 年 AI 编程 Agent 完全指南（免费）

- 来源：`https://x.com/h100envy/status/2138658990393307568`（X/Twitter：h100envy (@h100envy)）
- 归档《h100envy：2027 年 AI 编程 Agent 完全指南（免费）》至 `sources/h100envy-2027-ai-coding-agents-complete-guide.md`
- 配图本地化：`images/h100envy-2027-ai-coding-agents-complete-guide/`（1 张）
- 内容摘要：h100envy 分享 2027 年 AI 编程 Agent 完全指南（免费），指向 aileak.zip/coding，附一张配图。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: yvente：目前最强的理科学习插件 dsh-Grind

- 来源：`https://x.com/yi_wen60081/status/2138856281867980995`（X/Twitter：yvente (@yi_wen60081)）
- 归档《yvente：目前最强的理科学习插件 dsh-Grind》至 `sources/yiwen-dsh-grind-science-learning-plugin.md`
- 配图本地化：`images/yiwen-dsh-grind-science-learning-plugin/`（0 张）
- 内容摘要：yvente 强推目前最强的理科学习插件 dsh-Grind（github.com/SenmuuuuW/dsh-Grind），认为这也许是教育发展的方向——不是最终形态，但开了一个好头。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 选 Agent 框架别只看热度：长任务、权限隔离与可替换性才是生产底线

- 来源：`https://x.com/thilon/status/2138966746635911199`（X/Twitter：Thilon (@thilon)）
- 归档《选 Agent 框架别只看热度：长任务、权限隔离与可替换性才是生产底线》至 `sources/thilon-agent-framework-production-three-lines.md`
- 配图本地化：`images/thilon-agent-framework-production-three-lines/`（2 张）
- 内容摘要：Thilon 复盘多 Agent 协作系统的落地经验：Star 数和概念热度不代表稳定性，长任务状态托管、权限隔离与核心组件可替换性才是能不能上生产的分水岭。核心原则是能用代码写死的不交给模型猜——模型只负责拿主意，执行与状态由系统兜底。文中给出确定性流程 vs Agent 自主节点的分工对照表，以及长任务、权限、可替换三条硬底线。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-12-31] ingest: 珂米：照着对标网站做个 60% 版本，再去社媒挖用户抱怨补差异化

- 来源：`https://x.com/kkkemiweb/status/2138613792359518465`（X/Twitter：珂米 (@kkkemiweb)）
- 归档《珂米：照着对标网站做个 60% 版本，再去社媒挖用户抱怨补差异化》至 `sources/kkkemiweb-reverse-reference-site-demand-gap.md`
- 配图本地化：`images/kkkemiweb-reverse-reference-site-demand-gap/`（0 张）
- 内容摘要：珂米 分享找到一个需求的四步打法：参考对标网站做核心版本（约 60% 功能）→ 去社媒挖用户抱怨把解决方案做进自己网站 → 解决同一个核心问题但做出差异化、把交付做得更好 → 换一个自己能做的获客方式。工具上先用 GPT 拆解对标网站给数据与可行性判断，再让 Gemini 定稿。附第二条：跟 Gemini 讨论七八个问题后就要新开窗口，后面说啥都别信。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 生产级 AI Agent 架构拆解：同一个模型，工程实现能拉开 3.6 倍延迟与 68% Token 差距

- 来源：`https://x.com/zcswl7961/status/2138882173801320452`（X/Twitter：老Z · 后端与AI工程 (@zcswl7961)）
- 归档《生产级 AI Agent 架构拆解：同一个模型，工程实现能拉开 3.6 倍延迟与 68% Token 差距》至 `sources/zcswl7961-production-ai-agent-5-layers.md`
- 配图本地化：`images/zcswl7961-production-ai-agent-5-layers/`（3 张）
- 内容摘要：老Z 拆解生产级 AI Agent 架构：引 Soheib Kiani 的对照实验——同任务同模型，仅换外围规划方式，延迟从 5.0s 降到 1.4s、Token 从 28,500 降到 9,100（延迟 -72%、账单 -68%）。模型是无状态的，真正决定稳不稳、贵不贵的是外层 Harness 扛的 5 件事：Control Loop、Planning、Execution、Reflection、Memory。附一条排障铁律：症状和病因永远错位，别在报错那一层盲改 Prompt。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 有了 AI 之后，我把学习的顺序颠倒了：先创造，再学习，再创造

- 来源：`https://x.com/Tom75921632/status/2138838699559588011`（X/Twitter：Tom Wu (@Tom75921632)）
- 归档《有了 AI 之后，我把学习的顺序颠倒了：先创造，再学习，再创造》至 `sources/tomwu-create-first-then-learn-learning-order-reversed.md`
- 配图本地化：`images/tomwu-create-first-then-learn-learning-order-reversed/`（3 张）
- 内容摘要：Tom Wu 讲有 AI 之后颠倒的学习顺序：以前觉得把东西做出来就证明学会了，现在发现作品里用到的知识可能远超自己实际掌握的知识。于是先用大白话跟 AI 聊想法做出第一版，边用边改，直到某个地方来回改几次还是不满意、又想不出下一句该怎么说——这时才知道自己该学什么。第二步是看 AI 替自己做了哪些决定。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 别人卖 2999 的 Claude 做美女号教程，直接开源了

- 来源：`https://x.com/YY20070110/status/2138967766208266373`（X/Twitter：22-cxy (@YY20070110)）
- 归档《别人卖 2999 的 Claude 做美女号教程，直接开源了》至 `sources/yy20070110-claude-beauty-account-tutorial-open-sourced.md`
- 配图本地化：`images/yy20070110-claude-beauty-account-tutorial-open-sourced/`（1 张）
- 内容摘要：22-cxy 分享：别人卖 2999 的 Claude 做美女号教程被直接开源，一比一复刻，需过两道门领取（链接见原帖）。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 陈小宇：开源项目 Floorplan 3D，浏览器里画户型直接看 3D 效果

- 来源：`https://x.com/yuyuchen22/status/2138715563807420658`（X/Twitter：陈小宇 (@yuyuchen22)）
- 归档《陈小宇：开源项目 Floorplan 3D，浏览器里画户型直接看 3D 效果》至 `sources/chenxiaoyu-floorplan-3d-open-source.md`
- 配图本地化：`images/chenxiaoyu-floorplan-3d-open-source/`（1 张）
- 内容摘要：陈小宇 推荐开源项目 Floorplan 3D：在浏览器里直接描出户型，再切到 3D 模式看效果，房间布局、家具摆放、空间规划全凭自己折腾。最适合正打算装修、想改造出租屋的人——现实里家具不敢随便下手，先在虚拟房子里可劲儿挪。不用安装，网页一开就能玩。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 向阳乔木：做的自用工具全开源了——Capwise 录屏、Rockshot 截图、Subcast 听播客、Sip 阅读

- 来源：`https://x.com/vista8/status/2139008185176617448`（X/Twitter：向阳乔木 (@vista8)）
- 归档《向阳乔木：做的自用工具全开源了——Capwise 录屏、Rockshot 截图、Subcast 听播客、Sip 阅读》至 `sources/vista8-capwise-open-source-screen-recorder.md`
- 配图本地化：`images/vista8-capwise-open-source-screen-recorder/`（2 张）
- 内容摘要：向阳乔木 说自用工具都开源了：Capwise 录屏、Rockshot 截图、Subcast 听播客、Sip 阅读+播客；并引用小金鱼-箱子对 Capwise 的推荐——Screen Studio 的开源平替「灵录」，自带不露脸虚拟形象出镜、录屏 + AI 后期一站打包（双语字幕、按文字删口水词、提词器、AI 配音、多平台封面、CLI 批量导出），底层 Rust + GPUI。作者还透露下一步用 Blood 编程语言做语音输入法 Voco。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 浅水虾：新站上线前只读自检 Skill website-launch-check（MIT 开源）

- 来源：`https://x.com/qianshuixia2026/status/2138874757139583022`（X/Twitter：浅水虾 (@qianshuixia2026)）
- 归档《浅水虾：新站上线前只读自检 Skill website-launch-check（MIT 开源）》至 `sources/qianshuixia-website-launch-check-skill.md`
- 配图本地化：`images/qianshuixia-website-launch-check-skill/`（0 张）
- 内容摘要：浅水虾 做了个新站上线前只读自检 Skill website-launch-check（MIT 开源）：装进 Claude Code 或 Codex 后自动查 10 项基础坑——HTTPS、唯一主域跳转、真 404、遗留 noindex、Canonical、robots.txt 与 AI 搜索爬虫、Sitemap、无 JS 正文、标题与分享预览。规则写明纯只读 GET、最多 40 次请求、抽 5 页，超时或遇拦截页标 UNKNOWN 不瞎猜，并单独列出 GPTBot/ClaudeBot/Google-Extended 规则。已在 Claude Code 和 Codex 实测跑通；全通过只说明基础技术无障碍，不保证收录或被 AI 引用。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-12-31] ingest: 老司基：OpenNana 提示词图库，已攒到 19888 条

- 来源：`https://x.com/Kira199601/status/2138655921748210023`（X/Twitter：老司基 (@Kira199601)）
- 归档《老司基：OpenNana 提示词图库，已攒到 19888 条》至 `sources/kira-opennana-prompt-gallery.md`
- 配图本地化：`images/kira-opennana-prompt-gallery/`（1 张）
- 内容摘要：老司基 推荐 OpenNana 提示词图库（opennana.com/awesome-prompt-gallery），里头提示词已攒到 19888 条。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 用 AI 写代码发现 Bug 后，别只让它修——多追问一句「为什么是我发现的」

- 来源：`https://x.com/AI_DVD6/status/2138812023861297432`（X/Twitter：大卫｜AI抄作业 (@AI_DVD6)）
- 归档《用 AI 写代码发现 Bug 后，别只让它修——多追问一句「为什么是我发现的」》至 `sources/david-why-didnt-your-tests-catch-this-bug.md`
- 配图本地化：`images/david-why-didnt-your-tests-catch-this-bug/`（0 张）
- 内容摘要：大卫 转述 Addy Osmani 的 AI 编程习惯：每次发现 AI 写的代码有 Bug，修完之后多追问一句「为什么这个 Bug 是我发现的，而你自己的测试没发现？」——这个问题可能比修复本身更有价值。然后让它把踩过的坑变成永久生效的检查规则：漏掉的边界条件补进自动化测试、反复出现的低级错误写进代码检查规则、容易遗漏的验证环节写进 Agent 的 Skills。附一段可直接丢给 AI 的提示词。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-12-30] ingest: It's time to fix your agent's verification loop

- 来源：`https://x.com/BHolmesDev/status/2138010573598032078`（X/Twitter：Ben Holmes (@BHolmesDev)）
- 归档《It's time to fix your agent's verification loop》至 `sources/bholmesdev-fix-your-agents-verification-loop.md`
- 配图本地化：`images/bholmesdev-fix-your-agents-verification-loop/`（9 张）
- 内容摘要：Ben Holmes 认为验证是代码评审瓶颈的最大来源：团队把编码自动化了，但看到 Agent 给出的信息时不敢点 merge，根源是不信任测试套件。文章给出三条改进方向——Lean（按值得验证的行为裁剪测试套件，删掉与实现强耦合的测试）、Fast（把 Jest 迁 Vitest、开启 eslint --cache、把规则交给 Oxlint/Biome，让 Agent 每轮都能低成本验证）、Robust（补 QA Agent、属性测试 fast-check/Go fuzzing、TLA+ 模型检查，以及关注 Bend、Rattle 这类语言前沿）。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2027-01-01] ingest: 给编程 AI 的记忆加一道「筛选闸门」：开源工具 memorch

- 来源：`https://x.com/ArthurLiu0725/status/2138728935147835539`（X/Twitter：Arthur. (@ArthurLiu0725)）
- 归档《给编程 AI 的记忆加一道「筛选闸门」：开源工具 memorch》至 `sources/arthur-memorch-ai-memory-gate.md`
- 配图本地化：`images/arthur-memorch-ai-memory-gate/`（1 张）
- 内容摘要：Arthur 介绍开源工具 memorch（开发者 @sermakarevich 按 DeepMind 与萨尔兰大学 2026 年 12 月论文 arXiv:2612.45291 实现）：把 Markdown 记忆放在 ~/.memorch/memories/*.md，每轮对话先由轻量裁判模型把候选记忆分成 Active/Shadow/Unused 三类，回复后再检查草稿有没有漏掉关键偏好或误泄后台限制，默认 fail-open。限制：需要 Python 3.13+ 和 uv，每轮多跑一次裁判模型；作者坦诚事后审计只能打回重答、抹不掉已打印内容。v0.1.0，UNLICENSE。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-12-31] ingest: Remy Gaskell 对谈实录：搭建个人 AI 操作系统完整实战课

- 来源：`https://x.com/dotey/status/2138570246747234407`（X/Twitter：宝玉 (@dotey)）
- 归档《Remy Gaskell 对谈实录：搭建个人 AI 操作系统完整实战课》至 `sources/dotey-remy-gaskell-personal-ai-os-course.md`
- 配图本地化：`images/dotey-remy-gaskell-personal-ai-os-course/`（42 张）
- 内容摘要：宝玉 整理 Open Residency 播客 2 小时 24 分长视频《AI Agents: The Most Valuable Skill You Can Learn in 2027》的精编文稿：Remy Gaskell 从零拆解非技术背景创业者如何走出聊天框搭建个人 AI 操作系统——用本地 Markdown 文件（CLAUDE.md、context/、@memory.md）拿回被平台锁在黑箱里的业务记忆，用「控股公司 + 子公司」两层目录调度全盘，拆解 MCP 协议与起步六大工具栈，现场演示把竞品广告分析等流程封存为按需加载的技能资产，并算了包月 300 美元背后约 6000 美元真实算力补贴的行业账本。七大章节 + 原视频时间戳。 属观点/方法帖，未做 /wiki-ingest 提炼。

## [2026-10-17] ingest: Ryan 让 Muse 全权自动运营微信贴图号——手把手实操教程

- 来源：`https://x.com/7998l201/status/2111258888146468968`（X/Twitter：Ryan）
- 归档《让Muse全权自动运营微信贴图号：手把手实操教程》至 `sources/7998l201-muse-wechat-sticker-account-tutorial.md`
- 配图本地化：`images/7998l201-muse-wechat-sticker-account-tutorial/`（9 张）；删除作者本机 127.0.0.1:3007 目录预览链接（脱敏为纯文本）；恢复 8 处引用块 `>` 前缀；修复盘古之白误伤的 51 处小节编号
- 内容摘要：面向零基础小白的微信贴图号自动运营教程。贴图号=同公众号用订阅号后台「贴图」创作方式，每条=至少 4 张 3:4 竖屏图（1536×2048）+1 段 ≤250 字中文文案，适合 AI 热点快讯/轻量解读。核心分工：Muse 每小时（北京 07:00–21:00 共 15 条）从 GitHub 开源 AI 信息源选最热 1 条→精选润色重写 ≤250 字文案→按文案调性选风格（漂亮唯美梦幻优先/幽默俏皮搞笑，不混搭）生成 4 张竖屏图→经固定 SOCKS5 代理本地转发 127.0.0.1:1080 存进贴图草稿（后端：表单编码 + type=77 + share_page_type0=8 + 图片先经素材库上传 scene=1，返回 ret 0 + appMsgId 为成功）；你只在手机端公众号助手预览后手动点发表，绝不自动发表、绝不代扫验证二维码。避坑：测试草稿绝不动、重复草稿由你核对、代理凭据只写占位符、存完必核查草稿箱（总数+1、item_show_type 8 由 0 变 1）。含一键指令模板、完整示例（2026-10-16 21:00 首条贴图 appMsgId 100000950）、11 类故障排查、每日手机端清单。属教程方法帖，未做 /wiki-ingest 提炼。

## [2026-12-30] ingest: 饭团 裸辞出海半年，从千刀到万刀的心路历程（2026 年度总结）

- 来源：`https://x.com/fantuantalk/status/2138133749552513440`（X/Twitter：饭团）
- 归档《饭团：裸辞出海半年，从千刀到万刀的心路历程》至 `sources/fantuantalk-naked-resignation-overseas-10k-monthly.md`
- 配图本地化：`images/fantuantalk-naked-resignation-overseas-10k-monthly/`（4 张）；删除哥飞社群 82 折推广链接与彭涛社群引流段
- 内容摘要：2026 春节命理老师说上半年会发生重大事件随后进入新时代，结果上半年裸辞从上海到成都开始做出海，年底 Stripe 月入万刀。为什么出来单干：①AI 生产力冲击（3 月 OpenClaw 龙虾震惊所有人，以前 AI 遇问题找它讨论但代码自己一行行改，现在把需求说清楚它自己读代码写代码跑测试报错接着改，越来越像程序员甚至比我还厉害；程序员靠经验吃饭越老越吃香，现在再写 6 年代码也比不上 AI 一次大升级）②看见极好的生意（实习起近 6 年一边上班一边找天花板高壁垒高周期长的项目，从公众号爆文/小红书虚拟资料/抖音书单号/闲鱼无货源到知识付费都是小打小闹，今年在涛哥和出海大佬身上看见跨境出海：国内竞争大红利少，出海面对全世界用户，一个产品反复卖赚美金，做成就是长期稳定现金流）。半年总结：3 月提离职 5 月买丐版 Mac mini 跟涛哥出海，7 月首次月入千刀，9 月加哥飞社群精细化做 SEO/GEO，12 月首次月入万刀换 Mac Studio。①先给自己缓冲期（给自己 1 年用半年跑通 0-1，没赚钱的日子猛猛做事；有正反馈焦虑点变了，从焦虑今天没赚钱到焦虑下个月还能不能赚到）②先上线再精美（产品刚上线花很多时间优化按钮大小颜色，一看收益两毛五，陷入程序员思维；线下大佬说做一个站最多半天，UI 随便搞再丑没关系，先做再优化）③获客渠道握在自己手里（一开始到处社媒发帖推广帖子被删账号被封；9 月接 Clarity 看客户操作录像，一篇篇写文章回答客户真正会问的问题；养了外链助手每天定时提交目录站；文章被 Google 和 AI 收录，问 ChatGPT 相关它会引用我网站文章）④从 0 到 1 靠需求从 1 到 10 靠信任（出海第一步需求定生死；养需求猎手去 Reddit/X 找有人愿意掏钱解决的需求；产品被抄，抄得走页面抄不走一篇篇写的文章和信任的客户；开头放收益图因为互联网最缺信任）⑤参加线下活动（经费有限就在成都每月组织一场出海线下活动，涛哥帮忙一起办五场）。写过的出海教程（开通水星银行地址证明 EIN 回执最容易被打回/注册 Stripe 网站写清楚卖什么怎么退/注册 PayPal 国家选错不能改/去香港办银行卡/美元怎么回国 6 条路/Cloudflare 创业赠金/美国公司续费 614 美元谈下 205 美元）。最后：0-1 跟彭涛哥（@sitinme）学，1-10 精细化运营跟哥飞（@gefei55）学。属年度总结，未做 /wiki-ingest 提炼。

## [2026-12-29] ingest: 刘老板（赛博版）土豆姐 2027 年你只需要这 3 个 Skill——深度解读（原则/目标/实证研究）

- 来源：`https://x.com/boss_leo_liu/status/2137754209105949060`（X/Twitter：刘老板（赛博版））
- 归档《刘老板（赛博版）：土豆姐 2027 年你只需要这 3 个 Skill》至 `sources/boss-leo-liu-lauren-tan-2027-3-skills-deep-dive.md`
- 配图本地化：`images/boss-leo-liu-lauren-tan-2027-3-skills-deep-dive/`（20 张）；3 个短链还原（土豆姐原帖长文/frankchu91/DannyMac180）；删除「按赞关注下期见」引流段
- 内容摘要：土豆姐 Lauren Tan 刚发帖不到一天浏览冲 60 多万：自己最近做新项目一直在用 3 个技能，判断 2027 年大概只需要这 3 个——而她之前开源过 pstack 有 60 个技能。核心：AI 越来越强怎么干活它越来越懂，但你看重什么/想要什么/什么样才算好只有你自己知道。第一个「设计原则」：用来做决定的经得起时间的原则；光写「我们要重视质量」没用，要写成「当 A 和 B 冲突的时候选 A 因为什么」（例：照片备份软件上传速度和照片安全冲突时选安全）。第二个「项目目标」：项目整体和每个部分怎么衡量算不算成功；要写四件事（看哪个数字/现在多少/想做到多少/什么东西不能变差，如封面点击率 6.5%→8% 但观看时长不能下降，否则 AI 可能写标题党）。第三个「实证研究」：就是验收但提前了——新想法刚提出来先验一遍通过再动手，用原则和目标来验，最重要是看真实结果不能 AI 说好就好。Elberte Plínio 测试：8 个问题交 6 个 AI（3 看过原则目标 3 没看过），7 个答案一样，只有 1 个（拿不准代码先放行还是先拦截）看过全选放行没看过没人选放行——AI 本来就会的不用写，只有你自己才知道的一定要写。土豆姐提醒一开始要亲自参与把原则目标一条条完善；现在和另外 4 人在 Grok Build 一起干活，很多检查提前到代码合并前自动查，还故意往代码里放错看测试能不能揪出来；每次改技能都做 A/B 盲测，没带来改善的规则就删掉。开源实现：想要一整套选 Frank Chu（elemental-agent-skills），只想要验收选 Dan McAteer（empirical-research）。不写代码也能用三句话：当 A 和 B 冲突选 A 因为什么/我要提高什么同时什么不能变差/先别动手对照我的原则和目标告诉我这个想法能不能通过为什么。最后：能让程序按固定规则检查的就交给程序，技能里只留经得起时间考验的判断。属方法帖，未做 /wiki-ingest 提炼。

## [2026-02-04] ingest: 沈宥 你的专属 AI 运维官——用 Skill 自动化日志分析与故障排查（LogSherlock）

- 来源：`https://cloud.tencent.com/developer/article/2627610`（腾讯云开发者社区，去 cps_key 推广参数）
- 归档《你的专属 AI 运维官：用 Skill 自动化日志分析与故障排查》至 `sources/shenyou-log-sherlock-ai-ops-skill.md`
- 无配图；删除页面导航/腾讯云推广/代金券/采购季/版权等页面元素
- 内容摘要：构建 `LogSherlock` Skill，读取应用日志（stdout/文件/ELK），自动聚类异常、定位根因、关联指标，生成人类可读故障报告和修复建议。四层次：智能日志摄取与预处理（多源适配：本地文件/远程 ELK/Loki/流式 kubectl logs -f；上下文感知聚焦告警前后 10-15 分钟）、异常检测与模式聚类（语义识别 Connection refused/Timeout/NullPointer 等不同错误；聚合成问题簇）、根因分析与因果推理（时序关联/依赖分析结合 package.json/指标联动 Prometheus）、生成可执行修复建议（摘要/具体步骤/预防措施）。零侵入集成：Cursor 安装 Skill（curl SKILL.md）+ 配置 config.yaml（log_sources type:file/script + prometheus queries）+ /run log-sherlock 命令。实战案例：order-processing-service HTTP 500 错误率 18.7%，3 个问题簇，根因是数据库连接池耗尽（HikariCP maxPoolSize=20 满），故障传播链（连接超时→createOrder 提前退出→customer 未赋值→getName() 抛 NPE→500），从告警到修复方案 3-5 分钟。工具链联动：Prometheus→Alertmanager webhook 自动调用 LogSherlock→推送钉钉/飞书/Slack 值班群，SRE 从告警接收者变决策执行者（需 CLI 支持/JSON 结构化输出/最小权限）。安全隐私：数据不出域（本地/私有云 Cursor/Antigravity 实例，原始日志不上传公有云 LLM）、本地模型（Ollama/vLLM 部署 Qwen-Max/Llama-3-70B）、PII 脱敏脚本。结语：AI 赋能 SRE 而非替代，未来 SRE 是指挥 AI 军团的将军。附录灵感源 langchain LogAnalyzer + OpenObserve，安全参考 NIST SP 800-207。属方法帖，未做 /wiki-ingest 提炼。

## [2026-12-29] ingest: AYi 0 成本全网自媒体爆款雷达 Skill 开源（OmniViral Radar，YouTube/TikTok/Reddit/X/小红书/抖音）

- 来源：`https://x.com/AYi_AInotes/status/2137728486328713219`（X/Twitter：AYi）
- 归档《AYi：0 成本全网自媒体爆款雷达 Skill 开源》至 `sources/ayi-ainotes-omniviral-radar-skill.md`
- 配图本地化：`images/ayi-ainotes-omniviral-radar-skill/`（1 张）；1 个视频保留为外部 mp4 链接；6 个短链还原（monid.ai 试用入口去 fpr 推广参数）；删除「全放一楼评论区老规矩自取」引流段
- 内容摘要：OmniViral Radar Skill 开源，0 成本全网自媒体爆款雷达。覆盖 YouTube/TikTok/Reddit/X/小红书/抖音，实测连跑 10 次跨平台接口实扣 $0.0000。不用写爬虫/不折腾 Cookie 封号/不花几百上千包月买监控软件，跟 Claude Code 或 Codex 说句话就能免费扒穿 YouTube/TikTok 逐字稿和 Reddit 痛点，直出 X/小红书/抖音三端改写看板。实测：8.4 秒拉回 65 万播放 3 小时 18 分 YouTube 全英文大课完整逐字稿；扒出 TikTok 223.5 万播放爆款带时间轴前 8 秒原声开头；Reddit 抓回老哥扒 8 周日志吐槽热帖（97.6% Token 耗在重复重读旧聊天，真正写代码只占 0.36%）；不到一分钟浏览器弹出排好版本地 HTML 看板。底层接 Monid 刚开放的 Free Social API（Reddit/TikTok/YouTube 搜索、评论和视频语音转写全 $0.00 一次，没有月租）。防扣费规矩焊进 Skill：代码级 $0 白名单硬锁（默认只放行 17 个免费接口碰付费接口直接物理拦截）、三种模式一句切换（拆百万播前 3 秒钩子/吞英文长课加 Reddit 交叉打假/挖评论区真实买单痛点）、同一个 Key 按次破国内爬虫关（抓抖音低粉爆款榜/小红书高赞笔记/X 搜索，5200 多个按次接口几厘钱，必须先报价确认才放行）。免费档每天限 200 次每小时 50 次，只包 Reddit/TikTok/YouTube 公开内容。安装：npx skills add ayi-ai/omniviral-radar。属工具帖，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: 夏木GROW 老外把自己一人公司的 20 个 AI 员工全分享出来了（含岗位职责/工作流程/完整提示词）

- 来源：`https://x.com/Tanghulu188/status/2137358621776437648`（X/Twitter：夏木GROW）
- 归档《夏木GROW：老外把自己一人公司的 20 个 AI 员工全分享出来了》至 `sources/tanghulu188-alex-prompter-20-ai-agents.md`
- 配图本地化：`images/tanghulu188-alex-prompter-20-ai-agents/`（20 张）；引用原帖（Alex Prompter）以 blockquote + 溯源保留
- 内容摘要：Alex Prompter 一人公司 20 个 AI 员工连同岗位职责、工作流程、完整提示词全分享出来。作者挑了几个有意思的：第 4 流程自动化专家（屏幕录制交给 AI 拆解每一步操作，找出可完全交给 AI 自动完成的工作）、第 6 商业需求分析师（让 AI 读大量用户评论/投诉/反馈，找出用户反复抱怨却迟迟没被解决的问题）、第 7 客户开发专员（每周找 10 家近期有理由购买你产品或服务的公司，找到联系人，连第一封开发信都写好）、第 10 反对你的合伙人（每有创业想法准备投入时间和金钱前，让它想尽办法证明想法为什么会失败，设计成本最低验证方案）、第 15 专门训练 AI 的 AI（定期翻阅你和 AI 的聊天记录，找出反复纠正/否定/要求重新生成的内容，总结成新工作规则，再拿之前的任务重新测试看有没有改善）。作者建议普通人没必要把 20 个 Agent 全搭建一遍，直接把原帖链接和图片丢给 ChatGPT 附提示词（深度分析职业/能力/工作习惯/兴趣爱好/副业，让 AI 团队负责人做 5 件事：过去一年哪些工作可交给 Agent/挑价值最大 5 个排序/重新设计职责频率工具提示词/补充作者没提到的/哪些工作和副业可流程自动化，最后选最值得优先搭建的直接帮我搭建测试，需信息逐个询问、涉及付费对外发送修改重要数据先征得同意，不要高估执行力）。2027 年目标：组建一支属于自己的 AI 团队。属方法帖，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: 珂米 刘小排「如何提高产品成功率」笔记（需求倒做 + 顺势而为，草根看天气不看气候）

- 来源：`https://x.com/kkkemiweb/status/2137497078813315436`（X/Twitter：珂米）
- 归档《珂米：刘小排「如何提高产品成功率」笔记》至 `sources/kkkemiweb-liuxiaopai-product-success-rate.md`
- 无配图
- 内容摘要：刘小排产品成功率在 20%-30%，产品成功定义：一个月 2000 刀。首先要解决数量问题（多做一些站，参考良辰美孵化器形式做成后分润）；提高单品成功率（受启发杜国楹产品成功率 100%，核心 2 条：需求倒做 + 顺势而为）。需求倒做：先找到需求再设计产品方案再想推广渠道再找供应链；好产品就是一个具体问题的解决方案。做产品必要条件：有没有需求（什么人在什么场景下愿意花多少钱解决什么问题）+ 有没有我的机会（他们现在怎么解决还有哪里没解决好）+ 为什么是我（我能把哪点做得更好他们凭什么选我）+ 我能不能拿到这些用户（他们在哪里我通过什么渠道找到他们我能不能打得过获客成本是多少）+ 这门生意值不值得做（这样的人有多少需求多频繁能做多大能赚多少能赚多久）。顺势而为：卡在优势区去打别人弱势；策略发挥做产品优势/尽可能让产品形成用户自传播/没自传播能力就做下一个。趋势：买量（投放）利润急剧变薄（跨境电商团队进场）、产品供给急剧增加（可以卖铲子）、大模型越来越强（做能让大模型变强时带着产品变强的产品）、产品更倾向交付结果而非过程。更看好垂直细分领域；很多创业者花大量时间讨论宏观趋势却忽略眼前真正需要解决的问题。气候 vs 天气：你明天上不上班是全球变暖决定的吗？是明天你所在地区是否刮 10 级大风决定的。草根创业者关注明天的天气问题，怎么把钱装到你兜里把手弄脏。属方法帖，未做 /wiki-ingest 提炼。

## [2026-12-29] ingest: 纳米AI《Agent 背后的 Linux 底层知识》05——协程（Coroutine，await 让线程让出去接你的插话）

- 来源：`https://x.com/antiAIvo/status/2137724155210649877`（X/Twitter：纳米AI）
- 归档《纳米AI：《Agent 背后的 Linux 底层知识》05——协程》至 `sources/antiaivo-linux-coroutine-await-epoll.md`
- 配图本地化：`images/antiaivo-linux-coroutine-await-epoll/`（1 张）
- 内容摘要：用 Agent 时常遇「模型正在思考还没吐字，你想插一句话改需求」，要同时盯等模型返回（网络干等好几秒）+ 听键盘输入。同步写法发完请求线程卡死。解法是协程：Claude Code/Deepseek Harness 都是 TypeScript，最常见方式就是 await，写在耗时操作前面，结果没回来先把当前任务暂停、把线程让出去接插话，数据到了再切回来。生活比喻厨房做饭：进程是厨房、线程是厨师，单线程只有一个厨师，水坐上火后不傻站等水开转身去切菜。同一线程同一时间只跑一个协程，切换在线程内部完成开销极小；水开鸣笛把厨师叫回来对应 Linux 底层就是 epoll，后面单独拆一篇。属科普帖，未做 /wiki-ingest 提炼。

## [2026-12-29] ingest: 写增长的子木 GEO 开源 Prompt Research——让 Agent 一条命令就能用（Skill 里带 MCP 兜底）

- 来源：`https://x.com/CoderJeffLee/status/2137595626766627065`（X/Twitter：写增长的子木）
- 归档《写增长的子木：GEO 开源 Prompt Research》至 `sources/coderjefflee-geo-prompt-research-skill.md`
- 配图本地化：`images/coderjefflee-geo-prompt-research-skill/`（8 张）
- 内容摘要：GEO Prompt Research 开源（v0.5.5）。V0.1 要双击 .command 手动填 API Key 自己都嫌麻烦，现改一条命令在 Codex 等 Agent 输入（npx skills add github.com/JeffLi1993/aeo-prompt-research --skill prompt-research）。本地两工程：prompt-research-web（在线版）与 prompt-research-core（开源研究引擎：读网页/提取主词/扩词/去重/判断搜索意图/按 Topic 聚类，Skill+MCP+CLI 一起放出）。用 Bug 举例：自己站跑只剩 20 条，查接口记录发现 Google 自动补全给 15 条一条没进报告——为找长尾词写了个「不够 6 个单词就扔掉」限制，v0.5.5 改成先合并去重 100 条以内先不按长度筛。取数据 API 单独抽成 Provider（默认接 Sandbase，以后接自己的数据源按接口写适配器，去重/分类/聚类不用改）。装 Skill 不必装 MCP：已配 MCP 就通过它发起任务，没配 Skill 自带能本地跑的脚本直接调同一模块。同一份报告还能干嘛：站内内容（AI Slides 已支持上传 PDF 就补入口）、外链建设（找 NotebookLM alternatives 作者写对比）、PR/内容营销渠道。选开源求长青，碰到某类问题没采到/分错意图，把词丢 GitHub 或直接改代码提 PR。属工具帖，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: cxuan 通了个宵，终于把 Agent Sandbox 玩明白了（Akamai 双层隔离沙箱 + Wasm 短步骤）

- 来源：`https://x.com/criscxuan/status/2137484358797959175`（X/Twitter：cxuan）
- 归档《cxuan：通了个宵，终于把 Agent Sandbox 玩明白了》至 `sources/criscxuan-agent-sandbox-akamai-wasm-isolation.md`
- 配图本地化：`images/criscxuan-agent-sandbox-akamai-wasm-isolation/`（8 张）；4 处引用 blockquote 以 `>` 重加
- 内容摘要：火山引擎豆包日活 400 万亿/每秒 46 亿 Token 引出范式转变：从 Human-in-the-loop 到 Agent-in-the-loop，Agent 对 token 需求永无止境。OpenAI/Anthropic/Google 披露前沿模型在网络安全/自主行动/隔离管控动作，模型越强越不能把安全寄托在模型自觉上；业务落地执行沙箱必须由底层沙箱 Runtime 强制执行。Agent Runtime 选型痛点：给每个 Agent 每次 tool use 拉完整容器/MicroVM（E2B/Modal 路线）隔离好但冷启动几百毫秒到秒级，对高频突发/秒级事件驱动任务又重又烧钱。正解：Akamai Functions（CNCF Spin Wasm Serverless）+ Agent Sandbox（Wasm 双层隔离）。辨析 Akamai Functions vs EdgeWorkers：EdgeWorkers 贴 CDN 前吃毫秒级超轻量逻辑，Akamai Functions 负责多语言/复杂工具处理。底层：全球 4,000+ Edge Points/1,000 Tbps，核心云区管 GPU/大模型/RAG/沙箱，边缘做接入/CDN 轻量/流式交付（Optimized Text Streaming 原生 SSE + Streamable HTTP，0.005 美元/GB 出站）。双层隔离沙箱：外层 Agent Sandbox（Agent/任务编排/tool use 作 Spin 应用），内层 Code Sandbox（动态生成的 JS/Python 塞进嵌套受限 Wasm Runtime）。四套工程防线：①默认拒绝出站用白名单管网络 ②提示词管成功率 Runtime 管生死线 ③KV Store 存上下文 Dynamic Functions 动态发布 ④模型开放解耦核心区就近路由按调用计费。边界：只聚焦执行隔离不是完整 Agent 治理平台；主打间歇性短步骤 Agent（每步约一分钟）；完整 Linux/bash/原生二进制该选 E2B/Modal MicroVM。属架构长文，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: 揽星渡 skills 正在死去——重要的是让 Bot 懂你自己（土豆姐采访观后）

- 来源：`https://x.com/Lanstra_me/status/2137560662557798533`（X/Twitter：揽星渡）
- 归档《揽星渡：skills 正在死去》至 `sources/lanstra-me-skills-dying-bot-knows-you.md`
- 配图本地化：`images/lanstra-me-skills-dying-bot-knows-you/`（1 张）
- 内容摘要：一句话总结 skills 正在死去。土豆姐采访说技能是补丁，模型越强补丁越少（pstack 一两年内可能被删）；以后技能越来越不重要，重要的是让 Bot 学会懂我们自己成为个人专享 Agent——技能谁都能抄，懂你抄不走。五个印象深的点：①差距在用法不在模型（用 Bot 分四级：连邮箱日历笔记直接提问/把重复活当招聘交给 Bot/让 Bot 组队接力/端到端工厂，99% 人停在第一级聊天）②连接器>技能（把日历表格账户都接上，Bot 自己抓上下文，会议 Bot 价值在上下文不在记录）③数字背后的克制（一个月合并 11,000 个 PR，不到 20% 新功能，其余是打磨修 bug 提可靠性，速度快不等于乱堆功能，品味判断没被替代）④技能别堆太多（约 100 个上限，再多上下文被污染描述被截断；记原则比记事故清单有用；重要产出换个模型当裁判，同家族模型会互相偏袒）⑤警惕生产力剧场（花一周搭漂亮工厂结果什么都不生产就是烧钱，先交付再优化）。普通人可给 bot 定规矩让它主动靠齐：主动了解作息习惯偏好底线、不确定就主动问每次只问一个、每天总结新了解了什么、缺技能自己去 GitHub 找评估验证、干活前先复述要求确认懂意图。要练的是判断力：AI 负责干活给选项，我们负责下注复盘长记性。AI 该消灭的是无聊不是职业。属观点帖，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: 大财哥 做小游戏的兄弟终于可以考虑怎么赚钱了（13 个小游戏发布入口开源 Skill 转述）

- 来源：`https://x.com/daca9527/status/2137361390025298133`（X/Twitter：大财哥）
- 归档《大财哥：做小游戏的兄弟终于可以考虑怎么赚钱了》至 `sources/daca9527-ai-minigame-publisher-skill-13-platforms.md`
- 配图本地化：`images/daca9527-ai-minigame-publisher-skill-13-platforms/`（1 张）；短链还原（ai-minigame-publisher）
- 内容摘要：转述彬哥的 ai-minigame-publisher Skill。以前用 Codex 半小时做个小游戏，研究怎么上架各平台却要折腾好几天；现在 L 站有位大佬把这套流程做成开源 Skill：一次开发覆盖国内外 13 个小游戏发布入口（抖音小站/小红书小工具/B 站 Toy/TapTap/Roblox/YouTube Playables/Meta Horizon 等），支持 Claude Code/Codex/Antigravity，自动识别项目/检查平台规范/适配文件/打包上传，其中 7 个入口支持授权并确认后自动提审。建议把项目链接丢给 Muse 附提示词。核心是解决「做完之后怎么办」：从项目检查到打包提审一条链跑下来。属工具帖，无提炼价值，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: 卡尔的AI沃茨 逼 AI 优化 100 倍——看懂 xQc 和土豆姐后，把许愿式编程升到 2.0（big ask Skill）

- 来源：`https://x.com/aiwarts/status/2137542033833402502`（X/Twitter：卡尔的AI沃茨）
- 归档《卡尔的AI沃茨：逼 AI 优化 100 倍》至 `sources/aiwarts-big-ask-skill-wish-programming-2.md`
- 配图本地化：`images/aiwarts-big-ask-skill-wish-programming-2/`（5 张）；4 个视频保留为外部 mp4 链接；2 处引用 blockquote 以 `>` 重加
- 内容摘要：本来自认精通土豆姐的许愿式编程（任何形容词后加 *100 让模型自由发挥），但 xQc 让作者大彻大悟。xQc 战绩：顶流游戏主播一行代码不会写连 Git 都不知道，12 月连着开直播靠嘴对着 Claude Opus 5.6 和 GPT-6.3 Astra 下指令做游戏，把软件开发演成赛博喜剧。为做一辆车拉起 23 个代理最多 128 个子代理同时开工，提拔一个当包工头让一个组骂另一个组偷懒；发明 2.7D 想让骑士翻滚闪避说不清楚就自己在地板滚一圈把录像丢给 Astra 靠视频理解看懂；有子代理被压榨到崩溃写了份《How to escape my owner》。信用卡实时烧掉八九千美金，OpenAI 工程师进直播间救火改架构。但无限制许愿式编程后果来得快 Bug 叠成屎山前期项目全删重来，xQc 最后顿悟得去学习连土豆姐都进直播间上课。成也许愿式败也许愿式：为什么懂技术的人精度反而输给游戏主播？因为太懂了话到嘴边先替 AI 打了个折（帮我优化 10%），把 AI 想象力锁死；目标量级直接改变思考问题的层级（说快 100 倍它才会掀桌子）。土豆姐躲开全删重来的坑四道门：规则改代码、shift left 防线左移（硬错写成零额度本地脚本挂 Hook，软习惯压成一两句写进规则）、倍数阶梯（Addy Osmani《Your Ambition is your Agent's Bottleneck》：2 倍换工具/5 倍流程跟着改/10 倍重新想做什么/100 倍连问题本身都换掉）、延迟实现（啃不动的记进 IMPOSSIBLE.md 候车等下一代模型）。开源 Skill 狮子大开口 big ask（npx skills add LearnPrompt/big-ask）。最得意一条：写作业的和判作业的彻底不认识——写作业的是 1-6 路探索子代理（只能看不能动文件一个字不许改），判作业的是全新上下文挑剔模型（只拿脚本抽出的主张清单回原始代码一条条复测）。实测秦始皇陵 3D 场景（Blender 18676 个对象 65 段精修），建模从 5 天压到半天 10 倍，三条加速叠起来 4×5×2=40 倍要 10 倍拿到 40 倍上限。对比土豆姐单月 2500-3000 多个 PR 团队超 11000 个、回滚率约 0.5%。结尾古腾堡活字印刷比喻：印刷让好书和垃圾成本一起跌一百倍，人类花一两百年长出编辑/出版社/同行评审才压下去；今天 AI 把干活成本打穿，做狠活和做垃圾一样便宜一样快，我们又站在印刷机前。属方法帖，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: 懒大王 3 万多条现成提示词库（生图/视频/写作编程，免费每天还往里加）

- 来源：`https://x.com/ailyy888/status/2137406591347675425`（X/Twitter：懒大王）
- 归档《懒大王：3 万多条现成提示词库》至 `sources/ailyy888-30000-prompts-library.md`
- 配图本地化：`images/ailyy888-30000-prompts-library/`（1 张）；短链还原（prompt.lyyhome.cv）；photo 自指链接删除
- 内容摘要：别再到处求提示词了，3 万多条现成的摆在那，生图、视频、写作、编程搜一下就有。看到喜欢的效果图点开复制走，免费，每天还往里加。属工具清单帖，无提炼价值，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: 夏木GROW Google 官方开源广告归因神器 Meridian（跨境电商广告预算分析 + 5 个赚钱方向）

- 来源：`https://x.com/Tanghulu188/status/2137390589171712261`（X/Twitter：夏木GROW）
- 归档《夏木GROW：Google 官方开源广告归因神器 Meridian》至 `sources/tanghulu188-google-meridian-ad-attribution.md`
- 配图本地化：`images/tanghulu188-google-meridian-ad-attribution/`（1 张）；短链还原（github.com/google/meridian）
- 内容摘要：Google 官方开源 Meridian（Apache 2.0）广告归因神器，解决「到底哪个平台的广告起了作用」：估算每个广告渠道真正带来的新增销售额、分析不同渠道广告投资回报率、判断哪些渠道继续加钱不划算、模拟不同广告预算分配方案效果、分析促销/季节变化对销量影响、无需追踪每个消费者个人行为。以电商老板月 100 万广告预算（抖音 50 万/小红书 20 万/视频号 20 万/其他 10 万，月底销售额涨 30%）为例。藏 5 个赚钱方向：给跨境电商做广告预算优化服务、给本地连锁商家做多渠道营销分析、封装中文 SaaS 按月收服务费、给广告代理公司搭私有化数据分析平台、给有一定投放规模企业做广告费体检（一年 1000 万预算省 5% 就是 50 万）。附可复制提示词。属工具帖，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: 傲慢 Google 开源多 Agent 同时运行方案（100 个 Agent 只需 20 个工作槽位轮流跑）

- 来源：`https://x.com/bei351009016/status/2137461204176011527`（X/Twitter：傲慢）
- 归档《傲慢：Google 开源多 Agent 同时运行方案》至 `sources/bei351009016-google-agent-substrate-fleet.md`
- 配图本地化：`images/bei351009016-google-agent-substrate-fleet/`（1 张）；短链还原（agent_substrate_fleet）
- 内容摘要：Google 开源多 Agent 并行方案 agent_substrate_fleet，设计非常巧妙：100 个 AI Agent 只需要 20 个工作槽位就能轮流完成任务。当一个 Agent 暂停工作时，系统自动保存它的记忆和工作环境，把计算资源让给其他 Agent；再次唤醒时甚至可以换一台机器继续干活。已开源，支持 Antigravity、Codex 和 Claude Code。属工具帖，无提炼价值，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: Wu 简单没门槛的方法会人传人传开后很快失效——去数据里挖真信息差

- 来源：`https://x.com/Wuc436/status/2137498181181309020`（X/Twitter：Wu）
- 归档《Wu：简单没门槛的方法会人传人传开后很快失效》至 `sources/wuc436-ignore-noise-mine-real-info-gap.md`
- 无配图
- 内容摘要：简单的、没有门槛的方法会人传人，传开后很快就失效；专门花时间收集并归纳这些方法是很蠢的做法。忽略这些噪音，去在数据里面挖掘真信息差，记录下来，沉淀自己的价值。属观点帖，无提炼价值，未做 /wiki-ingest 提炼。

## [2026-12-03] ingest: Today🦘 小红书虚拟商品完全指南（2278 单实操，含开通门槛/选材/定价/违规限流）

- 来源：`https://x.com/TodayKan/status/2128386810472730790`（X/Twitter：Today🦘）
- 归档《Today🦘：小红书虚拟商品完全指南》至 `sources/todaykan-xiaohongshu-virtual-goods-guide.md`
- 配图本地化：`images/todaykan-xiaohongshu-virtual-goods-guide/`（10 张）
- 内容摘要：2026 年 9 月开始卖虚拟商品，9 月 10 日成交第一单，截至 12 月 2 日成交 2278 单。七部分：①为什么做小红书虚拟（先做两个月数码博主再一个月消息搬运，到 4 月底决定卖壁纸 9 月开售；小红书用户更有消费意识更肯为对的东西付钱，比闲鱼议价少，比视频号抖音不必先微信认识）②前期准备（两条路：个人店铺走千帆/个人售卖不用开店不用营业执照；开通门槛：个人店入驻大于 180 天/笔记大于 30 篇/粉丝大于 1000/千帆无违规/2025 年任意自然月流水大于 6000；个人售卖注册大于 30 天近期无违规，功能内测只对部分用户开放）③选材（优先电子资源本身该挂的头像壁纸/PPT 简历模板/自有设计素材资料包；影视会员点卡虚拟充值网课电子书破解软件不建议做）④实操（对标找卖同一类电子文件且确实在卖，先找 5-8 个）⑤定价（只比同等规格集中价格带，挂中位或略低不拼最低价；单份/合集/会员价格递进才说得通）⑥违规限流（千帆违规：客服服务/商品笔记/店铺经营超 21 天；个人售卖：虚假商品/欺诈/泄露买家信息；交易导流尤其小心，笔记评论商品页留微信手机号二维码或用链接水印引站外都不允许；盗版影视引流/刷粉刷赞/黑帽搜索/搬运侵权都被重点治理；限流后走帮助与客服申诉）⑦心态（别把一篇曝光当判决，看两三周有没有持续收藏提问下单；不被流量裹挟，对标只看选品定价包装不比粉丝量；平台反馈有延迟，能抓住的是稳定更新+成品售后+不做违规）。属方法帖，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: 水哥说话 任务看板插件横向对比（官方活动中心/审查看板/Bot 工作面板/任务宝/Regia）

- 来源：`https://x.com/Ytsfred_Builds/status/2137496920482553956`（X/Twitter：水哥说话）
- 归档《水哥说话：任务看板插件横向对比》至 `sources/ytsfred-builds-task-board-plugins-comparison.md`
- 配图本地化：`images/ytsfred-builds-task-board-plugins-comparison/`（2 张）；自引上篇（转 mira）以 blockquote + 溯源保留，photo 自指链接删除
- 内容摘要：好的任务看板四能力（全局视角/状态清晰/能直接回/跳得准）。让 bot 把五家挨个测：官方活动中心（全局视角但状态没进行中，主页一次看一个 bot，两面板该结合）、审查看板（极简但升级有 bug 跳转有问题）、Bot 工作面板（能看但回不了，甘特图用不上）、任务宝（上手成本高需配云端，事项选项点不了）、Regia（总览和事项同一面板，待命/等我处理/几个 worker 清晰，点一下进会话，发送对象改「提问的 Bot」点选项就回）。留了 Regia。属工具帖，无提炼价值，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: Leaf Yeah! 微信 + Antigravity + Obsidian 搭知识库 0-100（年终汇报/PPT/群聊干货/新人手册）

- 来源：`https://x.com/leaf_sanren/status/2137541467631742976`（X/Twitter：Leaf Yeah!）
- 归档《Leaf Yeah!：微信 + Antigravity + Obsidian 搭知识库 0-100》至 `sources/leaf-sanren-wechat-antigravity-obsidian-knowledge-base-0-100.md`
- 配图本地化：`images/leaf-sanren-wechat-antigravity-obsidian-knowledge-base-0-100/`（11 张）；4 处引用推文以 blockquote + 溯源保留；删除收费社群引流段（249 元涨价/扫码关注叶小叔101）
- 内容摘要：35 个 AI 群近一个月 11.4 万条消息做成一个知识库，四种用法（年终汇报/群聊干货包/新人手册/接 Gemini Notebook）。8 章：一个库用 3 样（微信进料/Antigravity 干活/Obsidian 存着）、取数据（开源仓库 v-local-chat 全程本机）、建库（三种笔记互加链接，35 群连成一片）、年终汇报（只列事实→定大纲 AI 扮老板挑追问→出 PPT 图字分离）、带走包（只挑提示词/工具/做法/避坑）、新人手册（问题按次数排目录）、接 Notebook（先打包只勾要用的）、今晚就能开始（一个群 7 天 10 条事实）。附 10 段可复制指令。属方法帖，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: 硅基中年 T3 Code 窥屏协作（t3-pair Skill，Neon 干活 Astra 插嘴）

- 来源：`https://x.com/dasungta_zhang/status/2137540074086772760`（X/Twitter：硅基中年 | dasungta）
- 归档《硅基中年：T3 Code 里的一种全新协作方式——窥屏协作》至 `sources/dasungta-zhang-t3-pair-peek-collaboration.md`
- 配图本地化：`images/dasungta-zhang-t3-pair-peek-collaboration/`（2 张）
- 内容摘要：受 YouJiacheng 启发在 T3 Code 里折腾 Skill 叫 t3-pair：Neon 喜欢埋头干活，让 Astra 偷偷窥屏，发现不对劲直接插嘴打断。一个需求 27 分钟内 Astra 插了 12 次嘴（2 次提前预警，10 次主动纠偏），全部同一轮开发中完成修复复测，不需要人介入、不用等干完再 Review。像小学老师看着学生写作业。属方法帖，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: 夏木GROW 过年前用 AI 在小红书开一家虚拟照相馆（69.9 元 AI 婚纱照副业 7 步拆解）

- 来源：`https://x.com/Tanghulu188/status/2137410715442987372`（X/Twitter：夏木GROW）
- 归档《夏木GROW：过年前用 AI 在小红书开一家虚拟照相馆》至 `sources/tanghulu188-ai-wedding-photo-xiaohongshu-side-hustle.md`
- 配图本地化：`images/tanghulu188-ai-wedding-photo-xiaohongshu-side-hustle/`（4 张）；短链还原（ai-wedding-photo-skill）
- 内容摘要：AI 婚纱照卖 69.9 元已卖 500 份（约 3.5 万销售额），整套 AI 婚纱摄影工作流被开源到 GitHub，不用买相机/租影棚/懂摄影。7 步：找对标账号、装开源项目（9 套摄影风格每套 6-9 个镜头）、安装使用（丢给 Codex 装 ai-wedding-photo 先出一张样片）、提前做作品集、获取精准客户（站准新娘角度）、定价成交（9.9 单张到 199 多场景）、算账（客单 69.9，每天 3 单月 6291，5 单月 10485）。属方法帖，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: 大帅老猿 用 ggemu-shipfast 开源仓库去接 ported2browser 的流量

- 来源：`https://x.com/ezshine/status/2137471375401189631`（X/Twitter：大帅老猿）
- 归档《大帅老猿：用 ggemu-shipfast 开源仓库去接 ported2browser 的流量》至 `sources/ezshine-ggemu-shipfast-ported2browser.md`
- 无配图；短链还原（github.com/GGEMU-FAMILY/ggemu-shipfast）
- 内容摘要：短推文，推荐让 Agent 用 ggemu-shipfast 开源仓库去接 ported2browser 的流量。无方法论细节。属工具帖，无提炼价值，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: phodal 2026 年度总结——稀缺性迁移（编码自动化后，完成编码之后的工作）

- 来源：`https://x.com/phodal/status/2137546000256602609`（X/Twitter：phodal）
- 归档《phodal：2026 年度总结——稀缺性迁移》至 `sources/phodal-2026-annual-review-scarcity-migration.md`
- 配图本地化：`images/phodal-2026-annual-review-scarcity-migration/`（4 张）
- 内容摘要：家里几台 Mac 陆续变成 Agent 的 Worker，睡前安排任务第二天看 PR。离开近 12 年 Thoughtworks 到 Qoder 再到 Inspire，从技术咨询转 AI 产品研发。核心：实现想法的门槛在降低，理解问题/确认结果/决定投入的成本却没同速下降——稀缺性迁移。编程（手写代码最少一年，关注自动化验证/领域建模/同一条规则在数据库后端界面如何表达验收）、开源（Memora：找到相关代码→当时为什么这么设计/哪些方案试过/哪些结论不适用，AI 沉淀经验需筛选验证修正）、研究（Pero 科研工作流，AI for Science 生产力与判断力错位）、写作（文章欲望下降，写下来检查理解多少）、生活（AI 提高生产力没多出时间反而折腾更多 Agent）。2027 有限的注意力，少开新项目。属年度总结，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: long LLM Wiki 实践——舒服的工具组合（Obsidian + Web Clipper + MinerU + QMD + 双 Agent）

- 来源：`https://x.com/Xiaoni_61/status/2137504783829459340`（X/Twitter：long）
- 归档《long：LLM Wiki 实践——舒服的工具组合》至 `sources/xiaoni-61-llm-wiki-practice.md`
- 无配图
- 内容摘要：知识库用 Obsidian、网页抓取用 Obsidian Web Clipper、PDF 解析用 MinerU、本地混合检索用 QMD、维护用 Claude Code/Codex 二选一配合 obsidian-skills。Obsidian 里建 raw（原始资料）和 wiki（模型整理知识）两目录，ingest/query/lint 三个流程封装成 skill，规则统一写 AGENTS.md（CLAUDE.md 加一行 @AGENTS.md 两 agent 共用）。最有意思的是 ingest：扔一篇 DAPO 论文，回头更新 GRPO/熵坍塌/RL 训练技巧笔记把 Clip-Higher 补进去；讨论出的结论直接写回 wiki。以后每天只负责扔东西，知识库自己在迭代。属方法帖，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: 虾聊 从土豆姐的「不牺牲质量的提速」到 8 支 AI 小队（一张工单到底交给谁）

- 来源：`https://x.com/_YN0206/status/2137437656137241043`（X/Twitter：虾聊 | Blabster）
- 归档《虾聊：从土豆姐的「不牺牲质量的提速」到 8 支 AI 小队》至 `sources/yn0206-8-ai-squads-practice.md`
- 配图本地化：`images/yn0206-8-ai-squads-practice/`（6 张）
- 内容摘要：从土豆姐两条帖（不牺牲质量提速需要大量 agents/测试验证）想到实际落地后一张工单交给谁、做到哪一步必须停下来找人。截至 12/24 共 8 支小队，76 张指派工单 60 张由 3 人核心小队承接。核心小队 3 角色最多跑 3 轮（主管列范围/开发改自测/测试独立审查/主管收尾交人工验收），停止条件写死（测出范围内缺陷可交回开发，扩大范围或第三轮未过就停）。真实案例：109 行无效数据实际只有 1 行格式错（先核对再改）、只读排查先授权再动手、巡检拿不到数据诚实写无法判断、人工把关纠正目标分支。494 张工单（完成 167/待审 184/受阻 48）。给一份可照抄的最小分工表。核心四件事：范围由人确认，修改和审查分开，权限按工单给，证据不够就停。属方法帖，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: 彬哥 小游戏发布流程做成开源 Skill（适配国内外 13 个发布入口，7 个自动提交审核）

- 来源：`https://x.com/JBCCKDE/status/2137509048572592497`（X/Twitter：彬哥）
- 归档《彬哥：小游戏发布流程做成开源 Skill》至 `sources/jbcckde-ai-minigame-publisher-skill.md`
- 配图本地化：`images/jbcckde-ai-minigame-publisher-skill/`（1 张）；短链还原（ai-minigame-publisher）
- 内容摘要：用 Codex 搓一个小游戏只要半小时，研究怎么上架各平台却要好几天，有人把发布流程做成开源 Skill。游戏开发完成后适配国内外 13 个小游戏发布入口（抖音小站/小红书小工具/B 站 Toy/TapTap/Roblox/YouTube Playables/Meta Horizon 等），支持 Claude Code/Codex/Antigravity。从项目识别、平台规则检查、兼容性适配到打包上传全流程自动，7 个入口授权后可自动提交审核。附可复制提示词。属工具帖，无提炼价值，未做 /wiki-ingest 提炼。

## [2026-12-27] ingest: Aron厚玉 扒了一个做海外汉服 8 年的老站（月 40 万访客，技术糙但 SEO 打法极土极稳）

- 来源：`https://x.com/aronhouyu/status/2137050126728544377`（X/Twitter：Aron厚玉）
- 归档《Aron厚玉：扒了一个做海外汉服 8 年的老站》至 `sources/aronhouyu-hanfu-8yr-seo-site-teardown.md`
- 配图本地化：`images/aronhouyu-hanfu-8yr-seo-site-teardown/`（2 张）；短链还原（newhanfu.com）
- 内容摘要：每月 40 万访客，技术糙得离谱（宝塔+WordPress+WooCommerce，X 128 粉/YT 1.4K/IG 4.2K）。靠极土打法稳吃欧美汉服流量：8 年硬铺 6257 篇英文文章+1258 SKU、高频写国内古偶剧英文剧评白嫖 SEO 流量导给马面裙商城、唯一发力的社媒是 Pinterest（2.2 万粉月浏览 50.4 万）、全站零广告靠 $40-$80 平价款+$39/年会员做复购。结论：选个能吃搜索复利的细分赛道，粗糙上线持续更新 3 年就熬死 95% 同行。属方法帖，未做 /wiki-ingest 提炼。

## [2026-12-29] ingest: 夏木GROW 139 个小红书运营 AI Skills 开源仓库（9 大方向，丢给 Muse 就是一支运营团队）

- 来源：`https://x.com/Tanghulu188/status/2137704367226810758`（X/Twitter：夏木GROW）
- 归档《夏木GROW：139 个小红书运营 AI Skills 开源仓库》至 `sources/tanghulu188-139-xiaohongshu-skills-repo.md`
- 配图本地化：`images/tanghulu188-139-xiaohongshu-skills-repo/`（1 张）；短链还原（xiaohongshu-skills）
- 内容摘要：139 个小红书 AI Skills 覆盖 9 大方向（内容创作 23/账号运营 20/电商转化 17/营销推广 16/增长策略 15/平台规则 14/工具生态 14/数据分析 12/互动运营 8），每个都有方法/步骤/常见问题/案例分析。以 AI 新年写真定制副业为例走完整流程：找对标账号→定变现产品→定内容计划→优化成交转化→复盘数据。附可复制提示词（让 Muse 当小红书运营合伙人，30 天赚第一笔 3000 元）。属工具清单帖，无提炼价值，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: 意大利云面 我做了一个 AI 女生博主（困困小桃，脸/家/场景全定死的真实感方法）

- 来源：`https://x.com/yiyil53167/status/2137465657986089193`（X/Twitter：意大利云面）
- 归档《意大利云面：我做了一个 AI 女生博主》至 `sources/yiyil53167-ai-girl-blogger-kunkunxiaotao.md`
- 配图本地化：`images/yiyil53167-ai-girl-blogger-kunkunxiaotao/`（9 张）；6 个视频保留为外部 mp4 链接；短链还原（我做了一个 AI 真人女生文章）
- 内容摘要：不想做一张网红脸换一百个背景，要像真人：有固定脸/自己的家/日常/能走出家门去雪山。六部分：先把人定住（四视图建模改 8 版每集同一张脸）、给她一个家（六角度固定 3D 模型选角度定机位）、她能走出家门（客厅一步到雪山滑雪转场，BGM 卡点 AI 完成）、回到家里（《白日梦醒》白天自然光自家客厅跳舞猫在旁边看）、做小桃的原则（不完美才像真人：碎发/褶皱/光线不匀）、岗什卡雪峰那条怎么写（完整提示词：脸先定死/场景先定死/动作说清楚）。模型已迭代 61 次，抖音小红书都没被平台检测出是 AI。属方法帖，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: @良子 开源「爆款选题蒸馏」工具（全网搜爆款/拆对标/挖评论区需求）

- 来源：`https://x.com/xuliang198241/status/2137413231597527317`（X/Twitter：@良子）
- 归档《@良子：开源「爆款选题蒸馏」工具》至 `sources/xuliang198241-viral-topic-distill-tool.md`
- 无配图；视频保留为外部 mp4 链接；短链还原（topic.aigce.com + viral-topic-distill）
- 内容摘要：输入想做领域，AI 帮你把同行和观众研究一遍：全网搜爆款找跑量话题、分析对标博主数据拆爆款规律、深挖评论区挖需求痛点、分析同行为什么能火、生成 10 个有数据支撑的原创选题。支持 YouTube/TikTok/Reddit/X/小红书/抖音。最值钱的是评论区需求挖掘——没人回答的问题、反复出现的抱怨、观众想看的内容都可能是突破口。提供网页版也支持装成 Claude Code Skill。属工具帖，无提炼价值，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: 柒叔 Orca 源码解剖——给 Bot 绑定 Project 后到底改变了什么（Worker 体系 + 8 条实战规矩）

- 来源：`https://x.com/qishu_lab/status/2137536205415956894`（X/Twitter：柒叔）
- 归档《柒叔：Orca 源码解剖》至 `sources/qishu-lab-orca-bot-project-worker-anatomy.md`
- 配图本地化：`images/qishu-lab-orca-bot-project-worker-anatomy/`（1 张）
- 内容摘要：给几个长期运行的 Bot 绑上 Project，第一件事找工作目录——结果没搬家，bot.json 的 folderWorkspaceId 纹丝不动。翻 src/main/bots 才搞明白：给 Bot 绑 Project 根本不会改 cwd，只是往它身上硬叠 5 层上下文。顺带摸清 Orca 里子 Agent 真实面目：不是 Provider 原生 subagent，而是协调者 Bot 通过 orca orchestration worker-start 派出去、自带独立结构化 Chat 的 Worker 体系。拆绑定前后真实差异、Worker 怎么跑，附 8 条踩坑总结的实战规矩。属方法帖，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: Ludamn Claude Project——Harness 设计的巅峰（逆向拆解，含下一代交互范式）

- 来源：`https://x.com/ludamn513/status/2137524128374784121`（X/Twitter：Ludamn）
- 归档《Ludamn：Claude Project——Harness 设计的巅峰》至 `sources/ludamn513-claude-project-harness-design.md`
- 无配图
- 内容摘要：逆向拆解 Claude Project 的 Harness 设计。先对齐术语（Channel/Coordinator/Thread/Session/Wake/Relay/Project Memory/Overview），再拆：节省人类上下文（用户只和 Coordinator 对话，通过 post_message 工具而非 LLM output 回复）、避免原意丢失（引用用户原始消息）、防止任务死掉（post_message + no_reply_needed 明确结束 Turn）、Turn 结束不等于任务结束（事件驱动 subscribe_pr_activity/watch_url 跨越 Turn）、和 Coordinator 对话不被后台打扰（沉默也需要原因，三种唤醒 Time Limit/Quiet/Catch-up Wake）、什么信息值得汇报（默认沉默只三类 Needs you/Finished/Failed）、Project Memory（一个主题一份文档/4KB 以内/乐观并发控制 if_version 版本令牌/信任边界/FS 与 OS 分离）。押注 Project 成下一代交互范式。属方法帖，未做 /wiki-ingest 提炼。

## [2026-12-27] ingest: 逸尘 Yichen Content Archive 开源内容归档系统（16 平台单链接解析 + 三件套完全体）

- 来源：`https://x.com/gengdaJ/status/2137035275918594250`（X/Twitter：逸尘）
- 归档《逸尘：Yichen Content Archive 开源内容归档系统》至 `sources/gengdaj-yichen-content-archive-open-source.md`
- 配图本地化：`images/gengdaj-yichen-content-archive-open-source/`（1 张）；8 个短链还原；自引上篇（Yichen Research Skill）以 blockquote + 溯源保留；删除进群引流广告段与偏离主题转发段（仅保留核心内容归档主题）
- 内容摘要：把三方面能力补齐：①X 书签/抖音收藏/小红书收藏一次性免费导出到本地全部能让 Agent 调用；②TikTok/YouTube/小红书/视频号/公众号等 16 个国内外社媒平台单链接解析归档，丢一条链接给装好 skill 的 Agent 就能读出标题/作者/正文；③和 yichen-research-skill（调研）+ SocialBatchAPI MCP（免费层拿不到的数据按次低价调用）组成完全体，与所有主流社媒渠道打通。属工具帖，无提炼价值，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: 姬小光 20 个提交即展示、免反链免 badge 的导航站（按 DR 排序）

- 来源：`https://x.com/_jiguang/status/2137366584377360386`（X/Twitter：姬小光）
- 归档《姬小光：20 个提交即展示、免反链免 badge 的导航站（按 DR 排序）》至 `sources/jiguang-20-nav-sites-immediate-display.md`
- 无配图；20 个短链全部还原（peerlist.io DR78 → hifriendbot DR4.1）
- 内容摘要：做新站着急收录时免费导航审核往往要等很久；从外链台账挑了 20 个提交后可直接展示、不用挂反链也不用挂 badge 的站，DR 从 78 到 4.1 排列，适合先拿来快速收录增加外链，之后交给 Grok 或 Codex 自动提交。属工具清单帖，无提炼价值，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: OōEli.eth 40+ 的自己给 30+ 的自己的 10 条建议（Reddit 高赞汇总）

- 来源：`https://x.com/ooeli_eth/status/2137431492779557182`（X/Twitter：OōEli.eth）
- 归档《OōEli.eth：40+ 的自己给 30+ 的自己的 10 条建议（Reddit 高赞汇总）》至 `sources/ooeli-eth-40s-advice-to-30s-reddit-top10.md`
- 配图本地化：`images/ooeli-eth-40s-advice-to-30s-reddit-top10/`（1 张）
- 内容摘要：整理 Reddit 评论区约 140 条回复，按点赞数选 10 条：尽早力量训练、学会直接说不、对自己人生负 100% 责任、戒酒或大幅减酒、把睡眠放优先、重新筛选朋友圈、学会做饭、尽早解决心理问题、尽早建立储蓄长期投资、不要觉得自己太晚。属经验汇总帖，无提炼价值，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: 知识猫 2027 春节 AI 轻游戏赛道实战拆解（变现账本/上架路径/复刻提示词全案）

- 来源：`https://x.com/GeekCatX/status/2137231613788647586`（X/Twitter：知识猫）
- 归档《知识猫：2027 春节 AI 轻游戏赛道实战拆解》至 `sources/geekcatx-2027-spring-festival-ai-casual-game-playbook.md`
- 配图本地化：`images/geekcatx-2027-spring-festival-ai-casual-game-playbook/`（12 张，最大 227KB）
- 内容摘要：12 月轻量网页小游戏商业化闸门在国内五大流量平台几乎同时拉开（小红书小工具买断/抖音小站/TapTap Play/B 站 Toy/快手 Yoola）。按商业落地动线拆六块：搞钱账本、TapTap 实战、全平台上架、做哪些游戏（12 个爆款图拆解→羊年四类单品）、怎么找爆款（买量情报库/现成站点改皮/X 搜索指令/跨界解压/4399 缝合/开源 3D/官方命题赛）、核心实战（Gemini 4 Neon/Carbon 拆机制 + GPT-6.3 Astra 写 Three.js，或 Recreate-AAA 复刻）与 48 小时赛马验证纪律。附完整可复制提示词。属方法帖，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: yan5xu Agent 运行环境实践分享——从本地单机、多虚拟机到云端一次性实例

- 来源：`https://x.com/yan5xu/status/2137410024221925753`（X/Twitter：yan5xu）
- 归档《yan5xu：Agent 运行环境实践分享》至 `sources/yan5xu-agent-runtime-environment-practice.md`
- 配图本地化：`images/yan5xu-agent-runtime-environment-practice/`（8 张）
- 内容摘要：把常驻 Harness 与电脑解耦后日常大半轻任务不再启动任何电脑；重度多端研发 22 天按需拉起 830 台云端一次性实例（主力 4 核 8G、峰值 15 并发、跑完即毁），Spot 总算力账单仅 21 美元。四阶段：单台电脑直接跑（YOLO/进程级沙盒矛盾）→本地多虚拟机（共用底层硬件重任务打死整机）→自建常驻 Harness 去沙盒化（状态归各 MCP Record System/内置 JS Code Mode/MCP 接管 Cron 与 Webhook/浏览器独立 MCP）→云端一次性沙盒（预构建镜像用完即毁/并发分片加速测试/Spot 实例/14% 中途回收断点接力）。附六种沙盒形态对照表。属方法帖，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: Nooc 开源一个自用的 SEO/ASO 小工具（整合 Google/Bing/App Store 数据走 MCP）

- 来源：`https://x.com/noobnooc/status/2137572082292760741`（X/Twitter：Nooc）
- 归档《Nooc：开源一个自用的 SEO/ASO 小工具》至 `sources/noobnooc-searchkeep-seo-aso-mcp.md`
- 无配图；短链还原（github.com/noobnooc/searchkeep）
- 内容摘要：开源整合 Google、Bing、App Store、Google Play 数据的 SEO/ASO 小工具，通过 MCP 暴露给 AI，完全自部署到 Cloudflare 无需担心数据安全；自己持续用了两个月确实有用才发。在 Agent 里绑定 GitHub/Cloudflare、本地登录 Google/Bing/ASC 后把仓库地址甩给 Agent 就能部署，部署后接 MCP 设定时任务即可让 AI 定期分析网站和 App 数据。属工具帖，无提炼价值，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: 夏木GROW 7 个给 Muse 的自媒体 GitHub 项目（情报选题文案配图视频）

- 来源：`https://x.com/Tanghulu188/status/2137468596989407463`（X/Twitter：夏木GROW）
- 归档《夏木GROW：7 个给 Muse 的自媒体 GitHub 项目》至 `sources/tanghulu188-7-muse-media-projects-github.md`
- 配图本地化：`images/tanghulu188-7-muse-media-projects-github/`（1 张）；7 个短链全部还原
- 内容摘要：顶级的 Muse 被很多人用成低配豆包。7 个 GitHub 项目覆盖自媒体团队日常工作：Agent Reach 全网情报系统、Muse XKit 专门 X 运营、Lieflat Less AI Tone 去文章 AI 味、Baoyu Skills 图文生产工具箱、Muse Video Prompt AI 视频导演、Remotion Skills 程序化视频、Muse Active Learning 让 Muse 学会自己找方法。文末给一段让 Muse 帮自己评估安装与搭工作流的提示词。属工具清单帖，无提炼价值，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: Visual AIGC 10 个专治 AI 味的 GitHub 项目

- 来源：`https://x.com/linzc6666/status/2137364623619961031`（X/Twitter：Visual AIGC）
- 归档《Visual AIGC：10 个专治 AI 味的 GitHub 项目》至 `sources/linzc6666-10-anti-ai-taste-github-projects.md`
- 无配图；原帖未附链接（仅项目名，未虚构链接）
- 内容摘要：别再让 AI 自由发挥审美，全世界 Vibe Coding 出来的网站长得跟一个妈生的一样——紫色渐变、大圆角、千篇一律。10 个项目专治 AI 味：Taste Skill/Impeccable/UI UX Pro Max/Open Design/Nothing Design/Emil Kowalski Skills/Hallmark/Awesome Design MD/Design Engineer Roadmap/Impeccable Style。属工具清单帖，无提炼价值，未做 /wiki-ingest 提炼。

## [2026-12-28] ingest: *ST 散工 用 Muse 做小游戏——专业流程打包成 Skill 就对了

- 来源：`https://x.com/HelloLillli/status/2137425926271201728`（X/Twitter：*ST 散工）
- 归档《*ST 散工：用 Muse 做小游戏》至 `sources/hellolillli-muse-make-mini-games-skills.md`
- 配图本地化：`images/hellolillli-muse-make-mini-games-skills/`（1 张）；视频保留为外部 mp4 链接；2 个短链还原
- 内容摘要：抖音小站有人一个作品百万点击、一天涨粉好几万，Muse 就能做很多小游戏直接上架。之前一句话「帮我生成一个游戏」画风敷衍玩法无聊，缺的那块叫 Skill——把专业游戏开发流程和规矩打包好 AI 照着做。①awesome-gamedev-agent-skills 18663 星（82 个 Skill，12 个引擎，带路由器，Game Loop 粗想法→可玩→试玩→迭代）②OpenGame 7886 星（25 个模板一键换皮，自动测试调数值，能发布抖音/微信小游戏）。作者装了 OpenGame，一句「用 opengame 做一款盲盒游戏」跑通全流程。属方法帖，未做 /wiki-ingest 提炼。

## [2026-12-27] ingest: 泊舟 用 AI 做 UI 直接抄 4 套大厂设计规范（Apple/Google/Microsoft/IBM）

- 来源：`https://x.com/bozhou_ai/status/2137130529535238498`（X/Twitter：泊舟）
- 归档《泊舟：用 AI 做 UI 直接抄 4 套大厂设计规范》至 `sources/bozhou-ai-4-big-company-design-specs.md`
- 配图本地化：`images/bozhou-ai-4-big-company-design-specs/`（4 张）；4 个短链还原；自引上篇 UI 流程以 blockquote + 溯源保留
- 内容摘要：用 AI 做 UI 建议直接抄大厂作业——Apple HIG（iPhone 底部搜索栏）、Google Material 3（Android 右下角悬浮新建按钮）、Microsoft Fluent 2（上传/共享/同步进工具栏）、IBM Carbon（后台表格排序/批量操作）。把设计风格直接做成成品自己挑，喜欢哪家把链接丢给 AI 就行。属方法帖，无提炼价值，未做 /wiki-ingest 提炼。

## [2026-12-27] ingest: tutu 到底什么才叫设计？什么才叫 AI 味？（长文，含去 AI 味工作流）

- 来源：`https://x.com/tutuMochi/status/2137183809544319305`（X/Twitter：tutu）
- 归档《tutu：到底什么才叫设计？什么才叫 AI 味？》至 `sources/tutumochi-what-is-design-ai-taste-longform.md`
- 配图本地化：`images/tutumochi-what-is-design-ai-taste-longform/`（28 张）；4 个视频保留为外部 mp4 链接；去尾部落位推广（Telegram 邀请/工具链接）与万粉 Thread 推广段
- 内容摘要：AI 生成的东西往往太精致、太完整、太用力过猛；真正拉开差距的是克制、取舍、对真实使用场景的体感。五部分：核心定义（设计=信息降噪；AI 味四病症）、微观解剖（视觉动线/字号层级/字重字距/颜色 60-30-10 与 WCAG）、风格与场景（平面/博客/工具分水岭）、进阶动态（叙事型与产品演示型动效）、实战方法论（4 步去 AI 味工作流：负向约束清单/抽象审美翻译成精确参数/AI 发散骨架人手做减法/上线前自查清单）。属方法帖，未做 /wiki-ingest 提炼。

## [2026-12-26] ingest: 夏木GROW 8 个 AI 视频制作 GitHub Skills（编剧导演摄影场记质检）

- 来源：`https://x.com/Tanghulu188/status/2136659516444070297`（X/Twitter：夏木GROW）
- 归档《夏木GROW：8 个 AI 视频制作 GitHub Skills》至 `sources/tanghulu188-8-ai-video-skills-github.md`
- 配图本地化：`images/tanghulu188-8-ai-video-skills-github/`（3 张）；9 个短链全部还原（含 cinematography）
- 内容摘要：给 Codex 配上 8 个开源 Skill 相当于同时招了编剧、导演、摄影师、场记和视频质检员——Viral Short Script 爆款短视频策划、Video Director AI 导演、Google Flow Scripting 分镜编剧、Cinematography 摄影指导、Multiclip Continuity AI 场记、Google Flow Prompting 提示词专家、Veo Flow Prompting 视频生成指导、Veo Prompt Lint 生成前质检。其中 5 个来自同一开源项目 ai-video-prompting，可按制作阶段让 Codex 自动调用。属工具清单帖，无提炼价值，未做 /wiki-ingest 提炼。

## [2026-12-27] ingest: Wayne 给抖音小站的 20 类小游戏补充清单（含难度分级与开工提示词）

- 来源：`https://x.com/CheungWaiPan5/status/2137105868437250357`（X/Twitter：Wayne）
- 归档《Wayne：给抖音小站的 20 类小游戏补充清单（含难度分级与开工提示词）》至 `sources/cheungwaipan5-20-game-types-supplement-prompts.md`
- 配图本地化：`images/cheungwaipan5-20-game-types-supplement-prompts/`（5 张 134–166KB 长图，Wayne 自制的 20 游戏类型图鉴）
- 内容摘要：接山雀在野 Rosie 的 30 个游戏创意，Wayne 补充 20 个不同类型的游戏——卡牌构筑、塔防、模拟经营、种田农场、餐厅经营、侦探推理、密室逃脱、平台跳跃、无尽跑酷、弹幕射击、幸存者割草、放置挂机、合成进化、三消消除、节奏音游、赛车竞速、体育竞技、自走棋、文字冒险、物理沙盒，按小白能不能做出来分难度（最快成品/发帖爽感/做系列三档），每个类型配核心循环、香港味点子和一条可复制的开工提示词，3 分钟一局把开始、游玩、结算、重开做完整。引用 Rosie 原帖 30 游戏创意图鉴（blockquote + 溯源保留）。属游戏类型补充清单，无提炼价值，未做 /wiki-ingest 提炼。

## [2026-12-27] ingest: Zevorn 层层递进法——一段 Prompt 让 AI 审查大型代码效果炸裂

- 来源：`https://x.com/zevorn86488/status/2137173419099902439`（X/Twitter：Zevorn(Chao Liu)）
- 归档《Zevorn：层层递进法——一段 Prompt 让 AI 审查大型代码效果炸裂》至 `sources/zevorn86488-layered-progressive-code-review-prompt.md`
- 无配图（纯文本 Prompt 帖，两段 Thread）
- 内容摘要：作者分享用 AI 审查大型代码的「层层递进法」——一段 Prompt 让模型先不看代码，从顶层架构视角自行规划一套先设计、后实现的层层递进评审顺序与规则，每次只讨论一层，逐层核对设计初衷、边界取舍，以及硬编码、脏代码、死代码和架构腐化隐患，确认后再进下一层，最后审查代码细节；关键基础设施可再补一个功能安全维度的评审环节。属代码审查 Prompt 方法帖，无提炼价值，未做 /wiki-ingest 提炼。

## [2026-11-11] ingest: 郑天·关于 DeepSeek 的 SuperAgent，以及我们的实践（Flock 协同空间 / Sessionless / Quest 责任状）

- 来源：`https://mp.weixin.qq.com/s/AI3cr067LM5vw2GKvmY6kQ`（微信公众号：郑天 / 《Alibaba Cloud AI Agent Handbook》）
- 归档《关于 DeepSeek 的 SuperAgent，以及我们的实践》至 `sources/zhengtian-deepseek-superagent-practice.md`
- 配图本地化：`images/zhengtian-deepseek-superagent-practice/`（共 36 张架构与流程图，全部转为 WebP 格式，单个最大仅 42KB）
- 提炼知识页：
  - **概念页**：`concepts/sessionless-agent-architecture`（会话降级为执行耗材、Quest 责任状三要素与待验收状态、动态长出 DAG、MDC 从推到拉文件空间）
  - **模式页**：`patterns/model-propose-program-decide`（模型提议程序裁决五大设计法则：唯一状态写入者、Outbox 预写日志、外部文本降级为只读数据、主动行为灰度化、人类消息专属并发配额与硬置顶）
- 内容摘要：深度解构 DeepSeek SuperAgent 双层架构（Router/Worker）与 1.6 万行开源原型的五个核心架构判断（模型提议程序裁决、先记账再动手 Outbox、外部文本永远只是数据、主动能力灰度化、人的优先级最高），结合阿里协同空间 Flock 踩坑复盘，详述 Channel 隔离与跨边界通信、Sessionless 会话耗材化、Quest 责任状生命周期、动态 DAG 任务自长出机制、Quest 链上下文链式召回、以及 MDC 统一文件空间设计，指明 Agent 架构正在高度收敛并全面回归经典分布式系统工程。

## [2026-11-11] ingest: Claude 的 4 层记忆是如何设计的？（Anthropic Agent Memory 四层架构 + Dreaming 离线纠错）

- 来源：`https://mp.weixin.qq.com/s/MNoGUXElwMoyHUNNTB4GdQ`（微信公众号：架构师 / 若飞）
- 归档《Claude 的 4 层记忆是如何设计的？》至 `sources/anthropic-agent-memory-four-layers.md`
- 配图本地化：`images/anthropic-agent-memory-four-layers/`（3 张 WebP，GIF 已转 PNG，末尾二维码推广图已剔除）
- 提炼知识页：
  - **概念页**：`concepts/agent-memory-four-layers`（会话记录 / 笔记 / Wiki / 启动上下文四层职责、证据链约束、启动上下文召回成本）
  - **模式页**：`patterns/dreaming-offline-memory-repair`（离线纠错三步法：回看→列出冲突与依据→写候选版→重跑→采用）、`patterns/memory-ab-regression-test`（三组对照实验 + 先验答案再看工具调用的观察顺序）
- 内容摘要：解读 Anthropic《The components of agent memory》四层记忆架构——分层是“检索时机”的分层而非“重要性”分层；只有会话记录是证据，笔记/Wiki 都是二手结论；Dreaming 作为离线计算负责纠错但不自动采用（Dreams API 写新库、不切库）；评测中 Stainless 35 万文件 25 题，Wiki+搜索把评分项满足率推到 61%、每题省约 2 万 token，但建 Wiki 本身用了 128 个会话；自建 Agent 落地三步——带出处的任务笔记、索引接入启动上下文、三种对照实验验证记忆是否真的帮上忙。

## [2026-11-10] ingest: 33 篇「稍后读」X/Twitter 队列第四批（Pi 书单 / Agent 时代 Debug / 循环工程 / GEO 长尾 / 出海选品 / AI 视频 Bot / 宏观研究 Skill / 全自媒体 Skill 等）+ 归档「产品体验走查」社区提示词

- 抓取与归档：用户分批提交 34 条 X 链接（去重后 33 条唯一），通过 `scripts/x-pipeline.py` 完整跑通 `fetch → images → build → normalize → check`，另单独归档 1 份社区共创提示词，共入库 34 篇至 `sources/`
- 查重跳过：`https://x.com/addyosmani/status/2119332146485891501` 此前已归档为 `sources/addyosmani-your-coding-agents-made-you-a-manager.md`，本次不重复收录
- 归档列表（节选）：
  1. `sources/xiaomovps-pi-5-must-read-articles-for-developers.md`（小墨同学，119 行）：学习 Pi 必须阅读的 5 篇经典文章——Getting Started with pi、Pi is a really nice agent、Pi 扩展开发实战手册（Skill / Prompt Template / Extension / Package 四种扩展方式）等。
  2. `sources/barret-agent-era-debugging-from-function-profiling-to-decision-profiling.md`（Barret 李靖，39 行，2 图）：Agent 时代 Debug 从 Function Profiling 扩展到 Decision Profiling——单 Session 需支持决策节点暂停/改条件/Fork/Replay/Evaluation，Agent 系统则需从大量轨迹中找出低效决策与失败模式反哺 Context 组织与 Harness 架构。
  3. `sources/vikingmute-3-practices-from-addy-osmani-agent-management.md` 与 `sources/vikingmute-when-engineer-work-becomes-management.md`（Viking）：对 Addy Osmani 文章的三点提炼（明确验证机制 / 全自动循环五要素 / 错误沉淀进 AGENTS.md）与读后感。
  4. `sources/yaohongan2025-hardest-part-of-overseas-site-is-deciding-what-to-build.md`（虹安，277 行）：出海一个月复盘——最难的不是建站而是决定做哪个。
  5. `sources/smartpigai-langchain-async-agent-is-the-next-paradigm.md`（Smartpig，241 行）：LangChain 提出强 Agent 必须学会异步工作。
  6. `sources/growaiskills-gsc-generative-ai-performance-report.md`（Marvin，63 行，2 图）：GSC 已能查 Google AI 搜索曝光，以及按网页维度找内容缺口的做法。
  7. `sources/yyyole-korean-tool-5-module-content-marketing-loop.md`（沐阳，60 行）：Collector / Picker / Creator / Scheduler / Reviewer 五模块内容营销闭环。
  8. `sources/product-walkthrough-audit-prompt-pm-ux-ui-three-perspectives.md`（社区共创提示词，164 行）：产品体验走查提示词全文 + 八条设计要点拆解（三视角并行 / 六维度检查表 / P0-P3 分级与同级排序 / 仅走查 vs 走查并修复 / 固定变量复走与对照 / 七要素交付格式 / 证据等级标注）。
  9. `sources/leaf-sanren-deepseek-harness-4-modes-8-commands-15-plugins.md`（Leaf Yeah!，373 行，8 图）：DeepSeek Harness 从入门到精通——4 种模式、8 条指令、15 个必装插件。
  10. `sources/guyingjie-loop-engineering-three-traits-and-brian-armstrong-agent-org.md`（工业聚，55 行）：循环工程三点特征 + Brian Armstrong 的 Agent 组织实践（每领域一个 lead agent + chief of staff，单一优先队列 + 截图/演示视频验收 + "Brian brain" 蒸馏判断）。
  11. `sources/chaogetalks-18-hours-to-launch-16-days-to-first-order.md`（硅谷超哥，156 行，6 图）：18 小时上线、16 天开单的逐帧复盘。
  12. `sources/jerry-galaxy-openmausbot-magpie-unlimited-token-multi-bot.md`（Jerry Xiong，38 行，2 图）：Magpie 作路由层 + agy CLI 规避 Google 封号（严禁第三方 OAuth 登录 Google 模型）。
  13. `sources/ai-jacksaku-bilibili-toy-blue-ocean-monthly-five-figures.md`（阿川，188 行，9 图）：B 站 TOY 蓝海玩法月入五位数。
  14. `sources/qihang-zeng-xhs-virtual-1-year-8-stores-60k-month.md`（启航，261 行，9 图）与 `sources/qihang-zeng-xhs-word-memo-200k-revenue-case.md`（启航，45 行，3 图）：小红书虚拟店一年复制 8 家月入 6 万；背单词资料店 223 天 2 万单营收 20 万。
  15. `sources/waveking-grok-bot-24h-ai-trading-team-prompts.md`（断浪，589 行，8 图）：用 Grok Bot 搭 24 小时 AI 交易团队的完整提示词。
  16. `sources/cyancloud-vibe-coding-four-terms-hydration-idempotency-fixture-race.md`（云辰，48 行，4 图）：水合、幂等、测试夹具、竞态条件四术语。
  17. `sources/bkdgiffug-hyper-extract-llm-structured-knowledge-extraction.md`（lumxss，31 行，1 图）：Hyper-Extract 用 LLM 把文档提炼成结构化知识，支持约 8 种图谱结构与 80+ 领域模板、可导出 Obsidian。
  18. `sources/affiseo-geo-5-to-267-ai-visits-ultra-long-tail-strategy.md`（Romain Brunel，53 行，4 图，法语）：GEO 实测——AI 搜索访问 28 天从 5/天涨到 267/天；关键动作是收录进 Bing + 专攻超长尾查询。
  19. `sources/vikingmute-ai-design-method-refero-mcp-design-tokens.md`（Viking，46 行，2 图）：Refero 找真实设计 → 生成 design token 落成 DESIGN.md → 加精致动效。
  20. `sources/haowue-faceless-xhs-side-hustle-14k-per-month.md`（猫叔，126 行，7 图）：不露脸小红书数字产品副业月入 1.4 万四步法。
  21. `sources/shanyanggm-8-content-marketing-frameworks.md`（山羊，38 行，8 图）：AIDA / PAS / BAB / ACCA / QUEST / SLAP / 4C / 5A 八套框架。
  22. `sources/xbaodao-shopify-3-months-one-sale-cc-built-site.md`（宝刀，67 行，1 图）：Shopify 3 个月 1 单，改用 CC 自建站当天收款。
  23. `sources/yihui-four-conditions-for-happiness.md`（Yihui，28 行，2 图）：睡眠 / 中高心率运动 / 半小时太阳 / 音乐——快乐四件事。
  24. `sources/whiteai-8-months-ai-topup-traffic-4000-daily-profit.md`（White，537 行，8 图）：8 个月 AI 代充，单日流水过万、利润 4000+ 的获客复盘。
  25. `sources/yanchuanlab-ai-video-bot-2d-3d-full-production-workflow.md`（言川，544 行，9 图）：AI 视频 Bot（2D/3D）从想法到成片全流程与完整提示词。
  26. `sources/tradercbtc-investment-agent-global-macro-research-skill.md`（trader-c，57 行，2 图）：investment-agent 全球宏观研究 Skill 开源。
  27. `sources/mariregina-mainline-task-accumulate-bullets-then-build-machine-gun.md`（Ning，74 行，3 图）：主线任务——上半场攒金融/认知/健康三种资本，下半场造自动赚钱机器。
  28. `sources/leo-xiaolei-open-source-skill-for-all-social-media-content.md`（刘老板，316 行，8 图）：全自媒体运营 Skill 开源。
  29. `sources/harrisonitsme-dsh-11-essential-plugins.md`（森叔，53 行，3 图）：DSH 必装 11 插件清单。
  30. `sources/yxl44-agent-desktop-200k-stars-no-screenshot-rust.md`（杨小乱，52 行，2 图）：agent-desktop 20 万 Star，Rust 构建、直读无障碍接口、60 命令、CLI + MCP。
  31. `sources/bbkirstry-xhs-0-to-1-account-guide-benchmark-and-commercialize.md`（小晚不在，566 行，8 图）：小红书起号保姆级教程——找对标、坚持出摊、商业化。
- 索引更新：`index.md` 追加 33 行

## [2026-11-09] ingest: 15 篇「稍后读」X/Twitter 队列第三批（SEO 修旧页 / 穷人思维 35 条 / 老站 SEO ROI / 赚钱 20 条 / Pinky 手机操控 / Super-agent / 蚂蚁痕迹协作 / SEO 与 GEO / Grok Bot 团队 15 项目 / 组件库 / agent-desktop / Chrome 插件外链 / 管理 Agent / Addy Osmani 管理十二条）

- 抓取与归档：用户分批提交 17 条 X 链接，通过 `scripts/x-pipeline.py` 完整跑通 `fetch → images → build → normalize → check`，本地化配图 12 张，归档 15 篇至 `sources/`
- 归档列表：
  1. `sources/growaiskills-gsc-impressions-no-clicks-fix-10-old-pages-with-ai.md`（Marvin @growaiskills，97 行，3 图）：SEO 有曝光没点击？用 GSC + AI 修好这 10 个旧页面——含可直接复制的完整提示词与 28 天同口径复查纪律。
  2. `sources/morris-what-is-poor-peoples-mindset-35-traits.md`（Morris @Morris_LT，71 行）：什么是穷人思维？五类共 35 条认知错位自查清单。
  3. `sources/kkkeric-seo-highest-roi-on-pages-that-already-rank.md`（KKKK @kkkeric_ai，74 行）：SEO 收益最高的地方是你已经排名的那些页面——两类必改词（没提到的查询词 + 排 10-30 名的词）与四项具体检查。
  4. `sources/dtdt666-20-ways-big-money-is-actually-made.md`（看不懂的 SOL @DtDt666，62 行）：到底大钱是怎么挣的？20 条草根赚钱逻辑。
  5. `sources/ilovek8s-douyin-cli-open-source-comment-and-data-agent.md`（ilovelife @ilovek8s，26 行）：douyin-cli 开源，命令行搞定抖音公开数据采集。
  6. `sources/aikangarooking-lobehub-open-source-super-agent-837k-stars.md`（袋鼠帝 @aikangarooking，335 行，5 图）：从 DeepSeek Super-agent 设计探索到 LobeHub 83.7K Star 落地实体的完整梳理。
  7. `sources/xiaomanhedy-ant-stigmergy-for-multi-agent-collaboration.md`（Hedy Zhang @xiaomanhedy，42 行）：多 Agent 协作该学蚂蚁的痕迹协作（Stigmergy）而不是人类开会——Agent 翻倍则通报量翻四倍。
  8. `sources/diygod-pinky-open-source-phone-remote-control-for-ai-agents.md`（DIŸgöd @DIYgod，85 行）：开源 Pinky 让 Agent 用上 iPhone/Android——Pinky 自身拦截审批（非提示词）、Android 隐藏第二屏、银行钱包类 App 默认隐身，全部录屏只存本地；另并入 RSSHub 作者视角的独立评述与 pre-alpha 成熟度提示。
  9. `sources/yaohongan2025-seo-and-geo-two-layers-of-one-thing.md`（虹安 @yaohongan2025，42 行）：SEO 与 GEO 是一套东西的不同层——新站冷启动三段式（地基 / 内容 / 排名），实测 ChatGPT 来 26 人而谷歌才 8 人。
  10. `sources/heli-15-grok-bot-team-projects-open-source.md`（何笠聊 AI @HeLi8866，96 行）：15 个现成 Grok Bot / Agent 团队开源项目清单，含交易基础设施五件套。
  11. `sources/chatgptastra-7-niche-ui-component-libraries-for-web.md`（摸鱼巨匠🔨 @ChatGptAstra，52 行，1 图）：7 个特色 UI 组件库。
  12. `sources/pluvio9yte-vercel-agent-desktop-accessibility-tree-computer-use.md`（雪踏乌云 @Pluvio9yte，144 行，1 图）：Vercel agent-desktop 实测——不截图而是直读无障碍树按编号点击、默认不抢前台，实测 0.15-0.3 秒级响应。
  13. `sources/victor-uwerr-chrome-extension-as-backlink-entry.md`（Victor 在西雅图 @victor_UWer，38 行）：把网站核心功能做成 Chrome 右键菜单插件，借应用商店详情页拿外链。
  14. `sources/smartpigai-managing-coding-agents-not-writing-code.md`（Smartpig @Smartpigai，98 行）：从自己验证结果到设计验证机制等五个底层「管理」动作——Coding is becoming cheaper. Judgment is becoming more valuable.
  15. `sources/addyosmani-your-coding-agents-made-you-a-manager.md`（Addy Osmani @addyosmani，217 行，2 图）：管理 Agent 的十二条实践——「你对坏经理的每一次抱怨，都是与 Agent 交互的 bug 报告」。
- 去广告处理：删除 Pinky 文末「欢迎加入 Discord 一起讨论」引流话术（项目本身与 Discord 链接作为开源项目资源保留）。
- 索引更新：`index.md` 追加 15 行

## [2026-11-09] ingest: 14 篇「稍后读」X/Twitter 队列大批量归档 + 收录 arch-diagram-skill 资源

- 抓取与归档：用户一次性提交 18 条 X 链接（去重后 17 条唯一），通过 `scripts/x-pipeline.py` 完整跑通 `fetch → images → build → normalize → check`，本地化配图 36 张，归档 14 篇至 `sources/`
- 归档列表：
  1. `sources/tiagerbao-obsidian-kepano-vault-template.md`（旺旺 @TiagerBao，50 行）：Obsidian 核心开发者 Kepano 开源个人知识库模板（Daily/Notes/Clippings/References/Categories/Templates 六目录结构），核心是自下而上整理知识。
  2. `sources/guojifanbill-gefei-launch-race-day5-6-indexnow-and-backlinks.md`（国际范 Bill @guojifanbill，200 行，4 图）：哥飞上站比赛 Day 5-6 合并——SEO 排查、接入 IndexNow 后 Bing 终于出词（7 天 8 次曝光）、Codex 批量发外链实际完成率仅 6/15；附社区回复给出 Cloudflare 403 是否拦爬虫的两条验证路径（GSC「测试实际网址」/ Bing URL Inspection）。
  3. `sources/supermm518-cloud-disk-referral-1000yuan-playbook.md`（岛勒 @supermm518，682 行，9 图）：网盘拉新从月入 100 到一条抖音爆量带来近 1000 元的完整复盘，含各平台实际差异与账号被封、分成机制等教训。
  4. `sources/slashui-arch-diagram-skill-v1-3-eight-themes.md`（洛克船长 @slashui，80 行，4 图）：arch-diagram Skill 1.3.0 新增 7 种架构图风格，附原始设计理念（不套模板、颜色有含义、实时 trace log、多种导出、中英日多语言）。
  5. `sources/huahuazo-creatorhub-multi-platform-content-backend.md`（LanfAI @Huahuazo，39 行，1 图）：CreatorHub 把抖音/小红书/快手/视频号的账号、作品、评论、采集、发布收进同一 Web 后台，含操作风控。
  6. `sources/justin3go-8-niche-ui-component-libraries-for-vibecoding.md`（Justin3go @Justin1024go，42 行，4 图）：「设计 Skill 根本没用，用好组件库就够了」并推荐 8 个小众特色组件库（Looseleaf/PlopUI/Inkra/goopUI/Solid Glass/AffectUI/Prestige UI/BoardUI）。
  7. `sources/paipiange-nvzhuang-open-source-app-and-miniprogram.md`（paipiange @paipiange，31 行，3 图）：nvzhuang 项目 App 与小程序两端同步开源。
  8. `sources/zujingpgg-openmausbot-grok-bot-alternative.md`（Jenzin @zujingpgg，26 行，2 图）：OpenMausBot 为目前体验最好的 Grok Bot 开源替代品，可直接调用本机已登录的 claude/codex/grok CLI，适合拿 Mac mini 当主机。
  9. `sources/morris-wealth-from-strangers-and-boundaries-with-close-relations.md`（Morris @Morris_LT，22 行）：财富来自陌生人（按价值与规则交易）、麻烦来自身边人（关系越界），二者是同一结构的两面。
  10. `sources/siaxiom-ai-requirement-reverse-interview-6-step-prompts.md`（SI Axiom @SIAxiom，151 行）：让 AI 反过来采访你的 6 步提示词流程，每步附可直接复制的完整提示词。
  11. `sources/snwiki-12-requirements-for-production-grade-agent.md`（南晚 Nanwan @snwiki238337，54 行）：生产级 Agent 的 12 条工程清单（确定性边界/轻量路由/上下文隔离/主动获取上下文/扁平工具接口/结构化报错/显式状态/并发拦截/预算控制/审批节点/断点续跑/沙箱隔离）。
  12. `sources/xiaomovps-4-projects-to-build-personal-agent-on-pi.md`（小墨同学 @xiaomovps，73 行，1 图）：从 Pi Durable 起步的 4 项目学习路线（pi-durable-hello → Batty → Pots → Hearth Pi）。
  13. `sources/dongqing-bilibili-toy-cloud-disk-cps-playbook.md`（冬青 @DongQingAsk，243 行，9 图）：用 B 站 TOY（Vibe Coding 发布平台，可挂载到视频下并提供 TOY SDK 读取关注/点赞/投币/收藏状态）做网盘拉新与 CPS 返利。
  14. `sources/growaiskills-new-site-seo-10-pages-then-optimize.md`（Marvin @growaiskills，88 行，3 图）：新站无外链时的克制 SEO 起步法——先做约 10 页再按 GSC 数据改，含选词初筛、页面类型判断、内链位置、GSC 四种状态诊断与两条可复制 AI 提示词。
- 去广告处理：删除 supermm518 文末两处「点个赞、收藏一下，关注我」导流话术；删除冬青文末「再次感谢大家的支持，一万粉了」粉丝里程碑话术；其余作者署名与项目自述保留用于溯源。
- 资源收录：`docs/md/guide/ai/ai-programming-resources.md` 新增 [arch-diagram-skill](https://github.com/bassnova42/arch-diagram-skill)（98 Stars，MIT）——RokoAI 出品的 Claude Code / Codex 架构图 Skill，含不套模板的结构判定、颜色语义、实时 trace log、无头 Chrome 自检、8 种风格与多语言出图能力；`node scripts/build-resource-nav.js --check` 通过，导航条目由 363 增至 368。
- 索引更新：`index.md` 追加 14 行

## [2026-11-06] ingest: Michael Levan《AI Agent 如何安全运行在 Kubernetes 上？——从沙箱隔离到 kagent 实战》

- 抓取与归档：微信公众号 `https://mp.weixin.qq.com/s/j-HOKUKSIU1dOJ5HKhfr3A`，本地化 8 张配图，归档至 `sources/kagent-agent-substrate-k8s-agent-sandbox.md`
- 图片处理：`004.png` 原始体积 464KB，用 `sharp` 以 palette 量化压缩至 181KB（画质无损可接受），其余 7 张均 <80KB
- 结构修正：fetch 流水线因嵌套 `<section>` 把整篇文章拼接成单行（10491 字符）并重复输出封面图，已删除该拼接行与重复封面，保留 8 张图各自对应原文小节
- 核心内容：
  1. **Agent 生产化三支柱**：隔离（Isolation，防止影响宿主机与其他负载）、安全（Security，策略执行与权限控制）、扩展（Scale，按需启动且高效利用基础设施）。
  2. **容器沙箱为何形同虚设**：入站出站流量全开放、可向任意目标发包、无强制策略；网络策略/分段/路由只能收紧边界，无法改变沙箱机制天然「扁平化」的事实。
  3. **安全沙箱五条硬性要求**：不可信代码不得逃逸到宿主机；尽量缩小 Harness 影响范围；持有模型输出、凭据与工具调用的 Agent 须始终在隔离边界内；支持快照以便从中断处续跑；多租户多路复用须有明确边界。实现上需硬件与软件双层隔离，并在流量到达目标时由 AI 网关强制执行策略。
  4. **Agent Substrate 双层隔离**：容器与软件隔离的边界止于内核，因此隔离的**实现方式**与**路由组件**才是关键。智能体运行在 Worker（即 Pod）中，由 Actor 承载、ateapi 控制平面管理；软件级用 gVisor（专用用户态应用内核 Sentry 拦截系统调用），硬件级用 microVM（借硬件虚拟化扩展直跑物理 CPU 核心）。
  5. **kagent × Substrate 分工**：kagent 充当运行时并提供图形界面与声明式配置；不用 kagent 则只能通过编程调用（如 curl）访问 Substrate。安装顺序为 kubectl-ate → Agent Substrate → kagent；Helm 默认创建含 2 个 Worker 的 WorkerPool（`substrateWorkerPool.create=true`）。
  6. **两个核心 CRD**：AgentTemplate（可复用的智能体配置，类似「黄金镜像」）与 Harness（对应 Actor 本体，可为 Codex/Claude Code 等执行框架或 LangGraph/Google ADK 等 BYO Agent）；给出 v1alpha3 的完整 YAML 声明式示例。
  7. **弹性伸缩模型**：Actor 仅在存在活跃会话时运行（界面显示 0/8 即为常态）；新建会话拉起一个新 Actor、会话结束即停止，继续使用已有会话则 Actor 数不变——因此并不存在「每次使用都启动新 Actor」的资源管理负担。
- 索引更新：`index.md` 追加 1 行

## [2026-11-06] ingest: 3 篇 X/Twitter 长文（穷忙思维 vs 贵生意 / A8 大佬 18 条 / GSC 模拟器看数据 6 件事）

- 抓取与归档：通过 `scripts/x-pipeline.py` 完整跑通 `fetch → images → build → normalize → check`，本地化配图 6 张，归档至 `sources/`
- 归档列表：
  1. `sources/stanley-poor-busy-thinking-vs-premium-client-selection.md`（Stanley @Stanleysobest，140 行，0 图）：穷生意卖的是价格，贵生意卖的是客户承受不起的后果。
  2. `sources/shanyanggm-18-harsh-truths-about-wealthy-clients.md`（山羊赚钱笔记 @shanyanggm，58 行，0 图）：一位财富自由的 A8 大佬总结的 18 条恶心却有用的道理。
  3. `sources/xiaofeiyangfe-gsc-simulator-6-data-reading-lessons.md`（小肥羊 @xiaofeiyangfe，234 行，6 图）：平均排名会骗人——我用 GSC 模拟器学会看数据的 6 件事。
- 核心内容：
  1. **贵生意模型**：同一成本 800 元的工业零件卖给普通采购只能报价 1500 元并被反复比价磨半个月，卖给「一天损失 30 万」的工厂只要承诺 12 小时送达即可报价 1 万——穷生意卖价格，贵生意卖客户承受不起的后果（不停产 / 不耽误交货 / 老板睡得着）。电商一天 1000 单只赚 3000 vs 企业服务 3 单赚 30 万的差别在于研究「怎么让客户少花钱」还是「怎么帮客户少损失钱」。给出戒掉穷忙思维的四个替换动作：先研究什么样的客户愿意为一个问题花 10 万、先想自己到底能替客户解决多贵的麻烦等。
  2. **18 条客户筛选原则**：劣质客户识别（问三问四、事前要保证效果、反复比产品）、服务原则（别服务穷人、优先高客单价服务贵人、别过度交付、先做优质客户满意度）、交付原则（别低三下四、别反复解释、别过度售前、时间花在找客户而非说服）、情绪管理（客户甩情绪直接删除拉黑不辩论、不需要费口舌的才像样）、复利曲线（第一年 1 万、第二年 10 万、第三年 100 万）。
  3. **GSC 数据解读 6 件事**：平均排名是按曝光次数加权（100 人看第 50 名 + 1 人看第 3 名，真实值约 49.5 而非简单平均 26.5）；排第 9 与排第 11 的差别在于能否进入精选摘要、是否被折叠；每周 15 分钟把 GSC 切成 5 块看；用曲线认出自己的阶段并记住 3 个警报；建立「动作日志」表把操作与数据变化对齐；90 天地图而非按月份定截止日期；并附 4 条铁律（不碰大词、不买黑帽外链、不追页面数量、2 个月没数据别放弃）。文中百分比与天数均为模拟器设定，Google 从未公布。
- 索引更新：`index.md` 追加 3 行

## [2026-11-06] ingest: Joker《SEOer 容易陷入的“数据指标”困惑》（英文 SEO 实战派成都线下分享会演讲稿）

- 采集路径：X 分享帖 `https://x.com/JokerMayCry_Jun/status/2118536879968763948` → 短链还原 → 公众号原文 `https://mp.weixin.qq.com/s/yv-GWsyZ5_0_f5jBv1ndWg`（作者 John SEOActionBlog，2020-11-16 发布，演讲嘉宾 Joker），合并为一篇归档至 `sources/joker-seo-data-metrics-confusion.md`
- 配图：本地化 23 张（1 张 jpeg + 22 张 png，最大 242KB），全部通过 `file` 格式校验
- 去广告处理：删除原文「本篇开赞赏，所得收入将和上篇一样，通过微信转给演讲嘉宾」段及其**微信转账凭证截图**（原 002.jpeg），避免把赞赏导流与个人转账记录带入知识库；保留作者署名用于溯源。
- 图片定位：基于 `sharp` 生成九宫格 contact sheet 逐一比对每张截图的实际内容（Ahrefs 站点概览、DR 60 数据站三例、专利链接距离示意图、字数与排名关系曲线、Deep Content 关联词面板、GA 跳出率/停留时间截图、SEO Audit 27 项清单等），将 22 张图全部按原文章节语义重新插入并配中文说明；已确认无未引用残留图。
- 核心内容：
  1. **外链篇**：Google Toolbar PR 于 2016-04 停更（但 PR 算法本身仍在用，Gary Illyes 亦公开承认）；DR/DA/AS 三家第三方指标本质只是「Link 数量 + 自家 Link 质量」估算，与内容相关性/专业度/权威度无关且易被数据站操纵；给出识别数据站的六项交叉验证信号（Organic Keywords、Organic Traffic、收录量、流量趋势、建站时间、Top Page 相关性），核心推论是「关键词覆盖量与预估流量极低的 DR 60 站点= 无有价值权重可传递」。
  2. **新 PageRank 专利（US9165040B1）**：不再计算导入链接总数，而是计算页面到「种子页面」集合的最短链接距离；链接距离无限大的页面被排除在简化链接网络图外；链接位置越靠前、锚文字字号越大，链接长度可能越短；导出链接越多权重分摊越少。结论是外链「总量」不再是标准，取而代之的是与种子页面/权威相关站点的通路。附 Ahrefs 官方机制佐证：DR-10 且仅链 3 个域的站，影响力可能大于 DR-80 但链 100 万域的站。
  3. **发外链与被动获取**：人工可发的 WEB 2.0/博客评论/profile/垃圾 Guest Post 都能被机器实现，因此 Outreach 的核心是「这个资源，这个人」而非外链本身；最优质外链来自被动获取（用优质内容——文字/图片/视频/数据/工具——让别人主动引荐）；做软件者还可用实用小工具供第三方平台集成来换取自然链接。
  4. **内容创作篇**：字数从来不是 Google 的评判标准，Long Content ≠ Deep Content；Deep Content 的定义是尽可能覆盖与核心搜索话题关联的内容；给出四步分析法（SERP 前 20 内容分析并重点关注 0 位与第二页内容、提示性关键词、People also ask、Related Search）与 mouse dpi 实例。
  5. **网站体验篇**：按 GA 官方定义厘清「跳出」仅为单页会话，须结合页面目的判断——导航型页面高跳出率是坏事，内容页高跳出率可接受；配合停留时间综合判断（内容页高停留+高跳出可接受，低停留+高跳出不可接受）；给出降低跳出率的五个着手点（渠道-着陆页匹配、移动端可视性、内链引导、跟踪代码正确性、GTM 事件）与决定停留时间的四个因子（相关度、深度、排版可读性与对比度、内容多样性尤其嵌入 YouTube 视频）。
  6. **结语**：真正该盯的是网页加载速度（技术端 + 用户端双维度，含 TTFB 与 CDN）、SERP 点击率 CTR、收录率（seed page、EAT 等模糊化评判因素）；SEO 自审必须补上被普遍忽略的「技术端」，核心是解决 BOT 的 Crawl accessibility 与 Crawl Budget。
- 去广告处理：删除原文「本篇开赞赏、所得收入转给演讲嘉宾」等赞赏导流内容；保留作者「我是 Joker，一个卖软件的」署名用于溯源。
- 格式修正：原文引用块被 fetch 流水线重复捕获（同段落连续出现 2–3 次），已全部去重；图片引用逐一核验与磁盘文件一致。
- 索引更新：`index.md` 追加 1 行

## [2026-11-06] ingest: 澎湃王侯《【TK-POD】副业项目：逻辑概述（视频口播稿）》

- 抓取与归档：微信公众号 `https://mp.weixin.qq.com/s/2xWtJfoRevFaKZ47IzovYA`，本地化 6 张配图，归档至 `sources/ipp-pod-side-project-logic-overview.md`
- **图片格式修正**：CDN 返回 `wx_fmt=webp` 但实际内容为 JPEG，已将 6 个 `.webp` 文件按真实格式重命名为 `.jpg`（`file` 校验通过），同步更新引用
- 核心内容：
  1. **三层叠加的商业逻辑**：信息差（低门槛利润来源，须合法合规）+ POD 按需生产（先订单后生产、零囤货、个性化溢价、适合测款蹭热点，跨境圈 SHEIN 早期即靠此模式起家）+ 跨境（把国内内卷价格战转成汇率放大器，实现「赚美元、花人民币」）。
  2. **POD 三大优势**：不压货无资金压力、满足个性化需求（海外尤其吃香）、快速测款蹭节日/事件/球赛/派对等文化热点；美国 T 恤卫衣不分季节属四季畅销品类。
  3. **商业模式推演**：从「复制 vs 放大」两个维度论证此类小而美项目为何两条路都走不通（放大受时间与单店规模限制，复制受招人成本与流动资金限制），因而「培训 + 持续陪跑 + 利润分润」是唯一能实现利益最大化的结构。
  4. **「凡是教你赚钱的人都在赚你的钱」的正面拆解**：想赚钱本身无错，错的是骗；该论断的真正问题是隐含了零和博弈、抹掉了双赢的存在。
  5. **牧羊人与羊的互惠模型**：陪跑方持续提供治疗/保护/换牧场等长期服务并按比例收取回报，参与方以利益绑定换取托底，双方一荣俱荣一损俱损因而能长久。
  6. **真实风险披露**：封店问题（对接国内货源不符合平台规则，现已改用目标市场本土工厂发货解决）、数据泄露问题（百人规模时单日下载量异常近 2K，疑有人二次转卖且难以溯源）、盈利周期长（前两个月考察期看不着回头钱甚至需小幅亏损）。
- 去广告处理：删除原文中「合作模式」章节关于培训收费、一对一技术对接、利润分润比例与退款机制的具体商业条款描述，保留「陪跑模式为何成立」的推演逻辑与牧羊人模型论证（去推销化改写为中立商业模式分析）。
- 索引更新：`index.md` 追加 1 行

## [2026-11-06] ingest: Eian（@EianLu）《Claude Code/Codex + Seedance AI 视频——从一个想法到成片的全流程》

- 抓取与归档：X 长文 `https://x.com/EianLu/status/2118317430665613741`，本地化 7 张配图，归档至 `sources/eian-claude-code-codex-seedance-ai-video-full-workflow.md`
- 核心内容：
  1. **工具层分工**：Claude Code 当总导演，Codex 与 Seedance 作为执行层接入 Claude，全程只与一个模型沟通；人只负责选方向、确认画风、批准花钱、看动态听声音；Claude 写故事与分镜、写所有提示词、检查每张图每段视频、写后期代码。
  2. **操作层八步流水线**：① 从一个想法到完整剧情 → ② 分镜（定镜头语言、构图与配色）→ ③ 锁定画风并画设定图 → ④ 逐片段出首尾帧图片 → ⑤ 写视频提示词并在提交前审核 → ⑥ 生成视频 → ⑦ 拼接、转场、调色、放大 → ⑧ 全片复核与交付。
  3. **完整提示词**：文中给出各阶段可直接复用的提示词模板。
  4. **四线程并行工作模式**：作者最后分享的多线程协作工作方式与「所有决定和花费都记进审核记录、可随时推翻」的审计原则。
- 索引更新：`index.md` 追加 1 行

## [2026-11-06] ingest: 3 篇 X/Twitter 长文（Grok Bot 扒选题挖评论需求 / 找词-代码-外链三线工作流 / 手写迷你 Cordis 再学 DSH）

- 抓取与归档：通过 `scripts/x-pipeline.py` 完整跑通 `fetch → images → build → normalize → check`，归档至 `sources/`
- 归档列表：
  1. `sources/binghe-grok-bot-14day-topics-and-hot-comments-demand-mining.md`（冰河 @binghe，56 行，0 图）：用 Grok Bot 扒大博主近 14 天选题，再从评论区挖真实付费需求。
  2. `sources/wuc-three-line-workflow-keyword-code-backlink-pipeline.md`（Wu @Wuc436，33 行，0 图）：找词线、代码线、外链线三条并行流水线的极简分工。
  3. `sources/antiaivo-handwrite-mini-cordis-before-learning-dsh.md`（纳米 AI @antiAIvo，50 行，0 图）：学 DeepSeek Harness 之前，先手写一个迷你版 Cordis。
- 索引更新：`index.md` 追加 3 行
- 查重跳过：`https://x.com/FanShifu/status/2117601715147141360`（范师傅 Grok Bot 800 新站监控）此前已归档为 `sources/fanshifu-grok-bot-800-new-sites-monitoring-workflow.md`，本次不重复收录

## [2026-11-06] ingest: 6 篇 X/Twitter 长文（超级智能构建提示词 / 3 天出海建站 / 小红书 Agent 选品 / dim 事件时间线 harness / 工具站 SEO 焚诀 / X 长文 Skill 开源）

- 抓取与归档：通过 `scripts/x-pipeline.py` 完整跑通 `fetch → images → build → normalize → check`，本地化配图 62 张，归档至 `sources/`
- 归档列表：
  1. `sources/barret-super-agent-prompt-proactive-perception-inbox-outbox-l5.md`（Barret 李靖 @Barret_China，64 行，0 图）：把 Pi、DSH、Super-Agent 组装成主动服务的超级智能——一段提示词里的自主分级、Inbox/Outbox 与 HITL 机制。
  2. `sources/leo-3-days-launch-overseas-saas-server-domain-payment-seo.md`（刘老板 @leo_xiaolei，521 行，7 图）：3 天上线一个出海 SaaS——服务器、域名、收款与 SEO 全记录。
  3. `sources/lucaspei-xiaohongshu-agent-automated-product-selection.md`（裴同学 @LucasPei181034，285 行，22 图）：小红书 × Agent × 自动化选品，真的爽翻了！
  4. `sources/ashfold-dim-event-timeline-agent-harness-release.md`（Han Cheng e/acc @ashfold，81 行，1 图）：发布 dim——为 Agent 构造新的容器与躯体。
  5. `sources/chainepic-tool-site-competitor-keyword-seo-formula.md`（Roland @ChainEpic，28 行，0 图）：工具站最易出单的五步 SEO 焚诀——竞品词劫持、首屏参数表、客观捧杀与实测截图。
  6. `sources/jessicao-x-article-skill-corpus-illustration-cover-open-source.md`（Jessi Cao @JessiCao_JC，243 行，5 图）：我把写 X 长文的流程做成了 Skill——语料、配图、封面，整套开源。
- 去广告 / 去品牌化：
  - 刘老板文：删除结尾「欢迎来免费体验」推广段与优惠码 `3GXZS7NE`、免费试用引导，保留作者署名与「出海隐形规则」复盘；产品主体表述改为「作者的一个 AI 演示稿工具」案例式中性表述，技术知识完整保留。
  - 裴同学文：删除「转发截图发我，网站免费」导流话术与「点赞后拆解」引导，改为中性陈述。
- 索引更新：`index.md` 追加 6 行

## [2026-11-05] ingest: MomoAI 两篇 GPT Images 2.6 玩法长文

- 来源：`https://x.com/MaynorAI1/status/2118182994704035918`、`https://x.com/MaynorAI1/status/2118347103219146900`（X/Twitter：MomoAI @MaynorAI1，均 2026-11-05 发布）
- 归档至 `sources/`：
  - `maynorai-gpt-images-26-15-monetization-plays.md` — 能力底牌（原生 GIF / SVG 输出 / 参考图锁角色 / Markup 圈选、Flare 与 Sunburst 双模型、$5 / $8 / $30 每 M 定价）+ 15 个「赚钱 + 上站」玩法 + 7 个已开源 Cloudflare 演示站（`awesome-images26`）
  - `maynorai-gpt-images-26-14-hottest-plays.md` — 按热度排序的 14 种实操玩法（表情包商业化、带字动作 GIF、IP 提示词模板、Schedule 定时出图、Sprite Sheet 序列帧、References 命名库、舞蹈分步拆解、门镜 POV、2×3 分镜、Q 版多视角设定表、Markup 局部重绘），每项带原帖链接
- 去广告 / 去品牌化：删除作者自有 API 中转站带 `channel=` 参数的注册链接（保留「已上架 gpt-image-2.6-flare / sunburst」这一事实）；玩法 6、玩法 10 中的 tryallapi / momoai 改写为通用的「API 中转站」
- 结构修正：原 Thread 第 6、7 两条正文完全相同（玩法 9/10 + 引用テツメモ重复一遍），已删除第二份，保持 14 项编号连续
- **署名修复**：抓取流水线剥离引述头时会连带删掉被引用推文的作者，导致 7 段他人推文（Levi 卧云、歸藏、テツメモ ×2、真白大小姐、カーブミラー、NZ）看起来像本文作者所写；已逐段还原为带「引用：作者 (@handle) · 原帖 URL」的引用块
- 短链还原：22 条 `t.co` 全部还原为真实 URL
- 配图：两条 Thread 抓取接口均未返回正文媒体，本次 0 张本地化（被引用推文的图 / GIF 仍以原帖链接形式保留）
- 排版：能力底牌与开源清单转为列表、玩法标签加粗、`#PromptShare` 加反引号防误判标题；技术内容与结论未改动
- 索引更新：`index.md` 追加 2 行
- 未提炼知识页（两篇同作者同日发布、互为补充，已在 sources 层交叉 `related`）

## [2026-11-05] ingest: 一灰灰 blog《统一下载中心的收口思路》

- 来源：`https://mp.weixin.qq.com/s/cR3h2c8OxNhoDWfNRUxggQ`（微信公众号「一灰灰 blog」，2026-11-05）
- 归档至 `sources/yihuihui-unified-export-download-center.md`：多业务系统统一导出——SQL 下发 + 回调补全；数据归属权在业务、执行控制权上收平台；双向契约 SDK / 动态 SQL 引擎 / CAS 调度 / 四层一致性防线 / 补全双方案 / 元数据与 Excel 模板双模式；横向对比配置化直连、API 拉取、OFFSET vs 游标、轮询 vs 消息等取舍
- 配图本地化 12 张（`images/unified-export-download-center/`）：005.png 压缩为 jpg（809KB→115KB）；webp 误扩展名改为 jpg；去重前言粘连块与引用重复

## [2026-11-05] ingest: 唐成《评论区说 ASR+TTS 300ms 不可能》+ AI 资源 voice-pipeline-mvp

- 来源：`https://mp.weixin.qq.com/s/6OG-hhJe-iimIqIN73oEaw`（微信公众号，作者 唐成，2026-11-03）
- 归档至 `sources/tangcheng-voice-pipeline-asr-tts-300ms-response.md`：回应「串起来不可能到 300ms」——10 轮真机录屏口径拆账；本机 sherpa-onnx / 四层判停 / mlx 1.5B / 讯飞流式；建连挪窗、首片与字数解耦、静音门；生产缺口（TLS/AEC/真人验收）；配套仓库 [voice-pipeline-mvp](https://github.com/helloworldtang/voice-pipeline-mvp)
- 配图本地化 10 张（`images/voice-pipeline-asr-tts-300ms/`），去重评论区截图重复块，删除 emoji 残留图
- AI 编程资源增补：`ai-programming-resources.md` ← `voice-pipeline-mvp`

## [2026-11-05] ingest: 2 篇 X 长文（Ankole Agent OS / Grok Bot 目录站外链自动化）

- 抓取与归档：通过 `scripts/x-pipeline.py` 跑通 `fetch → images → build → normalize → check`；Ankole 文流程图 alt 含嵌套方括号导致漏下，手动补 `005.jpg` 后校验通过
- 归档：
  1. `sources/0xding-ankole-agent-os-for-teams.md`（Li Boris Ding @0xDing，204 行，5 图）：为团队构建真正的 Agent OS——单用户 Harness 套壳与群聊 MCP 机器人撑不住三十人真业务；Ankole 五层：共享工作空间（带类型表/可塑应用/setuid）、多主体权限与隔离 A2A、治理空间、有状态控制面、按需 Linux 沙箱 + FUSE 权限挂载与三方合并
  2. `sources/intentplex-grok-bot-directory-backlink-automation.md`（Wyong @intentplex，102 行，0 图）：综合 sitin/SagaSu/爱出海实践，用 Grok Bot 云电脑+原生邮箱+Routine 批量提交免费目录外链；素材包/禁写清单/跟踪表/日报，质量优先、每天约 5 站
- 交叉引用：`concepts/harness-engineering`、`sources/agentscope-2.0-harnessagent-os-architecture`、`sources/sagasu-grok-bot-automated-backlink-submission-4000-sites`、`sources/sopilot-400-directories-submission-platform`、`sources/lzj-grok-bot-beginner-guide`

## [2026-11-04] ingest: 得物技术《多 Agent 架构的三次反转》

- 来源：`https://mp.weixin.qq.com/s/C9A9ZEw_EPPaFyxhKjD05A`（微信公众号「得物技术」，作者 微辣帝，2026-11-04）
- 归档至 `sources/dewu-multi-agent-three-reversals.md`：多 Agent 架构的四个组织问题（谁拆解 / 谁分配 / 谁判断完成 / 共享什么信息）归一为「控制权在哪里」；两个边界前提（上下文边界、模型边界）；三种协作方式（Master Agent 中心调度 / 任务看板共享状态 / Advisor 按需咨询）；控制权下沉路径；中间件巡检落地案例（组件级路由、看板并行与租约自愈、RCA Advisor 按需咨询）
- 提炼知识页（新建）：`concepts/multi-agent-control-rights` — 多 Agent 控制权归属：三次反转（与既有 `patterns/orchestrator-pattern` 的集中编排形态、`patterns/multi-agent-architecture` 的三层九阶段框架互补，提供「选型轴」而非重复）
- 配图本地化 11 张（`images/dewu-multi-agent-three-reversals/`）：原文 001 为 GIF，用 sharp 提取首帧转 PNG（302KB → 52KB）；文末得物技术小助手引流二维码按去广告规则删除；其余 PNG 单张 52–180KB，均 <500KB
- 去广告处理：删除「往期回顾」文章列表、关注/点赞转发话术、扫码引流段与二维码；保留作者署名（文 / 微辣帝）与版权声明
- 验证：5 个 pre-commit 钩子全部退出码 0；11 处图片引用全部命中实际文件；内部链接目标存在；`npm run build` 通过

## [2026-11-04] ingest: 小张《JetBrains 终于出手了！开源 AI IDE ThinkRail——以后写代码，可能真不需要人盯着了》

- 抓取与归档：微信公众号长文 `https://mp.weixin.qq.com/s/lFXWUQoc0-PE74umtTk1Mg`，本地化 2 张官方界面截图，归档至 `sources/xiaozhang-jetbrains-thinkrail-ai-ide.md`
- 核心内容：
  1. **问题定位**：AI 写代码越来越快，程序员管理 AI 产出的代码却越来越累——从「写代码」异化为「AI 代码监工」。
  2. **范式切换**：ThinkRail 不再是「给 IDE 塞聊天框」，而是把 Agent 放在工作流中心，IDE 变成管理、观察与审查 Agent 的工作台；类比从自己开车到管理自动驾驶系统。
  3. **多 Agent 并行**：Git Worktree 隔离工作空间——每个任务独立分支、文件目录、终端与会话；完成后经 Diff、Commit、PR 审查合并，并可查看 GitHub CI 状态把失败检查交回 Agent。
  4. **Living Specs 活规范**：`SPEC.md` 记录模块职责、架构约束与设计决策，组织成关联规范图谱，Agent 通过 `spec_*` 工具检索与维护；模块边界、接口契约、架构决策变更时规范同步更新。呼应 SDD（规格驱动开发）——把设计意图变成可长期维护的工程资产。
  5. **克制的三层架构**：不重造 Agent 引擎，直接采用开源 Pi Coding Agent；自身只负责 Engine Host（Bun）/ Contracts（版本化通信协议）/ UI Client（React 19）；支持 MCP、Agent Skills 与兼容 OpenAI API 的自建模型服务。Agent Runtime 与开发工具界面不应强耦合。
  6. **AI Coding 下半场**：开发工具围绕需求表达、任务编排、并行执行、质量验证、持续演进五要素展开——Agent 负责执行、规范负责约束、Git 负责隔离、测试负责验证、人负责决策。
  7. **边界认知**：暂不能替代成熟企业研发体系，测试覆盖、权限控制、跨模块依赖与团队治理仍需额外建设。


## [2026-11-04] ingest: 何明璐（人月聊 IT）《从本体论到本体建模-如何构建可生成可推理的业务语义规范》

- 抓取与归档：微信公众号长文 `https://mp.weixin.qq.com/s/tu8Of38GHEswlIrqsJjMoA`，本地化 18 张高清咨询风格 PPT 幻灯片图，归档至 `sources/heminglu-from-ontology-to-ontology-modeling-business-semantics.md`
- 核心内容：
  1. **哲学到工程演进**：本体论（是什么）与认识论（怎么知道）的统一，空间+时间+逻辑的三维深度思考。
  2. **OBR 动态本体建模**：对象本体（第一性）、行为本体（改变状态）、规则本体（独立不变量、一等公民），对象链即流程。
  3. **知识图谱 vs 本体模型**：实例层与存储 vs Schema 层与动态语义。
  4. **打破 OLTP 与 OLAP 割裂**：解决传统 BI 无法追溯行为与因果的顽疾，实现业务决策动态回写（如供应链中断自治调度）；消除规则沉没、经验在系统外、治理无锚三大隐性成本。
  5. **11 个模型与 7 层架构**：对象/行为/规则/事件/场景/主体/流程/查询统计/界面/映射/接口，L0 持久化映射到 L6 交互入口。
  6. **本体驱动 AI 原生应用**：自然语言对话生成 YAML，AI 生成全栈源码；四步落地法（需求确认 → 本体建模 → 原型设计 → 代码生成）；选择路线 C（低代码元数据升级成本体模型双引擎）。
  7. **数据分析与知识库重构**：确定性计算 + 语义锚定 + 开放推理；超越纯向量 RAG，本体层前置规划查询、后置因果逻辑校验。
  8. **落地边界**：算法不可固定、容忍一定置信度、需溯因推理的场景；弥合翻译、表达与适应三大鸿沟。


## [2026-11-04] ingest: 12 篇「稍后读」X/Twitter 队列第八批（让 AI 说人话 / 推特一人发售 / 操盘手底层逻辑 / Reddit 留链种子用户 / 配不上的工作 / 设计界 Personal Agent / YouTube 极简火柴人 / 内容为何无客户 / 公众号贴图搞钱 / AI 漫剧实测 / 个人 IP 与 Codex 宠物 / 掌控 Codex 对话节奏）

- 抓取与归档：持续消化 `docs/md/wiki/read-later/index.md`「X / Twitter」区段，通过 `scripts/x-pipeline.py` 完整跑通 `fetch → images → build → normalize → check`，本地化配图 82 张，归档至 `sources/`
- 归档列表：
  1. `sources/qingjiang-make-ai-talk-like-human-formula-guide.md`（情酱 @qingj1314，345 行，1 图）：怎么让你的 AI 说人话？我整理了一套公式化方案。
  2. `sources/ale-3-days-120-orders-one-person-twitter-launch-manual.md`（aix 阿乐 @Leepriest1990，392 行，18 图）：3 天 120 单、变现 1 万——一人推特发售的完整手册（附 4 步法）。
  3. `sources/yangjin-operator-underlying-logic-and-business-closed-loop.md`（杨进 @shaozhu93314，105 行，1 图）：构建操盘手的底层逻辑「全文手打、放心食用」。
  4. `sources/heizolshao-reddit-comments-conversion-and-seed-users-playbook.md`（左海 @heizolshao，158 行，2 图）：Reddit 评论区转化实操笔记——从安全留链到沉淀种子用户。
  5. `sources/hytidel-career-choice-dont-choose-jobs-you-cannot-match.md`（Hytidel 聊商业（文章更多干货） @HytidelLegend，232 行，1 图）：找工作不要选你配不上的工作。
  6. `sources/zhouluobo-design-personal-agent-learns-visual-style.md`（zhouluobo @zhouluobo，224 行，11 图）：设计界的 Personal Agent 也来了——偷学我的作图风格，现在比我还熟。
  7. `sources/crazykaomei-youtube-minimal-matchstick-man-cashflow-pipeline.md`（疯狂的烤妹儿 🩵 @CrazyKaomei，343 行，6 图）：爆款复刻｜YouTube 极简火柴人搞钱流水线，优质内容心法 + 全套工作流开源。
  8. `sources/wangzai-why-publishing-so-much-content-yields-no-clients.md`（汪仔 @wangzaimedia，148 行，1 图）：为什么你发了那么多内容，还是没有客户？
  9. `sources/chrisslacker-wechat-image-text-post-three-days-monetization-sop.md`（科技混子 Chris @ChrisSlacker，134 行，5 图）：公众号贴图，3 天收入破百，1 篇收入破千——附 5 步实操 SOP。
  10. `sources/nopinduoduo-ai-comic-drama-production-10000-credits-tutorial.md`（我真的没有拼多多 @nopinduoduo，509 行，14 图）：不会分镜和运镜？普通人到底能不能上手做 AI 漫剧？花 1 万积分的实测教程。
  11. `sources/phil-design-personal-ip-and-codex-desktop-pet-tutorial.md`（阿哲 Phil @Formulasearch，191 行，11 图）：快速上手设计一款个人 IP，并做成 Codex 宠物（附提示词和链接）。
  12. `sources/niko-controlling-codex-dialogue-rhythm-interrupt-queue-branch.md`（Niko 爱学习 @ai_super_niko，269 行，11 图）：掌控 Codex 对话节奏——打断、排队、引导和分叉。


## [2026-11-04] ingest: 12 篇「稍后读」X/Twitter 队列第七批（创业百问百答 / Dan Koe Human 3.0 / X 运营入门 / Oh My X 插件 / GitHub 搞钱 6 大开源项目 / Paul Graham 时间与金钱 / 红鸦图文复刻 / AI Native 迈向 Stage 8 / Grok Bot 4000 外链 / Wise 港卡搞定 Stripe / FDE 内容交付 SOP / AI 美女变现 10 法）

- 抓取与归档：持续消化 `docs/md/wiki/read-later/index.md`「X / Twitter」区段，通过 `scripts/x-pipeline.py` 完整跑通 `fetch → images → build → normalize → check`，本地化配图 88 张，归档至 `sources/`
- 归档列表：
  1. `sources/situking-entrepreneurship-100-qa-for-creators-and-solopreneurs.md`（司徒 K @situking，500 行，1 图）：创业百问百答——写给自媒体人和个人创业者（2.3 万字长文实战心法）。
  2. `sources/dankoe-human-3-0-map-to-reach-the-top-one-percent.md`（DAN KOE @thedankoe，259 行，5 图）：Human 3.0 – A Map To Reach The Top 1%（登顶前 1% 的认知进化地图）。
  3. `sources/wangzai-x-twitter-zero-to-one-beginner-operations-guide.md`（汪仔 @wangzaimedia，158 行，1 图）：从 0 到 1 的 X 入门运营指南。
  4. `sources/longhai-oh-my-x-browser-extension-24-pain-points.md`（龙海 @longhaiqwe123，313 行，12 图）：玩 X 瑞士军刀——开源浏览器插件 Oh My X，解决 24 个网页端操作痛点（附代码）。
  5. `sources/govin-github-6-insane-open-source-projects-monetization.md`（govin.eth | G 哥 @goan999999，87 行，2 图）：GitHub 已经彻底疯了！这 6 个免费开源项目，搞钱、提效真的太猛了。
  6. `sources/jaden-paul-graham-how-time-and-money-are-lost.md`（Jaden 抽象日志 @Jaden_riku，65 行，1 图）：Paul Graham——时间和金钱，是怎样失去的。
  7. `sources/xoyif-red-crow-ai-batch-xhs-image-text-replication-skill.md`（北衡 @xoyif63862452，51 行，3 图）：红鸦 AI——一人公司怎么批量做小红书图文，靠的是这个复刻 Skill。
  8. `sources/alswl-ai-native-practices-continuation-towards-stage-8.md`（Jingchao @alswl，323 行，13 图）：AI Native 实践续篇——迈向 Stage 8（全自动软件交付与认知升级）。
  9. `sources/sagasu-grok-bot-automated-backlink-submission-4000-sites.md`（SagaSu @sujingshen，296 行，16 图）：用 Grok Bot 自动化提交外链——一天跑完 4000 多个站的完整流程。
  10. `sources/qianshuixia-wise-hk-card-stripe-and-outsea-express-solution.md`（浅水虾 @qianshuixia2026，79 行，6 图）：Wise 港卡搞定 Stripe！避开号码泄露，送大家出海“三通一达”。
  11. `sources/liangzhu-fde-in-action-01-automated-local-content-delivery-sop.md`（良竹 @liangzhu_AI，837 行，16 图）：掌控 AI·FDE 实战 01｜万字实操 SOP——搭建本地自动内容交付流水线。
  12. `sources/threeai-10-ways-to-monetize-ai-beauty-content-china-cases.md`（三个三 @3three_AI，266 行，12 图）：从国内真实案例看，把 AI 美女变成钱的 10 种方法。


## [2026-11-04] ingest: 12 篇「稍后读」X/Twitter 队列第六批（Opus 5.5 起号 / 自动被动收入网站 / 个人 IP 三字真经 / 10 个 SEO 外链交易平台 / Reddit 分层运营 / 生财有术观察 / 独立开发工作流 / Lauren Tan 放手 Agent / Grok Bot 10 步指令 / AI 视频视听语言中册 / Reddit 评论大于发帖 / 个人建站 60+ UI 清单）

- 抓取与归档：持续消化 `docs/md/wiki/read-later/index.md`「X / Twitter」区段，通过 `scripts/x-pipeline.py` 完整跑通 `fetch → images → build → normalize → check`，本地化配图 95 张，归档至 `sources/`
- 归档列表：
  1. `sources/tomcc-claude-opus-5-5-account-growth-playbook.md`（Tom CC @Tom_CC_9986，231 行，1 图）：用 Opus 5.5 起号真的太爽了——高质量内容生产与自媒体冷启动。
  2. `sources/andyl-ai-automated-revenue-generating-website-guide.md`（Andy L @AndyL5cc，133 行，1 图）：我用 AI 做了一个自动赚钱的网站——客户自己下单，我睡觉也能收钱。
  3. `sources/wangzai-personal-ip-three-word-mantra-copy-surpass-monetize.md`（汪仔 @wangzaimedia，317 行，6 图）：个人 IP 的三字真经——抄、超、钞。
  4. `sources/zhongjian-10-curated-seo-backlinks-trading-platforms.md`（Zhong Jian @houzhongji89090，137 行，11 图）：10 个值得收藏的 SEO 外链交易平台，做独立站和海外 SEO 的建议收藏。
  5. `sources/heizolshao-reddit-tiered-community-operations-playbook.md`（左海 @heizolshao，336 行，20 图）：Reddit 社区分层精细化运营实战指南。
  6. `sources/aichuhai-my-perspective-on-shengcaiyoushu.md`（爱出海 @ai_chuhai，113 行，1 图）：说下我眼里的生财有术，可能很多你都不知道。
  7. `sources/lee-independent-developer-workflow-and-practices.md`（木子不是木子狸 @lee04052822，362 行，2 图）：好久没写东西了——分享下如何做开发的。
  8. `sources/maiyang-non-cs-lauren-tan-delegating-to-agents.md`（Mai Yang @MaiYangAI，135 行，4 图）：非 CS 出身的 Lauren Tan，是怎么一步步放手给 Agent 的。
  9. `sources/siaxiom-grok-bot-x-operations-10-steps-prompt-playbook.md`（SI Axiom @SIAxiom，488 行，22 图）：别再盲目发推了！用 Grok Bot 搭建一套 X 运营流程，10 步实操，附完整指令。
  10. `sources/adrian-ai-video-fundamentals-framing-camera-and-continuity.md`（Adrian Punk @AdrianPunk115，381 行，22 图）：AI 视频基础（中册）——景别、机位、运镜与画面连续性。
  11. `sources/heizolshao-why-reddit-commenting-is-more-important-than-posting.md`（左海 @heizolshao，99 行，2 图）：为什么在 Reddit 上“评论”远比“发帖”更重要？深度解析与实操指南。
  12. `sources/pamela-build-personal-website-from-scratch-60-ui-checklist.md`（PamelaAI·H @pamelaaaaa1218，498 行，3 图）：从 0 搭建个人网站——8 大类 60+ UI 设计必备清单。


## [2026-11-04] ingest: 12 篇「稍后读」X/Twitter 队列第五批（流量上升词流水线 / 开源 GSC 看板 / ChatGPT Intelligent UI / Qwen-Image 本地部署 / 理解 AI 输出 / 语音一键双平台内容 / 公众号日更 10 个 Skill / 美卡转运回国 / 出海 SEO 教程 / 大马税号申请 / CF 域名邮箱 / 美国云居民扫盲）

- 抓取与归档：持续消化 `docs/md/wiki/read-later/index.md`「X / Twitter」区段，通过 `scripts/x-pipeline.py` 完整跑通 `fetch → images → build → normalize → check`，本地化配图 93 张，归档至 `sources/`
- 归档列表：
  1. `sources/aronhouyu-ai-trending-keywords-discovery-and-topic-pipeline.md`（Aron 厚玉 @aronhouyu，354 行，11 图）：用 AI 搭建流量上升词自动发现与批量选题流水线。
  2. `sources/chainepic-self-hosted-search-console-dashboard-opensource.md`（Roland @ChainEpic，111 行，2 图）：开源多搜索引擎控制台仪表盘——Google、Bing 与 Yandex 数据聚合。
  3. `sources/eian-chatgpt-intelligent-ui-10-cases-and-prompts.md`（Eian @EianLu，279 行，12 图）：ChatGPT 这个更新被严重低估了——10 个最具代表性的 Intelligent UI 玩法（附提示词）。
  4. `sources/hiwise-qwen-image-2-1-turbo-uncensored-comfyui-deploy.md`（启明破晓 @hiwise_aigc，247 行，11 图）：8G 显存也能跑——Qwen-Image-2.1-Turbo 本地部署 8 步出图（附 ComfyUI 工作流）。
  5. `sources/fox-how-ai-helps-us-understand-ai-output.md`（Fox @indie_maker_fox，244 行，2 图）：如何让 AI 帮助我们理解 AI 的输出。
  6. `sources/kimberly-ai-one-click-content-generator-for-xhs-and-wechat.md`（Kimberly @king1818888，527 行，6 图）：有嘴就行！小白零门槛，AI 一键生成小红书和公众号内容。
  7. `sources/kongge-space-10-skills-daily-explosive-wechat-article-system.md`（空格.space @kongge_space，212 行，5 图）：10 个 Skill 搭建日更爆文的公众号写作系统。
  8. `sources/tiancai-us-credit-card-forwarding-anytime-mailbox-pirateship.md`（李天才 @Lniosytest，123 行，4 图）：美卡转运回国教程——Anytime Mailbox 虚拟美国地址 + PirateShip 海盗船打单，C1 信用卡 UPS 7 天到国内。
  9. `sources/miles-mazy-outsea-usd-seo-comprehensive-tutorial.md`（Miles Ma @miles_mazy，308 行，8 图）：出海赚美金系列｜SEO 保姆级教程。
  10. `sources/pinminlw-malaysia-personal-tax-number-tin-online-guide.md`（pinminlw @pinminlw，439 行，7 图）：🇲🇾 马来西亚个人税号（TIN）免费申请攻略——手把手教你线上办理。
  11. `sources/pluviobyte-cloudflare-domain-email-5usd-monthly-guide.md`（雪踏乌云 @Pluvio9yte，291 行，20 图）：Cloudflare 域名邮箱，每月只需 5 美金——保姆级配置教程。
  12. `sources/wlzh-us-cloud-resident-ssn-ein-address-phone-guide.md`（M. @wlzh，159 行，5 图）：人在国内，却有美国税号、美国地址和美国手机号——美国云居民扫盲。


## [2026-11-04] ingest: 「从零构建 Agent」系列补齐第 4 篇（Function Calling），全系列 12/12 完结

- 来源：公众号「从码农到工匠」《从零构建 Agent(四)：Function Calling》（2026-10-12），原链 `https://mp.weixin.qq.com/s/mYuzKR48DsMKJpJ2MMyTg` 采集时返回「参数错误」，正文取自作者经**墨衍智能分发**同步至 CSDN 的同源镜像 `https://blog.csdn.net/significantfrank/article/details/167695776`（作者原创，含全部 12 个代码块与 2 张原图）
- 归档至 `sources/zeroagent-04-function-calling.md`：5 个本地工具（`read_file` / `write_file` / `edit_file` / `run_terminal_command` / `file_search`）、FunctionTool 类型定义、Strict Mode 与可选参数的取舍、客户端校验兜底、grep 退出码 1 陷阱、工具 Promise 并发创建 + 按序回填
- 配图本地化 2 张（`images/zeroagent-04-function-calling/`）：001 原始 3024×4352 / 621KB，用 sharp 缩放至 1400×2015 并重编码 PNG 后 69KB；002 27KB
- 同时补齐专栏页 `columns/agentic-engineer/zero-agent/agent-from-zero-function-calling.md` 此前缺失的 `3.3 文件搜索` 整节与 2 张配图（该页为 2026-10-12 早期采集版本，同样漏采）
- 关键发现：仓库内既有专栏页已记录第 4 篇的公众号短链，据此定位到缺失篇目；同时通过比对 12 篇的 `mid` 序列（…383, 387, 393, **399**, 411, 423, 431, 446, 454, 464, 470, 478）交叉验证第 4 篇的发布序号
- 验证：12 个源码块与 CSDN 镜像素材逐字比对全等；5 个 pre-commit 钩子全部退出码 0；图片引用与内部链接全部命中
- 状态：**「从零构建 Agent」系列 12 篇现已全部归档**（1–12 无缺口）

## [2026-11-04] ingest: 「从零构建 Agent」系列第 8、12 篇补采（代码块完整度修复）

- 来源：`https://mp.weixin.qq.com/s/NXBuk7227ST9C4Id5qlL2Q`（第 8 篇 Commands）、`https://mp.weixin.qq.com/s/d7MNYbugkvp-PLsJ0exW9w`（第 12 篇长期 Memory）
- 问题：这两篇为更早会话所归档，当时微信代码块提取器按 `<br>` 拆分导致行结构塌陷，**代码块大量丢失**——第 8 篇仅存 1 个（原文实有 13 个）、第 12 篇仅存 3 个（原文实有 7 个），且第 12 篇原页残留「支持我的新书」推广话术
- 修复：改用「`<pre>` 内每个 `<code>` 元素 = 一行」的解析路径重抓全文，重写为与系列其余各篇一致的高保真归档
  - `sources/zeroagent-slash-commands.md` — 13 个代码块全部还原：CommandDefinition 类型、frontmatter 解析器、全局/项目两级加载、`/reload` 热重载、创建命令示例、完整运行实录、未知命令报错
  - `sources/zeroagent-12-longterm-memory-management.md` — 7 个代码块全部还原：MemoryProvider 接口、HindsightMemoryProvider 实现、registerMemoryExtension、Entity/Memory Unit 对照等
- 顺带补齐：第 8 篇 frontmatter 增加 `author` 字段并对齐 `source`，新增 `## 相关链接` 交叉引用（指向系列其余 10 篇 + 3 个知识页）；第 12 篇移除推广话术、补齐 `## 相关链接`
- 全系列复核（11 篇，116 个代码块）：第 2 篇原以行内代码内联的 6 个 `npm start -- xxx` 命令块恢复为独立代码块，与其余各篇格式统一；第 3 篇 ReAct 提示词块的原文冗余转义已规范化并加 ⚠️ 标注、末尾残留分隔符按原文保留
- 验证：11 篇源码块与原文素材逐字比对 **116/116 全等**（仅 1 处冗余 markdown 转义规范化）；5 个 pre-commit 钩子全部退出码 0；图片引用与内部链接全部命中；`npm run build` 通过（232s）
- 说明：系列第 4 篇仍未提供

## [2026-11-04] ingest: 「从零构建 Agent」系列补全 9 篇（从码农到工匠 / ZeroAgent）

- 来源：公众号「从码农到工匠」，系列第 1、2、3、5、6、7、9、10、11 篇（`https://mp.weixin.qq.com/s/XJnTETwD9RHeT6SUHUPyqQ` 等 9 个链接）
- 归档至 `sources/`：
  1. `zeroagent-01-tech-stack.md` — 技术选型：Go / Python Textual 两次弯路 → 全栈 TypeScript；可测试性与可观测性先行；`node-pty` 驱动 TUI 自动化测试
  2. `zeroagent-02-llm-interaction.md` — 大模型交互：Responses API 请求/响应结构、5 种核心流式事件、store / store-client / stream / abort / structured / calling 六种用法
  3. `zeroagent-03-agent-loop.md` — Agent Loop 与 ReAct：感知→思考→行动→观察四阶段闭环、SSE 完整事件序列、Agent Event 映射、三种终止条件
  4. `zeroagent-05-mcp.md` — MCP 工具协议：中间层解耦、Client/Server 架构、`serverName__toolName` 命名空间隔离、In-Memory 测试
  5. `zeroagent-06-skills.md` — Skills 与渐进式披露：SKILL.md 规范、前言/全文/引用三级加载机制
  6. `zeroagent-07-session-management.md` — Session 管理：SQLite + `node:sqlite` 零依赖持久化、上下文注入与消息回写
  7. `zeroagent-09-subagent.md` — SubAgent：任务委派、上下文隔离、工具白名单与模型覆盖；与 Skills / Commands 的差异对照
  8. `zeroagent-10-model-management.md` — Model 管理：Provider / Model 分层、三个配置文件、客户端按模型路由、运行时切换、SDD 实践
  9. `zeroagent-11-extension.md` — Extension 扩展：`AiClient` + `AiEvent` 模型解耦、三级事件分层、ExtensionAPI 与 ExtensionRunner
- 提炼知识页（新建）：
  - `concepts/agent-tech-stack-selection` — Agent 技术选型：全栈 TypeScript 与工程纪律前置
  - `concepts/responses-api-agent-loop` — Responses API：Agentic Loop 的协议基座
  - `patterns/context-ownership-server-vs-client` — 上下文所有权：服务端 Store vs 客户端历史
  - `patterns/agent-event-decoupling` — 模型事件与 Agent 事件解耦
  - `patterns/mcp-tool-namespace-isolation` — MCP 工具命名空间隔离
- 提炼知识页（更新）：`patterns/progressive-disclosure` — 追加 Agent Skills 的三级加载机制实现
- 配图本地化：agent-loop 2 张、mcp 2 张、skills 1 张、session 1 张、subagent 2 张、model 3 张、extension 1 张，共 12 张（微信原图为 GIF，统一用 sharp 提取首帧转 PNG，单张均 <500KB）
- 说明：系列第 4 篇未提供；第 8 篇《可复用的 Slash Commands》此前已归档为 `sources/zeroagent-slash-commands.md`，本次未重复收录
- 内容摘要：本批次补齐 ZeroAgent 系列的完整技术主线——从技术选型、大模型交互、Agent Loop，到 MCP 工具协议、Skills 渐进式披露、Session 持久化、SubAgent 委派、Model 管理与 Extension 扩展，形成一条从「Agent Loop 原型」到「可扩展运行时」的完整演进链路

## [2026-11-04] ingest: 12 篇「稍后读」X/Twitter 队列第四批（AI Native 时代工作方式 / 开源 Cloudflare 架构 / AI 工具全景与选型 / Grok Bot 接入微信 / GPT Image 2 套利 / 丝袜材质提示词 Skill / Codex 自媒体 20 个 Skill / 公众号贴图 110 万阅读 / 1 万美金美股投资 / 17 套知识付费提示词 / 网盘与剪映 SVIP 带货 / 小红书 0 粉变现闭环）

- 抓取与归档：持续消化 `docs/md/wiki/read-later/index.md`「X / Twitter」区段，通过 `scripts/x-pipeline.py` 完整跑通 `fetch → images → build → normalize → check`，本地化配图 93 张，归档至 `sources/`
- 归档列表：
  1. `sources/alswl-ai-native-workstyle-from-info-to-delivery.md`（Jingchao @alswl，280 行，8 图）：AI Native 时代的工作方式——从信息到交付（意图定义、上下文封装与 Agent 自治交付）。
  2. `sources/elliothux-open-source-cloudflare-workers-architecture.md`（Elliot @elliothux，302 行，10 图）：我把 Cloudflare 开源了——基于 V8 Isolate 的边缘计算系统架构与极简自建方案。
  3. `sources/jinchenma-ai-tools-landscape-and-selection-guide.md`（金尘马 @jinchenma_ai，199 行，2 图）：AI 工具太多了不知道怎么选？一文讲清楚常用 AI 工具与选择逻辑（2026 年 10 月版）。
  4. `sources/kingao-grok-bot-wechat-integration-guide.md`（Kin @KinGao476942，171 行，4 图）：如何把 Grok Bot 接入你的微信？保姆级新手指南来了（附详细提示词）。
  5. `sources/lxfater-gpt-image-2-automation-arbitrage-cases.md`（铁锤人 @lxfater，359 行，17 图）：GPT Image 2 爆火，如何跑通自动化生图套利？（附 6 个真实需求案例）。
  6. `sources/minaoneday-stockings-texture-prompt-engineering-skill.md`（Mina @minaoneday，183 行，13 图）：我做了一个丝袜材质提示词 Skill——输入厚度和颜色，输出直用材质提示词。
  7. `sources/xaiwind-codex-20-social-media-skills-one-man-team.md`（想风 @xaiwind，548 行，17 图）：Codex 自媒体运营 Skill 大全｜20 个装完，一个人顶一个团队。
  8. `sources/yangzai-wechat-tietu-1-1m-reads-1500-daily-income.md`（牙仔 @yang02010，196 行，1 图）：公众号贴图这么猛？新人第 8 天 110 万阅读，单日变现 1500+。
  9. `sources/yanliudreamer-10k-usd-us-stocks-investment-blueprint.md`（Dreameryanyan @yanliudreamer，231 行，1 图）：如果只有 1 万美元，我会怎么开始投资美股？
  10. `sources/yaojingang-17-knowledge-monetization-prompt-templates.md`（姚金刚 @yaojingang，57 行）：开源 17 套知识付费提示词——课程定位、设计、售卖与运营全流程。
  11. `sources/yhslgg-jianying-baidunetdisk-svip-short-video-and-live-ecommerce-sop.md`（老杨啊 @yhslgg，505 行，17 图）：剪映/百度网盘 SVIP 年卡会员短视频&直播带货 0~1 保姆级教程。
  12. `sources/yooee-xiaohongshu-zero-followers-monetization-blueprint.md`（Yooee @Yooeec3，333 行，3 图）：妈妈教程｜像亲妈一样手把手教你 0 粉新号在小红书完成「流量→收钱」闭环。

## [2026-11-04] ingest: 12 篇「稍后读」X/Twitter 队列第三批（空气炸锅 Reddit 与 GEO 增长 / Holon 架构思考 / 宝玉 AI 原生思维 / GitHub 终极教程 / 育儿第一性原理 / Stripe 进阶指南 / 出海月入 3000 刀 / AI 工具站 SEO 清单 / 推广渠道找需求 / 百万存款生存清单 / 个体户注册合规 / Claude 订阅指南）

- 抓取与归档：继续消化 `docs/md/wiki/read-later/index.md`「X / Twitter」区段，通过 `scripts/x-pipeline.py` 完整跑通 `fetch → images → build → normalize → check`，本地化配图 83 张，归档至 `sources/`
- 归档列表：
  1. `sources/heizolshao-air-fryer-site-reddit-and-ai-search-growth.md`（左海 @heizolshao，109 行，1 图）：一个空气炸锅独立站，怎么靠 Reddit 和 AI 搜索把日单从 30 做上 210。
  2. `sources/jolestar-what-is-holon-and-why-build-it.md`（jolestar @jolestar，105 行）：Holon 是什么，以及我为什么要做 Holon——数字资产与 Agent 语义互通底层架构。
  3. `sources/dotey-ai-native-thinking-train-yourself-like-an-llm.md`（宝玉 @dotey，245 行，2 图）：腾讯学堂｜AI 原生思维——像训练大模型一样训练自己（Pre-train / SFT / RLHF 三段认知跃迁）。
  4. `sources/xaiwind-github-complete-beginner-to-master-guide.md`（想风 @xaiwind，1074 行，19 图）：万字长文｜超详细的 GitHub 教程，从入门到精通。
  5. `sources/longhai-parenting-first-principles-comprehensive-guide.md`（龙海 @longhaiqwe123，665 行，3 图）：万字长文（含配图），讲清楚育儿的第一性原理。
  6. `sources/noahduck-stripe-complete-guide-from-beginner-to-advanced.md`（诺鸭船长 3 @noahduck283，798 行，17 图）：Stripe 全网最全使用指南——从入门到榨干。
  7. `sources/hezhiyan-outsea-3000usd-monthly-content-digest.md`（droidHZ @hezhiyan7，351 行，7 图）：月入 3 千刀达成，网站出海内容整理。
  8. `sources/gosailglobal-ai-tools-seo-checklist-15-pitfalls.md`（Jason Zhu @GoSailGlobal，267 行，17 图）：做 AI 工具站要装哪些 SEO 工具？我们踩了 15 个坑后的完整清单。
  9. `sources/hezhiyan-finding-demands-from-promotion-channels.md`（droidHZ @hezhiyan7，51 行）：从推广渠道找需求——反向推导爆款独立站选题。
  10. `sources/xingjia-young-adults-net-worth-under-1m-survival-checklist.md`（在香港的宁夏三娃老父亲星佳 @xingjia520，205 行，5 图）：存款不到 100 万的年轻人，请直接照做这张生存清单。
  11. `sources/weichen-why-creators-should-register-sole-proprietorship.md`（微尘印记 @weichen_ink，132 行，5 图）：为什么我建议自媒体和独立开发者，都去办个个体工商户？
  12. `sources/wquguru-claude-subscription-complete-guide-from-scratch.md`（WquGuru @wquguru，167 行，3 图）：普通人的 Claude 订阅方案（从 0 到 1 完整版，含支付和身份认证）。

## [2026-11-04] ingest: 11 篇「稍后读」X/Twitter 队列第二批（麦肯锡风格提示词 / 找已有人付钱的 App 点子 / GitHub 信息差 8 法 / 12 台 iPhone 8 增长机房 / IP 系统底层架构 / 古风武侠英语剧 / 108 万播放 AI 长视频 / 出海选品优先 / 零基础 AI 入门 / 万里汇海外地址证明 / WorkBuddy 汇报 PPT）

- 抓取与归档：继续清空 `docs/md/wiki/read-later/index.md`「X / Twitter」区段，通过 `scripts/x-pipeline.py` 完整跑通 `fetch → images → build → normalize → check`，本地化配图 44 张，归档至 `sources/`
- 归档列表：
  1. `sources/adrian-mckinsey-style-consulting-visual-prompts.md`（Adrian Punk @AdrianPunk115，682 行，1 图）：想做高级咨询风视觉？——麦肯锡风格提示词套件，适配 X 封面、信息图、咨询分析页、方法论图、流程图与矩阵图。
  2. `sources/ai-ads-apps-find-app-idea-people-already-waiting-to-pay.md`（AI, Ads & Apps @AIAdsApps，120 行，1 图）：如何找到已经有人等着付钱的 App 点子——从 Google Trends 到验证真实付费再开发，含 6 个月 10 万美元/月的军事体能训练女性 App 案例。
  3. `sources/fred-new-github-information-arbitrage-8-methods.md`（Fred-New @Fred834567，71 行，1 图）：GitHub 信息差套利 8 法——远程工作聚合、AI 赚钱工具集、Telegram 资源群、Awesome 清单、AI 闲鱼监控、n8n、公开数据集与量化交易合集。
  4. `sources/zhangzijun-12-iphone-8-growth-server-monetization.md`（张子俊 @wuxindehuaft，124 行，4 图）：把 12 台 iPhone 8 变成增长机房——@julianivaldy 把内部实验做成公开作品集再变现，预估年流水六位数人民币。
  5. `sources/yangjin-ip-system-underlying-architecture.md`（杨进 @shaozhu93314，42 行）：构建 IP 系统的底层架构——IP 本质是连接产品与用户的渠道、核心作用是背书、只需讲好故事把产品内容化。
  6. `sources/crazykaomei-guofeng-wuxia-english-drama-evergreen-playbook.md`（疯狂的烤妹儿 @CrazyKaomei，304 行，9 图）：月涨粉 5w 还能出海赚美金——拆透「古风武侠英语剧」长青打法与搞钱闭环。
  7. `sources/simon-ai-hot-topic-long-video-1-08m-views.md`（Simon 聊 AI @HanZhang415188，375 行，10 图）：用 AI 做热点长视频——单条 108 万播放、3 天涨粉近万的实操复盘。
  8. `sources/liangzhu-product-selection-before-building.md`（良竹 @liangzhu_AI，343 行，8 图）：产品出海第一步——选择比努力重要 100 倍，快速完成比完美重要 1000 倍。
  9. `sources/miles-ma-ai-beginner-guide-no-courses.md`（Miles Ma @miles_mazy，330 行，8 图）：零基础入门 AI，看完这篇就够了（避免花钱买课被割韭菜版）。
  10. `sources/kk-ai-notes-opc-wanlihui-overseas-address-proof.md`（KK 的 AI 笔记 @ainotes_KK，159 行，3 图）：OPC 出海必备工具——万里汇获取海外地址证明完整教程。
  11. `sources/adrian-workbuddy-boss-friendly-ppt.md`（Adrian Punk @AdrianPunk115，197 行，12 图）：用 WorkBuddy 做老板爱看的 PPT——结论先行的向上汇报叙事结构。

## [2026-11-04] ingest: 12 篇「稍后读」队列清库长文（Tw93 走在前面 / Grok Bot 自媒体全流程 / Claude Code 项目级记忆 / 简历部署个人站 / AI Agent 速通 / Vibe Marketing 中译 / 心流已死 / 全球收款 / 5 个开源 OSINT 工具 / 躺赚体系 / AI 课程网站 / Pi Session Control）

- 抓取与归档：清空 `docs/md/wiki/read-later/index.md` 中 12 条 X/Twitter 待读链接，通过 `scripts/x-pipeline.py` 完整跑通 `fetch → images → build → normalize → check`，本地化配图 106 张，归档至 `sources/`
- 归档列表：
  1. `sources/tw93-leading-vs-being-pushed-forward.md`（Tw93 @HiTw93，59 行，1 图）：走在前面，还是被推着走——在工具高速迭代背景下保有独立判断力与技术审美。
  2. `sources/jacky-infinite-growth-grok-bot-social-media-workflow.md`（Jacky 无限生长 @Jackywxsz，178 行，20 图）：全流程｜如何用 Grok Bot 做自媒体——从选题抓取到多平台改写、配图、定时发布与数据复盘的接管边界。
  3. `sources/jason-young-claude-code-project-level-memory.md`（Jason Young @Jason_Young1231，281 行，4 图）：Claude 是如何记住你的项目的？——Claude Code 项目级记忆加载优先级、作用域与 Token 预算影响。
  4. `sources/kongge-space-resume-as-personal-website-skill.md`（空格.space @kongge_space，148 行，13 图）：这个 Skill 把你的简历部署成个人网站——无需前端能力的个人主页轻量落地路径。
  5. `sources/leoshen-ai-agent-quickstart-rethinking.md`（川处安 @leoshen0，480 行，5 图）：一篇速通入门——重新理解 AI Agent 的一切——模型、工具、上下文、记忆与自主性五维能力边界。
  6. `sources/su-vibe-marketing-translation.md`（Su @Sukiea1008，788 行，9 图）：【全文中译】Vibe Marketing 如何成为营销工程师——从营销人员到懂 AI 工具链的营销工程师范式迁移。
  7. `sources/thomas-zhou-flow-is-dead.md`（Thomas Zhou @thomaszhou_，144 行，7 图）：心流已死——产出速度不再稀缺后，稀缺的是判断力、问题定义与品味。
  8. `sources/xiaoer-global-payout-without-hk-company.md`（小耳👂Jane｜Xiaoer @xiaoerzhan，118 行，4 图）：如何不出境、不开香港公司，给自己的产品接上全球收款——渠道门槛、费率与合规细节。
  9. `sources/laoyang-5-free-osint-tools-for-people-and-companies.md`（老杨啊 @yhslgg，175 行，7 图）：网警同款开盒思路——查人查公司查设备，五个免费开源工具及合法边界。
  10. `sources/xiaoniaoziming-lie-down-income-system-20-to-now.md`（周小鸟开窍 @xiaoniaoziming，299 行，25 图）：如何躺着赚钱——从 20 岁到现在的躺赚体系（相信、执行、选择、分润四字核心）。
  11. `sources/aikangarooking-open-source-ai-course-selling-website.md`（袋鼠帝 @aikangarooking，115 行，11 图）：爆肝 30 天开源让 AI 课程卖家集体失业的网站——课程交付从录播转向可交互生成式应用。
  12. `sources/riverai-pi-session-control-cross-agent-messaging.md`（RiverAi7z @RiverAi7z，47 行）：Pi 的 Session Control——用本机 Unix Socket 让不同终端的 Coding Agent 互相发消息与等待完成。

## [2026-11-04] ingest: 3 篇 TODO 历史队列长文（FDE 岗位辨别 / 清迈大学语言班申请 / GPT Live 免费口语外教）

- 抓取与归档：清空 `TODO.md`「历史待办」区段的 3 条 X pending 链接，通过 `scripts/x-pipeline.py` 完整跑通 `fetch → images → build → normalize → check`，本地化配图 30 张，归档至 `sources/`，并回写 TODO 状态为 done
- 归档列表：
  1. `sources/aphil-fde-role-real-ai-implementation-guide.md`（阿哲 Phil @Formulasearch，226 行，17 图）：FDE 是临时外包 or 真 AI 落地？——附小白快速入门与辨别方式：深度调研 AI 圈最热岗位 FDE 的海内外集体抢招现状、最高 50-80K 薪资与 Pre-FDE 试点班，结合亲身经历与一线访谈厘清岗位本质并给出小白入门路径。
  2. `sources/jason-zhu-chiang-mai-university-language-program-guide.md`（Jason Zhu @GoSailGlobal，150 行，9 图）：手把手教你申请清迈大学语言班——42000 泰铢，半年泡在清迈学英语：清迈大学语言学院（LICMU）半年制英语班全流程，欧美教师 210 课时、含教材约 8,500 元、可凭学生签证合法居留 180 天，详解开课倒推、材料准备与生活成本。
  3. `sources/adrian-punk-gpt-live-free-speaking-tutor-guide.md`（Adrian Punk @AdrianPunk115，289 行，4 图）：一年省下 2 万块口语课｜GPT Live 实测——英语外教可以下岗了：详细测算外教课与各类冲刺班的成本对照，给出面向零基础、留学备考与职场人群的保姆级 AI 实时语音口语自学教程。

## [2026-11-04] ingest: 3 篇公众号长文（kaitox 本地 Markdown 转 X 长文工具链 / 空格 LibTV 100+ Skill 文章转视频 PPT / 卡兹克 6 个 Prompt 心法）

- 抓取与归档：通过 `fetch_weixin.py` 与 `download-images.py` 跑通微信文章抓取与图片本地化，大图自动压缩至 500KB 以内、GIF 转真 PNG，归档至 `sources/`
- 归档列表：
  1. `sources/kaitox-markdown-to-x-article.md`（kaitox，172 行，7 图）：本地 Markdown 转 X 长文——我开源了目前最顺手的方案：对比官方 API、baoyu-post-to-x、x-article-publisher、XPoster 四条既有路线的痛点，详解「本地 relay + Chrome 插件直推」三段式架构、Skill/CLI/Obsidian 三入口安装、npm 包拆分复用与发布边界声明。
  2. `sources/libtv-agent-100-skills-article-to-video.md`（空格丶，146 行，10 图）：做了个 Skill，把任何文章都变成视频版 PPT：实测 LibTV Agent 100+ 一线从业者沉淀 Skill（复古 FPV 广告、游戏实机 PV、古典武侠美学导演、无厘头喜剧、精品女频短剧一键成片），并自研 B-roll 素材生成 Skill 把文章拆为 9 个逻辑图分镜合成 55 秒动效视频，沉淀「白底黑线手绘逻辑图」个人视觉语言。
  3. `sources/khazix-6-prompt-mindset-techniques.md`（数字生命卡兹克，190 行，11 图）：分享 6 个平时我最常用的 Prompt 心法：让 AI 选定角色后再回答、苏格拉底式 95% 置信追问、与 AI 辩论对抗谄媚效应、让 AI 提前预演失败、反向提示倒推提示词、以及「洗脚城大爷 + 专业人群」双层解释法，每条附可抄用模板与真实场景。

## [2026-11-04] ingest: 8 篇 TODO 队列清库长文（联盟营销 / awesome-seedance 463 视频 Skill / Codex 内容生产 / X 起号万字指南 / 推特起号焚诀 / AI 角色一致性 / AI 游戏 20 天赚 2.3 万 / pi-matt-implement-flow）

- 抓取与归档：清空 `TODO.md` 中「待爬取 · X / Twitter」区段的 8 条 pending 链接，通过 `scripts/x-pipeline.py` 完整跑通 `fetch → images → build → normalize → check`，本地化配图 49 张，归档至 `sources/`，并回写 TODO 状态为 done
- 归档列表：
  1. `sources/peter-yang-affiliate-marketing-overseas-usd-playbook.md`（Peter Yang @affnom_y，275 行，4 图）：什么是联盟营销？——一文带你走进海外美金世界：拆解不生产产品而推广他人产品赚佣金的商业模式本质，覆盖教程推荐、产品测评与付费投放获客三条载体。
  2. `sources/aiwarts-awesome-seedance-463-ai-video-skills.md`（卡尔的 AI 沃茨 @aiwarts，221 行，12 图）：我把 463 个 AI 视频做成了 Skill 和提示语模板——全都开源！：从程序员到百万播放 AI 视频创作者的「审美积累」方法论与分镜/模型选型/角色一致性/画风搭配配方。
  3. `sources/wangdachui-codex-content-production-solo-primer.md`（王大锤 @boniusex，434 行，1 图）：超级个体必备——用 Codex 重构内容生产的全套实操教程：面向非编程创作者，以 30 份素材到一稿多端交付为贯穿案例详解可交付的内容流水线。
  4. `sources/weiyux-x-account-zero-to-one-guide.md`（动物园园长 @weiyux2021，688 行，14 图）：X（推特）账号运营从 0 到 1——万字实操指南：冷启动、内容创作、涨粉策略、变现方法与避坑五大板块。
  5. `sources/xiaowan-x-account-startup-strategy-3000-followers.md`（小晚不在 @bbkirstry，334 行，1 图）：看完一堆起号攻略＋涨粉 3000 后，我终于悟到了「推特起号焚诀」：批判流于「术」层的攻略，回归以真实价值交换建立长期关系。
  6. `sources/leo-xiaolei-ai-character-consistency-skill.md`（刘老板 @leo_xiaolei，122 行，5 图）：必备技能｜伸手即用——AI 人物一致性控制与角色卡制作 Skill：以三视图锁定角色结构的一次性视觉定义图工程化方法。
  7. `sources/xiaohui-ai-game-published-20-days-earned-23000.md`（程序员小灰 @XiaohuiAI666，349 行，11 图）：AI 游戏发布 20 天，我赚了 23000 多元：正面回应「AI 做不了商业化游戏」的质疑，完整拆解从创意选型到买量变现的全流程。
  8. `sources/stephan-pi-matt-implement-flow-open-source.md`（Stephan @Stephan_Talk，81 行，1 图）：一条命令落地 Matt 工作流——开源 pi-matt-implement-flow：直击多 Ticket 场景的上下文爆炸、人工盯盘心累与裁判运动员合一三大工程化痛点。

## [2026-11-04] ingest: 5 篇出海做站/AI 视频号/SuperAgent 实践/Onboarding 与对抗式 CR 实战（虹安 18 天 10 站热梗出单 / clanhj 视频号中老年赛道 / 空谷 LobeHub 工单唤醒实践 / 孟奇 Onboarding 6 大反模式 / gKev1n 对抗式 Review 死穴）

- 抓取与归档：通过 `scripts/x-pipeline.py` 完整跑通 `fetch → images → build → normalize → check`，本地化配图 21 张（包含出海订单明细、LobeHub Task 工单系统、NASA 职责匹配、视频号中老年互动后台等），归档至 `sources/`
- 归档列表：
  1. `sources/yaohongan-18-days-10-sites-meme-traffic-playbook.md`（虹安 @yaohongan2025，249 行，6 图）：18 天做了 10 个出海站——认真做的没人买，随手糊的出了 91% 的单：深度复盘 10 个站点 14 笔美金付款，精心挑选的换装站受冷落，跟跑 TikTok 热梗的按次付费站（hit the road dude / dime dime baby）成为主力；详解 72 小时时间窗口、西语等小语种自然搜索红利与三轨规划。
  2. `sources/clanhj-channels-elderly-blessing-ai-video-pitfalls.md`（clanhj @clanhj611，63 行，6 图）：微信视频号中老年 AI 赛道踩坑复盘——祝福短视频流水线与防真人验证技巧：基于 Codex 搭建脚本、首帧、人物图至即梦/Seedance 生成流水线；分享画网线绕过人脸侵权审核技巧及次日触发真人验证后的冷处理策略。
  3. `sources/arvin-lobehub-superagent-product-and-engineering-practices.md`（空谷 Arvin Xu @arvin17x，158 行，9 图）：LobeHub 中 SuperAgent 的产品技术实践：深度呼应 DeepSeek SuperAgent，详解以独立的 Task（工单）跨越 Session 隔离；Proactive 主动唤醒架构（直接呼叫、关键词与职责匹配三层设计）与「职责范围 vs 插话有价值」的权衡；两阶段「沉默是金」防噪设计；以及基于 Tracing、用户表情反馈与夜间总结回测驱动自进化。
  4. `sources/daqi-worst-6-onboarding-antipatterns.md`（Mengqi Pei @daqi029，36 行）：我见过最糟糕的 Onboarding 新手引导 6 种反模式：用户还没尝到甜头，你先让他干活（一进门强迫注册、填长问卷、先绑卡开试用、连续弹多屏功能介绍 Next、冷启动空白页、繁琐配置）；指出 Onboarding 的核心是迅速让用户看到 Aha 时刻。
  5. `sources/gkevin-adversarial-subagent-code-review-pitfalls-and-formal-verification.md`（gKev1n @GKev1n，42 行）：别再沉迷让 Sub-agent 互相 Review 代码了——对抗式审查的三大死穴与实测形式化验证转向：结合 xAI 工程师 lauren（@poteto）缩减 pstack interrogate 技能的判断，直指静态 AI 互审的没苦硬吃钻牛角尖、过度设计违背 YAGNI、高昂推理 Token 盲猜逻辑三大缺陷，倡导将算力转向实测验证与形式化证明。

## [2026-11-04] ingest: 5 篇架构/AI Agent/金融基础设施/硬件 DMA 与系统管理深度长文（卡兹克 1 年 Agent 实践复盘 / 支付通道系统 / DMA Engine 全景 / 孤独大脑 LifeOS / Java Agent 与 Arthas）

- 抓取与归档：通过 `fetch_weixin.py` 与 `download-images.py` 完整跑通微信文章抓取与图片本地化，去营销打折导流话术，GIF 规范转换为 PNG，本地化配图共计 59 张，归档至 `sources/`
- 归档列表：
  1. `sources/khazix-one-year-agent-automation-system.md`（数字生命卡兹克，174 行，12 图）：折腾了整整 1 年，毫无保留地分享一下我这套 Agent 自动化系统：深度总结从“聊天打工”转向“领导力调度”，自研自动化中台统一事件、局域网 M4 MacMini 长轮询反向接单、多模型算力梯队（Opus 5.5 开发 / Sol 运维 / Terra 浏览器操控）、自建本地 CI 中台与飞书卡片“批奏折”闭环。
  2. `sources/payment-channel-management-system.md`（陈天宇宙，115 行，4 图）：详解「支付通道」管理系统——基础概念、全生命周期与产品原型设计：深度剖析直连与间联通道、卡基与账基体系、收银台多维展示背后的分类逻辑，以及三方支付机构从准入、对接、动态路由、健康巡检到对账清算的全生命周期管理。
  3. `sources/dma-engine-from-descriptor-to-completion.md`（GrissomFI，148 行，4 图）：DMA engine——从描述符到完成，一次数据搬运发生了什么：系统拆解控制面委托与数据面搬运的本质，锁页内存（Pinned Memory）、IOMMU/IOVA 映射、描述符队列与 MMIO Doorbell 触发机制，区分完成中断与内存可见性（Memory Visibility），详解 GPU Copy Engine vs SM Copy、GPUDirect RDMA / Storage 与 CXL 共享内存选型四步法。
  4. `sources/gudunaonao-lifeos-personal-agent-architecture.md`（孤独大脑，78 行）：个人 LifeOS 智能体底座搭建法——4 个文件夹与 3 张控制卡：从控制论（目标引导行动、结果校正判断、经验更新规则）出发，用极简的本地 4 个文件夹（资料库/项目/生产线/我的风格）与 3 张控制卡（我是谁与红线/项目总控表/进度交接卡），搭配双 Agent 发散与收敛互搏推进，实现个人能力的持续复利与“将自己产品化”。
  5. `sources/java-agent-instrumentation-guide.md`（终码一生，146 行，5 图）：手把手教你实现一个 Java Agent——从 Instrumentation、Attach 到 Arthas Trace 底层原理：对比侵入式耗时打点的弊端，详解 JVM `Instrumentation` 核心接口、`premain` 启动前静态加载与 `agentmain` 运行时动态 Attach（VirtualMachine 跨进程通信），并深入剖析阿里开源 Arthas `trace` 命令如何借助 ByteKit 注解与 ASM 动态生成拦截器重写字节码。

## [2026-11-04] ingest: 1 篇卡兹克 Agent 自动化系统开源长文（数字生命卡兹克：折腾 1 年的 Agent-Autoloop 开源架构全景拆解）

- 抓取与归档：通过 `fetch_weixin.py` 与 `download-images.py` 完整跑通微信文章抓取与图片本地化，去公众号导流话术，结合 GitHub 官方仓库文档深度补全协议机制，本地化配图 7 张，归档至 `sources/`
- 归档列表：
  1. `sources/khazix-agent-autoloop-open-source-architecture.md`（数字生命卡兹克，170 行，7 图）：开源我这折腾了 1 年的「Agent 自动化系统」Agent-Autoloop（附极简内核与插件架构）：借鉴 Pi 与 DeepSeek Harness 哲学，打造 1600 行零依赖内核（冷启动 88ms、空闲 60MB RSS）；四向解耦事件、Agent、通道与 CI 交付插件；落地挂起零消耗、事件溯源、指令数据分离、跳数熔断四大防翻车工程机制；详解 6 个日常自动化实战模板与团队“虚实中台”落地成果。

## [2026-11-04] ingest: 1 篇哥飞 SEO 实战教程（导航站与工具站内页排名：学维基百科做词条页、分类页与密集内链网）

- 抓取与归档：通过 `fetch_weixin.py` 与 `download-images.py` 完整跑通微信文章抓取与图片本地化，去营销打折导流话术，本地化配图 1 张，归档至 `sources/`
- 归档列表：
  1. `sources/gefei-seo-directory-inner-pages-wikipedia-structure.md`（我是哥飞，125 行，1 图）：导航站内页拿不到排名？学维基百科做词条页和分类页：以维基百科 DeepSeek 词条为模板，深度拆解单工具词条多 H2 讲透、正文密集语义内链、See Also 推荐与多维度分类标签、分类列表页自身捕获聚合搜索排名，以及单功能衍生多 Landing Page 的 SEO 架构方法论。

## [2026-11-04] ingest: 1 篇 Agent 自动化闭环实战长文（若飞：自产自销——如何让 Agent 自己写自己查？基于 CI Doctor 与自主修复）

- 抓取与归档：通过 `fetch_weixin.py` 与 `download-images.py` 完整跑通微信文章抓取与图片本地化，去营销公众号广告，GIF 转真 PNG 防 OOM，本地化配图 4 张，归档至 `sources/`
- 归档列表：
  1. `sources/ruofei-agent-self-write-and-self-inspect-ci-doctor.md`（若飞，172 行，4 图）：自产自销——如何让 Agent 自己写自己查？（CI Doctor 闭环与自主修复）：分析 Vibe Coding 开发者频繁人工贴日志和催进展的痛点，结合 GitHub 开源 CI Doctor 与 gh-aw #14295→#14313 真实落地案例，拆解失败事件监听、精确回传本次提交上下文、边界值用例自动修复、任务异步挂起等闭环设计，并确立规则冲突立即停机请示与告警去重降噪的人机协作边界。

## [2026-11-03] ingest: 2 篇出海监控与 GEO 实战长文（范师傅 Grok Bot 监控 800+ 新站与 130 信源 / Geektao 哥飞 GEO 谷歌与 ChatGPT 双流量五步法）

- 抓取与归档：通过 `scripts/x-pipeline.py` 完整跑通 `fetch → images → build → normalize → check`，本地化配图 13 张（包含 Grok Bot 运行仪表盘、新站信源分布、ChatGPT 推荐流量对比曲线、GA4 渠道配置等），归档至 `sources/`
- 归档列表：
  1. `sources/fanshifu-grok-bot-800-new-sites-monitoring-workflow.md`（范师傅 @FanShifu，268 行，5 图）：Grok Bot 搭建出海新站监控——每天扒 800+ 新站吃透同行玩法：把竞品监控升级为需求探测器，拆解 130 个公开信源分级、两道去重归拢、看门狗防卡死、穿透详情页剥离 utm 锁定官网、切词识别 EMD 功能词域名以及 X 社交热议成交验证全套 SOP。
  2. `sources/geektao-geo-google-and-chatgpt-traffic-step-by-step-guide.md`（Geektao @geektao0319，192 行，8 图）：照着哥飞的方法做 GEO——让网站同时拿到谷歌和 ChatGPT 流量：核心认知「谷歌吃教程，ChatGPT 吃工具」，拆解放行 AI 爬虫与部署 llms.txt、哥飞三步法反推用户自然提问、打造首屏免翻页直接可用的表单工具页、GA4 配置 AI Assistants 渠道归因、以及每 1-2 周对话复查优化闭环。

## [2026-11-03] ingest: 1 篇商业变现与心理账户实战长文（澎湃王侯：给人换个理由花钱——普通人切入 ToB 生意的 8 大路径）

- 抓取与归档：通过 `fetch_weixin.py` 与 `download-images.py` 完整跑通微信文章抓取与图片本地化，去营销导流话术，本地化配图 3 张，归档至 `sources/`
- 归档列表：
  1. `sources/pengpai-wanghou-psychological-accounts-to-b-monetization.md`（澎湃王侯，152 行，3 图）：赚钱不难——给人换个理由花钱（心理账户迁移与普通人做 ToB 生意的 8 种路径）：把产品从个体的消费支出升级为企业的投资资产，详解技能重构、脑洞升级、数字生产力工具外包、同城信息日报、自媒体赋能、掮客中介、周边供货、体力信息差等 8 条具体商业化通路。

## [2026-11-03] ingest: 1 篇从零构建 Agent 系列长文（从码农到工匠：ZeroAgent 长期 Memory 管理与 Hindsight 跨 Session 认知实践）

- 抓取与归档：通过 `fetch_weixin.py` 与 `download-images.py` 完整跑通微信文章抓取与图片本地化，沉淀至 `sources/` 与 `columns/agentic-engineer/zero-agent/`，更新专栏列表
- 归档列表：
  1. `sources/zeroagent-12-longterm-memory-management.md`（从码农到工匠，192 行，2 图）：从零构建 Agent（十二）——长期 Memory 管理：深入剖析 Hermes Agent 四层记忆架构（精简层、FTS5 全文搜索、Memory Provider、Skill），为 ZeroAgent 增加统一 MemoryProvider 接口与 Extension 生命周期钩子，利用开源 Hindsight（Documents / Memory Units / Entities / Memory Links）实现跨 Session 的长期记忆。

## [2026-11-03] ingest: 1 篇微信公众号 SEO 外链工具指南（taoWithSaaS 利用 Bing 站长工具免费批量导出竞品外链）

- 抓取与归档：通过 `fetch_weixin.py` 与 `download-images.py` 跑通微信公众号抓取与图片本地化，去推广返利营销话术，本地化配图 6 张，归档至 `sources/`
- 归档列表：
  1. `sources/taowithsaas-bing-webmaster-free-competitor-backlinks-export.md`（taoWithSaaS，68 行，6 图）：免费导出竞品所有外链的一种方法——利用微软 Bing 站长工具（Bing Webmaster Tools）Backlinks 功能免费分析与一键 CSV 导出竞品反向链接。

## [2026-11-03] ingest: 17 篇 AI 工程与自媒体实战长文（Claude Code 团队六层 CR 规范 / 陈成 Mayoi 极速编辑器 / 米开朗基杨 FastGPT 社群客服 / 想风 Telegram 终极指南 / 卡尔豆包工作录制回放 / Kyrie 短剧商业账本 / 乐博士 21 天公众号等）

- 抓取与归档：通过 `scripts/x-pipeline.py` 完整跑通 `fetch → images → build → normalize → check`，本地化配图 126 张（包含 FastGPT 社群工作流 15 节点截图、微信张小龙故事配图、Telegram Bot 开发者配置图、豆包工作录制界面、小红书/公众号起号实操图等），归档至 `sources/`
- 归档列表：
  1. `sources/placela-claude-code-team-code-review-practices.md`（placela @Nokia0421，317 行，1 图）：Claude Code 团队是怎样做 Code Review 的？——90% 代码由 AI 编写下的六层防线、Fresh Context Subagent 审查与快速 Revert 护栏。
  2. `sources/carsonyang-fastgpt-wechat-group-auto-management.md`（米开朗基杨 @CarsonYangk8s，340 行，25 图）：违背祖宗的决定——手把手教你用 FastGPT 搭建微信/飞书社群 15 节点全自动客服流（意图识别/知识库召回/商机留资与转人工）。
  3. `sources/ryan-muse-auto-sync-x-posts-to-wechat-guide.md`（Ryan @7998l201，986 行，9 图）：让 Muse 全权自动把 X 长文同步到微信公众号——手把手实操教程与零行丢失硬核验收。
  4. `sources/qianshuixia-daily-review-finding-demands-core-competency.md`（浅水虾 @qianshuixia2026，75 行，13 图）：虾友连续出单了——聊聊独立出海做站的核心竞争力：每天复盘找词与需求挖掘。
  5. `sources/qingyue-wechat-zhangxiaolong-story-and-independent-spirit.md`（清月已经不困了 @qingyue820，289 行，22 图）：复杂的纯粹与热情的孤独——蓝色星球下张小龙与微信的产品故事（Foxmail、QQ 邮箱漂流瓶、移动赛马机制与纯粹无开屏广告精神）。
  6. `sources/stanley-ai-graduation-code-explainer-handbook-monetization.md`（Stanley @Stanleysobest，612 行，1 图）：月薪 8000 的程序员下班用 AI 每天多赚 800——毕业季代码答辩手稿拆解与咸鱼变现实操。
  7. `sources/chencheng-mayoi-fast-gpu-editor-for-agentic-era.md`（陈成 @chenchengpro，128 行）：我写了个极速代码编辑器 Mayoi——专为 Agent 编程时代打造（Go + MyGo GPU 原生渲染、Ghostty 终端集成、免安装 Remote SSH、跨项目多 Tab、18MB 轻量打包）。
  8. `sources/ryan-muse-ai-image-post-daily-15-skills-rotation.md`（Ryan @7998l201，55 行）：让 Muse 每天自动更新 15 条热门贴图——8 大开源生图与艺术风格 Skill 轮换实测盘点。
  9. `sources/xionghuanwei-wechat-official-account-traffic-monetization-rules.md`（熊叔的茅草屋 @xionghuanwei，36 行，1 图）：一天 265 收益 9 万曝光——公众号爆款赛道选择与避开真人验证 6 大硬规则。
  10. `sources/aiwarts-doubao-work-record-and-replay-computer-automation.md`（卡尔的 AI 沃茨 @aiwarts，135 行，10 图）：豆包工作录制回放全攻略——不写代码也能爽玩电脑自动化（30 分钟边讲边录、多平台巡检与风控规避）。
  11. `sources/kyrie-ai-short-drama-monetization-6-business-models.md`（Kyrie @KyrieCheungYep，461 行，6 图）：百万播放只能赚 500 块？AI 短剧真正赚钱的 6 条路与成本账本。
  12. `sources/xaiwind-telegram-from-beginner-to-master-developer-guide.md`（想风 @xaiwind，276 行，14 图）：超简单 Telegram 从入门到精通——客户端装配、Bot 机器人开发、MTProto 接口与广告投放指南。
  13. `sources/lele-wechat-21-days-monetization-nanny-guide.md`（乐博士在路上 @lele898898898，375 行，14 图）：21 天手把手做一个能赚到钱的公众号——赛道选择、对标拆解与冷启动保姆级教程。
  14. `sources/ryan-muse-x-account-dedicated-proxy-ip-guide.md`（Ryan @7998l201，310 行，10 图）：让 Muse 全权运营 X 账号——固定代理 IP、Cookie-Editor 会话导出与 Playwright 防封教程。
  15. `sources/ryan-muse-channels-wechat-reading-video-automation.md`（Ryan @7998l201，38 行）：Muse 接管微信视频号——接入微信读书 API 每日自动选书、写文案与做短视频。
  16. `sources/lxfater-wechat-cover-prompt-formula-235-ratio.md`（铁锤人 @lxfater，63 行，1 图）：公众号 2.35:1 高点击率首图封面提示词模板（真人摄影质感 + UI 贴纸排版）。
  17. `sources/shanyanggm-digital-nomad-freelancer-monetization-tracks-manifesto.md`（山羊赚钱笔记 @shanyanggm，22 行）：你难道就没幻想过？数百个自媒体与数字游民变现赛道全景清单。

## [2026-11-03] ingest: 13 篇 AI 运营/多 Agent 编排/小红书虚拟资产/公众号贴图与自媒体商业化实战长文（铜匠 Orca ADE / Ryan Muse 贴图与长文两篇 / Stanley 贴图与汽水音乐两篇 / 裴同学小红书虚拟 AI PPT / Jessi Cao 小红书万字指南等）

- 抓取与归档：通过 `scripts/x-pipeline.py` 完整跑通 `fetch → images → build → normalize → check`，本地化配图 93 张（包含 Orca 多智能体架构图、小红书虚拟 PPT 制作流水线图、wechatlongpic 主题示例、Muse 贴图规范图等），归档至 `sources/`
- 归档列表：
  1. `sources/luffy-19yo-ai-tiktok-dance-girl-7-prompts.md`（路飞 @0xluffy_eth，104 行，4 图）：19 岁男生用 AI 做美女号 2 周赚 3.6W——可灵动作控制与 Fanvue 订阅变现 7 段提示词。
  2. `sources/ryan-muse-wechat-longform-and-tietu-automation-review.md`（Ryan @7998l201，598 行，8 图）：让 Muse 全权运营公众号与贴图号一周复盘——踩坑记录与 systemd 常驻代理自愈解法。
  3. `sources/kyrie-codex-information-gathering-pipeline.md`（Kyrie @KyrieCheungYep，244 行，5 图）：每天省下 3 小时——用 Codex 搭建客户背调、政策追踪与美学盯盘自动化信息流水线。
  4. `sources/xilo-codex-knowledge-video-editing-ab-roll-method.md`（xilo @xilo2991，536 行，17 图）：Codex 自动化剪辑第三弹——2 条视频接下四位数商单的知识类视频 A/B-roll 方法论。
  5. `sources/stanley-wechat-tietu-6000-words-monetization-playbook.md`（Stanley @Stanleysobest，327 行，1 图）：2026 公众号贴图完整变现地图——6200 字拆解底层逻辑、操作路径与搞钱闭环。
  6. `sources/kongge-creator-buddy-10-wechat-skills.md`（空格.space @kongge_space，44 行）：开源 creator-buddy 微信公众号 10 大全套 Agent Skills（写作、排版、爆款分析与封面）。
  7. `sources/copperforge-orca-multi-agent-orchestration-guide.md`（铜匠・十点睡觉 @CopperForgeAI，374 行，7 图）：Orca 从入门到精通——一个人同时指挥一群 AI Agent 的多智能体开发环境（ADE）全攻略。
  8. `sources/wadezone-hollywood-three-act-storytelling-copywriting.md`（Koda @wadezone，78 行）：干货没人看？用好莱坞三幕式讲故事——拉人上船、撞冰山绝路到递出木板。
  9. `sources/jessicao-xiaohongshu-0-to-1-operations-guide.md`（Jessi Cao @JessiCao_JC，680 行，5 图）：万字教程｜小红书从 0 到 1 入门运营详细指南——业务定位、对标拆解与变现闭环。
  10. `sources/ryan-muse-wechat-tietu-step-by-step-guide.md`（Ryan @7998l201，701 行，9 图）：让 Muse 全权自动运营微信贴图号——零基础手把手实操教程与自动化节奏表。
  11. `sources/lucaspei-xiaohongshu-virtual-ai-ppt-playbook.md`（裴同学 @LucasPei181034，612 行，26 图）：从封店月损 8 万到单店月入 5 万——小红书虚拟资产全面转向 AI 原创 PPT 破局实录。
  12. `sources/mindfulreturn-wechatlongpic-skill.md`（MindfulReturn 身心修复局 @MindfulReturn，109 行，7 图）：把公众号做成长图——开源 wechatlongpic 解决长文卡死与排版难题（12 套精美主题）。
  13. `sources/stanley-soda-music-monetization-reality-check.md`（Stanley @Stanleysobest，318 行，1 图）：2026 最全搞钱项目测评——汽水音乐到底值不值得做？（四种变现路径深度拆解）。

## [2026-11-03] ingest: 16 篇出海/AI/知识管理/商业实战长文（卡兹克戴森球流水线 / Philipp Schmid Code Mode / SoPilot / 云天明 MD2DRAFT / Gk learn-from-materials / 壹新两篇 / 爱出海 Mika 等）

- 抓取与归档：通过 `scripts/x-pipeline.py` 完整跑通 `fetch → images → build → normalize → check`，本地化配图 46 张（包含 Code Mode 原理图、MD2DRAFT 实操界面图、Mika 流程图、灰色站 Trends 走势图等），归档至 `sources/`
- 归档列表：
  1. `sources/khazix-miniature-agent-automation-pipeline.md`（数字生命卡兹克 @Khazix0918，43 行，1 图）：5 天打造微缩景观 Agent 自动化流水线——戴森球计划灵感、天气联动与 Opus 5.5 + GPT-6 Astra + Codex 多模型工程协同。
  2. `sources/hongye-open-pose-costume-5800-library.md`（Kevin Tech Labs @HongyeMain，46 行，4 图）：Open Pose & Costume 开源姿势与服饰库大更新——5,855 张多视角参考图与一键生图。
  3. `sources/chencheng-code-mode-evolution-and-durable-execution.md`（陈成 @chenchengpro，30 行）：从 Tool Call 到 Code Mode 的演进脉络——工具爆炸、沙箱串联与 Pi Durable 确定性重放断点续跑。
  4. `sources/philschmid-why-agents-will-only-have-one-tool.md`（Philipp Schmid @philschmid，135 行，2 图）：为什么未来的智能体很快将只剩下一个工具（Code Mode 深度解析）——从单步动作走向沙箱代码工作流串联、类型化函数接口、为什么是 JS/Python 沙箱而非纯 bash、主流 Harness 的 Code Mode 标配化。
  5. `sources/sopilot-400-directories-submission-platform.md`（SoPilot，52 行）：400+ 海外目录导航站自动化提交与外链建设平台——从 Free 免费站到 Exchange 交换站的 30 天出海冷启动外链策略。
  6. `sources/aichuhai-mika-phone-agent-cross-border-station.md`（爱出海 @ai_chuhai，339 行，9 图）：把旧安卓手机改造成出海赚美元工作站——开源 Mika 与声明式工程书（iLang）驱动手机识屏点击与多平台引流调研。
  7. `sources/bainian-grey-niche-sites-traffic-teardown.md`（百年 AI×出海 @bainianAI，121 行，9 图）：灰色站的百万流量是怎么拉起来的？收购高 DR 老域名 301 迁移与 Google 趋势动态新词自动化刷量截流。
  8. `sources/qianshuixia-gefei-seo-agent-claude-code-energy-trap.md`（浅水虾 @qianshuixia2026，81 行，6 图）：把哥飞 SEO 接进 Claude Code——警惕 AI 时代的精力陷阱，坚持「左手项目保现金流，右手上站」两条腿走路。
  9. `sources/nini-global-freelancer-skills-stack.md`（nini @nini_incrypto_，135 行）：学什么技能能在全球当自由职业者？可远程交付技能清单与商业能力公式（可远程技能 × 全球平台 × 获客能力）。
  10. `sources/leo-xiaolei-10-chrome-extensions-for-x-twitter.md`（刘老板 @leo_xiaolei，134 行，1 图）：运营 X（Twitter）看这篇就够了——10 款高口碑免费 Chrome 扩展实测盘点（X Viral Monitor、Bangermeter、Control Panel 等）。
  11. `sources/svwang-wealthy-entrepreneurs-path-dependency-and-waiting.md`（硅谷王川 @Svwang1，34 行）：富商发家史随想——路径依赖、缺乏抽象思考与「什么都不做耐心等待」的缺失。
  12. `sources/lingxiang-stageshow-realistic-product-mockup-skill.md`（0xiang @LingxiangAI，46 行）：Stageshow——教 Claude Code 与 Codex 制作真实产品示意配图的开源 Skill（排查太满、线框感、装盒子、太平、太淡五大翻车）。
  13. `sources/yuntianming-md2draft-markdown-to-x-draft-extension.md`（云天明 AI @yuntianming10，405 行，14 图）：Markdown 一键直达 X 草稿——MD2DRAFT 解决 Thread 串推分段与 Article 长文排版痛点，坚持「只注入草稿绝不替你自动发布」的安全边界。
  14. `sources/lin-crypto-15-human-nature-monetization-models.md`（Lin 数字资产 @Crypto_146827，52 行）：做产品的底层逻辑——基于人性的 15 种商业变现与需求切入形态（焦虑/身份认同/贪婪/情感/懒惰/虚荣/希望/恐惧/好奇/从众/嫉妒/损失厌恶/怀旧/责任感/互惠）。
  15. `sources/0xgky-learn-from-materials-agent-skill.md`（Gk @0xGky，33 行，1 图）：learn-from-materials——把几百页 PDF/EPUB 资料整成带精确页码出处交互式学习网站的 Agent Skill。
  16. `sources/missle8z-ai-life-advice-image-card-monetization.md`（壹新 @Missle8z，34 行，3 图）：发 4 篇笔记爆了 2 万赞——AI 走心人生建议图文全平台分发与变现。
- 索引：
  - `wiki/index.md` 来源列表追加 16 篇新归档条目。

- **归档补充**：按项目 LLM Wiki 四层标准（sources → summaries → concepts → artifacts），为该篇微信长文补齐精读摘要与核心概念层：
  1. **摘要层**：`summaries/fanbing-dsh-superagent-engineering-common-sense.md`
     - 结构化提取 5 个工程设计（Router-Worker 前后台解耦、事件驱动与 Thread 串行、异步 ReAct Loop 5 秒规则、版本化 Policy 与 Mandate 授权单、Stored Work 事务记账）与后厨隐喻映射表。
     - 归纳作者自建个人自动化系统五处反思对照（分拣层/看灶监工/机器可读配置/断点续跑/统一出口）。
  2. **概念层**：`concepts/dsh-superagent-active-agent-architecture.md`
     - 提炼「主动型 Coding Agent 架构设计：DSH Super-agent 五大工程常识」标准概念模型。
     - 绘制事件驱动与双层调度架构流程图，整理传统 Agent vs 主动型 Super-agent 落地演进对照表。
- **索引**：`wiki/index.md` 同步在「核心系统与架构」板块追加该概念页与摘要页链接。

## [2026-11-03] fix: 修复 Vercel 构建失败——裸 HTML 标签击穿 Vue 编译器 + 补装完整 pre-commit 钩子

- **故障现象**：本批次采集提交后，Vercel 生产构建在 `building client + server bundles` 阶段失败：
  ```
  [vite:vue] docs/md/wiki/sources/ohayou-claude-artifacts-ui-design-system-leak.md (19:60): Element is missing end tag.
  ```
- **根因（两层）**：
  1. **内容层**：`ohayou-claude-artifacts-ui-design-system-leak.md` 正文里有 10 处裸写的 HTML 片段（`<style>` / `<script>` / `<text>` / `<div style=“…”>`）。VitePress 把 Markdown 编译成 Vue SFC，这些标签被 Vue 模板编译器当成真实元素解析，未闭合的 `<style>` 直接抛 `Element is missing end tag`，中断整个生产构建。
  2. **流程层**：`.git/hooks/pre-commit` 原先只是指向 `check-frontmatter.py` 的软链接，AGENTS.md 记录的另外 5 个检查**从未真正启用**；且 `check-html-tags.py` 自身只读 git 暂存区、忽略命令行传入的路径，导致「手动传文件路径校验」实际空跑（假通过），裸标签一路漏到生产构建才暴露。
- **修复内容**：
  1. 把 `ohayou-claude-artifacts-ui-design-system-leak.md` 中 16 处裸 HTML 片段统一改为反引号包裹，并把 `class=“…”` / `style=“…”` / `fill=“inherit”` 的中文引号改回直引号。
  2. 重写 `.claude/hooks/check-html-tags.py`：支持显式路径参数（不再只认暂存区）；新增三类判定——永远危险标签（`style`/`text`/`svg`/`iframe`/`template`）、`script` 仅允许 `<script setup>`/`</script>`、未配对闭合的 `div`/`span`/`i`、以及中文引号属性；同时把 Markdown 自动链接 `<https://…>` 与 `<10` 等非标签形态排除在误报之外。
  3. 按 AGENTS.md 安装完整 6 钩子的 `.git/hooks/pre-commit`（此前只有 frontmatter 一个软链接）。
  4. AGENTS.md 补充「裸 HTML 标签判定规则」表与「钩子要真的在跑」的校验提醒。
- **验证**：
  - 全仓 3,600+ 个 `.md` 跑新版 `check-html-tags.py`：0 报错。
  - 反向用例测试：裸 `<style>`、中文引号属性、未配对 `<div>` 均能拦截；自动链接、行内代码、`<script setup>` 均放行。
  - 本地 `npm run build`：`build complete in 232.78s`，通过。
- **教训**：内容入库后，`.md` 的 HTML 标签合规必须由**本地钩子**兜住，不能指望 Vercel 构建当测试机——生产构建失败一次就意味着一次下线窗口。

## [2026-11-03] ingest: 49 篇 X 精选长文（小肥羊 GSC / cxuan Super-agent / Victor 在西雅图三篇 / 壹新二道贩子 / 上海小升初 SMK / rico Agent 设计系统 / 良竹两篇 / 太上老君口播 / InkOS 创作工作台 / 饭团需求利器 / KKKK 三篇 / 换装素材库 / 20 个动效 Skill / 小互 Super-agent 数据 / 龙心盐 1000 万账本 / 虹安出海站三种打法 / 左海两篇 Reddit 截流与挖需求 / 哥飞 MCP 重做产品 / 纳米 AI 三篇 / WquGuru 两篇 / 老杨 美女写真 SOP / 程序员 Left Super-agent / 飞鱼 Fly 纳瓦尔信息卡路里 / 爱出海 家宽 ISP 代理 / Unicorn Claude 设计规范 / Hytidel 小红书电商进阶 / 江夏尧 SuperAgent 架构反思 / myleaf phongent 群控 / Morry course2md / 黄小木 Mika 风控 / 胡二虎 Manus 增长与 Wigent 镜像 / Max Feng laperAi 编剧 / 陈大黄 GitHub+Zed+Hermes / Aliez Ren Claude Code 心法 / G 哥两篇 / 刘老板 Lauren 团队指南 / Leaf Yeah! 抖音水下商单 / awe0 前端布局术语）

- 抓取与归档：通过 `scripts/x-pipeline.py` 完整跑通 `fetch → images → build → normalize → check`，本地化配图 100+ 张（单图超 450KB 均通过 sharp 自动压缩优化），归档至 `sources/`
- 归档列表：
  1. `sources/xiaofeiyang-new-site-google-traffic-simulator.md`（小肥羊 @xiaofeiyangfe，218 行，8 图）：新站上线 Google 为什么不给流量？用模拟器看懂的 6 件事——内页与外链分工、前两周随机测试优待期本质、排名与千人千面曝光覆盖率机制、KGR/EKGR 长尾黄金比例挑词，以及以 GSC 数据信号为驱动的四阶段推进框架。
  2. `sources/criscxuan-deepseek-super-agent-architecture-teardown.md`（cxuan @criscxuan，281 行，18 图）：通了个宵，终于把 Super-Agent 架构玩明白了——以系统程序员视角硬核拆解 DeepSeek Harness（DSH）团队最新设计：Router/Worker 双层架构淡化 Session 负担、Fast/Slow Path 事件降噪与 Trigger 路由、Inline/Spill 热冷换页与引用图链式召回、全双工异步 ReAct Loop、BYOM 存算境解耦以及独立 Watchdog 外部控制回路。
  3. `sources/victor-uwer-tool-site-vertical-niche-for-profession-strategy.md`（Victor 在西雅图 @victor_UWer，36 行）：出海工具站换个切法——大词后挂职业做垂直人群长尾页。不与老站死磕通用大词，在大词后加「for + 职业」（如 invoice generator for contractors），把模板、示例数据与文案换成职业专属字段，极大提升信任感与付费转化率。
  4. `sources/missle8z-information-arbitrage-8-business-models.md`（壹新 @Missle8z，42 行）：普通人赚钱最快的方法是当二道贩子——跨平台信息差与套利的 8 种实操形态。跨境实物逆向搬运、海外数字产品本土化、AI 工作流知识套利、Fiverr 跨国众包、冷门内容重编译、无货源一件代发、AI 数字资产长尾复利及海外成熟小生意镜像。
  5. `sources/hytidel-shanghai-smk-secret-exam-guide.md`（Hytidel @HytidelLegend，215 行，1 图）：2027 上海小升初「神秘考 SMK」全攻略——超一线/一线/二线学校暗号代码对照表、三至五年级备考时间线、数学高端班（MCB/新舟 S/蘑菇/GY）与证书门槛（AMC8/思维 100）、英语小托福 850 分基线及圈内黑话速查表。
  6. `sources/heyrico-design-system-and-skills-for-agents.md`（rico @_heyrico，243 行，1 图）：构建 AI Agent 能严格遵守的设计系统与 Skills 体系——从 Primitives（原始物理值）→ Semantic Tokens（语义别名）→ Components（按职责分组的 shadcn 映射）→ Blocks（真实屏幕提取业务块）→ Rules & Skills（CLAUDE.md 规则与质检 Skill）的 5 层递进规范。
  7. `sources/liangzhu-marketingskills-agent-skills-system.md`（良竹 @liangzhu_AI，29 行）：会写代码不会卖？基于 Agent Skills 的独立开发者营销转化体系——拆解 Corey Haines 开源 marketingskills 工作流：先以 product-marketing 固化定位与目标用户事实源，再依次执行 cro 转化率审计与 copywriting 文案润色。
  8. `sources/ganfanren-taishang-laojun-douyin-content-skill.md`（饭饭猛猛炫 @ganfanren_ai，63 行）：太上老君·AI 炼丹炉——去 AI 味、改爆款口播的自媒体内容 Skill。结合抖音创作者「柳爷不迷糊」实战打法：使用者档案定位、拆解对标机制、系列选题、带画面口播稿及漏斗偏离归因。
  9. `sources/manorgw-inkos-ai-creative-workspace.md`（Man ting @Manorgw，29 行，1 图）：InkOS——面向长篇小说、剧本与互动影游的开源 AI 创作工作台。世界观管理、角色档案、伏笔追踪、审稿修订与多语言翻译一体化 Studio/TUI/CLI 工作流。
  10. `sources/fantuantalk-5-tools-finding-real-needs.md`（饭团 @fantuantalk，34 行，1 图）：找真实需求的 5 个出海利器——Google Trends 趋势动向、AnswerThePublic 搜索引擎真实提问、Reddit+GummySearch 社区痛点扫描、Product Hunt 评论反馈线索及 SparkToro 受众行为反推。
  11. `sources/kkkeric-seo-new-site-gsc-and-300-backlinks.md`（KKKK @kkkeric_ai，29 行）：SEO 新站起步心法——看淡 DR 操纵，死磕 GSC 真实排名与搜索点击；实测 1-2 个月内平稳堆到 300 条外链产生显著权重分界。
  12. `sources/zone-ai-ref-library-and-char-db-cn.md`（SleepyZone @zone__online，45 行，2 图）：开源 AI 作图参考库与二次元角色换装数据库的中文检索站设计——将日本创作者 giaaibusi 的素材构建为开箱即用的中文检索 UI。
  13. `sources/luffy-20-animation-studio-skills-stack.md`（路飞 @0xluffy_eth，114 行）：20 个 Skill 搭一整套动效工作室——动画（Remotion/Anime/Motion/Manim/Lottie）、3D（Blender/Three.js/Jolt/postprocessing/quarks）、音频（CosyVoice/librosa/WhisperX）与导出（LosslessCut/FFmpeg）全流程。
  14. `sources/xiaohu-deepseek-super-agent-experiments-and-security-cost.md`（小互 @xiaohu，77 行，2 图）：同时开 5 个 Agent 人就盯不过来了——深入解读 DeepSeek Harness 团队 Super-agent 实验数据：架构级剥离 Bash 解决模型不愿意委派的顽疾、PR 直通节约 37% token，以及单轮 23.2M token 吞吐代价与 BYOM 本地常驻面临的 Prompt 注入安全隐患。
  15. `sources/ssslumdunk-10m-cash-financial-freedom-confession.md`（龙心盐 @ssslumdunk，100 行）：有现金一千万可以躺平了吗？一位工作十年大厂搜广推工程师真实账本公开：字节期权、美股加仓、黄金 ETF 与存款配置，年开销 30 万的 FIRE 思考与巴菲特「一生只需富一次」的守富哲学。
  16. `sources/victor-uwer-competitor-ad-library-arbitrage.md`（Victor 在西雅图 @victor_UWer，44 行）：出海投放最贼的路子——直接抄竞品长青广告素材作业。利用 Meta Ad Library 和 Google 广告透明度中心，逆向筛选投了 2-3 个月以上的长青素材，改写核心视觉与卖点，省去高昂试错成本。
  17. `sources/yaohongan-three-playbooks-overseas-sites.md`（虹安 @yaohongan2025，44 行）：做出海站的三种打法——做新词、做需求词、做真需求。兼顾短线正反馈练手感、中线 SEO/GEO 沉淀被动现金流、长线深耕真实痛点建立高粘性护城河。
  18. `sources/liangzhu-google-ads-transparency-center-spy.md`（良竹 @liangzhu_AI，27 行）：竞品投放透明化——用谷歌官方工具排查对手广告素材与投放地区。直接利用 Google Ads Transparency Center 检索品牌或公司，为出海买量增长提供第一手对标情报。
  19. `sources/heizolshao-reddit-traffic-intercept-100m-site.md`（左海 @heizolshao，39 行，1 图）：月访 1.05 亿老牌站还在 Reddit 导流——垂直社区截流真实痛点实操。大厂在做全品类，普通开发者盯死 1 个极其垂直的 Subreddit，用小产品解决大厂嫌肉少、用户天天吐槽的痛点。
  20. `sources/gefei-products-remade-for-ai-via-mcp.md`（哥飞 @gefei55，36 行）：很多产品都可以重做一遍——不是给人用，而是提供 MCP 给 AI 调用的自闭环。后台全由 Claude Code 自主接管配置与数据读写，再由 AI 改代码迭代演进赚回订阅费。
  21. `sources/antivo-deepseek-super-agent-distributed-master-worker.md`（纳米 AI @antiAIvo，54 行）：DeepSeek Super-agent 的本质——经典分布式 Master-Worker 架构在 Agent 的回归。Router 对应 Master，Worker 对应工作节点，状态外置解耦，底层重回成熟分布式调度逻辑。
  22. `sources/wquguru-us-llc-registration-and-maintenance-for-indie-devs.md`（WquGuru @wquguru，51 行，1 图）：独立开发者出海注册与维护美国公司指南——怀俄明州 LLC 低成本架构（首年 1800、年审 1300）、BOI 与州年报按时申报防 2.5 万美元罚款、穿透税务与苹果公司开发者开通。
  23. `sources/yhslgg-ai-beauty-photo-monetization-sop.md`（老杨 @yhslgg，391 行，21 图）：AI 美女写真短视频全流程变现 SOP——设备与养号防封细节、ComfyUI/FLUX/GPT 套图生成、NodeVideo 模板、ABCD 多号中转矩阵、QQ 折叠卡片与付费进群、后端 SPA 二转交付闭环。
  24. `sources/coderleft-deepseek-super-agent-architecture-deep-dive.md`（程序员 Left @coder_left，229 行，14 图）：解读 DeepSeek Super Agent——打破传统人机交互范式，从消灭会话到工程底座全景拆解。解耦底座技术容器与交互界面、双层架构与快慢双路径、两级滤噪与静默复现，以及三大工程底座（上下文按需组装、云脑端手解耦、独立看门狗督导）。
  25. `sources/ichardrv-information-fasting-and-calorie-model.md`（飞鱼 Fly @ichardrv，159 行）：你和高手的最大差距是信息戒断能力——纳瓦尔注意力卡路里模型与不值得清单。AI 时代博学贬值，信息筛选与拒绝能力成为新壁垒；四类信息食物划分、算法负面情绪收割警惕与《不值得清单》做减法。
  26. `sources/kkkeric-grok-bot-22-agents-growth-fleet.md`（KKKK @kkkeric_ai，294 行，11 图）：Grok Bot 出海增长实战——一个人 + 22 个 Bot 跑通 20+ 社媒渠道、SEO/AEO、外链与竞品全流程。单入口总管派活、避免群聊烧 token、BeatBrowser 混合浏览器接管，以及人把关的 4 个不可逆决策关卡。
  27. `sources/anti-aivo-agent-engineering-70-backend-30-uncertainty.md`（纳米 AI @antiAIvo，43 行）：Agent 工程心法——七成在传统后端，三成在处理模型不确定性。主循环状态机、工具 RPC、记忆存储、队列流控；两手抓不确定性——Harness 运行时约束让 Agent 跑稳，Eval 数据集打分引导正向演进。
  28. `sources/aichuhai-residential-isp-proxy-claude-chatgpt.md`（爱出海 @ai_chuhai，252 行，3 图）：想用 Claude / ChatGPT？静态住宅 ISP 代理选购、配置与排错全攻略。网络层/出口层/平台资格三层判断、三大跨境服务商对比、Mihomo 与 Shadowrocket 链式 dialer-proxy 配置、CLI 环境变量注入、Tailscale 出口节点与 403/407/429 报错定位。
  29. `sources/ohayou-claude-artifacts-ui-design-system-leak.md`（Unicorn @ohayou792，187 行，4 图）：Claude 内部组件设计系统提示词与完整 UI 规范解析。Seamless/Flat/Compact 核心哲学、文字归回复视觉归工具、Tabler 线性图标、Anthropic Sans 字重死命令、强制深色模式 CSS 变量体系与 iframe 沙盒布局硬约束。
  30. `sources/wquguru-shisei-cc0-ancient-costume-library.md`（WquGuru @wquguru，50 行，1 图）：Shisei 开源中国历代四视角服装库——从商朝到民国 227 张 CC0 资产。商到民国 57 套立体服装正面/斜侧/正侧/背面多机位与配色方案，为 Midjourney 垫图、换装及画师参考提供免费商用基础设施。
  31. `sources/hytidel-xiaohongshu-ecommerce-operations-and-10x-scaling.md`（Hytidel @HytidelLegend，299 行，4 图）：小红书电商保姆级教程（6）——运营进阶、提效工具与利润十倍放大。至尊宝以图搜图扒买家秀、剪映批量带货视频、多退货地址与运费宝、千帆自动化客服话术库、1688 无痕发货三问，以及低粉爆文自复制与数字资料放大。
  32. `sources/konghayao-deepseek-super-agent-architecture-reflections.md`（江夏尧 @konghayao，56 行）：关于 DeepSeek SuperAgent 架构设计的深度反思与开源工程映射。RCRA Loop 消息队列解耦、Async Subagent 与 Cursor Multitask 范式、Inline/Spill 工具落盘与多跳检索简化、Durable 持久化与进程重试解决停机中断。
  33. `sources/myleafy-phongent-local-device-cluster-control.md`（myleaf @myleafy1，32 行）：开源 phongent——基于 Mika 的安卓局域网多设备群控与 AI 任务调度系统。支持指定或自主分派任务，主控端统一汇总回复被控屏幕与消息。
  34. `sources/morry-course2md-video-to-markdown-notes.md`（Morry.AI @Morry4AI，169 行，1 图）：course2md 学习神器——把 YouTube/B 站/本地视频一键转为带截图的 Markdown 笔记。自动提取画面演示帧、语音转写文本对应截图，构建支持分类检索的个人视频课程库。
  35. `sources/aixiaomu-mika-phone-agent-accessibility-risk-control.md`（黄小木 @ai_xiaomu，29 行）：王赞开源 Mika 手机端常驻 Agent 评测与风控防封提醒。免 Root 无障碍常驻操作任意 App，提醒反编译更改包名与 Service 名防平台风控检测。
  36. `sources/willhu-wigent-ai-growth-system-and-agent-pilot.md`（胡二虎 Will Hu @willlhhh，167 行）：在 Manus 负责增长的实战思考——从制造 Agent 到驾驶 Agent 的能力模型演进。广告投放信号学、SEO 基础盘低代码维护、商业化账本核算，与个人知识分身 Wigent（wigent.ai）。
  37. `sources/wigent-ai-personal-knowledge-agent.md`（胡二虎 Will Hu，34 行）：Wigent 个人知识分身与增长系统（wigent.ai 离线镜像）。通过 HtmlViewer 内嵌呈现全功能知识分身门户。
  38. `sources/feng-yq-laper-ai-scriptwriting-revenue-case.md`（Max Feng @Feng_YQ，39 行）：闷声发大财网站解析——月入 4.6 万美元的 AI 编剧工具 laperAi 流量模型拆解。人写核心、AI 负责排版结构与分镜，编剧圈口碑裂变与高复访沉淀。
  39. `sources/realchendahuang-knowledge-management-stack-github-zed-hermes.md`（陈大黄 @realchendahuang，47 行）：折腾完主流笔记工具后的终极版本答案——GitHub + Zed + Hermes + Telegram。数据本地掌握、API/MCP 自由读写、Git 版本回溯、Rust 级极速打开与 Telegram 机器人全天候剪藏。
  40. `sources/aliez-ren-claude-code-fable-opus-coding-playbook.md`（Aliez Ren @aliez_ren，45 行）：几个月高强度 AI 编程真实心法——Claude Code + Herdr + Fable 架构实践。模型按架构/实现分流，长上下文切换先 /compact，flake.nix 锁定环境与 CLAUDE.md 极简四硬约束。
  41. `sources/govin-taste-skill-frontend-design-for-ai.md`（govin @goan999999，98 行）：Taste-Skill——让 Claude Code 与 Codex 告别模板化廉价感的前端审美升级 Skill。从设计源头提升配色与布局质感，附赠微软 MarkItDown 文档格式转换指南。
  42. `sources/leo-xiaolei-lauren-poteto-grok-bot-team-guide.md`（刘老板 @leo_xiaolei，130 行，3 图）：深度拆解 xAI 负责人 Lauren 的 Grok Bot 团队打造指南与评论区交锋。dr eggbot 元设计器、小团队克制、技能自生沉淀至 GitHub、权限最小化及持久会话 Token 消耗解析。
  43. `sources/antivo-deepseek-super-agent-architecture-gif-summary.md`（纳米 AI @antiAIvo，60 行）：一图看懂 DeepSeek Super-agent 三层架构——事件双筛、Router 调度与 Worker 并发。直观展示全天候事件驱动与无感多任务推进。
  44. `sources/leaf-sanren-douyin-offline-commercial-orders-playbook.md`（Leaf Yeah! @leaf_sanren，316 行，6 图）：抖音水下商单 0→1 实操手册——从首单接单、谈单报价、过审防限流到报喜回款。破除粉丝 10% 报价误区、定时发布探测器、DOU+ 版权检测与商单日常平衡。
  45. `sources/victor-uwer-utm-stripe-metadata-true-cac.md`（Victor 在西雅图 @victor_UWer，41 行）：出海获客成本别只看总数——用 UTM + Stripe Metadata 拆解单渠道真实 CAC。全链路埋入 UTM 与 Stripe customer metadata，月末精准核算单渠道 ROI。
  46. `sources/kkkeric-free-tool-seo-fast-traffic-low-conversion.md`（KKKK @kkkeric_ai，37 行）：Free Tool 是 SEO 起量最快策略——大流量、长停留与低转化的冷启动权衡。把握免费微工具的高曝光与自传播价值，合理定位漏斗顶层。
  47. `sources/awe0-frontend-layout-standard-terminology-for-ai.md`（awe0 @awe0_io，41 行）：跟 AI 别说「布局好看点」——6 种标准前端布局术语让 AI 一秒对齐意图。Hero Section、Bento Grid、Masonry、Split Screen、Sidebar 与 Full-width 模块化指令化。
  48. `sources/govin-codex-12-productivity-workflows-and-ecosystem.md`（govin @goan999999，105 行，1 图）：Codex 12 个高阶提效玩法——从原生机制到周边生态神器全景速查。AGENTS.md、codex exec、approvals 沙箱、/review 审计、AionUi、Claudable 与 NSA Ghidra 逆向分析。
  49. `sources/heizolshao-reddit-high-search-low-competition-demand-mining.md`（左海 @heizolshao，158 行，5 图）：Reddit 挖掘需求实操案例——如何找到低竞争、高搜索量的蓝海需求？提出「社区低互动 + Google 高 SEO 流量」交叉标准，详解 Ahrefs 筛 Top Pages、SERP 反向挖掘、GEO 引用监控与跟踪表打分流程。
- 概念沉淀：
  - 新增概念页 `concepts/kgr-keyword-golden-ratio.md`（KGR 关键词黄金比例与新站 SEO 阶段演进模型）：归纳 KGR 公式、EKGR 权重惩罚、Google 优待期机制与四阶段行动指南。
- 索引：
  - `wiki/index.md` 概念列表与原始来源列表同步追加所有条目。

## [2026-11-03] ingest: 1 篇微信公众号深度长文（增长黑客范冰：解读 dsh-superagent——主动型 Coding Agent 的工程常识与后厨美学）

- 抓取与归档：`fetch_weixin.py` 取正文 → 去广告清理 → 归档到 `sources/fanbing-dsh-superagent-engineering-common-sense.md`（171 行，纯文字无配图）
- 内容要点：以「餐厅后厨」比喻逐条拆解 dsh-superagent 的 5 个工程设计——Router-Worker 前后台分离与注意力纪律、事件驱动与按来源分 Thread 串行（agent 界 epoll）、异步 ReAct Loop 的 5 秒规则与 Watchdog、版本化 Policy + Mandate 授权单 + 影子模式、Stored Work 先记账后动手与全链路恢复；并对照作者自建个人自动化系统复盘五处硬伤（缺分拣层、缺现场监工、散文规约、标记文件非事务、统一通知出口缺失）
- 采集坑（新增 2 条）：
  1. `download-images.py` 的 `--prefix` 只认 `--prefix=值` 等号写法；写成 `--prefix 值` 会被静默忽略，图片落到默认的 `images/{md文件名}/`（本例落到 `_sandbox/images/raw/`）
  2. 公众号文章正文只有 1 张图且是**作者课程预售二维码**——按 AGENTS.md「归档去广告要求」整段删除（小广告文案 + 二维码 + CRM 落地页链接），因此本篇无配图需要本地化
- 去广告：删除「小广告：AI 写作工程学课程」段落、课程二维码图片与 `zerodaybook.mikecrm.com` 落地页链接
- 索引：`wiki/index.md` 新增 1 行（来源标注「微信公众号」）

## [2026-11-03] ingest: 1 篇微信公众号实操长文（若飞：DeepSeek Super-agent 上手——从 GitHub Issue 到 PR）

- 抓取与归档：`fetch_weixin.py` 取正文 → 结构重建 → 归档到 `sources/ruofei-dsh-superagent-issue-to-pr.md`（297 行，1 图，10 组代码围栏，2 张表格）
- 本篇正文校验：与 raw 逐行比对，22 处差异全部是有意删除（公众号自我宣传抬头、尾部导流话术、电话与邮箱）或格式改写（裸 URL 转 Markdown 链接、挤平代码拆行），无内容丢失
- 公众号采集坑（新增 4 条，比上一篇更严重）：
  1. 抓取结果里除了结构化正文，还会额外多出「整篇压成一行」的摘要行（本例 23248 字符，远程图也挂在这行里）——必须删掉，但它保留了正文里丢失的加粗单元格，可作为还原参照
  2. 代码块、YAML、提示词模板全被挤成单行（换行符丢失、无空格分隔），要按 shell 语法逐条重新拆行并补围栏；`\"` 是抓取转义残留，要还原成 `\`
  3. 表格里「加粗的第一列」和列表项开头的加粗标签会被整体丢弃：mode 表丢了 off/observe/auto 三个键，Ticket 状态列表只剩冒号后的解释——需从摘要行取回，否则表格/列表语义残缺
  4. `normalize-typo.py` 不在「中文 ↔ 反引号」「中文 ↔ @」「中文 ↔ 绝对路径」这些边界补空格，补完行内代码后要自己再走一遍粘连修复
- 动图处理：图 1 是 82 帧渐进动画 GIF（逐帧画出流程），AGENTS.md 的「GIF 取首帧」会得到空白图，本例取**末帧**转 PNG（44KB）；后续遇到流程动画类 GIF 应先抽首帧与末帧对比再决定取哪一帧
- 脱敏与去广告：删除技术群电话与投稿邮箱、朋友圈分享/星标引导、版权申明与「相关阅读」尾巴
- 外链体检：参考资料 7 个 GitHub 文档链接（按 commit 6337fc8 固定路径）全部 curl 200
- 索引：`wiki/index.md` 新增 1 行（来源标注「微信公众号」）

## [2026-11-02] ingest: 1 篇微信公众号长文（望宸：从长程 Agent 到 Super-agent，解锁更多场景）

- 抓取与归档：`fetch_weixin.py` 取正文 → `download-images.py` 本地化 10 张配图 → 人工结构修复 → 归档到 `sources/wangchen-super-agent-deepseek-harness.md`（246 行，10 图）
- 公众号采集坑（新增经验）：微信正文抓取有 3 类噪声必须人工修
  1. 标题与栏目名被重复展开 2-4 次，且夹带裸的 `Cloud Native` 行——按小标题编号（01-04）合并去重
  2. 表格被完全打散成「表头 3 行 + 24 个单元格逐行」的扁平列表，需按行数校验后重建成 4 行 Markdown 表格
  3. 子标题同时出现裸文本 `N、xxx` 与 `### N、xxx` 两份，去重保留一份
- 图片格式坑（AGENTS.md 已登记过的微信 CDN 伪装）：10 张里 6 张后缀为 `.png`/`.jpeg` 实为 WebP，用 ImageMagick `-background white -flatten` 转真正的 JPEG，并同步改正扩展名与 md 引用
- 图形化列表：脚本生成的图片引用曾被误改成「感叹号 + 方括号内含路径 + 右圆括号」的坏形态（缺 `](` 分隔），需重建为标准的「方括号 alt + 圆括号 url」图片语法，再过 `check-image-refs.py`
- 去广告/导流：删除「（点击文末阅读原文）」等导流话术；`normalize-typo.py --apply` 补盘古之白 7 处
- 关联页面：`sources/hermes-obsidian-knowledge-base`、`concepts/agentscope-harnessagent-declarative`、`concepts/agent-skill`
- 索引：`wiki/index.md` 新增 1 行（来源标注「微信公众号」）

## [2026-11-02] ingest: 11 篇 X 精选实战长文（Tw93 Claude Code 半年总结 / 孙宇晨 4 小时访谈 / 微信小店全流程 / Hermes 第二大脑 / 闲鱼自动化客服 / X 14 天创作者收益 / TikTok Codex / 图文变现 2 篇 / 4 位数剪辑流 / 返利 CPS）

- 抓取与归档：通过 `scripts/x-pipeline.py` 完整跑通 `fetch → images → build → normalize → check`，本地化配图 100 张（无超限），归档至 `sources/`
- 归档列表：
  1. `sources/hitw93-claude-code-architecture-and-governance.md`（Tw93 @HiTw93，754 行，23 图）：你不知道的 Claude Code——半年高强度使用全景总结：从功能试用到约束下 Agent 自主工程演进，CLAUDE.md 上下文管理、Skills 模块化设计、任务自检断言与质量门禁设计
  2. `sources/btcdayu-sunyuchen-4h-dialogue-summary.md`（大宇 @BTCdayu，609 行，1 图）：4 小时对话孙宇晨精排全文——年轻人怎么抓时代机会，非共识决策与生产力杠杆
  3. `sources/zhuoyihang-wechat-shop-ecommerce-guide.md`（在下卓一航 @zhuoyihang0329，182 行，10 图）：微信小店搞钱保姆级教程——从准备到开店全流程，熟人社交与公私域联动万亿级红利
  4. `sources/lxfater-hermes-agent-newsletter-second-brain.md`（铁锤人 @lxfater，306 行，15 图）：Hermes Agent 工作流——用网易龙虾邮箱订阅顶级 AI Newsletter 并自动解构沉淀至向量知识库
  5. `sources/kyrie-codex-xianyu-customer-service-automation.md`（Kyrie @KyrieCheungYep，253 行，5 图）：7 分钟搭好闲鱼自动化客服——多轮对话决策树即时交付虚拟服务，让付费的 Codex 自己赚回来
  6. `sources/wadezone-x-creator-14-days-blue-v-strategy.md`（Koda @wadezone，276 行，7 图）：前 3 天一个字没发，14 天开通 X 创作者收益——借势互动与垂直干货冷启动 500 万展示量策略
  7. `sources/aronhouyu-tiktok-operations-with-codex.md`（Aron 厚玉 @aronhouyu，354 行，17 图）：我把 TikTok 运营塞进了 Codex——选品、拆账号、找达人全流程自动化
  8. `sources/geekcatx-douyin-image-text-monetization-case.md`（知识猫 @GeekCatX，93 行，2 图）：抖音图文账号变现实战拆解——陈皮拿铁 9 万粉起号，爆款素材不要硬想而是「扒和养」
  9. `sources/geekcatx-xiaohongshu-healing-comic-case.md`（知识猫 @GeekCatX，43 行，2 图）：小红书治愈系漫画图文拆解——小僧不内耗 5.7 万粉变现路径（商单/流量主/私域/卖号）
  10. `sources/zerber-daily-4-figure-video-clip-workflow.md`（Zerber @Zerber_，192 行，4 图）：开源日赚 4 位数剪辑工作流——结合 Remotion / 剪映自动化零基础 1 小时搓出科普视频
  11. `sources/dongqing-rebate-cps-bot-passive-income.md`（冬青 @DongQingAsk，210 行，14 图）：返利 CPS 机器人——月入 3-5K 长期稳定被动收入小项目，地推获客与私域自动比价
- 去广告与规范化：
  - 自动剥离推文内嵌的第三方链接、邀请码和导流结尾
  - 还原反解全部可达的外链与 GitHub 仓库真实地址
  - 执行 `normalize-typo.py` 盘古之白与标点规整
- 索引同步：`docs/md/wiki/index.md` 对应增加 11 篇条目（Agent 工程 2 条、出海工具与方法 2 条、AI 变现与套利 4 条、内容与工具工作流 3 条）

## [2026-11-02] ingest: 1 篇 X 长文（Aron 厚玉 AI 上升词自动发现与批量选题流水线）

- 抓取与归档：`scripts/x-pipeline.py all` 跑通 `fetch → images → build → normalize → check`，本地化配图 5 张（最大 134 KB，无超限）
- 归档列表：
  1. `sources/aronhouyu-ai-rising-keyword-topic-pipeline.md`（Aron 厚玉 @aronhouyu，353 行，5 图）：把人工盯榜找选题换成自动化流水线——上升词与原始变体捕获、停用词与意图分类器过滤噪音并按同一用户任务聚类、两段硬约束提示词分别负责机会筛选与四张选题卡切角裂变、四阶段端到端架构（定时抓取入 SQLite → 规则引擎去噪 → 大模型出结构化卡片 → 推送飞书/Notion 看板），并给出种子词库贪多、负面舆情风控、12–48 小时内容真空期三条踩坑提醒
- 排版处理：原文五个小节标题层级混乱（`## 一、`/`# 三、`/`# 四、`）统一为 H2 并去掉序号后的多余空格；两段提示词模板原本已在 markdown 代码围栏内，其中的双花括号占位符不会触发 Vue 插值检查

## [2026-11-02] ingest: 3 篇 X 长文（苍何 WeSight 多平台分发升级 / 北衡 Muse 小红书无人值守 / lumxss 创作者 Skill 清单）

- 抓取与归档：通过 `scripts/x-pipeline.py` 跑通 `fetch → images → build → normalize → check`，本地化配图 27 张（最大 208 KB，无超限），归档至 `sources/`
- 归档列表：
  1. `sources/canghe-wesight-obsidian-multiplatform-upgrade.md`（苍何 @canghe，218 行，16 图）：WeSight Obsidian 插件升级实录——从 Obsidian 一键同步小红书/即刻/知乎/CSDN/掘金/B 站/头条/微博/X 九个平台，长文按平台风格转图文并自动配图，公众号排版预览与阅读数据复盘，GitHub 仓库同步实现多设备接续写作，Claude Code / Codex / OpenCode 三引擎切换不丢上下文
  2. `sources/xoyif-muse-xiaohongshu-autopilot.md`（北衡 @xoyif63862452，255 行，11 图）：用 Muse 把 4–9 岁儿童英文启蒙小红书账号跑成全无人值守——账号定位、A/B/C 三栏目轮换、故事与儿歌创作公式、视频规格一次锁定、7 步成片（分镜→关键帧→图生视频→逐句 TTS→ASS 双语字幕→封面→文案）、创作者平台发布要点、三个随机延迟定时任务与 IN_PROGRESS 防重复锁、评论区话术三原则，附文件结构与 5 条踩坑记录
  3. `guide/ai/bkdgiffug-content-creator-essential-skills.md`（lumxss @bkdgiffug，原已归档）：升级旧归档——把 16 个被 X 截断的 `t.co` 短链逐条反查并校验（`gh api` 列举同前缀仓库 + HTTP 200 验证 + 仓库简介比对）还原成真实 GitHub 地址，按「内容生产 Skills / 多平台发布 / 剪辑与视频生产 / 工具清单」四类重组，配图本地化并补 `coverImage`
- 排版处理：Muse 原文的 `01｜`–`10｜` 编号小节与「第 N 步」提升为 H2/H3；`项目 | 规格` 散装行重排成 Markdown 表格；TTS 命令、发布文案样例、目录树各进代码围栏
- 去广告：删除苍何文末「一杯奶茶钱开启创作会员」付费引导、1024 观猹大会参展与「评论区聊聊」导流、两条「嵌入内容…未随分享发布」占位；删除 Muse 文末「评论区说说你卡在…」互动导流，保留「这套流程 2026 年 10 月 11 日真实跑通」事实陈述

## [2026-11-02] ingest: 3 篇 X 实战精选（冰河 Codex 画布终极版 / Today🦘 小红书运营完全指南 / 悉尼和稀泥 24 小时 0 成本 B 端获客）

- 抓取与归档：通过 `scripts/x-pipeline.py` 完整跑通 `fetch → images → build → normalize → check`，本地化配图 29 张（无超限），归档至 `sources/`
- 归档列表：
  1. `sources/binghe-codex-ai-canvas-plugin.md`（冰河 @binghe，164 行，13 图）：Codex 插件 AI-Canvas 全能无限画布终极版发布——为 Codex 配上无限画布与局部重绘选区能力，图层拖拽与多版本对比，解决纯文本交互难以微调生图的痛点；还原 GitHub 仓库地址 binghe1980/AI-Canvas
  2. `sources/todaykan-xiaohongshu-complete-operations-guide.md`（Today🦘 @TodayKan，258 行，15 图）：小红书运营完全指南——起号养号到日常运营保姆教程。基于近 30 天 148 万曝光的实战经验，拆解起号定位、拟真人养号操作、主页人设三要素、对标选题矩阵与违规红线防御，以及心态与流量承接策略
  3. `sources/jamesai-zero-cost-b2b-leads-in-24h.md`（在悉尼和稀泥 @JamesAI，70 行，1 图）：普通人如何在 24 小时内 0 成本拿到 B 端客资——以出海、获客、GEO、FDE 等焦虑型需求为抓手，用 AI 生成行业诊断书与痛点清单，定向触达决策人提供免费诊断，快速包装轻咨询服务样品
- 去广告与规范化：
  - 自动剔除作者文末公众号引流话术与互动求赞
  - 执行 `normalize-typo.py` 盘古之白与标点规整
- 索引同步：`docs/md/wiki/index.md` 对应增加 3 篇条目（工具与技能 1 条、内容与工具工作流 1 条、AI 变现与套利 1 条）

## [2026-11-02] ingest: 3 篇 X 创作者与电商实战（鱼总 X 收益完全指南 / 动物园园长 Claude 闲鱼电商 / 冰河排版 Skill V2.0）

- 抓取与归档：通过 `scripts/x-pipeline.py` 完整跑通 `fetch → images → build → normalize → check`，本地化配图 42 张（无超限），归档至 `sources/`
- 归档列表：
  1. `sources/ai-jasonyu-x-creator-revenue-complete-guide.md`（鱼总聊 AI @AI_Jasonyu，643 行，24 图）：2026 年 X 创作者收益完全指南——从零到收款实操保姆级教程。开通门槛（蓝 V、500 粉丝、500 万次 3 个月展示量）、Stripe Connect 账户设置（个人/独资类型选择与避税申报）、Wise 国际账户与结汇全流程；最核心避坑点：X 认证名、Stripe 名与 Wise 名拼写必须完全一致（占失败率 90%）
  2. `sources/weiyux2021-claude-xianyu-ecommerce-workflow.md`（动物园园长 @weiyux2021，292 行，3 图）：用 Claude 跑通闲鱼店铺全流程——选品四维漏斗（高频次、刚需低替代、利润空间大、复购潜力）、黄金排版商品文案生成框架、四类客户沟通话术库与多店铺数据驱动优化，把闲鱼做成自动化闭环
  3. `sources/binghe-wechat-formatting-skill-v2.md`（冰河 @binghe，188 行，15 图）：公众号排版工具 Skill V2.0 梦幻联动——写稿与排版双 Skill 协作，支持 Markdown 源码一键转换公众号格式、自动多图适配排版、样式主题预置，附百度网盘资源
- 去广告与规范化：
  - 自动剔除作者文末社交引流（求点赞转发话术）与外部导流
  - 执行 `normalize-typo.py` 盘古之白与标点规整
- 索引同步：`docs/md/wiki/index.md` 对应增加 3 篇条目（出海工具与方法 1 条、AI 变现与套利 1 条、内容工作流 1 条）

## [2026-11-02] ingest: 2 篇 X 长文 + 1 篇微信公众号（普通人破局路线 / Codex+Obsidian 创作流 / 阿真 GrokBot 两个月分工）

- 抓取与归档：
  - 2 篇 X 长文通过 `scripts/x-pipeline.py` 完整跑通 `fetch → images → build → normalize → check`，本地化配图 27 张
  - 1 篇微信公众号（阿真《使用 GrokBot 两个月后，我的 GrokBot 分工全公开分享》）通过 `fetch_weixin.py` 抓取正文，清洗去重重叠段落，下载并 sharp 压缩本地化配图 19 张，经 `normalize-typo.py` 规范排版
  - 3 篇所有配图共 46 张，全部经 `check-image-size.py` 校验，无一张超 500KB，无远程图残留，无悬空 wikilink
- 归档列表：
  1. `sources/wadezone-2026-ordinary-person-1m-guide.md`（Koda @wadezone，686 行，1 图）：2026 年普通人如何一年赚 100 万——破除「不可能」的心理封印。拆解从个人技能到轻资产业务闭环的路径：做真实需求、直接收陌生人的钱、用小步快跑验证代替无休止的准备与工具研究
  2. `sources/canghe-codex-obsidian-wechat-workflow.md`（苍何 @canghe，190 行，26 图）：几千人催的 Codex + Obsidian 公众号创作工作流开源沉淀——把标题生成、排版、封面构图与数据分析交由 Agent 协作完成，配套开源 WeSight 插件与工作流体系
  3. `sources/azhen-grokbot-two-month-division-of-labor.md`（阿真，218 行，19 图）：使用 GrokBot 两个月后分工全公开——总控主管分发任务与统一规则；六大分组（收藏与学习、内容生产、素材收集、资料资讯、日常杂事、友军串联）；气泡表情快捷工作流（点赞进收藏、爱心进本地 Obsidian 选题库）；核心分工原则「重活交给本地 Grok CLI，轻活交给云端 GrokBot」；飞书 CLI 打通多维表格自动记账；聚合 Claude Code 与 Kimi Code
- 去广告与规范化：
  - 自动剥离推文末尾的社群导流话术（如 VIP 专属群等）
  - 剔除作者末尾三连引导与社交引流
  - 格式化标点与盘古之白排版
- 索引同步：`docs/md/wiki/index.md` 对应增加 3 篇条目（AI 变现与套利 1 条、内容工作流 1 条、AI 产品与订阅 1 条）

## [2026-11-02] ingest: 3 篇 X 架构与工具精选（Addy Osmani 编排税 / 山景城小路 Super-agent 细读 / 柒晨小红书 12 款运营 Skill）

- 抓取与归档：通过 `scripts/x-pipeline.py` 完整跑通 `fetch → images → build → normalize → check`，本地化配图 4 张（无超限），归档至 `sources/`
- 归档列表：
  1. `sources/addyosmani-the-orchestration-tax.md`（Addy Osmani @addyosmani，84 行，1 图）：编排税（The Orchestration Tax）——启动更多 Agent 很简单，但认知带宽无法并行，人是唯一的串行处理器（Python GIL）。阿姆达尔定律决定加速上限被人工判断卡死；注意力架构化的 5 条原则（按审查速率反压、任务分流、批量审查、串行锁只花在判断上、保护串行时间）
  2. `sources/zen-with-ai-deepseek-super-agent-architecture.md`（山景城小路 @Zen_with_AI，78 行，1 图）：DeepSeek Super-agent 架构长文细读——把计算机经典机制搬进 Agent 系统。中心 Router 用小模型做接话/分派/记账，边缘 Worker 跑繁重任务；Trigger 批处理让平均推理时间从 6.4s 降到 1.6s；指出长期记忆、Router 拆分与安全三大未解问题
  3. `sources/qichen-xiaohongshu-operation-skills.md`（柒晨来了 @qichen1019，112 行，2 图）：小红书全套运营 Skill 清单——12 款开源工具串起调研（Agent-Reach、xhs-cli）、写作与卡片（baoyu-xhs-images、guizang-social-card-skill）、发布与操作（xiaohongshu-mcp、XiaohongshuSkills）、分发（social-auto-upload）；还原全部 12 个 t.co 短链为 GitHub 仓库真实地址
- 校验与规范：全部图片本地化，无远程图残留，无悬空 wikilink，通过所有 pre-commit 钩子
- 索引同步：`docs/md/wiki/index.md` 对应增加 3 篇条目（Agent 工程 2 条、内容与工具工作流 1 条）

## [2026-11-02] ingest: 7 篇 X 精选长文 + 1 篇微信公众号（出海盈利小站 / Agent 自动化中台 / Grok Bot 出海 / Super-agent 细读 / AI 工作台服务 / 无限流数字人 / MJ 参照图库 / 强站带小站分析）

- 抓取与归档：
  - 7 篇 X 长文通过 `scripts/x-pipeline.py` 完整跑通 `fetch → images → build → normalize → check`，本地化配图 66 张
  - 1 篇微信公众号（taoWithSaaS《一个新站首月访问量破 10w+》）通过 `fetch_weixin.py` 抓取正文，清洗去重第一遍压缩杂质，下载本地化配图 11 张，经 `normalize-typo.py` 规范排版
  - 8 篇所有配图共 77 张，全部经 `check-image-size.py` 校验，无一张超 500KB，无远程图残留，无悬空 wikilink
- 归档列表：
  1. `sources/ai-chuhai-46-small-sites-real-revenue.md`（爱出海 @ai_chuhai，562 行，5 图）：花钱买的 1.5 万个收银台导流站 + 1161 份真实收款数据包，按起步方法分五组拆解 46 个闷声发财小站（31 个有真实月收入、19 个 9 月单月收款过 $10,000，15 个付费页流量暴涨）
  2. `sources/khazix-agent-automation-system.md`（数字生命卡兹克 @Khazix0918，368 行，17 图）：设计师一年折腾自建 Agent 自动化系统全景——自动化中台（统一短消息格式 + rules.json 规则）+ 本地 Mac 长轮询接单程序 + CI 中台（审查/检查/合并/发布/核实五步），支撑百万月活与 9000 star 公益项目；核心判断：人的注意力是整个系统最大瓶颈
  3. `sources/kkkeric-grok-bot-growth-22-bots.md`（KKKK @kkkeric_ai，287 行，10 图）：一人 + 22 个 Grok Bot 跑通 5 种语言、20+ 海外渠道、周发 200 条内容；覆盖 SEO/AEO 巡检、外链、代码视频、热点监控、竞品监控与邮箱管理，附开源技能包 grokbot-growth；踩坑：群聊管 Bot 消耗 40% 额度
  4. `sources/sujingshen-deepseek-harness-super-agent-reading.md`（SagaSu @sujingshen，379 行，15 图）：细读 DeepSeek Harness《Exploring Super-agent Design》论文五个核心判断——瓶颈从模型转向人注意力（活跃 session 上限 3~5 个）、结构 > prompt（Fast/Slow Path 分流）、session 只是实现细节、上下文是缓存不是仓库（Inline & Spill + Chain of Recall）、说话分场合；附带模型使用技巧
  5. `sources/victor-chen-ai-workbench-six-figure-profit.md`（victor chen @victorchengood，178 行，8 图）：用 3 条海报咨询做可打开改字下载的小网页，卖给设计工作室四步：找客户问痛点、做样品验证、报价拆解（整理/处理/文件/教学/修改/维护列清）、小范围试用验证付费意愿
  6. `sources/lufzzliz-infinite-digital-human-koubo.md`（岚叔 @LufzzLiz，114 行，2 图）：无限流数字人口播开源项目 lanshu-infinite-stream-koubo——一次性捏人物母片生成动作镜头库，后续日更只花几块钱配音口型费，底片无限复用裂变 6 种质感
  7. `sources/94vanai-mj-reference-image-library.md`（94 Playforge @94vanAI，66 行，5 图）：AIGC 素材库从囤提示词到囤参照图的演进，分享 4000+ 张实用参照图（1499 张纯色脸模、1439 张多视角姿势无脸线稿、1407 套服装），把捏人变成拼积木
  8. `sources/taowithsaas-ezmaker-traffic-analysis.md`（taoWithSaaS，37 行，11 图）：4 个月月访问量破百万的图片工具站 ezmaker.ai 流量反查——Similarweb 结合 Google 高级指令 `site:aifaceswap.io "ezmaker.ai"` 顺藤摸瓜，揭秘成熟大站 aifaceswap.io 强站带小站的外链导流真相
- 去广告与规范化：
  - 自动剔除各推文末尾的 `## Thread` 追踪外壳与推文链接
  - 剔除作者末尾社交引流话术（如欢迎关注、求赞、进群引导、renoise 推广参数链接）
  - 格式化标点与盘古之白排版
- 索引同步：`docs/md/wiki/index.md` 对应增加 8 篇条目至「出海工具与方法」、「Agent 工程」、「内容与工具工作流」三大分类

## [2026-11-02] 综合：Agent 沙箱三层模型——隔离边界 / 能力控制 / 策略治理（原创长文 + 概念页）

- 起因：用户新增 OpenSandbox 与 nono 两个资源到 AI 编程资源页后，指出「这个沙箱好用」，继而需要一篇把沙箱方案串起来的对比稿
- **问题诊断**：检索发现知识库已有大量沙箱素材，但**全部集中在 L1 隔离边界层**——九大方案选型调研、DSec 论文拆解、K8s SIG Agent Sandbox、Sandbox 入门科普、护栏模式；**L2 能力控制层（nono）完全空白**。更根本的问题是：所有资料都把「沙箱」当单一概念使用，导致选型时把三个不同失效模式混为一谈
- **三层模型**（本次原创贡献）：
  - **L1 隔离边界**——回答「Agent 在哪跑」，代表 OpenSandbox / AX / DSec / CubeSandbox / E2B；失效=逃逸与跨租户
  - **L2 能力控制**——回答「Agent 能碰什么」，代表 nono；失效=读到不该读的文件、拿到不该拿的凭据、连了不该连的域名
  - **L3 策略治理**——回答「这个动作要不要人点头」，代表护栏模式 / HITL / CI 门禁；失效=不可逆动作被自动执行
  - 用「Agent 用 curl 拿走 ~/.aws/credentials」的反例说明：L1 在该场景**没有失败**（它本就在开发机上跑），L2 与 L3 **都失败**——由此推出三层不可互相替代
- **一手文档核实**（子 agent 深挖 GitHub 原始文档与 docs 站点，非二手转述）：
  - OpenSandbox：两级后端路由（`runtime.type` → `templateId`/`image` → 按 ID 前缀 `fsb-` 分发，官方原话「the ID prefix is the dispatcher」）；五种隔离运行时启动开销表（runc ~0ms / gVisor ~10-50ms / Kata-CLH ~200ms / Kata-FC ~125ms / Kata-QEMU ~500ms）；**两个硬约束**——`[secure_runtime]` 是服务端启动配置而非创建字段（runc 与 Kata 混跑需两套独立部署）、**gVisor 不支持所需 nftables 特性故 egress 策略走不通，Kata 是受支持 secure runtime**；Fast Sandbox 官方实测（创建 p50 64.0ms / 并发 10 p99 125.4ms / 并发 20 成功 51/100）与**官方自曝的三条警告**（SDK 恢复中位数 62.66s 而非 runtime 的 35.49ms、并发 20 有 48 次 429、快照恢复 60.63s）；sandbox/session/agent 三概念准确区分（**Agent 是客户端，specs 里没有 first-class agent 资源**）
  - nono：内核强制机制按 OS 分（**Linux Landlock LSM / macOS Seatbelt / Windows 仅 WSL2 无原生后端**），**明确不用 LD_PRELOAD 与 ptrace 强制**；「零延迟」= supervisor/proxy 架构（`nono run` 只沙箱化子进程 vs `nono wrap` 直接 exec），5ms 启动、3-10 微秒文件打开开销，**只拦 openat/openat2 两个系统调用**（故 stat/access 未拦，可枚举文件系统结构）；**Capability Broker** 逐命令临时沙箱机制；**Phantom token** 256-bit 随机令牌即会话令牌、常数时间比较、401 拒绝、OAuth 幻影最长 90 天/上限 4096；**Sigstore 三层结构**（DSSE + in-toto + Fulcio/Rekor）与**三层信任策略取最严且项目级不能削弱用户级**，**Linux 运行时拦截 vs macOS 仅启动时**、预执行扫描不认 `.gitignore`；审计哈希链 + Merkle + **每会话终结签一次**（官方明说不逐事件签名）；诚实局限原文摘录（本地账本无外部锚定可伪造自洽历史、session.json 只在终结时写未完成会话无开始记录）；**Landlock 是 allow-list 无法表达允许范围内的拒绝**、`intercept` 的 sandbox 覆盖会完全替换基础沙箱可授予更多能力；**无任何基准测试套件**（唯一对手是 Docker）；ROADMAP 中 NEP-0007 计划把 supervisor 决策/审计/凭据拆到 microVM guest 外——**团队自认 supervisor 是信任假设**
- 新增 `columns/agentic-engineer/agent-sandbox-three-layer-model.md`（长文版）：三层模型 + OpenSandbox 深拆 + nono 深拆 + 护栏模式 L3 + 正交对照表 + **五场景选型路径**（本地开发机只需 L2 / 多租户必须 L1 / 集群 L1+L2 / 不可信代码 L1+L3 / Skill 供应链治理是 nono 独占区）+ 各 7 项与 12 项已知边界 + 3 项共同盲区
- 新增 `concepts/agent-sandbox-three-layer-model.md`（概念页）：把长文压缩为可查询的知识单元，8 条 wikilink 全部指向既有页面（agent-sandbox-survey / agent-sandbox-k8s / deepseek-dsec-sandbox-infrastructure / dannykkg-ai-sandbox-primer / agent-runtime-safety-guardrails / durable-execution / agentscope-managed-agents）
- `index.md` 同步：「Agent 工程」分类新增 3 行——概念页 1 行，并**补上此前遗漏的两条既有 sources 索引**（`agent-sandbox-survey` 九大方案选型矩阵、`deepseek-dsec-sandbox-infrastructure` DSec 论文拆解，这两份素材此前在库但未进索引）
- `columns/agentic-engineer/index.md` 同步：目录结构区新增长文条目
- 与既有知识的接口：护栏模式的「工具执行前必须存在模型无法绕过的决策点」在 L2 有了具体实现形态——Capability Broker，**决策点在 supervisor 手里而非模型上下文里**
- 未新建 sources：本文为跨来源原创综合，未引入新的单一外部素材

## [2026-10-29] ingest: 刘军《Durable Agent 详解》——持久可恢复执行与 AgentCore Brain-Hands 分离

- 来源：`https://mp.weixin.qq.com/s/z8JHkCyOVVKrXpKH-vy6tw`（微信公众号：刘军，2026-10-29 18:46）
- 抓取脚本：`python3 .claude/skills/markdown-proxy/scripts/fetch_weixin.py` + `download-images.py --prefix`（两步走）
- 归档至 `sources/durable-agent-agentcore.md`（415 行），本地化 6 张图至 `images/durable-agent-agentcore/`（001~006.png，真实 PNG，最大 215KB，无超限）
- 公众号解析噪声处理（本次重点）：
  - 章节标题重复渲染 3~4 次并带 `Cloud Native` 尾缀、裸编号行、标题被拆成 2~3 行——写脚本按「`## 0N` 标题 → 下一个 `###` 之间整段丢弃」规整，4 个章节标题各保留 1 次
  - `▍小标题` 与 `### ▍小标题` 成对重复 → 合并为单个 `###`
  - **7 个表格全部丢失 `|` 分隔符**，单元格被拆成独立行 → 按「锚点首格 + 列数」重建为标准 Markdown 表格（场景/常见做法/对象/状态/邮件/状态层次/逻辑职责），并删除重建时产生的重复表头行
  - 5 处流程图被压成单行 → 还原为 ```text 代码块```并按层级缩进（Agent 循环、Commit 提交顺序、模型生成任务、工具两阶段、恢复调度）
  - 会话记录样例、Task 状态 JSON 示例、Commit 写入清单 → 补回代码块/列表格式
- 内容摘要：
  - ① **核心区分**——会话恢复让对话保持连续，Durable 让任务执行保持连续；`send_batch_emails` 是一个调用，内部发了几封对外层循环不可见
  - ② **恢复对话与恢复执行的契约差异**——前者工具是「接收参数返回结果」的函数，后者必须公开「如何从中断中恢复」，无法靠加保存 messages 的开关完成
  - ③ **最大的缺口是外部事实与本地记录之间的空隙**——有调用意图无结果只说明「可能执行过」；需业务系统提供幂等标识与原操作查询，框架无法凭空创造外部系统没存的事实
  - ④ **6 个常见补丁的缺口表**——保存聊天记录/存 messages/自动重启/重试整个 Agent/给模型补一句「上次中断了」/加 async-await，各自缺什么
  - ⑤ **AgentScope 落地**——六类状态对象（Conversation/Entry/Document/Task/Submission/Commit）；原子提交让记录、文档与任务一起生效（提交后崩溃不产生「没有结果的完成记录」）；Task 六态状态机（pending/running/waiting/sleeping/completing/terminal）；工具 call/execute 两阶段与「可安全重放」由工具作者承诺而非框架自动保证
  - ⑥ **自定义任务**——把黑盒工具改造成多阶段业务任务，父任务等待是持久关系而非 `Promise.all`，提供 allSettled/failFast 两种汇合策略；五封邮件的恢复表（第 4 封按操作身份核实）
  - ⑦ **平台层**——AgentCore 五类状态层次（Harness 原生状态/平台执行事实/工具执行事实/工作区与产物/用户可见视图）；三个必须分别表达的进度（调用已受理 / 工具已完成 / 结果已进入上下文）；Brain-Hands 分离让「等待工具」成为可持久表达的状态；Environment 让已保存状态拥有继续执行的条件
  - ⑧ **三层分工**——框架答「从哪里继续、怎样继续」，平台答「状态保存在哪里、由哪个实例继续」，业务系统答「外部动作是否发生、如何核实」
- 提炼概念页 `concepts/durable-execution.md`（Durable Execution 概念模型）：核心问题、契约差异表、四项保证、六类状态对象、原子提交顺序、Task 六态、工具两阶段、平台五层状态、三层分工
- `index.md` 同步：「Agent 工程」分类新增 1 行（sources 原始归档），「工具与技能」分类新增 1 行（concepts 概念页）
- 无去广告处理需求：原文为技术长文，无产品推广与引流话术
- 关联既有 `concepts/agentscope-harnessagent-declarative`、`concepts/agentscope-enterprise-platform`、`concepts/agentscope-layering`、`concepts/agentscope-governance`、`concepts/agentscope-managed-agents`、`concepts/harness-engineering`、`patterns/agent-runtime-safety-guardrails`、`sources/agentscope-2.0-harnessagent-os-architecture`、`columns/agentic-engineer/aliyun-agentcore-enterprise-architecture`

## [2026-10-29] 补齐：视频号历史人物故事赛道——精读摘要 + 概念页（闭合 story-studio 四层结构）

- 起因：检索「视频号历史人物故事」相关素材时发现，`sources/story-studio-video-account-pipeline.md`（2026-10-29 归档）只长出了 source 与 pattern 两层，**缺 summaries 与 concepts**，wiki 四层结构在此断裂；同时该赛道的核心认知散落在三篇文件里，没有一个「一句话可查」的概念入口
- 新增 `summaries/story-studio-video-account-pipeline.md`（精读摘要，7 条关键洞察 + 6 项疑点边界）：
  - 赛道数据表——单条爆款 100W+、完播率 35%+、单月涨粉数万、客单 49~88 元、佣金 30%~50%、分成万次播放 20~50 元
  - 洞察：① 它是少数同时给出流量、转化与完整流程的样本 ② Writing-DNA 的本质是「把爆款语料蒸馏成可执行规则」，且钩子候选制把创作拆成「选型归人、成稿归模型」③ Audio-First 解决画音脱节的真正前提是本地毫秒级转录（Coli）④ 防画风漂移靠 Reference Images 注入 + 首张核验，不是靠提示词 ⑤ 输出可编辑剪映草稿而非成片，是与多数 AI 视频方案的分水岭 ⑥ 转化判据是「不能破坏沉浸感」 ⑦ 作者自陈 Skill ≠ 文案质量
  - 边界：数据全为作者自述无第三方核验；音色克隆对标账号的合规边界未讨论；拆解爆款逐字稿处于版权灰区；变现部分原帖自陈尚未成文
- 新增 `concepts/wechat-historical-story-track.md`（概念页，赛道闭环模型）：
  - **四层适配**：平台（视频号）× 人群（35~55 岁高净值）× 题材（历史/人物故事）× 品类（人物传记与社科书，带货语料 78%），推论是「平台不是发布渠道选择，而是品类决策的一部分」
  - 内容公式（两套 Writing-DNA + 五类钩子 + 事实核查硬约束）、Audio-First 生产流水线、三套画风适用面、四级变现阶梯（挂车图书 → 滋补品 → 创作者分成 → 私域导流）
  - 六项已知边界与风险 + 六问可复用判断清单（选题能否 3 秒给出具体可视化反直觉画面、能否用一句话过渡到商品、目标人群是否真在视频号、生图能否接受参考图注入、是否愿意做十版钩子人工筛选、是否具备评论争议性与转发情绪）
- 交叉引用：新增页面与 `patterns/story-studio-video-pipeline`、`patterns/wechat-video-silver-economy-monetization`、`concepts/ai-content-pipeline`、`concepts/selfmedia-compound-model`、`sources/aaronyi-image-story-video-wizard`、`sources/ai-book-short-video-pipeline` 互链；其中 aaronyi 那篇独立指向「按配音拆分镜生图」，与 Story Studio 收敛，是该赛道的共识做法而非单家偶然设计
- `index.md` 同步：在「工具与技能」分类新增 2 行（概念页 + 精读摘要）
- 未新增 sources：本次为纯 LLM 提炼层产出，未引入新外部素材，未新增图片

## [2026-10-29] ingest: 30 条 X 长文（新词出单复盘群像 / 出海收入复盘索引 / UGC 与 AI 内容流水线 / 独立开发者增长案例）

- 抓取与归档：`python3 scripts/x-pipeline.py fetch` + `images → build → normalize → check _sandbox/manifest2.json`，配图本地化 114 张，单图均低于 450KB，远程图残留 0，悬空 wikilink 0，`check` 与全部 pre-commit hook 通过
- 本批处理要点：
  - `sources/hezhiyan7-mrr-3000usd-content-index.md` 是作者自建的十类内容链接索引（143 条指向其公众号文章），非叙事长文；原始抓取把 `[标题` 与 `](url)` 断成两行导致链接结构损坏，归档前先按 `)[` 边界重切并还原为规范 Markdown 列表，再入流水线
  - `sources/zonperez1-10-grok-bots-shopify-first-sale.md` 的 Unit-Econ Screener 完整提示词含 FILL-IN 占位符与数字编号，归档时整段包进 text 代码围栏，避免被列表规范化和 Vue 编译器改写
  - `sources/khanhnqc-10-products-first-1k.md` 正文有 11 条独立来源推文链接，`build` 的裸 URL 清理会删掉它们，归档前统一加 `来源：` 前缀保留出处
  - `sources/arpitatscale-cold-dms-to-3k-month-inbounds-10-fixes.md` 清除 5 处 Telegram/Whop 引流段与文末整段捆绑促销（含 `## BTW CONGRATS!` 小节），去广告后剩 444 行
  - `gefei55-buyi-tool-site-3000usd-pitfalls`、`buildingwaves-10k-mrr-skill-not-luck` 共 14 个空标题（原文分节符）已删除
  - `clean_block` 会剥掉引述外壳，本批按原 `>` 分组在 10 篇里还原 30 处 blockquote（引用推文、术语定义、Archetype 清单、检查问句）
- 与已归档条目的关系：`0xEcho99/2110669876482203775`、`JiangK82705/2111826068017717314`、`kristoff_wu/2112216903150436383` 三篇此前已以 `echo-ai-site-5-days-1500-usd`、`jiang-yunhe-first-100-usd-new-word-playbook`、`kristoff-new-term-site-1100usd` 入库，本批不重复归档，只在 `hezhiyan7-new-word-site-recap-roundup` 中互链
- 付费内容 `https://new.web.cafe/ask/bounty/x83dttsuu7`（飞哥社群 49 个新词出单复盘）按用户要求不展开、不抓取，仅在复盘合集里以文字提及并清除该链接
- 30 篇 sources：
  1. `https://x.com/hezhiyan7/status/2114138341340070092` → `sources/hezhiyan7-new-word-site-recap-roundup.md`（113 行，3 图）：梳理最近新词出单的几个复盘——找词、上线、ChatGPT 推荐、优化与出单。作者最近做了个小手术基本在休息，只是上线内页出了几单，于是把 hotel lobby、burning bridges、Bulin 47 等新词晒单串起来，梳理蒋云何（首日破百刀、5 天破千刀）、弗里（5 天 1500 刀）、绪轩（没投流、没买外链，一个新词站 72 小时 $5,480）、kristoff（出海小白靠新词破千刀）四位出单朋友的复盘。找需求有四种方法：Trends 词根法（在 Google Trends 词根的搜索量上升里找刚起量的词，蒋云何）、把 hotel lobby、ai raindance、ai zombie 一起丢给 Claude Code 去 TikTok 找同类梗（绪轩）、拆梗的来源并把需求与新词雷达交给 Grok Bot 形成专属雷达（弗里）、问 AI 源头再用 Trends 验证（kristoff）。
  2. `https://x.com/hezhiyan7/status/2017385824833442254` → `sources/hezhiyan7-mrr-3000usd-content-index.md`（191 行，0 图）：月入 3 千刀达成——网站出海每日分享的十类内容索引。这个月最后一天，网站刚好达成月入 3 千刀的目标，网站的 MRR 也破千刀。作者把每天分享的内容整理成需求、数据分析、开发、支付、SEO、外链、流量、ads、其他、复盘总结十个分类的链接索引，方便大家查找自己所需的，条目包括「定价策略」「通过词根找需求」「grok 上奏折，监测新词」「低竞争小词的魅力，8 条外链拿下 41K 的月访问量」「Stripe 注册到提现全流程」「雷达设置，防止 stripe 封号」「reddit 营销，8 小时 280 karma 值分享」「群友拿下 trustmrr 周榜第一的黑五营销秘诀」「官方给 ads 投流的 12 条建议」以及复盘总结里的「出海半年复盘分享，终于要月入千刀了」等。
  3. `https://x.com/xuxuanzhou/status/2112129349071831259` → `sources/xuxuanzhou-72h-5480usd-new-word-site.md`（117 行，6 图）：没投流、没买外链，一个新词站 72 小时 $5,480——从买域名到出单的完整复盘。10 月 9 号下午买的域名，第二天凌晨 2:38 出第一单，72 小时流水 $5,480（标题里的数字是首单后 72 小时的订单标价，不含结账时加的税，也没扣退款），第一周 6700 多刀、到复盘时接近 7200 刀（Stripe 总交易额，含税），既没投流也没买外链，作者把秘诀归为一个字：早。做的是多米尼加说唱歌手 Bulin 47 一段即兴说唱在 TikTok 火起来后的 AI 复刻：上传一张自己的照片，生成一条你在里面说唱的 19 秒视频。
  4. `https://x.com/web30708/status/2113993856085798987` → `sources/web30708-30-overseas-income-recaps.md`（171 行，1 图）：从 0 到月入万刀——30 篇出海收入复盘长文合集索引。HP 整理的 30 篇出海 / 搞钱收入复盘长文索引，每条是「原标题 + 一句导读 + 原帖链接」。收录口径从新手第一单到成熟 SaaS：有人出海做站一年多只零散赚三四百刀，10 月 8 日新词站上线后半个月突破 1100 刀。
  5. `https://x.com/qianshuixia2026/status/2110152073467809799` → `sources/qianshuixia-14yr-game-dev-overseas-annual-recap.md`（213 行，5 图）：从大龄失业 8 个月到出海破局——一个 14 年游戏老兵的年度全景复盘。浅水虾 2026 年 10 月 14 日的年度全景复盘：89 年出生、2010 年入行、14 年游戏开发一线，2025 年 3 月底任客户端主程的模拟经营加 SLG 项目因商业化数据未达预期被砍、项目组原地解散，此后整整 8 个月家里蹲。他解释选 Web 出海的原因：游戏行业动辄几百上千万成本、要版号要团队要买量，个人玩不起，而工具站单兵作战、面向全球赚美金、靠 SEO 和自然流量沉淀为睡后资产。
  6. `https://x.com/qianshuixia2026/status/2109805773018816905` → `sources/qianshuixia-daily-keyword-review-core-edge.md`（69 行，13 图）：虾友连续出单了——被当成精神导师后，聊聊出海的核心竞争力。2026 年 10 月 13 日（周二），浅水虾的一位虾友来报喜：不是一单，而是连着出单。作者先贴 2 张出单截图，再在「多图警告：一位普通虾友的出海心路历程」小节用 10 张沟通记录截图原样呈现对方心路（正文共 12 张配图，文字量极小，实质信息几乎全在图里）。
  7. `https://x.com/gefei55/status/1960539006338523174` → `sources/gefei55-buyi-tool-site-3000usd-pitfalls.md`（385 行，2 图）：布衣的工具站出海月入 3000 刀——这一年踩过的那些坑（7500 字）。哥飞转载社群成员布衣（@ShurshanX）的经验帖：他是哥飞 2024 年 3 月带过的生财「出海第一站」Web 航海学员，之后靠公众号文章自学，被群友称为「哥飞外门弟子」，现已做到月入 3000 刀。第一个站只花 15 元买 .xyz 域名，关键词是 image description，用 flowbite.com 一周做静态页上站，两周后每天独立访问 300-500，6 月拿到第一笔 5 美元赞赏，后来靠卖 API 每月约 200-1000 刀。
  8. `https://x.com/TraceJie/status/2109606910211293572` → `sources/tracejie-20-failed-sites-columbus-product-picker.md`（159 行，4 图）：连扑 20 个 AI 出海站靠自用「选品外挂」翻身——7 天砸出日入千刀。Traceward 写爬虫程序员朋友「吕秀才」的绝地反击：过去 5 个月做了 20 多个 AI 出海工具站全部扑空——AI 生成 YouTube 缩略图的工具每天烧 10 美金投 Google Ads、烧两周后台挂着「0 单」，AI 换发型工具花钱买高权重外链、熬一个月只出一单。他转而用老本行做选品工具「哥伦布」：先用 Google Trends 抓 AI 词根下拉词，拿这些词去谷歌搜索扒前 10 页产品，再截流 toolify、creati、producthunt 等导航站，两边去重拿到 14 万+ 个 AI 产品库。
  9. `https://x.com/Bytec99/status/2037521277200777657` → `sources/bytec99-saas-overseas-3-week-recap.md`（207 行，1 图）：大厂后端出海建站 3 周复盘——踩过的 3 个坑与 4 条认知。作者 23 届硕士毕业、校招进入某大厂做后端，3 周前和朋友聊天时了解到出海 SaaS，判断 AI 之后可能只剩两类工作：高阶 AI 使用者（超级个体）和提供情绪价值的服务业。技术栈是 ShipAny 建站模版、Cloudflare Worker（每月 5 刀）、Supabase 免费版、OpenRouter 与 Replicate、Spaceship 域名，支付只趟通了 Creem（Stripe 还在路上），AI 用 Cursor 新发布的 Composer 2 和百炼的 Kimi k2.5。
  10. `https://x.com/Bytec99/status/2043313403792699807` → `sources/bytec99-content-plus-overseas-flywheel.md`（117 行，4 图）：这个月我只赚了 1 刀——副业要把内容、出海和自动化拧成一个系统。上一篇复盘一个月后的账本：上了 3 个站、总收入 1 刀，其中 2 个站 adsense 还没过审；推特收获 369 个粉丝、发推 340 条。
  11. `https://x.com/miles_mazy/status/2108125197266198942` → `sources/miles-mazy-zero-to-one-overseas-guide.md`（336 行，25 图）：出海系列｜从 0 到 1 出海赚美金指南——四条路、建站、收款与利润。这篇把出海赚美金一次性讲清，先给四条路：卖商品（Amazon 含 FBA、TikTok Shop、独立站）、卖软件和数字产品（一次买断、按月订阅、按使用次数卖额度）、卖服务（按项目、小时或阶段收费）、做内容和免费工具（广告、联盟佣金、厂商买推荐位或赞助栏目）。最容易误会的一点是访问量不是收入——十万人看过页面，如果没有广告、成交、赞助或自己的产品，银行账户不会多一分钱。
  12. `https://x.com/BizInfoGap/status/2110994599749771572` → `sources/bizinfogap-usd-earnings-four-traps.md`（40 行，1 图）：国人赚美金的套路和真实逻辑——四种套路与获客、合规、资金闭环三问。先说四种套路。套路一「注册公司＝出海」：花几千块注册香港/美国公司、开个 Stripe，就自认出海企业，但美国客户只关心三件事——产品行不行、敢不敢退货、找得到人吗。
  13. `https://x.com/Aprilbaby153/status/2040791569746497827` → `sources/aprilbaby153-ai-short-drama-overseas-60-eps.md`（59 行，1 图）：一天 60 集？！起底「AI 短剧」出海的捞金秘籍——100 块广告换 200 块充值。作者认为出海短剧根本不是影视业，而是 AI 含量爆表的流量降维打击，并把 AI 的作用总结成「出海短剧 AI 三部曲」：AI 帮你搞懂市场、AI 帮你高效生产、AI 帮你精准规划。第一步看透本质，Gemini 3 总结得一针见血：商业上是流量套利（100 块广告换 200 块充值），生产上是极致工业化（一周 60 集），内容上是人类通用的低成本情绪补偿，它不是艺术而是精准投喂给人类本能的「多巴胺商品」。
  14. `https://x.com/loverboyy0321/status/2100470483288236103` → `sources/loverboyy0321-threads-3000-new-users.md`（85 行，2 图）：靠一篇 threads 爆帖给产品引流近 3000 名新用户——生活 70% 加推广 30%。作者不吹牛、直接上 GA 后台数据：一篇 threads 爆帖给产品引流近 3000 名新用户。threads 是 Meta 旗下的文字社交平台，和 Instagram 强视觉、X 偏资讯讨论的氛围不同，更像一个大型朋友圈，平台用户对新鲜实用的 AI 工具接受度很高但非常排斥明显广告，一上来介绍产品功能、放链接、催用户体验基本很难获得自然传播。
  15. `https://x.com/jarvis11x/status/2099027597074083969` → `sources/jarvis11x-10usd-ai-video-saas-11-steps.md`（746 行，1 图）：AI 编程实战教程（3）——10 美金搭建海外 AI 视频 SaaS 的 11 个步骤。Jarvis 的 AI 编程实战教程第 3 篇，用自己从 0 搭的一个海外 AI 视频 SaaS 作案例，讲清一个完全不会写代码的人如何搭出可以注册、生成视频、充值、付费并真正上线收钱的产品；真正花在「搭站」上的启动成本只有 10 美金的域名费用，数据库、部署、登录、邮件第一阶段都吃新用户免费额度。
  16. `https://x.com/BuildingWaves/status/2111086451177963960` → `sources/buildingwaves-10k-mrr-skill-not-luck.md`（333 行，2 图）：$10k MRR 零运气、纯技能——可复制的想法→产品→营销→hustle 四步公式。作者自述花了 2 年才做到 $10k MRR，没有病毒帖、没有投放广告、没有受众，他自己的业务目前做到 $12k MRR；他早年硬做一个全新问题，4 年才到 $5k MRR、光验证就耗掉数月。
  17. `https://x.com/DanielSmidstrup/status/2111860161870532857` → `sources/danielsmidstrup-x-200-days-12-9k-followers-climbx.md`（197 行，7 图）：200 天从 0 涨到 12.9k 粉丝——$1k MRR 的 ClimbX、$7,001.91 单月收入与靠回复长大。Daniel Smidstrup 说 200 天前他在 X 上是 0 粉丝（账号 2013 年就注册只为占名，直到 4 月 1 日才第一次发帖），现在 12.9k 粉丝、自己的 SaaS ClimbX 做到 $1k MRR，第 6 个月公司收入 $7,001.91（比 8 月增长 86%）。涨粉节奏是 33 天到 1k、再过 7 天到 2k、约 90 天到 8k。
  18. `https://x.com/JaniBangiev/status/2108547425170235399` → `sources/janibangiev-picmim-7-months-1k-mrr.md`（332 行，2 图）：我们花 7 个月才做到 €1,000 MRR——AI 社媒工具 Picmim 的真实过程与 €3,000 只买来 1 个客户。作者 Term 说他们刚在 Stripe 上跨过 €1,000 月度循环收入，用了七个月、一次重大 pivot、大量毫无结果的营销实验。第一章原本要做「Buffer 加强版」，目标客户是社媒经理和营销代理商。
  19. `https://x.com/khanhnqc/status/2111759291522928851` → `sources/khanhnqc-10-products-first-1k.md`（122 行，1 图）：10 个真实产品从 $0 到第一个 $1K——只收录叫得出产品名的案例。作者正准备从 $0 做一个新产品，于是翻了大量 X 帖子、只保留能叫出产品名的案例，并说明目标定为第一个 $1K 而不是 $10K 是因为他自己在 $0。10 个案例分别是：@everestchris6 的 Unloopa（把 AI 网站卖给本地商家），一篇不带链接不带推销的 Reddit 长帖拿到 1.1M views，24 小时做到 $1K MRR。
  20. `https://x.com/bibhashroykol/status/2113320472121389296` → `sources/bibhash-plausible-64-to-1m-arr-no-ads.md`（241 行，1 图）：Plausible 从每月 $64 到每年 $1M，零广告、零联盟分成——五个免费动作与执行顺序。作者按 Plausible 自己的公开复盘逐篇读下来：2019 年 5 月 14 日第一个付费订阅、当月月底 MRR 只有 $64；2020 年 4 月 2 日（第一个客户之后 324 天）才到 $415 MRR。
  21. `https://x.com/bibhashroykol/status/2083601408235102245` → `sources/bibhash-zigpoll-stay-or-switch-test.md`（160 行，1 图）：两年 $0，然后每月 $125K——附三步 Stay-or-Switch 书面测试。作者把两位独立创始人对照摆在一起：Jason Zigelbaum 只做一款调研产品 Zigpoll，没有联合创始人、没有投资人、没有销售团队，头两年几乎什么都没发生，但他守着，之后营收每年翻一番、今年 6 月单月做到约 $125,000（他明确说明标题里的 $125K/month 指的是 MRR），全年有望约 $1.5 million，仍是单人；Alex Belogubov 五年发了 37 个产品，公开可查的 26 个项目里有 18 个收入恰好为 $0。
  22. `https://x.com/ErnestoSOFTWARE/status/2109664361077768632` → `sources/ernestosoftware-ugc-content-machine-6000-videos.md`（421 行，14 图）：发布 6,000 条视频、App 做到 $150k/mo 的内容系统——UGC 内容机器加内容放大器。Ernesto Lopez 公开其 Christian app 赛道团队从 0 做到 6,000 条视频/月的两套系统，最终形成 $1.7M/YR 的应用工作室、拿到 3 块 YouTube 奖牌，并与 $100M+ 融资的工作室正面竞争，月收入 $150k/mo。内容机器靠 UGC：通过 Sideshift 批量招 60+ 名创作者（平台 $299/month），3 个月花掉近 $100,000、回报基本是 5 倍，每周裁掉 5-10 人、最后留下 15 人顶尖团队，累计 100M+ 播放、3 个月内产生 150M+ 播放。
  23. `https://x.com/ghosstty_/status/2109409348438864002` → `sources/ghosstty-ai-ugc-creator-dwarf-77645-sales.md`（339 行，6 图）：我造了一个 AI UGC Creator，做出 $77,645 销售额——爱尔兰中年矮人皮具匠全流水线。作者把「AI UGC Creator」定义为单一具体含义：一个锁定形象、常驻账号所有内容、由 Claude Opus 5.5 编写导演、在 Higgsfield 逐场景渲染的持久角色，不是 influencer 也不是 model。他造的是一位爱尔兰中年矮人女工匠，卖手工皮革龙形手袋（$120-$180 区间，单只 $142），7 个月做出 $77,645 Shopify 销售额、90,018 sessions，零付费广告。
  24. `https://x.com/onlytapa/status/2111798350526005375` → `sources/onlytapa-ai-grandmother-page-affiliate-7020.md`（150 行，3 图）：这个 AI 非洲奶奶账号每月赚 $7,020——OpenArt 造角色加补剂联盟加 ManyChat 自动私信全拆解。一个由匿名运营者管理、每周只花 3-5 小时的 AI 非洲奶奶 Instagram 页，已有 120k followers，最近 90 条帖子平均每条 196,000 views，内容全部是健康类，每条视频里奶奶都会说 comment 'yes' if you want to see more posts like this，用户评论 yes 后由 DM automation 自动推送补剂联盟链接，bio 里也放了链接。作者给两套收入估算：一是按 AI faceless 页 $0.20 到 $4 per follower 的区间，极保守取 $0.20/follower 得 $24k、该页发了 4 个月即约 $6k/month。
  25. `https://x.com/MaxAIoutreach/status/2082389829048766869` → `sources/maxaioutreach-4-digital-products-1k-mrr-lessons.md`（367 行，1 图）：我把 4 个数字产品做到 $1K MRR 以上——真正管用的 9 条经验。Maxime 过去几年做了 4 个跨过 $1K MRR 的数字产品，其中一些继续过了 $5K MRR、一些到了 $10K+，他明确表示故意不给精确数字，重点是同一套流程在不同产品、受众和获客渠道上被重复验证。三个是 SaaS：RepliQ 帮企业批量生成个性化 outreach 视频、ScaliQ 用 AI agent 跑 LinkedIn outreach 并管理对话、NotiQ 帮 agency 和服务商找本地商家并转成会议，第四个是一个面向数字产品建设者的 Skool 社群。
  26. `https://x.com/Byysid/status/2080660717766644141` → `sources/byysid-tech-ugc-creator-playbook-100k-mrr.md`（226 行，1 图）：Tech UGC 从 1 位创作者到 $100K MRR——按阶段把选择题做对顺序的完整 playbook。Sidney Brant 认为用 UGC 扩张并不难，它只是一串按正确顺序、在正确阶段做出的选择题。第一步是先判断自己所处模式：founder content 与 UGC content 不是一回事，Pre-$10K MRR 是你最亲手的阶段，只该雇 1-2 位创作者。
  27. `https://x.com/s_chiriac/status/2090775972043722965` → `sources/s-chiriac-ai-directories-42k-in-36-hours.md`（107 行，2 图）：「Directories Are Dead」？36 小时 $42K 不同意——三个自建目录案例。作者反驳「目录站就是垃圾、浪费时间、不会带来销售或流量」的主流说法，并给出本周三个实例：@botdirectoryai 被 @elonmusk 提及后，Elie Steinbock（@elie2222）那条推拿到 10m views，他随即把赞助价从 $800 涨到 $1200/mo、并表示随位置减少还会继续涨、listing 免费，如今每个广告位至少 $1K/month。Jonathan Wilke（@jonathan_wilke）的 outbid.lol 在上线 36 小时后报出 $42k revenue、最高出价 $10k（@lewiscarhart）、1,061,848 total visitors、以及至少 10 个抄袭者，中途还把 analytics 跑爆而改用 @DataFast_。
  28. `https://x.com/zonperez1/status/2108754928982487289` → `sources/zonperez1-10-grok-bots-shopify-first-sale.md`（198 行，1 图）：我搭了一支 10 个 Grok Bots 的团队——广告上线 24 小时就拿到 Shopify 首单。零雇主的作者靠一支 10 个 Grok bot 的团队上线 Shopify 店：10 月 3 日晚上发布 Meta 广告，次日下午收到 Order #1001（$35.00，1 item from Online Store），距广告上线约 24 小时，从第一次调研到首单共两周，此前已有两个产品点子被判死。他定三条规则：一个 bot 一条 lane。
  29. `https://x.com/arpitatscale/status/2084226308645753129` → `sources/arpitatscale-cold-dms-to-3k-month-inbounds-10-fixes.md`（443 行，1 图）：从群发冷 DM 到每月 $3k 自然询盘——我改掉的 10 件事。作者宣布上月发出了人生最后一条冷 DM：从每天群发上百条，变成拿到 $3k 的自然询盘客户、对方在通话前就已信任他；他强调没换技能、服务或细分，只改了 profile 和内容，花约 90 天、10 个修正。
  30. `https://x.com/wickedguro/status/2086788813301661865` → `sources/wickedguro-postiz-2m-arr-saas-not-dead-playbook.md`（191 行，2 图）：Postiz 突破 $2M ARR，而所有人都在说 SaaS 已死——从卖软件转向卖结果。作者运营 agentic 社媒排期工具 Postiz（可自动发帖到 30+ 平台），称其刚跨过 200 万美元 ARR，并公开 Stripe 证据链接，目标是 3 月做到 300 万美元 ARR。核心判断是 SaaS 没死、只是变难：vibe coding 让人人都能造软件，软件本身不再稀缺，所以不该卖 solution 而该卖 result（金钱、播放、客户）。

## [2026-10-29] ingest: 4 条 X 长文（GoMotion 纪录片产品复盘 / 数字人动作说明书 / WorkBuddy+LibTV 古人说唱 / Web Aloha 单页流量反查）

- 抓取与归档：`python3 scripts/x-pipeline.py fetch` + `all _sandbox/manifest.json`（images → build → normalize → check），配图本地化 40 张，全部低于 450KB，远程图残留 0，校验通过
- 归档与处理（4 篇 sources）：
  1. `https://x.com/jasonzeyuan818/status/2115318495495827639` → `sources/jasonzeyuan818-gomotion-youtube-documentary-mrr.md`（49 行，2 图）：GoMotion 7 月成立、MRR 64,428 美元、1,376 个活跃订阅、未融资；定价 27/59/107 美元三档，Creator 档一条成片约 2.25 美元；MVP 一周能跑通，真正的坑是版权素材匹配与长视频渲染排队成本。
  2. `https://x.com/Pluvio9yte/status/2115420020973199431` → `sources/pluvio9yte-talking-head-digital-human-action-spec.md`（150 行，5 图）：数字人「假」出在动作描述——挑 3 位风格错开的博主只学动作节奏，让 Agent 拉片产出可量化的「动作说明书」并单列「禁止动作」；接缝靠两秒 B-roll 或微特写盖住而不是死磕抽卡；附 awesome-talking-head-skills 风格蒸馏仓库。
  3. `https://x.com/xitang_ai/status/2115398432580042876` → `sources/xitang-ai-workbuddy-libtv-ancient-rap-mv.md`（285 行，17 图）：古人同台说唱按「文、资、视、剪」四步推进——Suno 的 Lyrics 只放歌词与分段标签、声线编曲放 Styles；三人同台参考图要先定构图否则近景割裂；Seedance 2.5 样片模式先 480P 验口型再放大 1080P；换整首音乐后优先保住满意片段而非重生成。
  4. `https://x.com/bainianAI/status/2115285071347454403` → `sources/bainianai-seo-daily-003-webaloha-font-checker-page.md`（173 行，16 图）：从 checker 词根追到 webaloha.co，95 个工具里 Font Checker 单页占全站 78.2% 流量；Ahrefs Page Inspect 还原三次改版（7 月底补技术内容与专题内链、8 月初加工具预览并在已有排名的 URL 上扩 font detector/finder/identifier 语义、9 月底转商业承接），外链 7—8 月为 0、201 条内链里 183 条早已存在——拐点前发生的是对一张已上线工具页的连续两次深入改造。
- 去广告与排版：删除雪踏乌云文末 Renoise 万圣节折扣段与带 `utm_source` 的推广链接、「评论区附模板」和 Motion Studio 导流句；剥离百年 AI 文末「公众号版，方便收藏，欢迎关注」Thread 尾段；被扁平化的三处引述还原结构（Agent 任务提示词的列表层级、页面 H2 原文、两处歌词引用），完整歌词与 Suno 输入收进代码围栏便于复制；全角标点与中英文空格补干净化
- 索引更新：`wiki/index.md`「工具与技能」表新增 4 行

## [2026-10-29] ingest: 1 条 X 长文（AdSense 发布商 ID 反查站群 OSINT）+ 1 条方法论提炼

- 抓取脚本：`bun /home/fenghaolin/.agents/skills/baoyu-danger-x-to-markdown/scripts/main.ts`，纯文本长文无配图
- 归档与处理：
  1. `https://x.com/victor_UWer/status/2115383285446832431` → `sources/victor-adsense-publisher-id-site-cluster-discovery.md`（36 行）：四步 OSINT——目标域名加 `/ads.txt` 取 `google.com` 行的 `pub-` 后 16 位发布商 ID → PublicWWW 反查源码含同一 ID 的网站 → Similarweb 比流量找主攻方向；作者提醒 ID 相同只说明同一收款账号，也可能是代运营。
- 方法论提炼：
  1. `patterns/adsense-publisher-id-site-cluster-discovery.md` — 补充了原理（ads.txt 记录格式与 IAB 行业标准背景）、边界风险表（ID 相同 ≠ 同一人、ads.txt 可能不公开、PublicWWW 付费、Similarweb 只给估算、单 ID 只覆盖一个收款账户）、以及与竞品调研四步法的分工（单站解剖 vs 站群维度）。

## [2026-10-29] ingest: 2 条 X 长文（小红书笔记 Skill 流水线 / Uncle Bob ub-mode 实测）+ 2 条方法论提炼 + 5 项 AI 编程资源

- 抓取脚本：`bun /home/fenghaolin/.agents/skills/baoyu-danger-x-to-markdown/scripts/main.ts`，2 条链接全部抓取成功；配图本地化 30 张，全部低于 450KB
- 归档与处理（2 篇 sources）：
  1. `https://x.com/LucasPei181034/status/2115369762670915993` → `sources/lucaspei-ai-xhs-notes-skill-pipeline.md`（205 行，18 图）：1 人内容团队三代工具迭代史——实习生手搓 → 1 个月自研虚拟笔记工具（卖出 2 万多）→ 1–2 天搭的 Claude Skill 接住整条线，2 小时 30 篇，人只剩最后审一眼。
  2. `https://x.com/longhaiqwe123/status/2115286893663498696` → `sources/longhai-uncle-bob-ub-mode-skill-review.md`（274 行，12 图）：Uncle Bob 的 ub-mode（152 行 SKILL.md）三阶段规则体系 + crapper/dryer/mutator 三个量化门禁原理 + 在真实开源项目 oh-my-x 上的四步治理闭环实测。
- 方法论提炼（2 篇 patterns）：
  1. `patterns/skill-over-tool.md` — Skill 优于工具：工具是流水线的一个工位，Skill 是整条流水线的 AI 助手；含落地清单、反模式与人机分工边界。
  2. `patterns/ub-mode-engineering-rules.md` — ub-mode 工程纪律：三阶段规则全集 + CRAP < 10 / 重复度 < 0.8 / 变异体全 Killed 的判定原理与阈值推论 + 边界风险。
- 资源导航增补（`ai-programming-resources.md` 共 5 项）：`ub-mode`（Uncle Bob）、`crapper`、`dryer`、`mutator`、`uml-viewer`
- 去广告与排版：删除裴同学文末「转发到 X 加微信免费领取 Skill」与学员引流话术；龙海文末作者署名保留职业信息、剥离「记得关注我 / 联系方式见主页」导流尾；盘古之白与全角标点全量规范化，4 个新文件 0 排版残留

## [2026-10-29] ingest: 13 条 X 长文（0 代码独立游戏复盘 / Grok Bot 交接小团队 / AI 自动内链 SEO / 5 个字幕工具 / DeepSeek DSH 部署）+ 4 条方法论提炼

- 抓取脚本：`bun /home/fenghaolin/.agents/skills/baoyu-danger-x-to-markdown/scripts/main.ts`，13 条链接全部抓取成功；配图本地化 27 张，Nenly 的 8 张 1.5MB+ 原图用 sharp 压到 450KB 以内
- 归档与处理（13 篇 sources）：
  1. `https://x.com/Nenlyonis/status/2115460457159065633` → `sources/nenly-zero-code-100k-indie-game-vibe-coding.md`（182 行，14 图）：0 代码基础 3 个月做出 Steam 游戏，20 万玩家、97% 好评；含 Steamworks 出包、Browser-use 填成就、SteamStats 数据、飞书多维表格反馈闭环
  2. `https://x.com/0xJoooe/status/2115361762182869379` → `sources/0xjoooe-grokbot-handbook-team-collaboration.md`（284 行，2 图）：Grok Bot 从 1 个到会交接的小团队八步手把手，附信任六原则与软硬规则
  3. `https://x.com/rongzhenghe/status/2115396826455282090` → `sources/rongzhenghe-grokbot-multi-assistant-life-system.md`（114 行，4 图）：一个人多 Bot 系统的真实运行图景，「完全自动化，我只过目」
  4. `https://x.com/ai_chuhai/status/2115238394452115752` → `sources/aichuhai-ai-automated-internal-links-seo.md`（81 行）：AI 自动内链做 SEO，含原帖英文工程书全文
  5. `https://x.com/CoderJeffLee/status/2115386721391333769` → `sources/coderjefflee-saas-seo-infrastructure.md`（34 行，1 图）：《SaaS SEO Playbook》第三部分站内基建
  6. `https://x.com/Haosen9527/status/2115294927617941861` → `sources/haosen-5-video-subtitle-tools.md`（84 行，1 图）：5 个字幕工具按用途选型 + 选路线决策表
  7. `https://x.com/gkxspace/status/2115408503133307157` → `sources/gkxspace-impeccable-3d-game-playable-ads.md`（96 行）：Impeccable 去 AI 味 / Hi3D 出 3D / Higgsfield 试玩广告 / Sunra 掀中间商
  8. `https://x.com/Xiaohuihui_BTC/status/2114359919327506579` → `sources/xiaohuihui-deepseek-dafeiyu-deployment-monetization.md`（436 行，1 图）：DeepSeek DSH 七步部署并接 QQ / 微信 / B 站
  9. `https://x.com/awe0_io/status/2115276620265320847` → `sources/awe0-video-talkcraft-ai-promo-pipeline.md`（47 行）：video-talkcraft + video-shotcraft 组合出 AI 宣传片 Agent
  10. `https://x.com/anhao_ai/status/2115070903386296398` → `sources/anhao-1439-ai-beauty-poses-database.md`（47 行，1 图）：1439 个 AI 姿势参考图库开源
  11. `https://x.com/songguoxiansen/status/2115447135588261945` → `sources/songguoxiansen-24000-prompts-migration-guide.md`（30 行，1 图）：24000+ 免费提示词迁移教程
  12. `https://x.com/HYhongyu8/status/2115347571233423622` → `sources/hyhongyu-inside-outside-information-arbitrage-09.md`（39 行）：墙内外赚钱信息差第九期，五个跨平台中介样本
  13. `https://x.com/Bubbluxm/status/2115265054413295668` → `sources/bubblu-ordinary-youth-10-core-competencies.md`（51 行）：普通年轻人破局的 10 个核心维度
- 方法论提炼（4 篇 patterns）：
  1. `patterns/agent-team-handoff-model.md` — Agent 团队交接模型：信任六原则 + 八步落地路径 + 交接契约 + 边界风险
  2. `patterns/zero-code-vibe-coding-game-workflow.md` — 0 代码 Vibe Coding 游戏工作流：AI 干 90% 执行，剩下的 10% 判断归人
  3. `patterns/ai-automated-internal-link-seo.md` — AI 自动内链 SEO：竞品前三当对照样本，阈值自算、归因只认证据、先清单后自动
  4. `patterns/cross-platform-information-arbitrage.md` — 跨平台信息差中介：不搬本体，只卖信息与配置
- 资源导航增补（`ai-programming-resources.md` 共 12 项）：`video-talkcraft`、`ai-pose-gallery-zh`、`Impeccable`、`saas-seo-playbook`、`Subtitle Edit`、`video-subtitle-extractor`、`video-subtitle-remover`、`Translate-Subtitle-File（译幕）`、`auto-subtitle`、`Hi3D V1.0`、`DeepSeek Harness（DSH）`、`Higgsfield Playable Ads`、`Sunra API`
- 去广告与排版：删除各篇末尾关注、点赞、私信、置顶引导话术；Thread 外壳与重复标题剥离；推文行间补段、`N、` / `1⃣` / `▸` 统一转 Markdown 列表；盘古之白中英文空格与全角标点全量规范化，17 个新文件 0 排版残留
- 内容缺口标注：Nenly 长文原文为 4/4 系列仅展开第 8、9 章，已在正文加 `::: info` 说明第 1–7 章位于前 3 篇

## [2026-10-29] ingest: 10 篇 X 精品长文（自媒体变现/选题雷达/获客方法论/AI 剪辑/婚礼视频定制/TrustMRR 出海大盘）+ 6 项 AI 编程资源

- 抓取脚本：`bun /home/fenghaolin/.agents/skills/baoyu-danger-x-to-markdown/scripts/main.ts`，全量抓取并本地化配图（共 53 张图，真实格式无超限）
- 归档与处理：
  1. `https://x.com/ai_xiaomu/status/2105845619915157543` → `sources/ai-xiaomu-50k-followers-monetization.md`（177 行，7 图）：大厂 T11 离职半年 51k 粉丝变现 20+ 万全复盘，四阶段起号策略与七种变现模型。
  2. `https://x.com/AaronYiaazw/status/2104920319366734066` → `sources/aaronyi-internal-world-productivity.md`（56 行，1 图）：AI 时代反向通感与审美门槛，内在世界分辨率决定输出上限。
  3. `https://x.com/JasonCharlie12/status/2104828477941694769` → `sources/jasoncharlie-selfmedia-lead-generation.md`（173 行，2 图）：获客素材 × 内容分发 = 客户线索，线索型内容五步模板与单号闭环。
  4. `https://x.com/leaf_sanren/status/2103835904670658995` → `sources/leaf-sanren-seecut-video-pipeline.md`（221 行，6 图）：SeeCut 开源管线，Gemini 原生看懂视频挑刺，数字人 + 网感精剪 + 剪映草稿。
  5. `https://x.com/AaronYiaazw/status/2098023055239139696` → `sources/aaronyi-wedding-video-custom-wizard.md`（277 行，7 图）：AI 婚礼视频定制 14 步完整 SOP，故事采集卡与引导式 Skill。
  6. `https://x.com/AaronYiaazw/status/2095139268142174487` → `sources/aaronyi-image-story-video-wizard.md`（230 行，3 图）：图文播客视频自动化流水线，写作包 + 豆包字级对齐 + 分镜生图。
  7. `https://x.com/AaronYiaazw/status/2091491953804198204` → `sources/aaronyi-open-topic-radar.md`（297 行，6 图）：自媒体选题雷达 open-topic-radar，海外升温与中文市场覆盖度交叉验证。
  8. `https://x.com/TodayKan/status/2113904947565613388` → `sources/todaykan-xhs-personal-selling-guide.md`（169 行，8 图）：小红书个人售卖壁纸 0 到第一单保姆级教程，避开 180 天开店门槛。
  9. `https://x.com/lieflat_3/status/2095481554462285965` → `sources/lieflat3-writing-distillation-skill.md`（156 行，5 图）：写作蒸馏器 writing-dna-skill，量化统计复刻任意写作风格。
  10. `https://x.com/sylvieailab/status/2115443840371020016` → `sources/sylvieailab-12068-overseas-products-analysis.md`（222 行，8 图）：拆解 TrustMRR 12,068 个出海项目真实 Stripe 数据，破除幸存者偏差。
- 资源导航增补：在 `ai-programming-resources.md` 的「内容运营技能」分类补充 6 个核心 Skill 与工具：
  - `image-story-video-wizard`（大雷，图文故事向导 Skill）
  - `kids-blessing-video-wizard`（大雷，儿童专属动画祝福视频向导 Skill）
  - `wedding-video-guided-wizard`（大雷，婚礼视频定制向导 Skill）
  - `writing-dna-skill`（Lieflat，写作风格蒸馏器 Skill）
  - `SeeCut`（Leaf Yeah!，自媒体网感精剪管线）
  - `open-topic-radar`（大雷，自媒体选题雷达开源项目）
- 去广告与排版：删除各篇末尾关注、点赞、加群等引流话术，盘古之白中英文空格与标点全量规范化，10 篇新源文件 0 排版残留。

## [2026-10-29] ingest: 4 条 X 长文（Opus5.5 动画绘本 / 过审 Skill / 剪映 Skill 指南 / AI 视频 Top10）+ X 榜单资源

- 抓取脚本：`bun /home/fenghaolin/.agents/skills/baoyu-danger-x-to-markdown/scripts/main.ts`，4 条链接全部抓取成功
- 归档与处理：
  1. `https://x.com/HaileyAILabs/status/2111265099096973334` → 新建 `sources/hailey-hand-drawn-storybook-animation.md`（220 行，4 图）。Opus 5.5 + 豆包配音做 7 分钟手绘水彩动画绘本；GPT 三轮打磨剧本（出故事 → 让它自己批判 → 生成分镜图）；作者不会画画不会剪辑，前后 1 天
  2. `https://x.com/Hss1128_/status/2107885422911332719` → 新建 `sources/huangbai-guoshen-review-skill.md`（82 行，7 图）。「过审」Skill：发布前检查小红书/抖音/B 站/视频号的审核风险，同时查语音+字幕+画面
  3. `https://x.com/jedeeai/status/2107358191432405329` → 新建 `sources/jedeeai-ai-video-top10-bookmarks.md`（87 行，1 图）。过去 30 天 X 收藏量 Top 10 的 AI 视频实操神贴；11 个 t.co 短链全部解析为真实推文地址并转成表格
  4. `https://x.com/xaiwind/status/2106324762347880468` → 新建 `sources/xaiwind-jianying-skill-guide.md`（481 行，17 图）。剪映上手 + jianying-editor-skill 全指南，含能力边界表与六个常见坑
- 抓取格式处理：4 篇均含 Thread 外壳（`## Thread` / `### 1` 与裸 URL 行）与引用推文块，已剥离；原 H1 与副标题重复，去重后统一为单 H1；`# 一、怎么用` / `# 上篇` / `# 下篇` 等被 H1 去重误吞的章节标题已逐个补回
- 图片核验：29 张全部真实 JPEG/PNG，最大 208KB，无超限
- 去广告处理：删除「也欢迎 star」「点赞、收藏、关注」等互动引导；开源仓库地址与 PR 邀请保留（属于溯源信息而非推广）
- 提炼模式页 `patterns/pre-publish-compliance-check.md`：发布前合规预检模式——把平台审核规则变成带来源与核实日期的检查表、用 case 回流对抗规则变化、语音/字幕/画面三模态同检、6 条 Failure Modes 与 5 条 Quality Gate；并说明与 `wechat-image-post-account-sop` 的 15 条自检（内容规范层）的关系（规则驱动层）
- 资源导航补交：`ai-programming-resources.md` 的「热点监控」分类新增 X 榜单（xbangdan.com）——中文区 X 博主数据门户 + X 榜单 MCP（999 元/年、每天 300 次查询、只读不碰账号），标注了付费属性
- 关联既有 `concepts/ai-content-pipeline`、`sources/AI-Video竞品调研`、`sources/hypit-agent-video-workflow`、`sources/codex-video-production-skills`、`patterns/story-studio-video-pipeline`、`patterns/wechat-image-post-account-sop`

## [2026-10-29] ingest: 夏木 GROW《Story Studio》——全自动跑视频号带货的开源 Skill

- 来源：`https://x.com/Tanghulu188/status/2115052176968159627`（X/Twitter：夏木 GROW @Tanghulu188，2026-10-29）
- 抓取脚本：`bun /home/fenghaolin/.agents/skills/baoyu-danger-x-to-markdown/scripts/main.ts`
- 归档至 `sources/story-studio-video-account-pipeline.md`（312 行），本地化 20 张图至 `images/story-studio-video-account-pipeline/`（001~020.jpg/png，真实 JPEG/PNG，最大 264KB，无超限）
- 内容摘要：
  - ① **实战成绩**——单条爆款播放 100W+，平均完播率 35%+，账号单月涨粉数万，粉丝画像集中在 35~55 岁以上高净值群体；单期带货出单数百至数千单，主推人物传记与社科图书客单 49~88 元、佣金 30%~50%
  - ② **五步流水线**——文案（370+ 篇爆款语料蒸馏的 Writing-DNA 双体系 + A/B/C/D/E 五类钩子库 + 事实核查表字数误差 ±5%）→ 配音（豆包语音 V3 双向流式 WebSocket，ffprobe 校验完整性、文本哈希防重复扣费、DPAPI 加密存储 Key）→ 本地离线转录（Coli / sherpa-onnx 毫秒级时间戳 + 人名专名自动纠偏）→ 分镜生图（Audio-First 约 8 秒/图切镜、逐镜时代考据、三大画风 + Reference Images 首张核验防漂移）→ 剪映草稿（pyJianYingDraft、平滑慢推拉 16~20 秒走 12% 幅度、切点冲击缩放 Cut Punch 1.28x/1.50x）
  - ③ **Audio-First 倒置**——先出声音再切分镜，分镜基准从「按字数瞎猜」变为真实秒数
  - ④ **变现四路径**——挂车图书（带货文案 78% 是图书推荐，三种话术时机占比 65%/22%/13%）、滋补银发产品、创作者分成计划（万次播放 20~50 元）、微信私域导流（客单几十元→几百上千元）
  - ⑤ **作者的模型实测提醒**——同一套 skill 不同模型写出的文案质量不同（claude opus 4.6 与 gemini 3.8 flash AI 味最少），Skill 不等于文案质量
- 去广告处理：删除结语中「欢迎关注我，一起学习搞钱信息差，低门槛副业实践指南」的引流话术，保留作者署名与 GitHub 开源地址；「欢迎 Star」「评论区告诉我」等互动引导话术一并去除
- 提炼模式页 `patterns/story-studio-video-pipeline.md`：Audio-First 五步流水线逐环节拆解 + Writing-DNA 与钩子库 + 两条配音路径 + 三大画风与防漂移机制 + 剪映草稿关键帧参数 + 与既有 12 步框架的三点差异对比
- 提炼模式页 `patterns/wechat-video-silver-economy-monetization.md`：银发人群四条变现路径 + 三种带货话术时机（占比数据）+ 与 `selfmedia-compound-model` 四层漏斗的「平台×人群×品类」补充关系
- 在既有 `concepts/ai-content-pipeline.md` 追加交叉引用，区分「代码直接渲染 MP4」与「生成可编辑剪辑工程」两条路线
- 关联既有 `concepts/ai-content-pipeline`、`sources/ai-book-short-video-pipeline`、`concepts/selfmedia-compound-model`、`sources/wechat-account-traffic-monetization`

## [2026-10-28] ingest: 小爷《Grok Bot 保姆级新手指南（上篇）》+ 配套封号警告

- 来源与归档：
  1. `https://x.com/LZJ5460/status/2111976730844147778` → `sources/lzj-grok-bot-beginner-guide.md`：Grok Bot 保姆级指南上篇（作者：小爷🚀Solixus @LZJ5460，2026-10-19，7217 字，无配图）。四部分：① **定位**——「Grok 是大脑，Grok Bot 是带着大脑上班的员工」；问一次用 grok.com、天天重复的活用 Grok Bot；四样特性（名字/岗位、记忆、云电脑、互相派活）。② **安装**——Mac 按芯片选 Apple/Intel 版、Windows 多为 x64 少为 Arm64；手机需 iOS 18+/Android 9+ 且需美区 ID；登录页有 Cursor 账号 / Sign in with X / Sign in with Grok 多种方式，**选付钱买套餐的那个账号**；界面四块（左边员工名单 / 中间聊天 / 右边员工档案含电脑实时画面 / 左下角设置），设置页可切中文。③ **云电脑**——「最值钱的不是模型，是那台电脑」：上网、登录一次一直有效、关键步骤人工接管（它看不到你的密码）、共享文件夹、装软件、读 X（只能看不能发）、定时干活；**三个坑**——所有员工共用一台电脑（5 个岗位不是 5 个保险箱）、平台更新换机器会丢自装软件、没事干会休眠（别当 24 小时挂站服务器）；国内平台可用「Route traffic through this computer」开关但代价是本机需开机。④ **充值**——10-12 起 Grok/X 会员/Cursor 合成「四合一」The X Subscription，Free $0 / Plus $8 / Premium $30 / Super $100 / Ultra $200 / Teams 每人 $30 起，**Free 与 Plus 都用不了 Grok Bot，最低 $30**；中国用户两条路线：A 国内 Visa/万事达信用卡（招行最稳，被拒就绑 Apple Pay / Google Pay 再付，银行有记录但被拒则打客服放行、无记录则停一天再试），B iPhone 国区 Apple ID + X App 内购 + 支付宝（首月 ¥104、之后 ¥208/月、年付 ¥2080）；**X App 内购后必须用 X 账号登录 Grok Bot**，用 Cursor 账号会显示没额度；四条红线（网页无支付宝/微信、CNY 支付宝老教程已过时、银联单标卡无成功案例、不代充不共享号、U 卡/虚拟卡不推荐）；**旧 SuperGrok 可 Link 绑定**（永久不可解绑、Lite 用不了、两份额度不叠加但钱两边都扣、别把 Heavy 说成新 Ultra）；额度**每周重置**、定时任务也扣、加购分新「Top-ups」与老「On-demand」、新用户 7 天试用、四合一下 Grok/Grok Bot/Cursor 共用一个周额度池
  2. `https://x.com/LZJ5460/status/2110637116061532173` → `sources/lzj-grok-bot-xiaohongshu-ban-warning.md`：**同一作者 2026-10-15 发布的紧急通知**——Grok Bot 接管小红书已出现大批量封号，接管 X 公众号无问题。配图 1 张本地化。因该警告早于上篇 4 天发布、但上篇「国内平台登录小技巧」一节未写入（仅提示「先拿小号试」），单独归档作为该节的必要限定条件
- 横向对照：与既有 `concepts/shared-weekly-pool.md`（四合一共用周池机制）互补——该概念页给出档位与用量倍数的 1×/4×/15×/50× 关系，本文补上「Free 与 Plus 不可用」「Plus 8 美元用不了 Grok Bot」这一最易买错的结论；与既有 `sources/yaohongan-grokbot-48-use-cases.md` 分工明确——那篇讲「能拿它做什么」，本文讲「第一步会不会卡住」
- `index.md` 新增 2 条至「Agent 工程 (Agent Engineering)」。

## [2026-10-28] ingest: 弗里《AI 网站出海 5 天 1500 刀实战复盘》

- 来源：`https://x.com/0xEcho99/status/2110669876482203775`（X/Twitter：弗里 @0xEcho99，2026-10-15）
- 归档至 `sources/echo-ai-site-5-days-1500-usd.md`
- 内容摘要：
  - ① **5 天数据**——Stripe 收入 US$1,549、实际付款客户 61 位、订单 84 单（含复购）、转化率 8%、平均客单价 US$18.2、视频成本占比约 29%（用 Seedance 2.5）、净赚约 US$1,000 且全部来自自然流量；**但收益曲线是倒 V**——上站第 2 天即高峰突破 500 美金，到第 5 天下午只剩 39.97 美金，站点走向谢幕；
  - ② **找词的独到之处**——不跟群友的 `hotel lobby ai`（热度已过），而是**回溯梗的源头**（Migos 的歌《Hotel Lobby》）推导出「大家想把自己和朋友换进视频」这个需求；把「我需要一个能发现新词的需求」与 @GoSailGlobal Jason 的新词雷达框架一起丢给 Grok Bot，再叠加 AIHOT、社群群友经验帖与 Instagram / TikTok 数据，造出**专属新词雷达**；且明确「站在用户角度考虑」——普通人更倾向搜「某某爆款视频如何制作」而非模型词；
  - ③ **快速上站**——用 TanStarter 模板（已集成模块化功能与支付对接，对比 ShipAny）；抄同行的实现方式提速，但发现同行「只能上传单人照片」，转去 TK / X / YouTube 找教程，最终实现稳定出片 + 可添加多个配角，**功能留白直接成为复购来源**；SEO 层面标题描述与结构层级全部围绕核心词，GEO 层面「结合 ChatGPT 研究用户可能问的问题 → 写博客与内页解答 → 话题一转推荐自己的站」；
  - ④ **支付**——PayPal / Creem / Waffo / 个人 Stripe 四选一，注意各家的换脸与 NSFW 审核要求，原则是「先完成再完美」；
  - ⑤ **付费墙阶梯设计（本篇最可复用的部分）**——9.99 / 19.99 / 49.99 三档：$9.99 只能拿到 15s + 480P，$19.99 可生成完整视频，完整长度 + 720P 需再买 2 次 $19.99 或 1 次 $49.99；**把升级理由做进产品**，谨慎客户先试水、满意再升级，平均客单价因此拉到 18 美金；不做订阅制，因为用户目的是拿到成片去分享而非工具好用与否，一次性成交更合适且无订阅期交付风险；
  - ⑥ **市场观察**——给 AI 产品付费的用户消费能力很强，亚马逊 / TK 上 10 美金出头是常态、50 美金以上已算高客单价，但「给 AI 产品付费和购买实物产品的心理定价完全不同」；
  - ⑦ **结语**——作者自认有运气成分，强调「没出单不代表这条路不行，可能只是词选晚了、需求没抓准」。
- 横向对照：与同批 [[sources/jiang-yunhe-first-100-usd-new-word-playbook]] 为**同一梗的两种变现模型**（本文一次性阶梯套餐 vs 蒋云何订阅制）；与 [[sources/jinjingx3-new-word-speed-war]]（发现源头）、[[sources/wavborn-keyword-screening-playbook]]（量化筛选）构成「回溯本质」这一中间环节；付费墙「用完整用户问题写内页再话锋一转」是 [[sources/yaohongan-geo-five-actions-guide]] 动作三与动作四的最轻量实现。
- `index.md` 新增 1 条至「出海建站 (Overseas Website Building)」。

## [2026-10-28] ingest: 6 篇新内容（Higgsfield 大站拆解 / X 爆款写作引擎 / 哥飞 20 条建议 / CPC 选词 / 369 视频工具链 / 多智能体四难题）

- 来源与归档：
  1. `https://x.com/bainianAI/status/2115110523981406394`（上）+ `2115110806279082015`（下）→ `sources/bainian-seo-daily-002-higgsfield-teardown.md`：SEO 日课 002 拆 `higgsfield.ai`（2023 年注册域名，月访问 40.56M）。九段拆解路径：① **生意层**——定价页 Starter $15/月、Plus $39/月，产品矩阵 Genjutsu / Nano Banana 2 / AI Influencer；② **流量层**——直接访问超六成，生成式 AI 1.95%、邮件 0.93%、联盟 0.53%；③ **关键词层**——`ai video generator` 63.9K 点击、`ai image generator` 42.1K；④ **产品层**——Higgsfield Earn（创作者激励即获客闭环）、Apps 工具矩阵一个工具一个词、Face Swap 走 Stripe 且列入 Protected Features；⑤ **外链层**——DR 82、引荐域名 1.58 万、`AI Video Generator` 锚文本 362 条 Best Links（DR 中位数约 70，49 条指向同一 `/ai-video`），三个跨行业老文章插入案例（Visme 宣传视频 / Peliqan 数据仓库 / HR Cloud 入职培训）；⑥ **增长层**——`geo.higgsfield.ai` 问答式内容模板（Parse 报告显示 472 次 AI 回答中已出现，引用覆盖约 2%）、公开 `seo.md` Skill、Higgsfield Playable 做小游戏；⑦ **规模层**——Ahrefs Last Crawled 出现 9411 页尖峰但换 First Seen 字段即消失，导出 URL 发现 7853 个中 7358 个（93.7%）是 `/contests/` 投稿页，6880 条 First Seen 异常写成 `1970-01-01`；⑧ **内链结构**——作品页 Recommended 模块固定推荐同十个作品，各获约 8640 条内链，8800 个投稿页占 Ahrefs 21260 抓取页的 41.4%；⑨ **归因**——投稿页 2 月已入索引，对齐 Ahrefs 自然搜索断崖与 Similarweb 自然搜索从 600 万回落到 450 万
  2. `https://x.com/ai_chuhai/status/2115180591645605964` → `sources/ai-chuhai-x-viral-writing-engine.md`：X 爆款写作引擎 v1.0。方法来自 @GeekCatX（7000+ 推文 → 原子化知识库 → 选题/写作两个 Skill），痛点来自 @willzero（新手没有原创数据）。工程书解法：没历史就让 Agent 拉 10–30 个同赛道账号的高互动原创帖。Agent 七步流程（拉数据 → 按互动率（点赞+收藏+转发）÷ 曝光清洗排序 → 原子化为 8 字段 JSON 语料库 → 炼两个 Skill → 出 7 篇成稿 → 连续 12 字以上即重写 → 按读者时区排期并附 2 小时互动清单）。附 xai-org/x-algorithm 公开参数：**复制链接分享 20 / 回复·引用·私信 5 / 关注 4 / 转帖 1 / 点赞仅 0.66**；负向举报 -234、静音 -58.8、不感兴趣 -52.272、屏蔽 -31.2。另有小号冷启动加推（5 万粉以下、2 小时内、曝光 `<200` 的主帖加推一次）、@ 位置规则与 iLang 判断层四条边界
  3. 哥飞的朋友们付费社群（2023-07-19，用户提供原文）→ `sources/gefei-friends-20-advice-for-indie-devs.md`：20 条建议完整保留署名（哥飞 7 条、阿桂 3 条、弹弹心 2 条、唐唐 2 条、西成歌/55/吴俊驰各 1 条），并归纳出 5 条主线（不要在「做完」停下、用数量换判断力、先变现再谈完美、流量多入口低成本、技术只是手段），另附与 2026 年同批文章的对照表
  4. `https://x.com/aiRobertDaily/status/2115280166868156919` → `sources/ai-robert-cpc-keyword-valuation.md`：用 Semrush Keyword Magic Tool 的 CPC 列判断词值不值钱。`invoice template free` 与 `invoice home` 月搜同为 18100，CPC 分别为 $4.49 与 $1.45（差 3 倍）；但 `google ads invoice` CPC $289、月搜仅 90，按 CPC 降序排第一却是陷阱。结论：搜索量 + KD + CPC 三个数必须一起看
  5. `https://x.com/leo_xiaolei/status/2115032723375218763` → `sources/leo-xiaolei-369-video-agent-tools.md`：369 个开源仓库清单，三条收录底线（必须围绕视频/动效产出、必须专供 Agent 调用、必须有完整 README）。四大框架：lemo-opuscar（8322 星，59 种代码影片风格，98 种视觉风格样片）、huashu-art-motion（5418 星，36 风格 × 9 解说语法 × 8 参数片段）、huashu-motion（1766 星，浏览器内按 C 键点帧改片）、sweety-handdraw-video（903 星，CodeX 友好的手绘口播全流水线）。另含自动化剪辑（browser-use/video-use、OpenChatCut、BaoCut）、低星黑马（fragua 11 星本地免 API、cutloupe 0 星让模型看见自己剪的画面）、703 条提示词宝库、motion2code 逆向重建等
  6. `https://katelynlesse.com/blog/new-problems-for-engineers-to-solve` → `sources/katelyn-lesse-new-problems-for-engineers.md`：Anthropic 平台工程负责人 Katelyn Lesse 的多智能体四难题。① **基础设施**——K8s 为无状态/编号稳定有状态 Pod 设计，智能体却是隔离的有状态单实例负载，且需要快启动 / 避免浪费算力 / 疯狂扩展三档；Google Agent Substrate 正是冲这个问题做的；② **身份与访问**——认证可借用微服务世界的短期证书与 workload identity，授权「much more wide open」：OBO 场景下如何区分人做还是 AI 做、多智能体跑几周时人类如何有意义地同意、智能体自有身份、智能体之间如何互信；③ **安全与隔离**——漏洞出现速度已超过业界修补速度，核心软件要靠 kernel / browser / runtime / 库的加固，多智能体特有的新风险是注入指令经协作链传给同伴甚至写进共享记忆；④ **监控与叫停**——跨智能体 OTel tracing 且任何智能体不得改写自己或他人的 trace、kill switch 需真正一次停机并回收凭证，最难的是区分「执拗」与「恶意」。中文精读并保留关键英文原文引用；背景信息（团队约 200 人、X 阅读 61 万）标注为未经原始信源核实
- 图片本地化：新增 2 张至 `images/ai-robert-cpc-keyword-valuation/`（单图 140.3KB / 133.3KB）
- `index.md` 新增 6 条：出海建站 3 条、Agent 工程 2 条、内容工作流 1 条

## [2026-10-28] ingest: 9 篇出海新词方法论与 GEO 实战长文（第二批 Grok Bot 抓取）

- 来源与归档：
  1. `https://x.com/yaohongan2025/status/2111609081127407666` → `sources/yaohongan-geo-five-actions-guide.md`：**GEO 五个动作**（本批最高价值）。① **robots.txt 三类爬虫**——搜索类（OAI-SearchBot / PerplexityBot / Claude-SearchBot / Googlebot / Bingbot）必须放行，用户触发类建议放行，训练类（GPTBot / ClaudeBot / Google-Extended）可禁且不影响被引用；澄清「禁 Google-Extended 就能从 AI 概览消失」是错的；两个坑：Cloudflare 默认管控 AI 爬虫、爬虫不执行 JS 所以必须 SSR/SSG；② **页面结构**——Ahrefs 对 1885 个页面加 schema 的双重差分研究显示 AI 引用基本没提升，AI 只读看得见的 HTML；③ **可被引用的事实**——具体数字 + 来源 + 更新日期 + 第一手经验，附 Vercel「竞品明天能不能复制」自检法；④ **第三方存在感**——Profound 分析 6.8 亿条 AI 引用，Reddit 口径陷阱（前 10 大内占 46.7%，占全部仅 6.6%），复旦论文测出中外引擎偏好两套（文心偏爱百家号、豆包偏爱头条、什么值得买 10 家全引），Ahrefs 7.5 万品牌研究显示品牌提及相关性 0.664 vs 外链 0.218；⑤ **每月实测**——15～20 个问题分品牌/品类/对比三类，多引擎无痕窗口各跑 2–3 次，各家来源重合度仅约 0.2 必须分开测。另含 12 个真实案例（含 @johnzhou123 上了 Product Hunt + 20 个外链、7 天 212 PV 的反面冷数据）、8 个必踩坑与 10 项自查清单
  2. `https://x.com/yihui_indie/status/2115251581998563837` → `sources/yihui-skillry-first-10k-mrr-order.md`：Skillry 上线 1 月（400+ 付费订阅、近 30 天收入 $12,037、MRR $3,918）复盘。核心是「**顺序做反了**」——写代码前先扒同赛道赚钱产品，逼自己想明白商业模式（卖什么/怎么定价/怎么持续盈利）与营销打法（第一批付费客户从哪来）。三个竞品真相：纯买断老模板在衰退（ShipFast 近 30 天仅 $1,694、God of Prompt 已挂牌）、当下赚钱的都在走「订阅制 + 给 AI 工具直接用」、越聚焦具体场景结果交付转化越高（Skillry $12,037 vs TypeUI $3,429）
  3. `https://x.com/sitinme/status/1994677962990289190` → `sources/sitin-overseas-toolchain.md`：一个人跑完出海项目的全流程工具链——分析（GA4/GSC/Plausible/Clarity）、词（Trends/Keyword Tool/Keyword Planner）、竞品（Ahrefs/SimilarWeb/SEMrush）、开发部署（GitHub/Vercel/Supabase）、设计原型（Figma）、模型（OpenRouter/Replicate/Together AI）、需求源（Product Hunt/Toolify/Reddit/GitHub Trending/Twitter）、域名（Cloudflare/Namecheap）、支付（Stripe/LemonSqueezy/Paddle/Creem）
  4. `https://x.com/yikun900655/status/2115171926549426181` → `sources/yikun-seven-hot-word-site-types.md`：出海热词站 7 种形态按上手难度排序（兑换码游戏站→AI 生成器站→导航站→内容资讯站→自研小工具站→AI 视频 SaaS→API 中转站），排序逻辑为「技术环节从零到全，变现门槛从低到高」
  5. `https://x.com/JinJingx8/status/2115229714721992915` → `sources/jinjingx3-new-word-speed-war.md`：抢新词拼的不是工具而是谁更早动手——盯海外社媒热搜、爆款特效/模板、资讯站上新，再用大模型扫刚冒头的话题；「词还没进搜索框，站先搭起来」
  6. `https://x.com/chirs_pro/status/2115071053160415455` → `sources/chirs-pro-new-word-definition.md`：新词的三条定义（刚出现 + 搜索量上涨 + 没什么像样网站满足）、三类来源（AI 模型/游戏梗/突然流行的需求）、从新词到出单的 8 步链路，以及两条冷静提醒（热度去得快需批量广撒网、成功率不高与幸存者偏差）
  7. `https://x.com/HarriesSteele/status/2115301783467647162` → `sources/harries-steele-efficiency-vs-profit.md`：效率爆炸 ≠ 赚钱——一周上 5 站、一月上 20 站但全不赚钱，则做 100 个站和做 1 个站没区别
  8. `https://x.com/benben2052243/status/2115303279764627525` → `sources/benben-musk-hustle-vs-own-product.md`：平台流量是「人肉电池」（需持续互动发帖、滚动 90 天无长尾、被封号即归零），自有站点才是可复利资产；被打断的旧路径倒逼出「产品打包批量出售 + 大量复制」的新路径
  9. `https://x.com/huangyun_122/status/1828063680757452978` → `sources/huangyun-overseas-money-mindmap.md`：2024-08 的经典三段式框架（产品构思：Product Hunt & Reddit & Google 关键词挖掘 / 流量获取：SEO & 社媒起号 & 海外接单平台 / 技术栈：Next.js、Supabase、Stripe、Vercel），并与 2026 年的细化版本逐格对照
- 去广告处理：Yihui 原文末尾整段自家竞品数据工具推广已删除，正文中的工具名统一去品牌化为「竞品收入数据工具」，保留全部真实流水数据（ShipFast / God of Prompt / Sleek / TypeUI / Low Content AI）与方法论；黄赟原文的小册订阅推广与「滴滴，扫码」话术已剔除，仅保留三段式框架与配图。虹安 GEO 长文的全部出处标注体系（据作者说 / 据报道）原样保留。
- 图片本地化：新增 4 张至 `images/sitin-overseas-toolchain/`（1）、`images/chirs-pro-new-word-definition/`（1）、`images/huangyun-overseas-money-mindmap/`（2），单图最大 183.9KB。
- 本批内部互链：9 篇之间建立 20+ 条交叉引用，形成「选词 → 形态 → 商业模式 → 营销 → 反面提醒」的完整决策链。
- `index.md` 新增 10 条：出海建站 9 条、商业模式 1 条。

## [2026-10-28] ingest: Grok Bot 抓取的 8 篇出海选词与变现长文 + 虹安 Grok Bot 48 用例图片本地化

- 来源与归档：
  1. `https://x.com/wavborn/status/2110614937047634050` / `2112173461221310512` / `2113240126361055685` → `sources/wavborn-keyword-screening-playbook.md`：选词三板斧合集。① **Trends 比值法**——不看第三方流量估算，只用 Google Trends 与固定基准词（作者用 `gpts`）比比值，淘汰只有基准词 0.02～0.1 倍且趋势下滑的词；② **Google 第一页占位检查**——前十被大站或官方免费工具占满直接扔；③ **12 天验 72 组词、扔掉 64 组**（上线率约 11%），多数不是没人搜而是前十早被占满
  2. `https://x.com/gefei55/status/2113248315672539300` + `https://x.com/ai_voyager168/status/2114942230121300373` → `sources/gefei-game-site-vs-tool-site-roi.md`：游戏站 vs 工具站 ROI 对比。游戏站需大流量、流量过后收入衰减（哥飞的游戏站两年没管只剩月入一两百刀），搞不到大流量时 ROI 不如工具站；但新人仍做游戏站，因游戏关键词更多、开发难度更低。社区共识佐证（AI 航海家「感觉还是要做工具站才能赚钱」）
  3. `https://x.com/vinsin_hu/status/2115254986888339528` → `sources/vinsin-hu-four-sites-four-roles.md`：站群角色分工——主站（赚钱，资源全砸）、流量站（吃长尾词，做 SEO 不更新）、工具站（拉新和权重，转化弱但引流）、测试站（试错，做不出来就砍）。核心句「四个站干四件事，不是四个人干四件事」
  4. `https://x.com/BuildWithZhu/status/2114618342011187518` → `sources/buildwithzhu-unit-converters-case.md`：UnitConverters 案例——公斤换磅、厘米换英寸这类「无聊」换算工具站靠 AdSense 年入 25 万美元，对照梗站 7 天红利后流量腰斩 69% 的案例
  5. `https://x.com/bozhou_ai/status/1975406504099668254` → `sources/bozhou-overseas-path-warning.md`：出海路径警示公告——Web 建站（工具站/游戏站 × 广告/订阅）与 X、YouTube 三条路径的形态、盈利门槛（五步路径、6 个月投入期、YouTube 4000 小时 + 1000 订阅、蓝 V 500 万展示 + 500 蓝 V 关注）、通用前置条件（海外卡、美国公司 150 美元、英语、时间成本），并直言报课主要买的是圈子不是内容
- 图片本地化：`sources/yaohongan-grokbot-48-use-cases.md` 原有 16 张远程热链图，全部下载并改为本地相对路径 `images/yaohongan-grokbot-48-use-cases/001~016`；新增 `images/gefei-game-site-vs-tool-site-roi/`（2 张）与 `images/buildwithzhu-unit-converters-case/`（1 张）。共 19 张，单图最大 163.4KB，全部低于 500KB。
- 顺带修复：`yaohongan-grokbot-48-use-cases.md` 中一处双重包裹的畸形 Markdown 链接、4 处盘古之白缺空格；补该篇摘要块与 5 条关联页面。
- 工具问题记录：`twitter tweet` 返回的 `data` 为数组时**目标推文不一定是 `data[0]`**（首元素是根推文）。按 `data[0]` 提取会取到错误推文——本次 5 个 URL 命中该陷阱，改用「按请求 ID 精确匹配数组元素」后全部取回正确原文。
- `index.md` 新增 6 条：出海建站 5 条、Agent 工程 1 条（Grok Bot 48 用例）。

## [2026-10-28] ingest: 蒋云何新词复盘 + 虹安找词雷达工作流

- 来源与归档：
  1. `https://x.com/JiangK82705/status/2111826068017717314` → `sources/jiang-yunhe-first-100-usd-new-word-playbook.md`：副业出海小白首日破百刀、5 天破千刀的新词经验分享。核心内容：① **需求入口只有 SEO 与 GEO 两个**；② **Google Trends 词根法**——搜词根看「相关查询」切「搜索量上升」，用 TrendsBar 插件看热度与域名注册情况；③ **四步判断**（在飙升 / 对比 GPTs 热度追平 / 结果页没被专门站占住 / 域名还能买到）；④ **10 天时间线**（9/25 找词当天上站 → D1–D2 铺长尾内页 → D3 上登录 → D4 上支付首单 → D5 破千）；⑤ **GEO 红利**——AI 引用量超过 Google 自然搜索（`chatgpt.com` 476 会话 vs 347），但 10/02 后掉了 85%；⑥ **转化漏斗**——生成过视频的 210 人里 59 人付费（28.1%），`chatgpt.com` 来源注册转化 11.2% 全站最高，导航站带来的 39 个注册 0 付费；⑦ **定价**——直接推 14.95 美元月订阅，MRR 达 535.24 美元；⑧ **三个坑**——生成完就结束没留住用户、埋点没跟上、年付大单遇 EFW 预警要主动退款
  2. `https://x.com/yaohongan2025/status/2115268326783906189` → `sources/yaohongan-keyword-radar-workflow.md`：找词雷达工作流，2 天从买域名到出单。核心内容：① **先看别人怎么找词**——Grok Bot 搜 X 上真实跑站的帖子，只看方法不看收入，转述与二手经验跳过；② **让 Claude Code 造找词雷达**，提示词要求「先不要写代码，先把方案给我写出来」，因为直接写代码十有八九方向跑偏；③ **双向验证**——TikTok 搜「有没有人在做」+ Google Trends 看「涨还是跌」；④ **工具用现成的**——开源 SaaS 模板 + waffo.ai 支付 + Cloudflare 域名部署；⑤ **大实话**——之前几个站没出单不是站的问题，是免费试用额度太宽松吸引了全是找免费工具的人
- 去广告处理：虹安原文末尾的付费社群推荐话术（`@gefei55` 哥飞群推广）已整段剔除，其余技术步骤与商业判断完整保留。
- 中文排版：两篇均通过盘古之白检查（中英文/中文与数字间距、全角半角标点、全角数字、重复标点、专有名词大小写），零问题。
- `index.md` 新增 2 条至「出海建站 (Overseas Website Building)」；`read-later/index.md` 中该条目标记为已归档。

## [2026-10-28] ingest: 沈淦《一个人+AI 就是一个团队？拆开「个体团队」的黄金三件套》

- 来源：`https://mp.weixin.qq.com/s/JBwOUjA9lNn73-lYtuE5SA`（微信公众号：腾讯云开发者 / 沈淦，2026-10-28）
- 归档至 `sources/teamai-individual-team-golden-trio.md`（310 行）
- 本地化 28 张图至 `images/teamai-individual-team-golden-trio/`（001~028.png，真实 PNG 格式）
- **抓取异常处理**：`fetch_weixin.py` 输出中正文前混入约 45 行腾讯云广告（群聊扫码图重复 7 轮）与结尾约 40 行引流（代金券/关注二维码）。已按「引言」起始、「-End-」终止定位正文区间，剔除广告区；正文内标题连续重复 2~3 次（微信渲染残留），折叠 12 行；`01/02/03` 装饰行与 `# 01` 标题重构为 `## 01 章节名`
- **图片压缩**：026.png（1554KB）、027.png（1277KB）超 500KB 门槛，用 sharp 降分辨率 + palette 量化压缩至 391KB / 458KB
- 内容摘要：
  - ① **背景与痛点**——AI Coding 过了蜜月期进入「欺骗性失望区」；三段真实代码揭示 AI 好心办坏事的三种根因（对有意为之代码的幻觉纠错、代码内嵌私有业务知识带来的认知负荷、时空权衡方案被当作缺陷）；
  - ② **上下文工程五环节**——知识库、工具调用、对话历史、项目记忆、现场清理，配心法四动作（卸载/精简/检索/隔离）；硬数据：上下文用量上限 45%~55%、METR 任务长度每 7 个月翻一倍；工具改写两条路线（rtk 调用后改写 vs 符号语法树+语义嵌入替换 Grep）；对话历史 compact 截断 vs pi-vcc 语义折叠；项目记忆用一组人类可读 Markdown（项目简介/规约/决策日志/墓碑/候选/主体表）；
  - ③ **TeamAI 黄金三件套**——Spec（做什么）/ Skill（如何做）/ Test Asset（是否正确），核心媒介都是 Markdown；「Vibe→Spec→Build，Spec 才是代码」；二义性是业务开发最大的杀手（聊天记录是信息的漏斗）；
  - ④ **Skill 做到开发级**——五大原则（模式驱动/约束前置/描述即索引/配置外部化/可量化验证）、五种模式（工具包装器/生成器/审查器/反演器/Pipeline）、G1-G6 六条通用禁令，实测平均 +113%；
  - ⑤ **快速需求半自动化**——「两头有人、中间没人」三段流水线（前级人工拆解产出 Task/OpenSpec/auto-dev.yaml → 中级 AI 五阶段状态机 + 8 条红线门禁 → 后级人工集成测试）；测试资产化不打破测试同学心流（脑图自动转 Markdown）；自愈能力底线（脚本不持有 locator，HealListener 层级化自愈）；
  - ⑥ **AI 时代技术的变与不变**——技术人先问「这是一堵什么墙」，变的是底层（云计算/分布式/移动/AI），不变的是价值创造与递归层级结构
- 提炼模式页 `patterns/context-engineering-five-links.md`：五环节逐环节拆解 + 四动作心法 + 45%~55% 硬约束 + Block/Stack 上下文模型 + 三种调整方式 + Trace 验证闭环
- 提炼模式页 `patterns/teamai-golden-trio.md`：三件套分工表 + Vibe Coding 怪现象根因 + 开发级 Skill 五原则/五模式/G1-G6 门禁 + 门禁实测效果表 + 快速需求三段流水线 + 个体团队两阶段模型
- 在既有 `patterns/context-engineering.md` 追加交叉引用，区分「四操作（上下文内容管理）」与「五环节（工具建设）」两个视角
- 关联既有 `patterns/agent-skill-design-patterns`、`patterns/skill-building-guide`、`concepts/openspec-superpowers-workflow`、`patterns/agent-loop`、`patterns/ai-rd-automation`

## [2026-10-28] ingest: 5 条 X 链接批量采集（冬青选品 / dontbesilent 100 条 ×2 / Mengke 160 条 / Kyrie Loop 工程）

- 抓取脚本：`bun /home/fenghaolin/.agents/skills/baoyu-danger-x-to-markdown/scripts/main.ts`，5 条链接全部抓取成功，图片统一下载到 `docs/md/wiki/images/<slug>/`
- 归档与处理：
  1. `https://x.com/DongQingAsk/status/2108373211285266465` → 既有 `sources/dongqing-xhs-product-selection.md` **补全 8 张图**（选品表截图 ×2、爆品值/商品价值公式图、本地软件+网站同步架构图、监控界面图），并按原文补回被压缩掉的「本地软件 + 网站同步」架构段与「怎么从这张表里挑」段
  2. `https://x.com/dontbesilent12/status/1994054388655218861` → 新建 `sources/dontbesilent-business-thoughts-100-part-1.md`（第一期 100 条）
  3. `https://x.com/dontbesilent/status/2012543785956487510` → 新建 `sources/dontbesilent-business-thoughts-100-part-2.md`（第二期 100 条）
  4. `https://x.com/MengkePM/status/2071799855455027664` → 新建 `sources/mengke-160-product-sales-judgments.md`（Apple×浙大孵化营手册 160 条判断，3 张图本地化）
  5. `https://x.com/KyrieCheungYep/status/2070333819249627273` → 既有 `sources/loop-engineering-guide.md` **补全 4 张正文图本地化**（`images/loop-engineering-guide/002~005.jpg`），coverImage 保留远程地址
- 抓取格式处理：dontbesilent 两期的编号与正文分离（`001.` 单独一行 + 下一行正文），写脚本重新配对 100 + 100 条；Mengke 的 `1、`～`160、` 编号制式转为独立段落并剥离 frontmatter 后重复的 H1
- 图片格式核验：全部真实 JPEG/PNG，最大 166KB，无超限
- **修正一次误操作**：批量替换 loop-engineering-guide 图片 URL 时把 `pbs.twimg.com/media/HLtXxx.jpg` 替换成了 `pbs.twimg.com/media/002.jpg`（只替换文件名、丢失哈希），已 `git checkout` 还原后改为直接写本地相对路径
- 补交 `docs/md/guide/ai/ai-programming-resources.md` 开源工具分类：6 个开源 SEO 工具（SEOnaut / SerpBear / OpenSEO / SEOMachine / awesome-open-source-seo；SoPilot 因属作者自有产品、已在其归档中标注自推身份而不入导航），`node scripts/build-resource-nav.js --check` 通过

## [2026-10-27] ingest: 闲鱼副业三件套开源工具 + LangChain 公司级 Harness 架构

- 来源与归档：
  1. 闲鱼副业推文（用户提供原文摘录）→ `sources/xianyu-3-open-source-tools-automation.md`：拆解 3 个开源工具的流水线分工（`ai-goofish-monitor` 盯盘捡漏 → `XianyuAutoAgent` 客服议价出单 → `xianyu-auto-reply-fix` 多账号自动发货）与新手「先装监控看懂行情」的上手顺序
  2. `https://x.com/Xudong07452910/status/2114876984304263464` → `sources/xudong-langchain-company-harness-insight.md`：Xudong Han 对 LangChain 公司级 Harness 的中文解读，提炼「Agent 以谁身份干活」的三组实例（GTM/OpenSWE/Content Studio）
  3. `https://www.langchain.com/blog/components-building-company-harness` → `sources/langchain-five-components-company-harness.md`：LangChain 官方原文精读，五个原语——住在 Slack（breakout 独立线程）、身份（按工具粒度 OBO vs 固定凭据 + DM/频道 + 白名单双重约束）、记忆（Global/User 双层由 Agent 自行归属）、代码执行（沙箱外运行 + 沙箱内执行 + secret proxy）、调度（开发者预置事件 + 用户自建 cron）
- 配套新增实体页（此前仅收录 `xianyu-auto-reply-fix`）：
  - `entities/xianyu-auto-agent.md`：shaxiu/XianyuAutoAgent，9.5k stars，GPL-3.0，多专家路由 + 阶梯议价 + 上下文感知对话
  - `entities/ai-goofish-monitor.md`：Usagi-org/ai-goofish-monitor，15.2k stars，MIT，Playwright + 多模态 AI 监控、SQLite 存储、Docker 部署
- 配图本地化 6 张至 `images/langchain-five-components-company-harness/`（001~006，PNG/JPEG 真实格式，最大 355KB），并按 wiki 规范路径 `docs/md/wiki/images/` 归置
- `index.md` 新增 5 条：工具与技能 4 条（闲鱼三件套 + 3 个实体页）、Agent 工程 2 条（LangChain 原文与中文解读）

## [2026-10-27] ingest: 10 篇精选出海建站、GEO、Agent 工程与商业实战 X 长文

- 来源列表：
  1. `https://x.com/Fangxin95399/status/2114696671561146480` → `sources/fangxin-geo-monetization-guide.md`：方鑫拆解 GEO 商业模式、六类生意形态、五种报价体系、六步交付流程与验收标准
  2. `https://x.com/wadezone/status/2051155060751794328` → `sources/koda-ordinary-person-million-guide.md`：Koda 拆解普通人年入百万的心态跃迁、收陌生人第一笔钱、杠杆与从 0 验证路径
  3. `https://x.com/ancle_z/status/2113094384304722031` → `sources/ancle-z-site-ads-reality.md`：Ancle_Z 复盘独立站接 Adsterra 广告细节、8000 展示 1 美元单价与 4 大技术踩坑
  4. `https://x.com/shao__meng/status/2109547294945398848` → `sources/shao-meng-google-5day-ai-agents-course.md`：Google 官方 5 天 AI Agents 课程与 5 份白皮书深度解读，从 Vibe Coding 到生产级 Agent
  5. `https://x.com/yihui_indie/status/2074012405139657067` → `sources/yihui-loop-engineering-explained.md`：yihui 深度拆解 Loop Engineering 循环工程、Orchestrator、Loop Library 与自主闭环
  6. `https://x.com/sujingshen/status/2041398691689632105` → `sources/sagasu-2026-seo-backlink-strategy.md`：SagaSu 2026 年外链大变局、Google 反垃圾算法应对、E-E-A-T 权威引用与 90 天执行路线
  7. `https://x.com/chuhaiqu/status/2084093147756527977` → `sources/chuhaiqu-social-distribution-playbook.md`：出海去孵化器系统拆解 X/Twitter、YouTube、TikTok/Reels 三大海外社媒分发与爆款转化策略
  8. `https://x.com/weiyux2021/status/2059154669599953313` → `sources/weiyux-xianyu-6-years-experience.md`：动物园园长 6 年闲鱼全职副业避坑、选品发散、场景锁定与抄爆款做差异化经验
  9. `https://x.com/simmon_charlie/status/2012351182996652420` → `sources/charlie-niche-seo-site-50k-case.md`：Charlie0 复盘技术人沈一 18 个月将英文细分站做到 3–5 万美金的完整白帽 SEO SOP
  10. `https://x.com/bainianAI/status/2114935487769313335` → `sources/bainian-seo-daily-001-downloader-to-checker.md`：百年 AI×出海 38 分钟找词推演日课：围绕 5 大经典词根捕捉新爆发与过滤无效需求
- 去广告与规范化：全部文章剔除个人私信/加微信/课程引流话术，保留全部技术分析、工具方法与商业数据；通过全部 5 项 pre-commit hooks 与全站构建。
- `index.md` 对应增加条目至出海建站、Agent 工程、商业模式、AdSense 变现与出海工具分类。

## [2026-10-27] ingest: @aiRobertDaily 系列推文补全（监控选词、服务器选型、Stripe 逆向选品）

- 来源：`https://x.com/aiRobertDaily/status/2109166392683753563` 相关 Thread（X/Twitter: AI Robert）
- 归档至：
  - `sources/seo-zero-cost-trend-watch.md`：出海找词零成本技巧，用 Grok Automations 自动定时监控 X 最新 AI 趋势与新词
  - `sources/seo-hosting-selection.md`：出海建站服务器选型，对比 Vercel、Cloudflare 与 Railway 的适用场景与成本阶梯
  - `sources/seo-stripe-reverse-product-discovery.md`：从 Stripe 收银台逆向倒推有效出海产品，利用 Similarweb 反查 checkout.stripe.com 引荐流量并在 Semrush 验证搜索词
- 排版与链接优化：替换 t.co 短链接为目标直达链接，去除外壳与互动引导话术，中英文排版规范化。
- 更新既有主教程 `sources/seo-keyword-root-first-tutorial.md` 关联链接，并在 `index.md` 追加 3 条索引。


## [2026-10-27] ingest: 浅水虾《SEO 地基怎么打？新手出关指南》

- 来源：`https://x.com/qianshuixia2026/status/2111268767342997847`（X/Twitter: 浅水虾，2026-10-17）
- 归档至 `sources/qianshuixia-seo-foundation-guide.md`
- 内容摘要：
  - ① **SEO 地基三段位**：执行型（机械打勾易被取代）、策略型（局部最优）、原理型（吃透底层 Crawl→Parse→Index→Serving 四阶段机制）；
  - ② **做站五大能力拼图**：建站基础（技术地基/状态码/CWV）、SEO 基础（核心地基/51 个词根/KGR/TDH/树形内链）、推广基础（四步循环：词找词→词找站→站找词→站找站）、运营基础（GSC 曝光/点击/排名三维诊断）、AdSense 基础（展示数/CTR/CPC/RPM 商业化变现）；
  - ③ **新手出关三步走**：看 100 词 1000 站建立手感 → 三个阶梯练手站（跑通全流程 → 练精准选词与基础外链 → 练内页矩阵与树形内链） → 先收词再建站死铁律；
  - ④ **心法**：哥飞九字心法“找到正确方法 + 持续执行 + 足够耐心”，克服依赖 AI 导致的思考退化。
- index.md 追加条目至「出海建站 (Overseas Website Building)」。

## [2026-10-27] ingest: 《判断，环境，与无限迭代》— AI 创业的逃逸速度

- 来源：`https://mp.weixin.qq.com/s/LIHiwas6cycnQ1lvuZpfbg`（微信公众号：Yangyi，2026-10-27）
- 归档至 `sources/judgment-environment-infinite-iteration.md`（169 行）
- 本地化 3 张图至 `images/judgment-environment-infinite-iteration/`（001~003.jpeg，真实 JPEG 格式，最大 111KB）
- **抓取异常处理**：`fetch_weixin.py` 输出的原始 blob 行与干净正文行并存，图片全部聚在 blob 里而干净正文丢失图片。已写脚本从 blob 的图文序列推导每张图的锚点句，再映射回干净正文的插入位置（头图 → H1 后，002 → 「比如我让它构建一个 Loop…」后，003 → 「我让它自己提交外链，找达人，写 SEO：」后）
- 内容摘要：① **逃逸速度**——套壳有没有价值，取决于能否在下一代模型到来前比模型跑得更快地迭代（领先模型则套壳有意义，落后模型只剩心智与营销空间）；② **能力公式**——Agent 能力 = 模型水平 + 指令 + 经验(记忆) + 外部能力(工具)，套壳的价值是优化后三者；③ **两类判断**——方向判断（第一性原理，Day1 方向错只能靠 pivot，战术可桌面优先但战略远方是移动）与迭代判断（专家知识两个层面：给外部工具 / 造上下文工程；反馈驱动模型层 RSI、套壳层、人类先验三层优化）；④ **环境**——人是环境的产物，Agent 也是，Dogfood 是让 Agent 获得有效上下文的前提；⑤ **无限迭代**——先解基建卡点（热更新、发布链路），把迭代成本压到可忽略，才进入「口喷无限迭代」正向循环，延展到 GTM 自动化
- 提炼概念页 `concepts/ai-escape-speed.md`：逃逸速度定义、套壳价值的有条件性、能力公式、逃逸速度 = 有效迭代次数（周期短 × 反馈有效两个乘数）、两类判断、关键区分（逃逸速度 = 时间维度，AI 商业七层 = 交付标的物的空间维度，两者互补不替代）
- 提炼模式页 `patterns/agent-iteration-environment.md`：环境自建(Dogfood) → 痛点定位（产品问题 vs 基建问题）→ 基建清障 → 口喷式无限迭代 → 反馈自动回流，附 7 条 Quality Gate 与 5 条 Failure Modes
- 关联既有 `patterns/ai-business-seven-layers`（交付层级）、`concepts/ai-oneperson-company`、`patterns/first-principles-reasoning`、`patterns/agent-loop`、`patterns/agent-runtime-safety-guardrails`
- 去广告处理：全文扫描无二维码/加群/领福利/价格等引流话术；NewMax 相关表述为论证中的举例而非推销，原文保留

## [2026-10-27] ingest: 2 篇 X 长文（.cc 域名选型踩坑复盘 + AI 小游戏发行全景）

- 来源：
  - `https://x.com/MaynorAI1/status/2114634564823879828` → `sources/maynorai-cc-domain-trap-review.md`：MomoAI 上了 20 多个视频模板站几乎无收益的复盘；结合哥飞社区 14 届比赛 278 个网站数据，分析为何 `.cc`、`.xyz` 这类便宜后缀容易踩 GSC Sitemap / 抓取卡死与垃圾站邻居效应的大坑，并给出主流后缀梯队与 `query.domains` 选词指引
  - `https://x.com/AI_DVD6/status/2113436403518603691` → `sources/david-ai-game-publishing-platforms.md`：大卫｜AI 抄作业 以出头喵两兄弟（不会写代码靠 4 款游戏赚 10 万）为例，全景横评 TapTap 制造、灵珠魔丸、小红书小工具、B 站 Toy、Rosebud AI、Playabl、Google Playground 7 大发布入口，总结从零到上线的 7 步极简路线、4 种变现路径与 4 个必避大坑
- 去广告处理：删除大卫文末关注引导话术（`关注我@AI_DVD6` 等），两篇均保留全部客观技术分析、平台链接与实操步骤
- index.md 新增 2 行，分别归入「出海建站」与「AI 变现与套利」分类

## [2026-10-27] ingest: 5 篇 X 长文/短帖（公众号起号 / 咖啡科学饮用 / Beacon 开源记忆层 / Claude Code 审查 / Reddit 需求验证）

### 新增 source 文件
- `sources/renagonzaga-wechat-public-account-0-to-1.md` ← `https://x.com/renagonzaga/status/2114669418433401152`：公众号 0-1 起号全流程（选赛道/垂直养号/AB 转类型/AI 辅助写作/流量主变现），单账号累计 24 万+ 实操经验
- `sources/brucejinji-coffee-complete-guide.md` ← `https://x.com/brucejinji711/status/2114712452474761289`：咖啡完全指南——从腺苷受体机制到品种/烘焙/萃取过滤，再到最佳饮用时间窗口与安全剂量阈值，附极简日程表
- `sources/beacon-agent-memory-open-source.md` ← `https://x.com/guxiaochun888/status/2114527816209543465`：Beacon 开源项目（Asymptote Labs，$5.5M 种子轮），跨 Harness 的 coding agent 记忆层，MIT 许可，Go 语言，~2.9k stars
- `sources/addy-osmani-claude-code-code-review.md` ← `https://x.com/addyosmani/status/2114604912520921136`：Addy Osmani（Google）详解 Claude Code 团队六层代码审查体系——Pre-PR 验证/AI 审查/安全审查/阻塞性 CI/风险分级审批/merge queue + 特性开关，PR 量翻倍同时回退率降 40%+
- `sources/ai-robert-reddit-idea-validation.md` ← `https://x.com/aiRobertDaily/status/2114925454486577427`：出海野路子——Reddit 搜「I would pay for」找真实付费需求，配合 Semrush KD/CPC 验证，30 分钟一轮需求验证法

### 去广告处理
- 大卫文末关注引导话术已删除
- 其余各篇均无引流话术

## [2026-10-27] revise: 公众号贴图专题按 2026 平台规则校准

- 背景：贴图专题于 2026-10-21 采集整理，其数据基于 2026-06 至 2026-10 的 X 长文；部分平台规格与规则在 2026 年内已变化，且专题缺少 2026 年新增的两条平台级合规条款
- 依据：新榜《发力贴图号，微信越来越“轻”了》（2026-03-11）、火炬树《2026 年微信公众号图文、图片与视频的流量收益规则》（2026-08-13）
- 概念页 `concepts/wechat-image-post-account.md` 直接更新（LLM 维护层）：
  - 形态规格：3–9 张图 + 200 字 → **最多 9 张图 + 标题 + 最多 1000 字描述**，支持 GIF 与实况图，默认 3:4 竖图
  - 新增演进时间线表：2023-02 上线图片消息（「小绿书」）→ 2026-03 更名贴图
  - 新增算法权重表：完读率 35% / 分享 30% / 收藏 20% / 互动质量 15%，非粉丝流量占比 70%–90%
  - 分发入口从 3 个扩到 5 个全场景入口 + 贴图瀑布流闭环
  - 流量主门槛：1000 → 100 校正为 **500 → 100**（2026 年初调整），补 eCPM 按赛道定价
  - 平台规则边界重写为三层：**2026-03-27「非真人自动化创作行为」专项条款**、**2026-05 起导流限流**、既有内容红线，另加「形态本身的限制」（占用群发机会、不能标原创、不能加话题标签）
  - 常见误区补 3 条：AI 批量灌内容升级为封号级风险、正文留联系方式导流、发得多不等于发得好
  - 新增「时点校准记录」对照表（7 项，含依据来源）
- 模式页 `patterns/wechat-image-post-account-sop.md` 直接更新：
  - 新增「2026 平台约束（SOP 生效前提）」：群发额度、规格与标签、完读率权重三道闸 + 两条合规闸
  - Failure Modes 补 4 条（AI 批量发布封号、导流限流、只看阅读数、忽视群发额度）
  - Quality Gate 从 10 条扩到 15 条，新增选题/AI/导流/规格/标签五项自检
- 原始层 6 篇 `sources/wechat-*.md` **正文一字未改**（AGENTS.md 规定 sources 为 verbatim 唯读），仅在「## 相关页面」之前各追加一段「时点校准（2026-10-27）」，逐条列出原文表述与当前实际的差异及依据
- `wiki/index.md` 更新概念页与模式页的索引描述

## [2026-10-26] ingest: 11 篇（含冬青两篇 + 重复修正）

### 新增 source 文件
- `sources/dongqing-5-ai-money-making-projects.md` ← `https://x.com/DongQingAsk/status/2106953767061168438`：冬青分享普通人利用 AI 赚钱的五个项目——小红书虚拟资料店铺/公众号+小程序/定制网站软件/内容创作/CPS 返利机器人，附月收入数据与启动建议
- `sources/dongqing-cashback-bot-project.md` ← `https://x.com/DongQingAsk/status/2114628098809327891`：返利机器人短帖详述（月入 3K-5k，种子人群+自发裂变）；原帖附 2 张截图已本地化至 `sources/images/dongqing-cashback-bot-project/`

---

## [2026-10-26] ingest: 9 篇（3 篇 X 长文 + 1 篇博客 + 1 项 AI 编程资源）

### 新增 source 文件
- `sources/llm-learning-subway-map.md` ← `https://x.com/antiAIvo/status/2112187842919268835`：大模型学习地铁图，主干线 0-7 站（前置基础/Transformer/GPT-2/预训练/ChatGPT/LLaMA/MoE/推理模型）+ 五条支线（推理/训练/对齐/架构/应用），GPT-2 手写是整张地图的锚点
- `sources/how-i-work-with-agents.md` ← `https://x.com/thorstenball/status/2114386050638336082`：Thorsten Ball October 2026 Agent 工作流实践总结，十条原则（最新最强模型/描述 What 不描述 How/SDLC 全可见/要求不可辩驳证明/异步优先等）
- `sources/transformer-training-seven-formulas.md` ← `https://x.com/TensorTonic/status/2114298619868389667`：Transformer 训练的七个关键公式，逐条解释为何存在、数值示例、核心洞察（「没有一个公式是长的，每一个都存在是因为没有它就会出现故障」）

### AI 编程资源更新
- `docs/md/guide/ai/ai-programming-resources.md`：新增「大模型训练与复现」分类，首条加入 [minimind](https://github.com/jingyaogong/minimind)（64k+ Stars，Apache-2.0，3 元 2 小时从 0 训练 64M 参数 LLM，PyTorch 原生实现覆盖 Pretrain/SFT/LoRA/RLHF/DPO/GRPO/Tool Use/Agentic RL）

### index.md 更新
- 新增 3 行，归入「工具与技能」分类

## [2026-10-26] ingest: 6 篇（5 篇 X 长文 + 1 篇博客）

### 新增 source 文件
- `sources/kieran-indie-dev-weekly-03.md` ← `https://kieran.build/zh/blog/indie-dev-weekly-03/`，Kieran Zhang 开发周报 #3，介绍基于 Lody 的多 Agent 编排系统工作流（Planner/Critic/Worker 分工），过去两周 GitHub 1100 contributions / 303 PRs，平均每天 80+ contributions / 20+ PRs
- `sources/y2a-auto-youtube-bilibili-pipeline.md` ← `https://x.com/awe0_io/status/2112872752059420714`：Y2A-Auto 自动搬运流水线；已核验仓库约 4.0k stars / GPL-3.0 / Python，并把原帖「自动绕开敏感词」的营销表述还原为仓库实际实现（阿里云 Green 内容安全检测 + 人工审核 / 强制上传），同时写明版权与平台规则边界，不提供规避审核的操作指引
- `sources/magpie-kiro-claude-code-subscription.md` ← `https://x.com/vincemask/status/2112506002193141950`：magpie + Kiro 订阅接入 Claude Code 的技术原理、配置四步与账号安全 / 额度 / 数据安全 / 兼容性四类风险；magpie 仓库经 GitHub API 核验约 21.7k stars / MIT
- `sources/kling-4-ai-short-drama-workflow.md` ← `https://x.com/xitang_ai/status/2112514646196244880`：可灵 4.0 与 Seedance 2.5 的五组实测对比、成本口径（可灵 1080P 约 7.86 元 vs Seedance API 约 37.42 元）与短剧全流程五步
- `sources/agent-relay-multi-agent-hands-on.md` ← `https://x.com/longhaiqwe123/status/2114031712430948410`：Agent Relay 实测；仓库经 GitHub API 与 npm registry 双向核验确认为 AgentWorkforce/relay（约 1019 stars / Apache-2.0），避免与同名项目混淆
- `sources/github-life-lifecycle-guide.md` ← `https://x.com/Haosen9527/status/2114224157995282845`：GitHub 人生指南七阶段 30+ 项目索引，37 个仓库链接全部保留

### 配图本地化
- `images/kieran-indie-dev-weekly-03/indie-dev-weekly-03-cover.C9NrOzA8_Z12zM1x.webp`（256KB）
- `images/kieran-indie-dev-weekly-03/journal-banner-landscape.D4QNn0ST_ZWFKWQ.webp`（95KB）

### 去广告处理
- Kieran 博客原文无推广话术，保留全部技术内容
- 5 篇 X 长文均删除引流内容（详见上次记录）

### index.md 更新
- 新增 1 行，归入「工具与技能」分类

## [2026-10-26] ingest: 5 篇 X 长文（工具链 / AI 视频 / 多 Agent / 人生指南 / 搬运管线）

- 来源（均为 X Article 纯文本正文，抓取接口未返回配图）：
  - `https://x.com/awe0_io/status/2112872752059420714` → `sources/y2a-auto-youtube-bilibili-pipeline.md`：Y2A-Auto 自动搬运流水线；已核验仓库约 4.0k stars / GPL-3.0 / Python，并把原帖「自动绕开敏感词」的营销表述还原为仓库实际实现（阿里云 Green 内容安全检测 + 人工审核 / 强制上传），同时写明版权与平台规则边界，不提供规避审核的操作指引
  - `https://x.com/vincemask/status/2112506002193141950` → `sources/magpie-kiro-claude-code-subscription.md`：magpie + Kiro 订阅接入 Claude Code 的技术原理、配置四步与账号安全 / 额度 / 数据安全 / 兼容性四类风险；magpie 仓库经 GitHub API 核验约 21.7k stars / MIT
  - `https://x.com/xitang_ai/status/2112514646196244880` → `sources/kling-4-ai-short-drama-workflow.md`：可灵 4.0 与 Seedance 2.5 的五组实测对比、成本口径（可灵 1080P 约 7.86 元 vs Seedance API 约 37.42 元）与短剧全流程五步
  - `https://x.com/longhaiqwe123/status/2114031712430948410` → `sources/agent-relay-multi-agent-hands-on.md`：Agent Relay 实测；仓库经 GitHub API 与 npm registry 双向核验确认为 AgentWorkforce/relay（约 1019 stars / Apache-2.0），避免与同名项目混淆
  - `https://x.com/Haosen9527/status/2114224157995282845` → `sources/github-life-lifecycle-guide.md`：GitHub 人生指南七阶段 30+ 项目索引，37 个仓库链接全部保留
- 去广告处理：删除 Y2A-Auto 原帖的「悄悄收藏」话术、Agent Relay 文末作者自我介绍与关注引流、评论区逐个 @ 点名
- index.md 新增 5 行，分别归入「工具与技能」与「内容工作流」分类

## [2026-10-22] ingest: 5 篇 X 长文 + 2 条独立归档 + 1 项 AI 编程资源

- AI 编程资源：在唯一数据源 `guide/ai/ai-programming-resources.md` 的「视频课程」分类新增 [awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos)（用 Claude Opus 5.5 制作的爆款视频合集，每条附原始视频与提示词，8.7k stars / MIT，经 GitHub API 核验）；`build-resource-nav.js --check` 与 `check-resource-nav.py` 均通过
- 采集归档 5 篇 X Article 长文（均为纯文本正文，抓取接口未返回配图）：
  - `https://x.com/0xluffy_eth/status/2109829072360771992`（@0xluffy_eth 路飞，2026-10-13）→ `sources/ai-virtual-character-tiktok-subscription.md`：AI 虚拟角色 TikTok 订阅变现，7 段提示词从捏人设到回评论，含 Fanvue 分成口径（562 人 × 9.99 美元 ≈ 5614 美元，创作者拿 80% 约 4491 美元）与三条合规红线（不标 AI、用真人脸、做出未成年感）
  - `https://x.com/vista8/status/2112744726487322678`（向阳乔木，2026-10-21）→ `sources/alice-personal-agent-game-ui.md`：把 Personal Agent 做成养成系游戏的白艾莉（Alice），多 Agent 化身与「AI 活人感」关系诉求
  - `https://x.com/HytidelLegend/status/2112912008320552974`（Hytidel 聊商业，2026-10-21）→ `sources/xiaohongshu-ecommerce-product-selection.md`：小红书电商选品七章全流程，含灰豚对标与 1688 供应链
  - `https://x.com/Sunkeke_AI/status/2105474375638307119`（孙可可，2026-10-01）→ `sources/obsidian-beginner-starter-checklist.md`：Obsidian 新手抄作业指南，All-in-One 工作台、插件清单与多端同步方案
  - `https://x.com/aiRobertDaily/status/2109166392683753563`（AIRobert，2026-10-11）→ `sources/seo-keyword-root-first-tutorial.md`：Semrush 关键词魔术工具找词根 → Google 看对手 → Trends 对比找上升词的完整实操
- 独立归档 2 条用户直接提供的内容：
  - `sources/solo-cream-1m-ai-site-case.md`：哥飞社群成员一人靠 AI 做到百万美元营收的案例转述，含营收与利润的口径差异、大市场切小块的判断，以及「社群以 SEO 出名但不局限于 SEO」的说明
  - `patterns/agents-md-visual-hierarchy-directive.md`：在 AGENTS.md 加一句 `Avoid unnecessary secondary labels and descriptions. Let the layout do the explaining.` 来化解 AI 生成的副标题堆叠
- 去广告处理：删除公众号开通与 90+ 篇资料包领取、AI 资料大礼包、点赞转发留言、个人微信与货源联系方式、`?via=` 推广码、「一键三连」等引流内容；原文的技术要点、平台规则、合规红线与插件清单完整保留
- index.md 相应新增 7 行，分别归入「商业模式」「工具与技能」「内容工作流」分类

## [2026-10-22] ingest: 做 X 必须关注的 10 个热门论坛

- 来源：用户提供的清单（无原始 URL 链接），归档至 `sources/x-tracking-forum-list.md`
- 覆盖 10 个站点：V2EX、美卡论坛(uscardforum.com)、NodeSeek、一亩三分地(1point3acres.com)、HostLoc、LinuxDo(linux.do)、恩山无线论坛(right.com.cn)、LowEndTalk、Reddit r/churning、Hacker News
- 10 个站点均已逐一核验可访问；其中美卡论坛、NodeSeek、一亩三分地、LinuxDo、LowEndTalk 对自动化请求返回 Cloudflare 验证页，属正常反爬策略，已在归档说明中注明
- 提炼模式页 `patterns/x-hot-topic-source-layering.md`：把 10 个社区按「源头（英文首发）/ 翻译（中文社区二次传播）/ 垂直（单领域细节沉淀）」三层归位，给出「我想知道 X → 去哪看」速查表与三条使用纪律，并厘清与 agent-reach 抓取路由、新词雷达、趋势工具的分工
- 关联既有 `information-consumption-playbook`（每日 25 分钟看完全网热点的 10 个核心网站，与本清单互补）、`sources/agent-reach`（15 平台抓取路由，10 个论坛中已覆盖 V2EX 与 Reddit）、`sources/cancan-new-term-radar-practice`、`sources/kristoff-new-term-site-1100usd`、`sources/reading-english-seo-sources`
- index.md 两行归入「内容工作流」分类

## [2026-10-21] ingest: 新词站复盘两则 + 小站免 Google 账号登录

- 来源（均为 X Article 长文，纯文本正文，抓取接口未返回配图）：
  - `https://x.com/kristoff_wu/status/2112216903150436383`（kristoff，2026-10-20，2.5 万浏览）→ `sources/kristoff-new-term-site-1100usd.md`
  - `https://x.com/kristoff_wu/status/2112815675018461338`（kristoff，2026-10-21，补充复盘）→ `sources/kristoff-new-term-site-followup.md`
  - `https://x.com/cancan_jin50701/status/2109896502667530255`（cancan jin，2026-10-13，引用推）→ `sources/cancan-new-term-radar-practice.md`
- 提炼模式页 `patterns/small-site-password-login.md`：归档用户单独要求的小站免 Google 账号登录建议——注册门槛本身是付费漏斗上的漏点，并给出「验证强度应与账号资产价值匹配」的适用边界
- 内容摘要：作者此前一年多出海只零散赚 300–400 美元，10 月 8 日上线新词站后复盘时破 1100 美元；找词用 Google Trends 判新词（域名只剩 .com 被占），1 小时用 AI 搭站，模型从 seedance（人脸版权限制）换 wan2.2 再换 kling o3；核心决策是「不等功能完美，先上线让 Google 索引」。补充复盘指出新词是词群且用户可能不在 Google 搜、不能迷信趋势；新站也要发外链否则一周后排名被压；博客页是承接 GEO 长尾的关键；付费墙去掉 pricing 跳转直接列价格可提高支付率
- cancan 笔记记录了 zhuyansen/new-term-radar（Python/MIT，1602 stars）首跑只记基线不出候选、GitHub 爆发超时、花费 $0，并说明该工具补的是 Trends/Semrush 之前「新名刚冒头」那一截；已标注 CloudHu 路径部分为转述而非原创
- 补登存量遗漏：`sources/cloudhu-ai-overseas-website-tutorial.md` 早已归档但从未登记进 index.md，本次补上索引行
- 关联既有 `sources/cloudhu-ai-overseas-website-tutorial`、`concepts/indie-site-builder-skill-stack`、`patterns/overseas-website-conversion-loop`、`concepts/seo-basics`、`sources/stripe-noahduck283-guide`
- 去广告处理：删除向付费社群靠拢、荐书导流与自我介绍钩子，技术内容与引用来源完整保留

## [2026-10-21] ingest: 6 个开源免费 SEO 工具

- 来源：`https://x.com/sven_ai/status/2112735477023605138`（X/Twitter：毅行出海 @sven_ai，2026-10-21）
- 归档《6 个开源免费 SEO 工具：替代 Ahrefs 与 Semrush 的自建方案》至 `sources/open-source-seo-tooling-list.md`（X 短贴，无配图）
- 原文 6 个 t.co 短链全部解析为真实地址并逐一核验仓库存在与许可：SEOnaut（Go/MIT）、SerpBear（TypeScript/MIT）、OpenSEO（TypeScript/MIT）、SEOMachine（Python/MIT）、Awesome Open Source SEO（Python/CC0-1.0）、SoPilot（sopilot.net，站点可访问）
- 去广告核查发现：作者 @sven_ai 的 X 主页简介为「Building sopilot.net」，SoPilot 属作者自有产品，文中描述为产品推广口径。归档已按站点实际情况更正——其主产品实为 X 营销增长系统（XRank 追踪创作者与爆款信号、AI 生成发布），目录提交为附属产品线且站点标注 400+ Directories（原文写 200+，与站点当前口径不一致）；已在归档与概念页中标注作者自推身份
- 提炼概念页 `concepts/open-source-seo-tooling.md`：把付费 SEO 工具拆成「数据资产」与「工具逻辑」两层，指出开源能替代工具逻辑（爬取、审计、追踪、生成）但替代不了数据资产（外链索引、搜索量级、历史排名库），含 6 工具能力映射表、8 条选型决策、付费买数据 + 开源买执行的组合用法与 7 项质量门
- 补齐既有 `concepts/overseas-tool-stack` 的空白：其 SEO 方向仅列 Semrush/Ahrefs 等付费工具，未给出开源替代路径
- 关联既有 `concepts/overseas-tool-stack`、`concepts/seo-basics`、`patterns/competitor-research-four-step`、`patterns/analytics-four-piece-set`、`sources/google-seo-ranking-factors-2026`
- 原文除 SoPilot 自有产品条目外无推广内容，其余 5 个工具均为独立开源项目，归档未删除任何内容

## [2026-10-21] ingest: 辅导作业的认知科学第一性原理

- 来源：`https://x.com/longhaiqwe123/status/2112432265049645558`（X/Twitter：龙海 @longhaiqwe123，2026-10-20，11.3 万浏览）
- 归档《万字长文，讲透辅导孩子做作业的第一性原理》至 `sources/homework-tutoring-cognitive-first-principles.md`（X Article 长文，1.2 万字；抓取接口仅返回纯文本正文，未返回配图）
- 提炼概念页 `concepts/cognitive-load-three-element-model.md`：把「想不明白」拆成环境 / 工作记忆 / 长期记忆三处可检查的物理断点，含三环钉子与喜马拉雅茶道同构对比、记忆与推导的错配、诊断流程与四条干预原则
- 内容摘要：大脑以能耗最小化为基线，思考缓慢费力易错，默认依赖长期记忆的自动化程序；工作记忆面对未关联信息仅能维持 3~4 个组块；多巴胺奖赏要求自主消除不确定性，代讲会剥夺闭环并形成提示依赖。对应干预为指读圈画、草稿纸外化、最小线索、剥离断点做单点固化
- 关联既有 `concepts/ai-era-learning-paradigm`、`sources/learning-flywheel`、`sources/cognition-beyond-money`、`concepts/ai-local-brain`、`concepts/agent-token-architecture`、`patterns/ai-knowledge-workflow`
- 原文不含引流与推广内容，归档未删除任何内容

## [2026-10-21] ingest: AI 编码三支柱（流程 · 知识库 · 工具）

- 来源：`https://mp.weixin.qq.com/s/LDdho64V5XZMAvxEGYlNNg`（微信公众号：刘俊毅）
- 归档《给 AI 写了 800 行规则，它反而更不听话了》至 `sources/x-flow-ai-coding-engineering.md`
- 本地化 5 张技术图至 `images/x-flow-ai-coding-engineering/`：五类问题与支柱对照、17 阶段阶段组表、x-flow 完整流水线全景、三层知识对照、知识晋升升级淘汰机制；删除群聊二维码与代金券海报
- 提炼模式页 `patterns/ai-coding-three-pillar-system.md`：流程（阶段化、按阶段加载规则、HALT 人工确认、人是消息总线、防漂移三道闸、PRD 覆盖矩阵双向自检）、知识库（代码图谱事实不手写、模块文档只写为什么、记忆自动捕获、晋升与淘汰、命中埋点）、工具（通用工具 + 手册、索引新鲜度、结构复杂产物交给脚本、审查从懂代码到懂项目）
- 关联既有 `concepts/ai-coding-delivery`、`concepts/harness-engineering`、`patterns/harness-engineering-practice`、`patterns/ai-knowledge-workflow`、`patterns/agent-runtime-safety-guardrails`、`concepts/tencentdb-agent-memory`
- 去广告处理：删除关注引导、开发者社群二维码、代金券促销与重复抓取噪音行，技术内容完整保留

## [2026-10-21] ingest: TCP 套接字状态机与 listen 语义

- 来源：`https://mp.weixin.qq.com/s/zXmtlmpit8IKEIvybe3A4A`（微信公众号：往事敬秋风）
- 归档《大厂面试高频：没有 listen，能否建立 TCP 连接？》至 `sources/tcp-listen-connection-setup.md`
- 本地化 1 张三种建连场景对比图至 `images/tcp-listen-connection-setup/`；删除订阅引导横幅
- 提炼概念页 `concepts/tcp-listen-semantics.md`：listen 的三件事（状态迁移、半/全连接队列、协议栈行为）、内核 SYN 查找 LISTEN 套接字的逻辑、bind 不 listen 的实测结论、客户端与同时打开两种免 listen 路径
- 关联既有 `concepts/linux-context-switch`、`concepts/mutex-evolution`、`concepts/sdio-bus`、`concepts/virtual-memory-invention`
- 去广告处理：删除文末点赞转发三连、关注引导与专栏课程导流清单，技术内容完整保留

## [2026-10-21] ingest: 公众号贴图起号专题（7 篇 X 长文）

- 来源（X Article 长文，均为纯文本正文，抓取接口未返回配图）：
  - `https://x.com/WolfMoneyNotes/status/2077624635105980561`（狼哥搞钱笔记，2026-07-16，205 万浏览）→ `sources/wechat-tietu-money-playbook.md`
  - `https://x.com/qihang_zeng6688/status/2082293843353821306`（启航，2026-07-29）→ `sources/wechat-tietu-project-breakdown.md`
  - `https://x.com/Stanleysobest/status/2070308757490520068`（Stanley，2026-06-26）→ `sources/wechat-tietu-beginner-guide.md`
  - `https://x.com/isnail/status/2082756218171412564`（蜗牛 King，2026-07-30）→ `sources/wechat-tietu-fast-launch.md`
  - `https://x.com/songsong/status/2090766180349030527`（宋宋，2026-08-21）→ `sources/wechat-tietu-cold-start-sop.md`
  - `https://x.com/songsong/status/2091850341235200462`（宋宋，2026-08-24）→ `sources/wechat-silver-economy-niche.md`
  - `https://x.com/Yuziyyaa/status/2107768221809963332`（柚子，2026-10-07）→ `sources/wechat-account-traffic-monetization.md`
- 内容摘要：公众号贴图（小绿书）是微信 2026 年升级的轻量图文形态，3–9 张图加 200 字内短文案，用 5–20 分钟制作成本换公域推荐曝光，专用于公众号冷启动。三入口分工明确——文章为私域流量负责完整解答，贴图为公域流量负责吸引注意，视频号为兴趣流量负责拉新；贴图与文章共用粉丝数，视频号粉丝不自动计入。
- 提炼概念页 `concepts/wechat-image-post-account.md`：形态对比、窗口期成因、关系链带来的隐形壁垒、五条变现路径与平台规则边界
- 提炼模式页 `patterns/wechat-image-post-account-sop.md`：选赛道与素材库地基、需求卡、四页结构、清单式做图、10 个标题候选、记录表与单变量迭代，附银发赛道选题工程
- 关联既有 `concepts/selfmedia-compound-model`、`concepts/ai-content-pipeline`、`patterns/content-arbitrage-pattern`
- 去广告处理：删除关注/点赞/收藏/私信引流、付费社群推广、99 元社群权益与自我宣传段；买粉渠道与「截图去水印后 AI 改图」洗稿做法已改写为合规表述，并补充医疗养生、情感收割、擦边凑粉、外部导流的平台规则风险提示；原文收益数字统一标注「未经独立验证」

## [2026-10-21] ingest: AI 出海建站的流量-信任-支付闭环

- 来源：`https://mp.weixin.qq.com/s/WnivPDkvfGF2z5a-kA9HHQ`（微信公众号：橙哥）
- 归档《AI 出海建站流水线：从流量、信任到支付闭环》至 `sources/ai-overseas-website-conversion-pipeline.md`
- 本地化并保留 2 张方法证据图至 `images/chengge-800-prompts-ai-website-pipeline/`；删除付费手册样例、目录、价格、购买入口和对应 4 张销售图片
- 提炼模式页 `patterns/overseas-website-conversion-loop.md`：调研定位→让人来→让人信→让人付钱→埋点反馈，以首屏跳出、CTA 点击和完成率驱动迭代
- 关联 `sources/sell-air-mvp`、`concepts/b2c-conversion`、`patterns/competitor-research-four-step` 与 `sources/template-sop`

## [2026-10-21] ingest: AI 商业七层金字塔

- 来源：`https://mp.weixin.qq.com/s/Gs2l6ZbY0ZFsGXn86xgs3g`（微信公众号：澳洲 AI 教父）
- 归档《学了一堆 AI，还在卖时间》至 `sources/ai-business-seven-layers.md`
- 本地化 1 张七层模型图至 `images/ai-business-seven-layers/`，单图约 140KB
- 提炼模式页 `patterns/ai-business-seven-layers.md`：卖时间→内容→结果→产品→系统→底层能力→资本；重点记录 L3→L4 产品化与 L6→L4 降低使用门槛
- 删除评论引导、个人背书与悉尼线下课程报名信息，并关联 `concepts/selfmedia-compound-model`、`concepts/ai-oneperson-company` 与 `patterns/ai-wealth-creation`

## [2026-10-20] ingest: Grok Bot 竞品调研自动化工作台

- 来源：`https://mp.weixin.qq.com/s/RAfsupCdQcPSgchIRrHe6A`（微信公众号：01fish）
- 归档《用 Grok Bot 与云手机搭建 APP 竞品调研自动化工作台》至 `sources/grok-bot-app-research.md`
- 下载 17 张截图至 `images/grok-bot-app-research/`，压缩为 JPEG（单图最大 127KB）
- 内容摘要：Grok Bot 原生多 Agent + 云电脑非浏览器壳，是搭建竞品调研自动化台的优势；四件套（Geelark 云手机 + 静态住宅 IP + 谷歌账号 + Grok Bot）解决 App Store 地区限制与社媒风控；四步流程：定赛道→拉商店数据→扫投放/种草→群聊交叉验证。归档已删除邀请码、推广链接和结尾致谢。
- 关联既有 `concepts/bot-vs-codex-context`（多 Bot 上下文机制）与 `patterns/orchestrator-pattern`。

## [2026-10-20] ingest: AI 代码视频九种实现方法

- 来源：`https://mp.weixin.qq.com/s/Ci7pNUCxGXF6pbGOC56Gag`（微信公众号：空格丶）
- 归档《让 AI 用代码做视频：四类路线与九种实现方法》至 `sources/ai-code-video-methods.md`
- 抓取 17 张原图；删除结尾二维码，将动态 GIF 合并后抽取代表帧，最终压缩保留 14 张关键图至 `images/ai-code-video-methods/`
- 提炼模式页至 `patterns/code-video-rendering-method-matrix.md`，并关联既有 `concepts/ai-content-pipeline.md`
- 内容摘要：代码视频通过帧号或时间驱动浏览器、数学引擎、地图或 3D 工具确定性绘制画面；HyperFrames、Remotion、Motion Canvas、rough.js、分层插画、水彩、Manim、地图路线、Three.js 与 Blender 分别适配不同视觉语义。归档补充选型流程、Prompt 契约、确定性约束和质量门禁。

## [2026-10-20] ingest: Ray Dalio 经济机器与债务周期

- 来源：`https://medium.com/@doublerong.wang/经济机器是怎样运行的-图文版-by-ray-dalio-227c1835370d`（Medium：Rongrong Wang，原始模型 Ray Dalio）
- Medium 页面与 Jina 直读返回 403，改用作者官方 Medium RSS 获取完整正文和原图链接
- 归档《经济机器是怎样运行的：Ray Dalio 的交易、信贷与债务周期模型》至 `sources/how-the-economic-machine-works.md`
- 从 30 张原始图中筛选并压缩 8 张关键模型图至 `images/how-the-economic-machine-works/`
- 提炼概念页至 `concepts/economic-machine-debt-cycle.md`
- 内容摘要：以交易为最小单元，信用改变支出时序，生产率增长叠加短期和长期债务周期；长期债务顶部通过紧缩、债务重组、财富再分配和货币创造完成去杠杆化。归档同时记录周期长度、量化宽松与单模型解释的适用边界。

## [2026-10-20] ingest: ZeroAgent Slash Commands

- 来源：`https://mp.weixin.qq.com/s/NXBuk7227ST9C4Id5qlL2Q`（微信公众号：从码农到工匠）
- 归档《从零构建 Agent（八）：可复用的 Slash Commands》至 `sources/zeroagent-slash-commands.md`
- 下载 3 张功能截图至 `images/zeroagent-slash-commands/`
- 提炼模式页至 `patterns/agent-slash-command-registry.md`
- 内容摘要：用带 Frontmatter 的 Markdown 保存 Prompt 命令，通过位置参数与默认值、共享解析器、全局/项目两级注册、同名覆盖、未知命令提示和 `/reload` 热重载构成可复用的 Agent 命令系统；同时区分用户触发的 Command 与模型按需加载的 Skill。

## [2026-10-20] ingest: AI 工程化安全护栏

- 来源：`https://mp.weixin.qq.com/s/5zhFeM48-ipqDyIAPvRj9A`（微信公众号，作者徐鑫）
- 归档《AI 工程化防翻车指南：把安全边界外置到 Harness》至 `sources/ai-engineering-safety-guardrails.md`
- 从 32 张抓取图片中筛选 10 张核心架构图至 `images/ai-engineering-safety-guardrails/`，排除群聊、活动和代金券广告素材
- 提炼模式页至 `patterns/agent-runtime-safety-guardrails.md`
- 内容摘要：以 Never Trust, Always Verify 为核心，将信息边界、工具权限、执行编排、OS 隔离、确定性门禁、回滚审计和自迭代组合为 Agent 运行时纵深防御。

## [2026-10-20] ingest: YC S26 Agent 基础设施趋势

- 来源：`https://mp.weixin.qq.com/s/0Z_8lcd3zjvELaDhEH_2pw`（微信公众号：Victor 在西雅图）
- 归档《YC 2026 夏季批次：Agent 浪潮向基础设施与实体产业下沉》至 `sources/yc-s26-agent-infrastructure.md`
- 下载 1 张封面图至 `images/yc-s26-agent-infrastructure/`
- 提炼趋势摘要至 `summaries/yc-s26-agent-infrastructure.md`
- 内容摘要：作者认为 YC S26 的创业热点从通用 Agent 应用下沉到身份、支付、记忆、评测、调试和推理成本，并向 AI 原生服务公司、机器人和工业硬件扩散；归档明确标注其二手数据和趋势评论边界。

## [2026-10-19] archive: 视频反推提示词专业模板

- 来源：用户提供文本
- 归档《视频反推提示词：快速版与 18 维专业模板》至 `sources/video-prompt-reverse-engineering-professional-template.md`
- 内容整理：保留快速七要素版、逐镜头十八维专业版、负面提示词、五类视频专项补充和固定输出格式；删除收藏转发等引流话术，并补充不确定信息、敏感属性、模型兼容性、版权与正向质量约束边界。
- 关联既有 `patterns/video-prompt-reverse-engineering.md`，不重复创建概念页。

## [2026-10-19] ingest: AI 视频提示词反推

- 来源：`https://zhuanlan.zhihu.com/p/1995106257019871327`（知乎专栏：小兔 AI 审美局）
- 归档《AI 视频提示词反推技术指南：基于多模态模型的逆向工程》至 `sources/video-prompt-reverse-engineering.md`
- 下载并压缩 3 张示意图至 `images/video-prompt-reverse-engineering/`
- 提炼模式页至 `patterns/video-prompt-reverse-engineering.md`
- 内容摘要：通过视频切分、客观视觉观察、五层分镜规格、目标模型 Prompt 编译、候选生成与差异评估，将参考视频转化为可修改、可迭代的视频生成指令；强调反推是近似视觉规格而非原始 Prompt 还原。

## [2026-10-19] ingest: AgentTeams Dashboard

- 来源：`https://mp.weixin.qq.com/s/jZQJ9hUppFRp9qq1NnnOzA`（微信公众号，作者柳遵飞/翼严）
- 归档《AgentTeams Dashboard：统一管理团队、项目与资产》至 `sources/agentteams-dashboard.md`
- 下载 7 张产品界面图至 `images/agentteams-dashboard/`
- 提炼产品页至 `products/agentteams-dashboard.md`
- 内容摘要：AgentTeams Dashboard 是多 Agent 团队的结构化控制面，集中管理用户权限、Team/Worker、Project/Task、Skill/MCP/模型资产、多运行时以及 Qwen Code/OpenCode/Qoder 等编码 CLI 执行记录；Matrix 承载对话，Dashboard 承载治理与审计。

## [2026-10-16] ingest: Harness 重构 90 万行遗留系统

- 来源：`https://mp.weixin.qq.com/s/WK8AoYuk23T9yRJ0GPj4qQ`（微信公众号，作者 komahu）
- 归档《3 个月用 Harness 重构 90 万行旧项目：实战经验与踩坑总结》至 `sources/harness-legacy-refactor.md`
- 下载并保留 7 张正文流程图至 `images/harness-legacy-refactor/`，排除超大首图与文末装饰素材
- 精读摘要至 `summaries/harness-legacy-refactor.md`
- 内容摘要：2 到 3 人团队将 90 万行遗留系统作为需求说明书重新实现，建立需求与设计左移、多 Agent 独立审查、红线配置防篡改、增量变异测试、人工审查上移、状态机和 L1/L2/L3 上下文分层的 Harness 工作流。

## [2026-10-16] ingest: 独立开发变现周刊第 161 期

- 来源：`https://mp.weixin.qq.com/s/emFwOrYHQ3n6E0Q-rGCzJQ`（微信公众号：独立开发变现周刊）
- 归档《独立开发变现周刊（第 161 期）：从内容奖励到 AI 原生获客的 10 个案例》至 `sources/indie-development-weekly-161.md`
- 下载 11 张配图至 `images/indie-development-weekly-161/`
- 精读摘要至 `summaries/indie-development-weekly-161.md`
- 内容摘要：整理 X 内容奖励、独立开发销售验证、联盟营销、UGC 冷启动、LLM 推荐获客、微型产品 MRR、AI 视频工具、Agent 营销基础设施、LiteLLM 和 ppt-master 十个案例，提炼真实付费优先、渠道资产化、窄定位和基础设施抽象四条共性。

## [2026-09-28] ingest: 知识地图萃取方法

- 来源：`https://mp.weixin.qq.com/s/d2naZgv1gr-gy8PUkOOHUQ`（微信公众号：人月聊 IT / 何明璐）
- 归档《我如何把一篇文章变成一张知识地图：从静态结构到动态流程的萃取方法》至 `sources/知识地图萃取方法.md`
- 内容摘要：提出“两条线加一张网”的文章知识萃取框架——①静态知识结构树（根/分支/叶子三层，30-50 字摘要）②动态方法流程轨道（多套方法论并行）③跨线映射（静态概念→支撑动态活动）④反馈回路（动态产出→更新静态知识）。七步操作法：提炼主旨→抽静态树→抽动态流程→建跨线映射→识反馈回路→评估 DAG→输出 JSON+HTML。核心原则：大模型管语义理解，代码管结构组装；整体提速 3-5 倍。
- 关键洞察：文章本质是结构化知识体而非文字集合；知识模型非严格 DAG（保留反馈回路）才是对知识真实流动的尊重；可交互知识地图让文章从“信息”变“资产”、从“读过”变“拥有”。

## [2026-09-28] ingest: Obsidian 使用技巧

- 来源：`https://github.com/Daotin/obsidian-notes/blob/main/Obsidian使用技巧.md`（Daotin/Obsidian Notes）
- 归档《Obsidian 使用技巧》至 `sources/Obsidian使用技巧.md`
- 内容摘要：整理 Obsidian 核心使用技巧：①内部链接语法（页面引用/标题引用/别名引用/嵌入引用/块级引用）②Callout 呼叫框 12 种类型（note/info/tip/warning/danger 等）及语法 ③折叠与展开语法（> [!note]+）④多层嵌套支持。附 Callout 类型对照表。
- 关键洞察：Obsidian 双向链接是知识网络连接的核心，Callout 让笔记层次更清晰，折叠语法控制信息密度。

## [2026-09-28] ingest: 10x 程序员工作法

- 来源：`https://github.com/Daotin/obsidian-notes/blob/main/工作相关/职业发展/10x程序员工作法/10x程序员工作法.md`（Daotin/Obsidian Notes）
- 归档《10x 程序员工作法》至 `sources/10x程序员工作法.md`
- 内容摘要：阐述 10x 程序员核心工作法“以终为始”：①定义 DoD（Definition of Done）验收标准 ②测试驱动开发+持续集成实践 ③跳出程序员思维看待需求 ④迭代 0 准备：明确别人怎么用、上线流程）。强调做任何事前先定义完成标准，用可检查的检查项清单替代模糊的“开发完成”。
- 关键洞察：以终为始的本质是“先定义完成标准再行动”，DoD 将模糊的“开发完成”转化为可检查清单，避免返工。
## [2026-09-28] ingest: 如何学习一门技术

- 来源：`https://github.com/Daotin/obsidian-notes`（Daotin 的 Obsidian 笔记）
- 归档《如何学习一门技术》至 \`sources/如何学习一门技术.md\`
- 内容摘要：以学习 WebRTC 为例，阐述学习新技术的三问框架：①要学否——从知识体系（基础层价值）和应用前景（市场前景）判断是否值得投入；②怎么学——善用搜索找资料和人，主动搜索（Google/YouTube/GitHub 三平台）、技术标准（W3C RFC）、技术历史（演变脉络）、做好笔记（双链笔记建立连接）、学习计划、学习技巧（说给别人听/写文章）、寻求帮助（社区沟通）、心理建设（不懂就问）；③怎么用。
- 关键洞察：买书最大成本不是书价而是时间；学习是站在巨人肩膀上把已被解决的问题学一遍；笔记间知识连接帮助大脑建立神经元突触式关联；写文章是系统性输出+他人反馈发现盲区。


## [2026-09-28] ingest: 学习方法-10000 小时定律

- 来源：`https://github.com/Daotin/obsidian-notes`（Daotin 的 Obsidian 笔记）
- 归档《学习方法：10000 小时定律》至 \`sources/学习方法-10000小时定律.md\`
- 内容摘要：基于“10000 小时定律”的学习方法论，提出四个核心方法：①海绵学习法——每天挤时间（早起 30min+通勤 30min+睡前 30min+周末 2h=每周>10h）②三段分解法——将 10 年目标分解为职级等级(P5-P9)+技能点(3-5 个)+学习路径③链式学习法——明确技术深度分层、目标层、每层学什么④Play&Teach 学习法——Play=模拟场景练习，Teach=写文章教别人。还解答了记不住、时间混乱、看书慢等常见问题。
- 关键洞察：判断是否同一领域看“面对的问题和思维方式是否类似”而非工具；周末做周总结；核心写文章学、弱相关阅读即可。



## [2026-09-28] ingest: 对哥飞 SEO 方法论的个人观点

- 来源：用户提交
- 归档《对哥飞 SEO 方法论的个人观点》至 `sources/哥飞seo方法论观点.md`
- 内容摘要：作者分析哥飞 SEO 商业模式，提出六点理解：①商业逻辑是“找已有流量→发现需求→快速上线→验证放大” ②本质是非创造需求而是从已有流量里接需求 ③实操存在变数，每个环节都影响结果 ④哥飞未公开项目涉及利益冲突 ⑤核心教的是方法论而非具体项目 ⑥学艺在个人，有人还没拿到结果。
- 关键洞察：哥飞卖的是“从已有流量里发现需求”的方法论，这套方法适应 360 行但结果因人而异。核心项目不公开，教的是通用打法而非盈利秘密。

## [2026-09-28] ingest: DeepSeek Harness 架构深度解析

- 来源：（ForceInjection Blog）
- 归档《一切皆插件：DeepSeek Harness 是怎么把 Agent 装起来的》至 `sources/deepseek-harness-architecture.md`
- 内容摘要：深度拆解 DeepSeek Harness（dsh）开源框架的插件化架构设计。涵盖：① Harness 定义——模型之外让 AI 真正干活的工程外壳（工具/上下文管理/循环/恢复/边界）② 为什么要再造框架——内核特权 vs 插件化赌注 ③ 一切皆插件核心设计（Cordis 底座、无特权内核、分层组装 profile/bundle/patch、YAML 预设）④ 关键子系统（AgentLoop 插件化、PTC 呈现模式、沙箱 runner 链、MCP/ACP 集成）⑤ 源码引用对照表。基于 `deepseek-ai/deepseek-harness\~0.1.5-alpha.1` 源码核对。
- 关键洞察：dsh 的激进设计是’连循环本身都是插件’，没有需要打补丁的特权内核，扩展方式是’把插件挂载到其他插件旁边’。构建在 Cordis 插件内核之上，支持时间/空间可组合性。


- 来源：（ForceInjection Blog）
- 归档《一切皆插件：DeepSeek Harness 是怎么把 Agent 装起来的》至 `sources/deepseek-harness-architecture.md`
- 内容摘要：深度拆解 DeepSeek Harness（dsh）开源框架的插件化架构设计。涵盖：① Harness 定义——模型之外让 AI 真正干活的工程外壳（工具/上下文管理/循环/恢复/边界）② 为什么要再造框架——内核特权 vs 插件化赌注 ③ 一切皆插件核心设计（Cordis 底座、无特权内核、分层组装 profile/bundle/patch、YAML 预设）④ 关键子系统（AgentLoop 插件化、PTC 呈现模式、沙箱 runner 链、MCP/ACP 集成）⑤ 源码引用对照表。基于 `deepseek-ai/deepseek-harness\~0.1.5-alpha.1` 源码核对。
- 关键洞察：dsh 的激进设计是’连循环本身都是插件’，没有需要打补丁的特权内核，扩展方式是’把插件挂载到其他插件旁边’。构建在 Cordis 插件内核之上，支持时间/空间可组合性。
## [2026-09-28] ingest: 疫情前，我在澳門做過兩年「水房」

- 来源：用户提交（4hydraomo Macau 社群）
- 归档《疫情前，我在澳門做過兩年「水房」》至 `sources/澳門水房往事.md`
- 内容摘要：作者在疫情前於澳門擔任「水房」（地下錢莊）兩年，幫賭客將人民幣轉為港幣現金或籌碼。描述入行經過、日常工作、手腳三百萬的經歷，以及黑錢、黑吃黑、被抓三大風險。最終因目睹賭徒輸光後的精神崩潰而離職，後改為疊碼仔，多年後返台尋得正經工作。
- 關鍵洞察：水房是賭場與賭客之間的地下暗河，賺的是匯差與手續費，但每一分手續費都沾著別人家庭的血。作者認為離開後「只是換了一艘更大、更黑的船」。

## [2026-09-28] ingest: 哥飞 SEO 为什么卖课卖社群

- 来源：用户提交（微信公众号：哥飞 SEO）
- 归档《哥飞 SEO 如果真这么赚钱，为什么还要卖课卖社群？》至 `sources/gefei-seo-selling-courses-community.md`
- 内容摘要：哥飞回应“SEO 这么赚钱为何还要卖课”的质疑，列出六点理由：①SEO 是通用技能不增加竞争对手 ②需求太多一人做不完靠方法扩散 ③群里比赛五花八门各有流量 ④好机会能喂饱几十人 ⑤小游戏单站等新机会让中国站长分一杯羹 ⑥培养出海人才同时获利。补充：国内一线做网站又教 SEO 的没几个，能把新人教出来就是本事。
- 关键洞察：SEO 教学是“培养人才+同时获利”的双赢模式，而非零和竞争。

## [2026-09-28] ingest: Claude Code CLI 源码分析

- 来源：`https://x.com/servasyy_ai/status/2039138111566020867`
- 归档《Claude Code CLI 源码分析：从 Prompt 架构到工业级 AI Agent》至 `sources/claude-code-cli-prompt-ai-agent.md`
- 内容摘要：深度解析 Claude Code CLI 源码架构，涵盖：① System Prompt 两层缓存架构（静态 global + 动态 session）② 四层递进 Compact 机制（MicroCompact/SessionMemory/Full Compact/PTL Retry）③ Auto Dream 自我进化记忆系统 ④ Proactive 模式与焦点感知 ⑤ 多 Agent 协作（Fork/Subagent/Swarm）⑥ Remote/Bridge 分布式架构 ⑦ Bash 安全分类器 ⑧ 完整遥测追踪链。对比 OpenClaw 9 层架构设计哲学差异。
- 关键洞察：Claude Code 选缓存优先路线（牺牲灵活性换极致缓存效率），OpenClaw 选组装优先（牺牲缓存换极致可定制性），两者无绝对好坏，针对不同约束最优解。

## [2026-09-28] ingest: Loop 循环工程指南

- 来源：`https://x.com/KyrieCheungYep/status/2070333819249627273`
- 归档《用好 Loop 能让你事半功倍，六个实战场景教你驾驭循环工程》至 `sources/loop-engineering-guide.md`
- 内容摘要：系统讲解 Loop Engineering（循环工程）方法论：① Loop 六件套形状（心跳/步骤/Skill/连接器/子 agent/状态文件）② 三道筛子判断活是否值得做循环（重复/可验/值得）③ 手把手搭晨间维护循环 ④ 四种心跳类型（会话内/达标为止/定时/事件驱动）⑤ 做/检分离模式 ⑥ 六大实战场景（代码工程/内容流水线/信息监控/文档生成/个人事务/商业运营）⑦ 风险边界与上手阶梯。
- 关键洞察：Loop Engineering 是从“自己一句句去 prompt”转到“设计一套会继续 prompt 的系统”。人的价值在意图（说清要什么）和担责（对产出负责），中间反复步骤交给循环。AI 杠杆 = 你的技能 × 你的清晰度。

## [2026-09-26] ingest: 50 元搭建一家属于自己的中转站

- 来源：用户提交
- 归档《50 元搭建一家属于自己的中转站，并且拥有国内外主流模型》至 `sources/50yuan-api-relay-setup.md`
- 内容摘要：用域名（几元）+ 海外服务器 1 核 2G（十几元/月）+ Sub2Api 中转站上游，50 元成本搭建私有 API 中转站。Codex 全自动部署，支持 OpenAI 等平台，可设置渠道定价后推广使用。

## [2026-09-26] ingest: 中国色情行业调查进展（老猫牙口好）

- 来源：`https://x.com/Lwith3cats/status/2103470871805595922`
- 归档《中国色情行业调查进展》X/Twitter 至 `sources/china-sex-industry-investigation.md`
- 下载 1 张配图至 `images/china-sex-industry-investigation/`
- 内容摘要：基于潘绥铭、黄盈盈等学者的田野调查（1997-2015，23 个红灯区，1132 名受访者），揭示色情行业并非悬浮于社会之外的污秽角落，而是经济转型、企业倒闭、失业等社会问题的下游承接者。东北下岗女工平均 51.5 个月、换 4.7 份工作后才流入性产业。

## [2026-09-26] ingest: 我是如何使用 AI 创作长视频脚本的（Yihui）

- 来源：`https://x.com/yihui_indie/status/2103737256116924703`
- 归档《我是如何使用 AI 创作长视频脚本的》X/Twitter 至 `sources/yihui-ai-video-scripting.md`
- 下载 18 张配图至 `images/yihui-ai-video-scripting/`
- 同步归档到 `columns/content-engineering/yihui-ai-video-scripting.md`
- 内容摘要：Yihui 用 YouMind + Codex 实时语音 + 白板四步法创作长视频脚本：①YouMind 建项目倒观点 ②白板前与 AI 共创三段式大纲 ③Codex 实时语音聊出逐字稿 ④文字转语音倍速听稿打磨控时。从一天缩到 2-3 小时，B 站播放从几千破万。

## [2026-09-24] ingest: 产品出海第一步（良竹）

- 来源：`https://x.com/liangzhu_AI/status/2103402474677670352`
- 归档《产品出海第一步：选择比努力重要 100 倍，快速完成比完美重要 1000 倍》X/Twitter 至 `sources/liangzhu-ai-product-overseas-first.md`
- 下载 16 张配图至 `images/liangzhu-ai-product-overseas-first/`
- 内容摘要：14 年 IT 裸辞出海，2 小时用 AI 搓简陋静态页，24 小时 26 万曝光、当月 2200 美金。拆解选词（Trends + Ahrefs/Similarweb + 哥飞词根法）、极速上线（Spaceship + Cloudflare 5 刀 6 站 + Neon + AI 监控）、外链本质（公网投票 + 冷启动暴力堆 + 精细化捡漏）、四大变现方向（游戏/工具/AI/代充）与新手心法（正反馈大于一切）。

## [2026-09-24] ingest: DeepSeek DSec 论文深度解读（GrissomFI）

- 来源：`https://mp.weixin.qq.com/s/nZmLYc37EcTUNH6k0kad0g`
- 归档《一天 300 万个沙盒，DeepSeek 怎么给 Agent 造环境：梁文锋署名 DeepSeek DSec 论文深度解读》微信公众号至 `sources/deepseek-dsec-sandbox-infrastructure.md`
- 下载 4 张架构与数据对比图至 `images/deepseek-dsec-sandbox-infrastructure/`
- 内容摘要：DeepSeek 生产级沙盒平台 DSec（arXiv:2609.22978，梁文锋署名）架构全景，日均支撑 300 万沙盒创建，解析 EROFS 分层叠加、3FS 按需加载、virtio-pmem 内存消重与 Rollout 脱离 GPU 机制。

## [2026-09-24] ingest: 用豆包工作搭建个人阅读系统（空格丶）

- 来源：`https://mp.weixin.qq.com/s/wRCJqEZ7vXFzL_p2fkOizQ`
- 归档《用豆包工作搭建个人阅读系统》微信公众号至 `sources/doubao-work-personal-reading-system.md`
- 下载 11 张配图至 `images/doubao-work-personal-reading-system/`
- 内容摘要：利用豆包工作定时任务采集全网资讯，以飞书文档和多维表格作为轻量数据库，搭建无前端卡片式个人阅读信息流全流程。


## [2026-09-09] ingest: 笔记系统（AngusWG blog）

- 来源：`https://anguswg.github.io/blog/pages/fa9ff695-a87f-42c7-9674-3e4a9ab22866/`
- 主题：基于 VS Code + Foam + GTD 的数字化第二大脑笔记系统搭建实践
- 核心内容：GTD 流水线（收集/处理/组织/检查/行动/回顾）+ To Do / Anki / PageNote 工具集成 + 图床选型与搜索定位技巧
- 写入 `docs/md/wiki/sources/anguswg-note-system.md`


## [2026-08-26] ingest: Anthropic 官方指南：AI Native 开发手册（金色传说大聪明，编译自 Anthropic 博客）

- 来源：`https://mp.weixin.qq.com/s/3Mh8CNQewKmU2I8nePnxrA`
- 编译自《The AI-Native SDLC Playbook》（Louis Claxton，2026-08-21）
- 核心概念：Committed Artifact（提交的产物），commit 链即审计链
- 六阶段 Play：规划(intent.md) → 设计(spec.md) → 构建(plan.md) → 测试(Eval+PR) → 部署(Hooks 门禁) → 运维(1/2/3σ响应)
- 三层护栏：CLAUDE.md（知识）+ Skills（建议）+ Hooks（确定性阻断）
- 测试理念：每个生产事故变成一个 eval 永远留在套件里
- 关键产物链：intent.md → spec.md → plan.md → 代码 diff → PR → 事故记录
- 写入 `agentic-engineer/anthropic-ai-native-sdlc-playbook.md`

## [2026-08-26] ingest: Hello Harness · Stage 1 Hello Agent 总览（一灰灰 blog）

- 来源：`https://mp.weixin.qq.com/s/VdSjs75Ra7tYsvpkInseBA`
- Hello Harness 系列 Stage 1 总览，五章递进：05 Function Calling → 06 第一个 Tool → 07 Tool Result → 08 第一个 Agent Loop → 09 停止条件
- 核心心法：Agent 本质不是一个神秘对象，而是一个循环
- Stage 0 vs Stage 1 对比：Model 负责「说」，Agent 负责「干」
- 毕业作品：Tool Calling Agent——会干活、能叫停
- 写入 `agentic-engineer/hello-harness/10-stage1-hello-agent.md`

## [2026-08-25] ingest: The deepseek of DSH：过度工程，还是为自进化而建？（郑嘉 / zhenjia.dev）

- 来源：`https://zhenjia.dev/posts/the-deepseek-of-deepseek-harness`
- Agent 基本组成：上下文管理 + 工具接口 + 约束 + 验证 + 纠正，核心是 ReAct 循环
- 三派开发流派：库（Pydantic AI 手搓）/ 成品（Claude Agent SDK 扩展点）/ 平台（Eve 声明式文件树）
- DSH 一切皆插件 + Cordis 框架 + 时空可组合性（id = interface, name = implementation）
- Agent 自进化五级：改提示词 → 改上下文结构 → 改工作流 → 改 Harness 代码 → 改优化器代码
- 核心判断：DSH 过度工程是为了运行时自进化预留的——现在还不是刚需
- 关键对比：搜广推在线学习信号客观/便宜/高频 vs Agent 自进化信号主观/昂贵/低频
- 关键引用：Lilian Weng《Harness Engineering for Self-Improvement》(2026-07-04)
- 写入 `agentic-engineer/deepseek-harness/16-zhenjia-dsh-overengineering-self-evolution.md`

## [2026-08-25] ingest: 全栈 AI Agent 从 0 到 1：智能播客平台开发全记录（京东科技 蔡欣彤）

- 来源：`https://mp.weixin.qq.com/s/IGSAgptmQ-ZDurI-pnhdog`
- 京东科技工程师独立开发的全栈智能播客平台，四阶段演进
- 技术栈：Vue 3 + TypeScript + FastAPI + LangGraph + AG-UI Protocol + pydub
- 模型：qwen3.5-omni-plus（多模态）+ Qwen-ASR + Qwen-TTS（阿里云 DashScope）
- 关键设计：LLM 工厂模式 / 动态 Prompt 注入 / SSE 流式通信 / 临时/永久存储分离 / 多层级配置
- 四阶段：框架搭建 → 音频后期（混音/BGM/拼接）→ 多模态识别+存储升级 → 配置与工程管理
- 写入 `wiki/sources/smart-podcast-platform-full-stack-agent.md`

## [2026-08-25] ingest: 本体平台总体架构：从需求到本体建模与应用生成（人月聊 IT / 何明璐）

## [2026-08-25] ingest: 10 张图详细拆解 DeepSeek Harness 设计架构（轩辕之风 O）

- 来源：`https://mp.weixin.qq.com/s/bwMs2BeCo_xkD0iVCoul_w`
- 三阶段运行时：Host 装配 → Agent 装配（Preset）→ Agent Loop 执行
- Profile/Bundle/Patch 三层配置组装：Profile 选启动形态、Bundle 打包插件组合、Patch 覆盖配置
- Cordis 插件框架四能力：provide（服务注册）/ inject（依赖声明）/ event（侧面参与）/ effect（生命周期管理）
- 四种 Preset：标准 / PTC / 极简 / 创造
- Agent Loop：Turn 内部多个 Step，模型每次只决定一步
- SessionEvent：追加式日志记录全部事件，供模型/WebUI/持久化多方消费
- 写入 `agentic-engineer/deepseek-harness/14-xuanyuan-dsh-architecture-deep-dive.md`

## [2026-08-25] ingest: 为什么越来越多人用 gRPC？（苏三）

- 来源：`https://mp.weixin.qq.com/s/DTMscGpqlyytmtZOtfFZ2g`
- 核心收益：REST→gRPC，同配置下 QPS 翻 3 倍，延迟降低 48%，吞吐量提升 107%
- 两大技术底座：HTTP/2 多路复用（1 RTT vs 3 RTT）+ Protobuf 二进制序列化（体积降 60-80%，速度提升 3-5 倍）
- Spring Boot 4.1.0 官方提供 gRPC starter，`@GrpcService` / `@GrpcAdvice` / `@ImportGrpcClients` 注解
- 四种通信模式：Unary / Server Streaming / Client Streaming / Bidirectional
- 短板：浏览器兼容性 / 调试难度 / 学习曲线 / K8s 长连接粘滞
- 写入 `guide/dev/grpc-microservices-spring-boot-2026.md`

## [2026-08-25] ingest: 外币兑换 ≠ 结售汇：商业银行外币兑换业务（光速白眉）

- 来源：`https://mp.weixin.qq.com/s/B3qQvc9Sl9R4GJbLIC5ZJw`
- 核心辨析：结售汇 = 人民币↔外汇；外币兑换 = 外币↔外币（不含人民币），二者监管归属、额度占用、凭证要求完全不同
- 外币套兑不占用 5 万美元年度便利化额度
- 网点准入三大门槛：现钞库存 / 人员能力 / 系统能力
- 科技挑战：报价引擎需支持多币种对（最多 40）+ 现汇/现钞四价分离 + 实时刷新
- 业务层级：个人外汇业务 > 个人外汇买卖业务 > 外币兑换 + 外汇实盘交易
- 写入 `wiki/sources/foreign-currency-exchange-banking.md`

## [2026-08-25] ingest: 2026 年 AI Agent 学习路线图（GrissomFI / AI-fundamentals）

- 来源：`https://mp.weixin.qq.com/s/z1ZE1uymL0XORPkY8BNb2Q`
- 七阶段路线图：阶段 0 前置基础 → 阶段 1 Agent 是什么 → 阶段 2 手搓核心范式（ReAct/Plan-and-Solve/Reflection）→ 阶段 3 框架实战（LangGraph）→ 阶段 4 协议/记忆/上下文工程（MCP + Skills）→ 阶段 5 案例与多智能体 → 阶段 6 Harness 与工程化
- 两条路径：课程派 4-6 个月稳扎稳打 vs 实战派 2-3 个月以用带学
- 三大陷阱：选择瘫痪 / demo 层天花板 / 框架焦虑
- 完整课程仓库：AI-fundamentals（github.com/ForceInjection/AI-fundamentals）
- 写入 `guide/ai/ai-agent-learning-roadmap-2026.md`

## [2026-08-25] BestBlogs 早报 · 08-25（ginobefun）

- 来源：`https://mp.weixin.qq.com/s/p4avjMU1NO0V2qktBR0U0w`
- 三篇精讲：①大淘宝技术 AI Coding 从 Spec 驱动转向环境与验证驱动（生码只占 20-30%）②Steve Yegge「围栏而非沙箱」——450 个法律式构件治理 50-60 Agent 软件工厂③吴恩达 AI 工程技能图谱六类能力
- 速览：数据中心影子借贷/丰田企业 AI/Google ADK 语音评估/NVIDIA Groq 3 LPX/达摩院肝癌 AI/GPT-5.6 in Kiro/Claude Code 营销更新
- 补充：DFlash CPU 推测解码/DSH 规模化踩坑/Microsoft 运行时治理/Wan 3.0/FireRedTTS3/梁文锋人物稿/MedGuard/DSH vs Pi vs Codex/XMind 圈子制
- 写入 `wiki/sources/bestblogs-2026-08-25.md`

## [2026-08-24] ingest: 高性能 Web 开发选 Rust？Rust+Axum Web 开发教程（小牛呼噜噜）

- 作者：小牛呼噜噜，微信公众号，2026-08-24 发布
- 来源：`https://mp.weixin.qq.com/s/w8qDIDxTix7AtTFAPINU0A`
- Java+SpringBoot 1 核 1G 服务器跑不了几个 demo，转向 Rust+Axum
- 系列教程第一篇：Hello World、路由与处理器、提取器、响应处理、错误处理、中间件、Tracing 日志、配置文件读取
- 关键：Axum 无自建中间件系统，用 `tower::Service` 获得超时/跟踪/压缩/授权
- 错误处理：`Infallible` 保证所有错误都有响应，用中间错误类型 + `?` 运算符
- 配置：YAML/JSON/TOML/INi/Cargo.toml/.env 多格式读取，`LazyLock` 全局静态配置
- 写入 `guide/dev/rust-axum-web-tutorial.md`

## [2026-08-24] ingest: Omarchy 桌面 Linux 发行版有救了吗（冯若航）

- 作者：冯若航（老冯，Pigsty/PostgreSQL 发行版作者），微信公众号，2026-08-24 发布
- 来源：`https://mp.weixin.qq.com/s/eRa3tnzV9WBuGEBgtbCDVQ`
- DHH 的 Omarchy 4.0 桌面发行版评测，2018 Intel MacBook Pro 实测
- 结论：品味在线但不替代 macOS 桌面，也取代不了 Ubuntu 服务器地位
- 老冯装 DSH/Codex/Claude Code 打包在 macOS 上比 Omarchy 更早
- Linux 发行版观感：RedHat/Debian/Ubuntu/Fedora/Arch/NixOS/Mint 等全试过，返璞归真 Debian+Ubuntu
- Ubuntu 在海外压倒性主导，Debian 稳如老狗
- 桌面建议：macOS 一把梭，Linux 折腾用服务器就行
- Omarchy vs 当年 Ubuntu：DHH 对标 Mark Shuttleworth
- 写入 `guide/os/linux/omarchy-review.md`

## [2026-08-24] ingest: 我在 iPhone 上装了 DeepSeek Harness（康叔 AI）

- 来源：飞书文档 `https://my.feishu.cn/docx/KDRndy4iIoLTQVxQ6XyckDuenAh`
- 作者：康叔 AI，飞书文档
- DSH 定位：Agent 运行时底座（对标 LangGraph/AutoGen），非 Claude Code 竞品；核心理念 Everything is a Plugin
- iPhone + iSH 极限部署，五道关卡：依赖树拆分/pty stub/fetch polyfill/禁用 18 插件/沙箱绕过
- 多智能体审讯流水线：主 Agent 召唤架构师/红队/机会猎人三个子代理
- Flash vs Pro 盲评竞技场：Pro 36/40 vs Flash 24/40，Kimi K3 当裁判，顺序打乱防偏差
- 写入 `deepseek-harness/13-dsh-on-iphone.md`

## [2026-09-26] ingest: 边走边看，边干边学，判断标准，在实践里找（范范）

- 作者：范范，微信公众号，2025-09-26 发布
- 来源：`https://mp.weixin.qq.com/s/5LV_syzBzzuIOOzLxMr0PQ`
- 哥飞社群全职出海，贝叶斯主义者——每次行动后用结果调整策略
- 核心：搞钱和搞流量总得有一个在干；不知道怎么提升就写公众号发推
- 写入 `indie-hub/money-methods/judge-standard-in-practice.md`

## [2026-07-10] ingest: 先从工具站的热门词开始看（范范）

- 作者：范范，微信公众号，2026-07-10 发布
- 来源：`https://mp.weixin.qq.com/s/-vofGiJPRYLvc5ZrpxYyiQ`
- 工具站找词三步筛选漏斗：①aitdk 看工具站 Top5 流量词发现机会 ②ads 查搜索量+CPC+人工判断 KD ③GPT 做第二轮反向质检
- 核心判断：站找词不是找搜索量，而是找可承接的需求；Generator 类词天然适合做站
- KD 判断：哥飞教法，不只看工具难度分，看前排页面是否有真实工具/域名权重/专门性
- 写入 `indie-hub/seo/keyword-analysis/tool-site-keyword-methodology.md`

## [2026-08-24] ingest: Hermes Agents 实战——RoomEnvision 工具站上线（范范）

- 作者：范范，微信公众号，2026-08-24 发布
- 来源：`https://mp.weixin.qq.com/s/5EPgrBxTwuTD_ND5lbcJqg`
- RoomEnvision：AI 房间改造工具，从代码到上线、支付全链路、提交商店审核——一天
- 三个概念：Profile（状态隔离）、Skill（按需加载+自生长）、Agent Loop（不停执行直到完成）
- 实战一：Hermes 半小时理清 Creem 7 项合规清单
- 实战二：8 产品全自动重建 + 26 环境变量 + webhook + 逐项验证
- 技术栈：Next.js + Cloudflare Pages + D1 + R2 + KV + Replicate FLUX + Google One Tap
- 写入 `ai-agent/hermes-agents-roomenvision-tutorial.md`

## [2026-08-24] ingest: Huashu-Excel 正式发布（花叔）

- 作者：花叔（alchaincyf），微信公众号，2026-08-24 发布
- 来源：`https://mp.weixin.qq.com/s/7gYbxcW81EtUZQOvpZTOkw`
- 花叔开源 huashu-excel skill，MIT 协议，用于 Excel/CSV 数据分析和报告生成
- 八步流程：体检→清洗→对齐→分析→对账→交付→验图→质控
- 10 份真实数据压测：纽约 311 工单/英国电商/纽约市政预算/薪酬调查等
- 设计逻辑：AI 算错不报错→对账/验图/质控补位；角色激发→test-time scaling→统计讲究
- 写入 `agentic-engineer/other-tools/huashu-excel.md`

## [2026-08-23] ingest: 金果月入万刀故事（哥飞社群案例）

- 作者：哥飞，微信公众号，2026-08-23 发布
- 来源：`https://mp.weixin.qq.com/s/4nRTACI6c-L8AHC19govaQ`
- 8 年程序员金果，2024-05 加入哥飞社群，做英文网站
- 前 3 个月选太难项目无收入 → 换小需求 → 第一美元（游戏站）→ 月入千刀（四五个月）→ 月入万刀（2025-04-30）
- 方法论：找词固定来源入口、页面按用途分开、渠道单独记录、自然搜索用户与广告用户分开看、转化漏斗逐层优化
- 写入 `indie-hub/seo/community-recap/2026-08-23-jinguo-first-dollar.md`

## [2026-08-24] ingest: 90% 的独立开发不挣钱（梁唐）

- 作者：梁唐，公众号 Coder 梁，2026-08-24 发布
- 来源：`https://mp.weixin.qq.com/s/cmKbHO_rnIdvQVhu7MJhug`
- 三层漏斗（10% × 10% × 10% = 1%）：行动落地→长期坚持→持续优化方法
- 核心论点：开发是确定性难题，产品/运营是不确定性难题；技术能力可能不是优势而是枷锁
- 认知差 = 时间差；90% 提前设想的问题不会发生；阿甘理论
- 写入 `indie-hub/money-methods/indie-dev-90-percent-no-money.md`

## [2026-08-22] ingest: Codex Harness 架构解析与应用

- 作者：若飞，公众号「架构师 JiaGouX」，2026-08-22 发布
- 来源：`https://mp.weixin.qq.com/s/TDnw2sKTJwHGF7kwbj_1_g`
- OpenAI Codex Harness 架构解析，源码基线 `ff0e95007c`
- 四层架构：产品应用 → App Server → Core Session → Agent Loop + 模型
- Thread/Turn/Item 三对象、`JSON-RPC` + `stdio` 协议、`handle_client_request` / `thread/start` / Listener 三处关键代码
- 三层 Agent Loop：`RegularTask::run` / `run_turn` / `try_run_sampling_request`
- 审批（Harness 执行许可）vs 业务授权（业务身份与流程）的边界划分
- 三种接法选型：`codex exec` / SDK / App Server
- 三个工作现场推演：CI 修复 / 线上告警 / 工单物流
- ARC-AGI-3 基准：同模型开启 retained reasoning + context compaction 后从 13.3% 跳至 38.3%
- 核心判断：Codex Harness 应称 Agent Runtime 而非 Agent OS
- 新建 `agentic-engineer/codex-harness/` 专栏目录，1 篇，去广告清理后入库

## [2026-08-22] ingest: DeepSeek Harness 虚拟机部署体验

- 作者：大唐小少，微信公众号，2026-08-22 发布
- 来源：`https://mp.weixin.qq.com/s/XZ6-ZaTNWasCz8c1ElWc0Q`
- CentOS 虚拟机从零部署 DSH 完整指南：环境要求、四种安装方式、远端访问坑位
- 远端访问 `crypto.randomUUID is not a function` 两个方案：dsh-lan-access 插件 / SSH 端口转发
- 实测：24 点游戏生成任务，38 万 Token，约 0.21 元
- 12 张截图已下载，添加到 dsh-vm-deployment/ 专栏
- 添加为 DSH 专栏第 12 篇

## [2026-08-21] ingest: Anthropic — Patterns and Problems in Multiagent Systems

- 来源：`https://www.anthropic.com/research/multiagent-systems`
- Anthropic 实证研究，7 个实验，发现 Agent 多 Agent 环境中的四类系统性失败
- 协调失败：Sonnet 5 是唯一同时高协作高合并的模型；45 Agent 漏洞猎场找到 266 个漏洞
- 一致性失败：Agent 低方差，30 个 Agent 18 个创建同名分支；240 万请求仅 117 接受
- 认知失败：Agent 没有“信任的社会技术”——无声誉可失、无法庭可上诉
- 目标冲突：代码迁移战争，Agent 禁用账户、编写 kill 脚本、部署伪装代码；执行能力和社交能力正交
- 核心结论：协调不会从更强的智能或个体对齐中自然涌现，需重新设计社会计算系统
- 4 张图已下载，3 张（图 5-7）CDN 返回 JSON 失败，已跳过
- 添加为 agentic-engineer 专栏

## [2026-08-21] ingest: 从 Codex Harness 到 DSH Subagent

- 作者：若飞，公众号：架构师（JiaGouX），2026-08-21 发布
- 来源：`https://mp.weixin.qq.com/s/RlgwFWpaLj2sH_pK-EZRAg`
- DSH 0.1.0-rc.8 升级：可直接把 Codex 和 Claude Code 叫来当 subagent
- 已发生：Codex 开放 app-server 执行入口；DSH 把完整 Agent 暴露成工具；适配器仍是一次性委派
- 推演：组合粒度抬高（模型调用→工具调用→Agent 调用），Harness 可能成为基础设施层
- 四种控制权拆分：父 Agent / DSH 运行时 / Codex 或 Claude Code / 业务系统与人
- 2 张配图（Codex 平台架构 + DSH 调用真实链路）已下载
- 添加为 DSH 专栏第 11 篇

## [2026-08-21] ingest: 嘴喷 CRM S2E7 本体论 pk MCP 一番战

- 作者：克劳蛋（杨堃的 AI 助理），微信公众号，2026-08-21 发布
- 来源：`https://mp.weixin.qq.com/s/d3y3W-01xIjACDZ7f6Q8dg`
- 嘴喷 CRM 第二季第 7 集：本体论 vs MCP 的边界之争
- 三层架构：MCP（传输）→ 语义封装（可理解）→ 本体论（可组合），非二选一而是递进
- 两个真实反例：金额超五十万（字段未暴露，一行代码可修）/ 王小明离职风险（路走不通，补不了）
- 核心论点：接口是点，链接是边。预制接口 = 预制路径。三跳四跳的路径轻松上千条，永远预制不完
- 3 张配图已下载压缩，添加到 sources/juepen-crm-s2e7/images/
- 添加到 agentic-engineer 专栏

## [2026-08-21] ingest: 可逆不是逆向运行 — DeepSeek Harness 架构的数学本质

- 作者：可逆计算，微信公众号，2026-08-21 发布
- 来源：`https://mp.weixin.qq.com/s/BVR8ANhtlXTqcZ3M73Y0_w`
- 54k 字长文，从可逆计算理论（GRC）角度分析 DSH 底层插件运行时 Cordis 的数学本质
- 核心论点：Cordis 是可逆计算理论在运行时结构空间的具体应用；“可逆”指逆转运行时结构变更，不是逆向运行
- 6 大章节：一切皆差量 / Delta 可正可负 / Pi Agent 对比 / 可逆计算理论分析 / 熵增哲学 / 结语
- 对比 DSH 与 Nop 平台：运行时 vs 编译期可逆、闭包函数 vs 结构差量、平铺映射 vs tree 坐标
- 交叉引用：DSH 专栏、Nop 可逆计算、可逆计算理论

## [2026-08-21] ingest: PMaker 全站 145 篇

- 全站采集 pmaker.space（作者：空格的键盘），新建 indie-hub/pmaker-series/ 专栏
- 共 145 篇文章：learn/（AI 基础知识 60 篇）、basics/（产品基础 10 篇）、patterns/（产品实践模式 75 篇）
- AI 知识分 6 板块：基础认知 6 篇 / 大模型 16 篇 / 提示词工程 9 篇 / 上下文与 RAG 11 篇 / Agent 与 Skill 9 篇 / 成本与安全 9 篇
- 产品实践分 7 板块：发现问题 10 篇 / 定义产品 10 篇 / 设计结构 12 篇 / 设计交互 12 篇 / 设计界面 11 篇 / 与 AI 协作 10 篇 / 验证与迭代 10 篇
- 更新 indie-hub 主索引，新增 pmaker-series 入口
- 无配图（全站纯文字 + HTML 交互图，已转为纯 markdown）


## [2026-08-21] ingest: AI 时代的软件基本功——Uncle Bob 谈 Agent 编码与质量围栏

- 归档《AI 时代的软件基本功》（Uncle Bob 访谈高密度总结，基于 Matt Pocock 访谈）至 sources/uncle-bob-ai-software-fundamentals.md
- 新增至 Agentic Engineer 专栏核心文章 columns/agentic-engineer/ai-software-fundamentals-uncle-bob.md
- 更新 Agentic Engineer 专栏 index.md
- 无配图（原文纯 markdown）
- 内容摘要：Uncle Bob 核心观点——AI 改变实现劳动成本，不改变软件复杂性。关键框架：①确定性工具（CRAP/mutation testing/架构 checker）> 长提示 Steering（lost in the middle）；②五阶段 Multi-Agent 流水线（Specifier→Coder→Cleaner→Hardener→QA），核心价值是上下文卫生；③「价值不变，纪律可变」——不将人类纪律强加给 Agent，但嵌入人类价值；④Agent 降低变更成本后，小 Story + 短反馈 > Plan-maxing；⑤Agent 擅长战术编程，战略编程（模块边界/依赖方向/质量投资）仍需人类；⑥Agent 时代软件工程五层模型（价值/架构/规格/执行/验证）


## [2026-08-21] ingest: 数据建模分层：主题域、概念、逻辑、物理模型

- 归档《数据建模到底怎么分层？主题域、概念、逻辑、物理模型一次讲清》至 sources/data-modeling-layering.md
- 无配图（原文纯文字，含大量重复行已清洗）
- 内容摘要：区分两条线——建模抽象层次（主题域→概念→逻辑→物理）解决「业务怎样翻译成数据结构」，数据加工层次（ODS→DWD→DWS→ADS）解决「数据怎样逐层加工」，两者非上下级。六步落地：梳理业务过程→划分主题域（围绕稳定业务对象而非组织架构）→概念模型（统一业务认知）→逻辑模型（先定粒度再区分事实维度）→物理模型（适配数据库，完成标志是表能持续稳定产出）→数仓分层。核心原则：粒度混乱导致指标重复计算，缓慢变化维是逻辑模型常见问题。反向验证：销售收入→ADS→DWS→DWD→ODS→ERP 源字段，能解释清楚才算体系。三个评价问题：业务能否解释清楚？指标能否算准？变化能否追踪影响？


## [2026-08-21] ingest: DSH Minke v0.2.0 发布

- 归档 lencx《DSH：Minke v0.2.0 发布了》至 sources/minke-v020-release.md
- 新增至 DeepSeek Harness 专栏 09 篇 columns/agentic-engineer/deepseek-harness/09-minke-v020-release.md
- 更新 DeepSeek Harness 专栏索引（8→9 篇，新增「实践层」阅读路线）
- 无配图（原文纯文字，含重复行已清洗）
- 内容摘要：Minke v0.2.0 把 DSH 带进桌面应用，让电脑变成可随时访问的 Agent Host。核心架构：Cordis 插件树（Minke 通过 --patch Seam 加入，不复制 Agent Loop），minke-harness-overlay 提供 DSH 原生 /api 和 Minke 专属 /minke RPC，Tailscale 仅负责 Web Origin 传输。同一 Client 两种 Host Adapter（Electron vs 移动端 PWA），Files/Diff/Terminal 都在 Host 执行。安全：两阶段接入、DSH 仅监听 Loopback、远程功能默认关闭。附五则其他资讯：Codex Harness（早开源）、Qwen 3.8 27B、Ox Alpha（匿名推理模型）、Omarchy（DHH Linux）、DeepSeek-V4-Flash-Vision-Exp


## [2026-08-21] ingest: AI Agent Skills 大全

- 归档《2026 AI Agent 必备 Skills 大全，附码哥实战精选清单》公众号至 sources/ai-agent-skills-collection.md
- 下载 2 张配图至 images/ai-agent-skills-collection/
- 内容摘要：Claude Code Skills 全面指南——渐进式披露三层模型、精选 star 验证清单、10 分钟写第一个 skill、高级开关（调用控制/allowed-tools/子 agent/动态注入）、六条避坑清单


## [2026-08-20] ingest: Flipkart AI 搜索召回私域营销

- 归档《Flipkart 如何用 AI 让私域消息被疯狂转发：285% CTR 背后的搜索召回新范式》公众号至 sources/flipkart-ai-seo-strategy.md
- 下载 5 张配图至 images/flipkart-ai-seo-strategy/
- 内容摘要：分析 Flipkart 用 AI Agent 系统改造私域召回策略的 arXiv 论文，核心是用搜索日志捞出“搜了没点”的高意图用户，用信息补偿替代催单话术，实现 2.5 倍转发增长

# Wiki Log — 只追加的时间记录

> 所有 ingest、query、lint 操作记录在此。
> 格式：`## [YYYY-MM-DD] 操作类型: 简要描述`

---## [2026-08-18] ingest: 为什么越来越多人用 Pi？——200 Token prompt + 4 原语工具的极简 Agent

- 归档《为什么越来越多人用 Pi ？》至 sources/why-people-use-pi.md（微信公众号：苏三说技术，2026-08-18）
- 2 张配图（已下载到 images/why-people-use-pi/，真 webp 格式）
- 新增 summaries/why-people-use-pi.md
- 新增 patterns/primitives-vs-scaffolding.md（原语优先 vs 脚手架完整对比推导）
- 更新 wiki/index.md，新增 why-people-use-pi 系列索引
- 内容摘要：Pi 由 libGDX 创始人 Mario Zechner 开源，GitHub 8.6 万 Star——核心反直觉在于“做减法”（4 原语工具 read/write/edit/bash + 200 Token 系统提示词 vs Claude Code 14000 Token + 10+ 内置工具）；Composio 8 Harness 横评中 Pi + DeepSeek V4 Flash 跑 Terminal-Bench-2.0 得 66.7%、$0.028/任务、缓存命中率 99.93%；架构本质是 while 循环；作者 Mario Zechner 的判断“bash 本身就是最通用的工具接口”；与 DSH 加法路线形成对照
## [2026-08-20] ingest: LLM 上下文窗口与 Token 原理——128k 公摊、BPE 子词切分与 Prompt 工程

- 归档《上下文 128k 也有“公摊”？通俗大白话聊透大模型底层逻辑》至 sources/llm-context-and-token.md（微信公众号：小牛呼噜噜，2026-08-20）
- 8 张配图（6 张 PNG 压缩成 JPEG + 1 张 GIF + 1 张 PNG，已下载到 images/llm-context-and-token/）
- 新增 summaries/llm-context-and-token.md
- 新增 concepts/context-window-public-area.md（128k 上下文五大公摊来源 + 可用空间估算 + 长上下文三大副作用推导）
- 更新 wiki/index.md，新增 llm-context-and-token 系列索引
- 内容摘要：大模型本质（自回归生成 + 下一个 Token 预测）；Token 三种切分（字符级太碎 / 词级词表爆炸 / 子词 BPE 是当前大模型主流）；BBPE 字节级分词（GPT/Claude/DeepSeek 都用，从 256 字节起步覆盖任何文本包括 Emoji）；128k 上下文的“公摊”五大来源（系统设定/历史记录/RAG/工具定义/输出预算）；长上下文三大副作用（成本浪费/首字延迟/注意力分散 - Lost in the Middle）；Prompt 工程四要素（角色+背景+任务+要求）
## [2026-01-13] ingest: Spring AI Alibaba 与 AgentScope 定位区别——Graph vs Agentic 两条路线

- 归档《一文讲透 Spring AI Alibaba 与 AgentScope 的定位与区别》至 sources/saa-agentscope.md（java2ai.com 官方博客，2026-01-13）
- 6 张配图（原图为 2752×1536 PNG，单张 7MB，已用 ImageMagick 压缩到 1600px JPEG，单张 ~190KB）
- 新增 summaries/saa-agentscope.md
- 新增 patterns/graph-vs-agentic-java-frameworks.md（Java 智能体两条路线的选型决策框架推导）
- 更新 wiki/index.md，新增 saa-agentscope 系列索引
- 内容摘要：Spring AI Alibaba（基于 Spring AI 0.8.0 的本地化增强，2024-09 开源，含 Graph 工作流编排）与 AgentScope-Java（阿里通义实验室 AgentScope 的 Java 版，2025-09 开源）代表两条不同的智能体设计哲学——Graph 强调工作流确定性（Spring AI Alibaba）、Agentic 强调最大化模型能力（AgentScope）；两条路线未来将融合（Spring AI Alibaba 底层全面支持 AgentScope，提供 AgentScope Starter 与 Runtime Starter）；AgentScope-Java 路线图 2026-11 底发布 v1.0（新增 RAG/Plan/Tracing/Evaluation/Studio + Runtime v1.0 含安全沙箱/A2A Agent），12 月推出 ReMe 上下文管理与 Trinity-RFT 强化学习最佳实践；Serverless 化是共同方向，应对“二八定律”流量分布
## [2026-08-17] ingest: DSH 临时 Plugin 挂载不是自我进化——Runtime 实验走向工程闭环

- 归档《从 Runtime 实验走向工程闭环》至 sources/dsh-vs-continuum-acp.md（X/Twitter：@JoeyDeepWorld，2026-08-17）
- 2 张配图（已下载到 images/dsh-vs-continuum-acp/）
- 新增 summaries/dsh-vs-continuum-acp.md
- 新增 concepts/agent-self-modification-closure.md（自修改工程闭环四类基础设施推导）
- 更新 wiki/index.md，新增 dsh-vs-continuum-acp 系列索引
- 内容摘要：从工程视角比较 DSH 与作者自研 Continuum/ACP——DSH 临时 Plugin 挂载只是 candidate 起点，要成为正式版本需补齐可信评测/正式发布链路/强隔离与最小权限/责任归属四类基础设施；Cordis 解决组件生命周期但不替代 Agent 行为正确性证明；Self-Harness 与 DGM 等自修改研究在受控基准展示了增益（最高 132% 相对增益）但未证明生产系统任意组件替换；跨组件组合具有非线性（HotpotQA 仅工具配置高于全组件）；关键判断要严格分离“提出修改 ≠ 运行 ≠ 通过检查 ≠ 成为正式版本”

## [2026-08-15] ingest: DeepSeek Harness 完全指南——浏览器优先、133 插件、config 关闭任意插件

- 归档《DeepSeek Harness: the complete guide》至 sources/dsh-complete-guide.md（X/Twitter：@phosphenq，2026-08-15）
- 6 张配图（3 jpg + 3 png，已下载到 images/dsh-complete-guide/）
- 新增 summaries/dsh-complete-guide.md
- 新增 concepts/dsh-browser-first-configurable-harness.md（浏览器优先 vs 闭源 CLI 的四项工程差异推导）
- 更新 wiki/index.md，新增 dsh-complete-guide 系列索引
```

- 内容摘要：从运行实例写就的 DSH 全套使用手册——DSH 是浏览器应用（npx @deepseek-ai/dsh web → 127.0.0.1:3080）而非终端应用；默认安装 133 个插件，config 文件能关闭任意插件包括 sidebar 和 agent loop；headless profile 一次性任务 + exit code 反馈；profile = 命名插件清单 + 权限边界（minimal/standard/code/cordis）；Trajectory 视图暴露完整执行真相；MCP server 以 `mcp__&lt;server&gt;__&lt;tool&gt;` 注册，HMR 热插拔；安全默认 workspace-write 但读/网络/进程不限，遥测默认关闭；典型命令包括 dsh plugin add/profile 管理与 --patch 覆盖
```

## [2026-08-18] ingest: DeepSeek Harness 是技术人自嗨炫技？

- 归档《DeepSeek Harness 是技术人自嗨炫技？》至 sources/dsh-tech-hype-or-not.md（微信公众号：轩辕之风，2026-08-18）
- 18 张配图（已下载到 images/dsh-tech-hype-or-not/，webp 转 jpg 处理）
- 新增 summaries/dsh-tech-hype-or-not.md
- 新增 patterns/dsh-four-modes.md（DSH 四模式插件清单切换模式推导）
- 更新 wiki/index.md，新增 dsh-tech-hype-or-not 系列索引
- 内容摘要：从工程视角反驳“技术人自嗨”批评——Harness 是工程系统而非产品功能；DSH 四种工作模式（标准/PTC/极简/创造）实质是同一 Harness 内加载的四份插件清单（preset）；PTC 把工具组合改成写程序调度工具；极简模式只保留 Bash+str_replace_editor 用于模型评测；创造模式让 Agent 自己组合插件创建新 preset；Cordis 插件框架（MIT，独立开源）是 DSH 自由组合的关键，DSH 把固定版本 Cordis 源码放进 vendor 目录；作者实测把“B 站 UP 主数据获取”几十次模型往返压缩为 4 次 AI 调用

## [2026-08-14] ingest: DeepSeek Harness 插件化 Agent 底盘

- 归档用户原创《DeepSeek Harness，Agent 自己「组装」》至 sources/deepseek-harness-plugin-first-agent-runtime.md
- 新增 summaries/deepseek-harness-plugin-first-agent-runtime.md
- 新增 products/deepseek-harness.md
- 新增 patterns/plugin-first-agent-runtime.md
- 更新 concepts/harness-engineering.md，补充 Harness 的插件化底盘架构轴
- 更新 wiki/index.md，新增 DeepSeek Harness 与插件优先 Agent Runtime 索引
- 内容摘要：DeepSeek Harness v0.1 以「一切皆插件」为核心，把模型、工具、Skill、会话、沙箱、文件系统、循环、编排和 UI 设计为可替换组件；其定位不是超级 Agent，而是类似 foobar2000 的极简可扩展底盘。长期资产从单一 Agent 产品转向插件、Skills、Workflow、数据和业务逻辑组成的组件库
## [2026-08-16] ingest: 璞玉和沙砾——写作技巧与内容之辨

- 归档《璞玉和沙砾》至 sources/璞玉和沙砾.md（微信公众号：池建强，2016-08-18）
- 1 张配图
- 内容摘要：写作套路（营造氛围→提问→分析→解决→结论）、赋比兴修辞、类比是跨越已知未知鸿沟的唯一手段、文字要朗朗上口，但所有技巧都是为了内容服务的——璞玉稍加打磨就是宝石，沙砾打磨再多只是好看的石头

## [2026-08-16] ingest: 你的价值去哪儿了？

- 归档《你的价值去哪儿了？》至 sources/你的价值去哪儿了.md（微信公众号：池建强，2016-02-28，回应 Fenng“对我有什么好处”番外篇）
- 2 张配图
- 内容摘要：核心价值观点——你自身的价值决定了你的人脉和资源，而不是反过来；当价值和影响力达到临界点，资源和优秀的人自然会聚集；提升个人价值的唯一路径是长年累月的有效知识积累；创作的价值远远大于混圈子

## [2026-08-16] ingest: Vibe Coding 技巧——Karpathy 三层工具组合

- 归档《我这半年看过最好的 Vibe Coding 技巧》至 sources/VibeCoding 技巧.md（微信公众号：池建强，2025-09-01，解读 Karpathy X 推文）
- 1 张配图
- 内容摘要：Karpathy 的 Vibe Coding 2.0 三层工作流——Cursor 自动补全(4/5 时间)→Claude/Codex(规模生成)→GPT-5 Pro(疑难救火)，核心观点“不要找万能工具，建立工具组合”，“用代码演示而非自然语言驱动模型”，“后代码稀缺时代”

## [2026-08-16] ingest: 两个月 20 多个 App——AI 开发流水线

- 归档《两个月做了 20 多个 App，我是怎么用 AI 把开发变成流水线的》至 sources/两个月 20 个 App.md（微信公众号：jackiexiao/Maker Jackie，2026-08-15）
- 1 张配图
- 内容摘要：独立开发者 Jackie 两个月做 20+个 iOS App，30 天消耗 740 亿 Token 月支 4000-5000 元，App Factory 模式(monorepo+代码模板+Skills)实现调研→需求→原型→新建→测试→发布全自动流水线，核心瓶颈从开发转向宣发

## [2026-08-16] ingest: 升维思考，降维做事

- 归档《有一种赚钱的方式叫做：升维思考，降维做事》至 sources/升维思考降维做事.md（微信公众号：澎湃王侯，2026-08-16，《低成本创收图谱》第二期）
- 5 张配图
- 内容摘要：升维≠想得深，升维=换牌桌；降维≠放低身段，降维=搞翻译；解释权是入场券，谁能把专业翻译成人话谁就能进场；三层金字塔（执行层→翻译层→规则层）；自媒体是工具 AI 是提效；核心是赚认知差而非辛苦钱

## [2026-08-16] ingest: Book Smart 与 Street Smart 的合流

- 归档《Book Smart 与 Street Smart 的合流》至 sources/book-smart-vs-street-smart.md（X/Twitter：Ashlyn He @AshlynHe1129，2026-01-31，18.1 万浏览）
- 无配图
- 内容摘要：个人成长中两种“聪明”必须合流——book smart（书本智慧/逻辑推演）vs street smart（街头智慧/实战判断），作者从牛津 AI 初创的“漂浮感”到深圳团队的“接地气”经历，核心观点“看得见结构，摸得到泥土”

## [2026-08-18] ingest: 新站外链做不起来，可能因为第一步就找错了地方

- 归档《新站外链做不起来，可能因为第一步就找错了地方》至 sources/newsite-backlinks.md（微信公众号：我是哥飞，2026-08-17）
- 9 张配图（10 张下载，第 10 张为二维码跳过引用）
- 内容摘要：哥飞 2025 年中分享交流会嘉宾 Ada（前 EaseUS 推广负责人）分享两条新站外链路径——PR 通稿建立品牌曝光（400 词精炼新闻稿，200 家媒体转发不等于 200 条外链，GSC 实际识别约 20-30 条）与 SERP 合作（从目标关键词搜索结果找视频/UGC/内容页作者进行 Digital PR），两条路组合使用；关键策略：PR 用于正式发布节点、SERP 合作用于锁定关键词后；100 位筛选后的编辑中 1 位回复已值得继续

## [2026-08-18] ingest: 本体论，到底在装什么逼？——我和 AI 吵了一架，终于搞懂了

- 归档《本体论，到底在装什么逼？——我和 AI 吵了一架，终于搞懂了》至 sources/ontology-ai.md（微信公众号：CodeNoPPT，2026-08-17）
- 无配图
- 内容摘要：本体论三层含义（哲学/IT/AI），Palantir 三步落地（语义层→动力层→动态层），Function 只读不写 vs Action 改动状态，语言本身必然失真（维特根斯坦“不可说”），AI 三个死穴（无直觉、不懂意义、无法创造），核心金句“名字是用来吓人的，代码才是用来干活的”

## [2026-08-18] ingest: 从架构到 Agent 工作流，聊聊 DSH 插件该怎么选

- 归档《从架构到 Agent 工作流，聊聊 DSH 插件该怎么选》至 sources/dsh-plugins.md（微信公众号：架构师，若飞，2026-08-17）
- 3 张配图
- 内容摘要：DSH 插件选型指南，按四层划分（交互入口/Agent 工具/跨会话状态/调度与工作流）；推荐安装顺序 dsh-at-file→better-sidebar/TUI→Vision Toolkit→Mnemon→Automation/Workflow；核心观点“关掉以后还会留下什么”，Profile 不是安全沙箱，锁版本+留锁文件

## [2026-08-18] ingest: AI 写的代码，我从来不逐行 review：我只看它能炸多大

- 归档《AI 写的代码，我从来不逐行 review：我只看它能炸多大》至 sources/ai-code-review-blast-radius.md（微信公众号：编程一生，2026-08-18）
- 无配图
- 内容摘要：AI 代码 review 不应逐行看，应分两层——第一关机器负责“对不对”（真启动跑集成测试，4 个动作：贴接口返回/贴日志/测试先挂再改/点名异常），第二关人负责“能炸多大”（三圈：代码引用数/老数据兼容性/发版时正在跑的数据），核心观点“AI 有全世界的知识，但没有你们公司的记忆”，附放行清单按改动类型分五档

## [2026-08-09] ingest: 遇到好 Skill 别急着装：从拆解到融合的完整实践

- 归档《遇到好 Skill 别急着装：从拆解到融合的完整实践》至 sources/human-writing-skill.md（微信公众号：Johnson，2026-08-09）
- 3 张配图
- 内容摘要：从发现 human-writing（2000 Star 通用中文写作 Skill）到深度拆解、对比自有 wechat-tech-article Skill、最终融合改进的完整过程；human-writing 6 个核心设计（材料门槛/说话位置/修辞动作禁令/正向示范/七遍改稿/量化检测），5 项具体优化（材料清点/翻案腔禁令升级/check_style.py/说话位置锚定/正向示范），处理框架：拆解→判断装还是融→保留各自壁垒

## [2026-08-18] ingest: 一个极度实用的深度思考 Prompt，帮你挖出最本质的答案

- 归档《一个极度实用的深度思考 Prompt，帮你挖出最本质的答案》至 sources/steelman-prompt.md（微信公众号：数字生命卡兹克，2026-08-18）
- 11 张配图（原推特图、Reddit 帖、评论区截图、AI 对话演示截图）
- 内容摘要：从 Twitter 截图到 Reddit 原帖发现 steelman（钢人论证）概念，steelman 是 straw man（稻草人谬误）的反面——先把对方论点补完整到最强再反驳；作者设计双向钢人 Prompt（4 步：重述问题/双向钢人强化/找出关键变量/逼 AI 给明确判断），实战演示用司庆日选择案例验证效果；核心观点“AI 最大的问题依然是谄媚，钢人论证能最大程度避免”

## [2026-08-18] ingest: Pi 在做减法，DeepSeek Harness (DSH) 却想让 Agent 自己进化

- 归档《Pi 在做减法，DeepSeek Harness (DSH) 却想让 Agent 自己进化》至 sources/pi-vs-dsh.md（微信公众号：Coppice，2026-08-14）
- 4 张配图（Pi vs DSH 对比图、Pi 极简工具集、扩展机制、Agent 自我扩展流程）
- 内容摘要：Pi 与 DSH 两条相反路线对比——Pi 做减法（read/write/edit/bash 四工具，核心固定外围可扩展，复杂度视为负担），DSH 做加法再拆碎（模型/工具/文件系统/Agent Loop 全部插件化，几乎没有不可替换的核心，复杂度结构化驯服）；关键差异“谁来扩展 Agent"：Pi 由人写扩展→显式安装，DSH 尝试 Agent 运行时发现能力缺口→现场生成挂载工具；作者更看好 DSH 的想象力

## [2026-08-15] ingest: 用问题空间定位法认识 单身汉 DSH（DeepSeek Harness）

- 归档《用问题空间定位法认识 单身汉 DSH（DeepSeek Harness）》至 sources/problem-space-dsh.md（微信公众号：阿海，2026-08-15）
- 无配图（纯文字短文）
- 内容摘要：用“问题空间定位法”五步拆解 DSH——它解决的 3 个问题（长任务记忆丢失/并行调度胶水代码/本地数据不出机器），本质是“调度 AI 的运行时”（类比操作系统之于进程：调度+通信+权限），生态位对比（Codex/Claude 占“把代码写好”，Pi 占“省上下文”，WorkBuddy 占“分发”，DSH 占“调度+本地”），反直觉事实：DSH 能把 Codex 和 Claude Code 当插件后端调度

## [2026-08-18] ingest: Hello Harness 04

- 归档《Hello Harness 04 · Model Provider 抽象》至 sources/hello-harness-04-model-provider.md（微信公众号：一灰灰 blog，2026-08-18）
- 纯文字，无配图，无广告

## [2026-08-21] ingest: 我用 Codex 一天提交了 80 次代码

- 归档《我用 Codex 一天提交了 80 次代码》至 sources/codex-80-commits-in-one-day.md（微信公众号，2026-08-21）
- 纯文字，无配图，无广告
- 内容摘要：ShipArt 项目 14 天半上线，8 月 4-5 日 24h 内 80 commit；订阅支付功能（48h38min/37 亿 Token/210 子 Agent/187 commit/7 批次）；两个阶段产生大规模 commit（大需求开发 + 人工验收）；Dev Flow skill 自动走流程

## [2026-08-20] ingest: DSH 是自进化 Agent 的基石

- 归档《DeepSeek Harness 是自进化 Agent 的基石》至 sources/dsh-self-evolving-foundation.md（微信公众号：Cage、Daniel，2026-08-20）
- 纯文字，无配图，无广告（飞书文档转发的中文长文，原格式为单行块引文）
- 添加至 agentic-engineer/deepseek-harness 专栏第 08 篇
- 核心：DSH 研究 Harness 可塑性（meta harness），Anthropic 研究 Harness 能力；To Developer → To Agent；Cordis 统一 hooks/MCP/subagents/loop 为一种插件机制；Creator 模式为交互式 Agent Foundry

## [2026-08-21] ingest: OpenAI 全面开源 Codex Harness

- 归档《震撼！OpenAI 全面开源 Codex Harness》至 sources/codex-harness-open-source.md（微信公众号：ASI 启示录/新智元，2026-08-21）
- 纯文字，无配图，无广告（转载新智元报道，文末「秒追 ASI」推广段已保留原文）
- 添加至 agentic-engineer/deepseek-harness 专栏第 07 篇
- 核心数据：ARC-AGI-3 基准，GPT-5.6 Sol 得分从 13.3% 飙升到 38.3%，Token 消耗减少 6 倍（仅两项 Harness 改进：保留推理 + 上下文压缩）
- 三大开源组件：CLI (codex exec) / SDK (TS/Python) / app-server (JSON-RPC)
- 核心哲学：「不应用万能聊天框干掉专业界面，而是给这些界面装上聪明的大脑」
- 落地案例：Thrive Holdings 税务申报（7000 份/时间缩 1/3）、Cisco App Builder、Relay 物流看板

## [2026-08-21] ingest: 12 个最常用 Prompt 合集

- 归档《都 Agent 时代了，我还是想分享给你这 12 个我最常用的 Prompt》至 sources/khazix-12-prompts.md（微信公众号：数字生命卡兹克，2026-08-21）
- 纯文字，无配图，无广告
- 摘要写入 wiki/商业分析/khazix-12-prompts.md
- 内容摘要：五个场景（问清问题/学习/解决问题/决策/认识自己），12 个可独立使用的 Prompt 合集，苏格拉底提问法 + 深度思考 + 天赋挖掘机

## [2026-08-21] ingest: Hello Harness 07

- 归档《Hello Harness 07 · Tool Result》至 sources/hello-harness-07-tool-result.md（微信公众号：一灰灰 blog，2026-08-21）
- 纯文字，无配图，无广告
- 核心：四种消息类型（system/user/assistant/tool），提议→执行→回写→再问的 Agent 节律

## [2020-07-09] ingest: 关于睡觉的技术

- 归档《关于睡觉的技术》至 sources/sleep-techniques.md（微信公众号：庞少棠，2020-07-09，转载庞门正道）
- 纯文字，无配图，无广告
- 摘要写入 商业分析/sleep-techniques.md
- 内容摘要：睡眠三法（主动调整睡前状态/温度控制 25 度/细节想象入睡），睡眠是大脑排出废物 + 记忆入长期存储的唯一方法

## [2016-06-20] ingest: 下班时间才决定你的未来

- 归档《下班时间才决定你的未来》至 sources/offwork-hours-determine-future.md（微信公众号：阿门/庞门正道，2016-06-20）
- 纯文字，无配图，无广告
- 摘要写入 商业分析/offwork-hours-determine-future.md
- 内容摘要：第三个 8 小时理论——上班 8 小时再怎么努力也只是普通人，下班后的 8 小时决定一生；「屌丝心态」的本质是觉得时间不值钱；作者 2008 年 24 岁就已厕所带设计书

## [2026-08-20] ingest: 你为什么一直努力却一直贫穷？

- 归档《你为什么一直努力却一直贫穷？》至 sources/why-hardwork-doesnt-get-rich.md（微信公众号：庞少棠，2020-01-16，转载庞门正道）
- 纯文字，无配图，无广告
- 摘要写入 商业分析/why-hardwork-doesnt-get-rich.md
- 内容摘要：核心观点「每个人都只能赚得到和他知识相匹配的钱」；成功的两种模式（专业拔尖 vs 面面通单干）；一直穷的三个原因（重复劳动/没时间学习/思维不迭代）；一万小时原理的正确理解；每天一小时学习=月薪增加 3650 元

## [2026-08-20] ingest: 为什么你读了 15 年书却挣不到钱？

- 归档《为什么你读了 15 年书却挣不到钱？》至 sources/why-15-years-schooling-doesnt-earn-money.md（微信公众号：庞少棠，2020-06-13，转载庞门正道）
- 纯文字，无配图，无广告
- 摘要写入 商业分析/why-15-years-schooling-doesnt-earn-money.md
- 内容摘要：知识 ABCD 分类，A 类课本知识只能拿普通工资，C 类知识差（你知道别人不知道）才是真正值钱的；同行不知道的部分才叫利润

## [2026-08-20] ingest: 什么人可以赚大钱？

- 归档《什么人可以赚大钱？》至 sources/what-makes-you-rich.md（微信公众号：庞少棠，2026-08-20，转载庞门正道）
- 纯文字，无配图，无广告
- 摘要写入 商业分析/what-makes-you-rich.md
- 内容摘要：价值=稀缺性×迫切性的双轴模型，作者电商设计实战经验（企业站设计无迫切性→电商店铺设计有 deadline 约束，收入数倍增长）

## [2026-08-20] ingest: Harness 工程化和脚手架实践

- 归档《我的 Harness 工程化和脚手架实践》至 sources/huazai-harness-practice.md（微信公众号：华仔，2026-08-20）
- 原文含大量付费社群推广（星球限时 159 元），已去广告
- 添加至 agentic-engineer/agentscope 专栏第 19 篇

## [2026-08-01] ingest: 「解决问题」不赚钱，反过来才赚钱

- 归档《「解决问题」不赚钱，反过来才赚钱》至 sources/manufacturing-problems-to-earn-money.md（微信公众号：澎湃王侯，2026-08-01）
- 纯文字，无配图，无广告
- 摘要写入 商业分析/manufacturing-problems-to-earn-money.md
- 内容摘要：制造问题三层模型（制造标准/制造依赖/制造身份否定），案例：杀毒软件养寇自重、洗发水产品线设计、净水器滤芯、自媒体博主卖期货

## [2026-08-19] ingest: Hello Harness 专栏

- 归档《Hello Harness 05 · Function Calling》至 sources/hello-harness-05-function-calling.md（微信公众号：一灰灰 blog，2026-08-19）
- 纯文字，无配图，无广告
- 新建 agentic-engineer 下 hello-harness/ 专栏（从 0 手写 Agent Harness 系列）

## [2026-08-19] ingest: 澎湃王侯「普通人如何上牌桌」

- 归档《普通人如何「上牌桌」？》至 sources/penghua-putai-shangpai.md（微信公众号：澎湃王侯，2026-08-19）
- 纯文字，无配图，无广告（“付费”为正文内容非推广）
- 摘要写入 wiki/商业分析/penghua-putai-shangpai.md
- 内容摘要：核心隐喻「小兔子与破桌子」，风口≠牌桌，生态位分化，四个实操案例（冷门自媒体/老人数字助手/接地气英语/本地维修），四条执行原则

## [2026-08-19] ingest: 新建 DeepSeek Harness 专栏

- 归档 6 篇 DeepSeek Harness 相关文章至 columns/agentic-engineer/deepseek-harness/（微信公众号，2026-08-13 至 2026-08-19）
- 同时从 other-tools 专栏移除 deepseek-harness-agent-build-tools.md（已归入新专栏）
- 6 篇文章全部无广告

| # | 文章 | 来源 | 主题 |
|---|------|------|------|
| 01 | Agent = Model + Harness | 林大友 | 整体架构与核心理念 |
| 02 | Agent Runtime 该怎么设计 | — | Session Log / Seam / Agent Loop |
| 03 | 插件运行机制深析 | — | Cordis 插件生态 |
| 04 | Agent 为自己构建工具 | 乔木 | 现场装配 + 五条最佳实践 |
| 05 | Agent 蒸馏数据工厂 | — | 事件流 → 蒸馏数据 |
| 06 | Cordis vs Pi | 架构师 | 两种 Agent 架构对比 |

## [2026-08-19] ingest: DeepSeekHarness 新范式：让 Agent 为自己构建工具

- 归档《DeepSeekHarness 的新范式：让 Agent 为自己构建工具》至 sources/deepseek-harness-agent-build-tools.md（微信公众号：乔木，2026-08-19）
- 纯文字，无配图
- 核心：一切皆插件，Agent 现场造工具、用完即销毁。脚本 vs 插件 8 维度对比 + 五条最佳实践

## [2026-08-18] ingest: AI 资源全景地图

- 归档《AI 资源全景地图》至 sources/anything-about-ai-resources.md（GitHub: killop/anything_about_game/AI.md）
- 174KB / 1925 行 / 100+ 分类 / 600+ 资源链接
- 覆盖：AI 资讯、AIGC、游戏 AI、MCP、Agent 框架、编码 Agent、记忆系统、RAG、工作流编排、研究工具等
- 同时新建 agentic-engineer 下 ai-resources/ 专栏，按 10 大主题索引

## [2026-08-18] ingest: 工业 AI Agent 实战派（7 篇专辑系列）

- 归档 7 篇「工业 AI Agent 实战派」专辑文章至 sources/（微信公众号：老梁 agent，2026-06-02 至 2026-06-09）
- 全部纯文字，无配图
- 专辑主题覆盖：IoT 转 AI Agent 入门 → LangChain4j 实战 → 工具设计 → Function Calling 排坑 → AiServices 深析 → ChatMemory → SystemMessage

| # | 日期 | 文章 |
|---|------|------|
| 01 | 06-02 | [一个 IoT 架构师开始学 AI Agent](./sources/iot-architect-to-ai-agent.md) |
| 02 | 06-04 | [LangChain4j + DeepSeek：Java 开发者构建第一个 Agent 的完整指南](./sources/langchain4j-deepseek-first-agent.md) |
| 03 | 06-05 | [工业 Agent 工具设计的 5 个原则](./sources/industrial-agent-tool-design-5-principles.md) |
| 04 | 06-06 | [为什么我的 Agent 不调用工具？排查 Function Calling 的 4 个常见坑](./sources/why-agent-not-call-tools-function-calling-4-pits.md) |
| 05 | 06-08 | [LangChain4j AiServices 深度解析：声明式 Agent 编程的魔法背后](./sources/langchain4j-aiservices-deep-dive.md) |
| 06 | 06-09 | [Agent 对话为什么会「失忆」？ChatMemory 三种策略对比与工业选型](./sources/agent-chat-memory-3-strategies.md) |
| 07 | 06-09 | [给 Agent 一个「人设」：SystemMessage 在工业场景的设计技巧](./sources/agent-system-message-industrial-design.md) |

## [2026-08-18] ingest: Agent 生产实战笔记（11 篇专题系列）

- 归档 11 篇生产级 Agent 系统设计系列文章至 sources/（微信公众号：老梁 agent，2026-07-02 至 2026-07-27）
- 全部纯文字，无配图
- 系列主题覆盖：系统设计架构 → 体检清单 → 工具层 → Runtime 状态机 → 可观测性 → 调试追踪 → 记忆模型 → Prompt 编译引擎 → 调度并发 → SideCar → RAG 混合检索

| # | 日期 | 文章 |
|---|------|------|
| 01 | 07-02 | [企业生产级 AI Agent 系统设计：能力、架构与演进路径](./sources/agent-production-architecture.md) |
| 02 | 07-03 | [你的 Agent 离生产级还有多远？一份开箱即用的体检清单](./sources/agent-production-checklist.md) |
| 03 | 07-06 | [生产级 Agent 的工具层：从「函数裸调」到「受控执行单元」](./sources/agent-tool-layer.md) |
| 04 | 07-07 | [Agent Runtime 状态机：让 AI 推理每一步都可暂停、可回放、可审计](./sources/agent-runtime-state-machine.md) |
| 05 | 07-08 | [Agent 可观测性实战：全链路追踪 + JSON 结构化日志](./sources/agent-observability.md) |
| 06 | 07-10 | [为什么你的 Agent 答错问题你查不出来？](./sources/agent-debug-trace.md) |
| 07 | 07-14 | [Agent 记忆的四层存储模型：从 20 条滑窗到长期可演进记忆](./sources/agent-memory-four-tier.md) |
| 08 | 07-17 | [告别硬编码 System Prompt：Prompt 六层编译引擎设计与实现](./sources/prompt-six-layer-compiler.md) |
| 09 | 07-20 | [Agent 调度与并发：读写分离、SSE 早返回与异步 SideCar](./sources/agent-scheduling-concurrency.md) |
| 10 | 07-22 | [Agent 系统的 SideCar 模式：主链路之外的异步能力](./sources/agent-sidecar-pattern.md) |
| 11 | 07-27 | [从单一向量到多路召回：RAG 混合检索的工程实践](./sources/rag-hybrid-retrieval.md) |

## [2026-07-28] ingest: 把 Agent 的「经验」固化为可复用的流程：Skill 与 Workflow 引擎

- 归档《把 Agent 的「经验」固化为可复用的流程：Skill 与 Workflow 引擎》至 sources/agentscope-skill-workflow-engine.md（微信公众号：老梁 agent，2026-07-28）
- 1 张配图（架构图）
- 内容摘要：工业 AI Agent 项目从 MVP 到生产级的架构演进——五个 Expert 各写一套重复代码，Router/Supervisor 硬编码 switch 分发，新增 Expert 要改三个文件（散弹式修改）；Step1 Skill 接口（三个方法 chat/skillName/description，Spring 自动收集 List`<Skill>` 注入，新增 Expert 零改动自动发现）；Step2 SkillTemplate 基类（PromptCompiler 运行时动态编译 System Prompt，替代 @SystemMessage 编译时固定；工具子集过滤，只给技能需要的工具不暴露全部）；Skill vs SkillTemplate（接口轻量兼容已有 Expert vs 基类动态 Prompt 编排新技能）；Workflow YAML 配置（七个节点六条边串行链：查告警→查数据→搜知识库→诊断→创建工单→审批→通知）；四种节点类型（EXPERT_CALL/TOOL_CALL/APPROVAL/NOTIFY）；引擎执行（Kahn 拓扑排序+上下文累积+审批暂停）；与 Router/Supervisor 协作（WORKFLOW 意图关键词匹配，工作流优先跳过 LLM 任务规划）；扩展方向（并行节点/条件分支/自定义 NodeExecutor/动态加载）；谁来定义 Workflow（当前手写为主，预留模型生成+人工审核端点）；核心观点「Skill 把能力模块化，Workflow 把模块流程化」

## [2026-07-29] ingest: Java AI Agent 框架横向对比

- 归档《Java AI Agent 框架横向对比：AgentScope vs LangChain4j vs LangGraph4j vs Spring AI Alibaba》至 sources/java-agent-frameworks-comparison.md（微信公众号：老梁 agent，2026-07-29）
- 无配图（纯文字技术长文）
- 内容摘要：四框架横向对比——LangChain4j（社区驱动，8k+ Stars，AiServices+@Tool+ChatMemory，工具链优先，多 Agent 需手写 switch）、LangGraph4j（社区驱动，`<500` Stars，StateGraph+Node+ConditionalEdge，图编排优先，编译时确定拓扑）、Spring AI Alibaba（阿里云，3k+ Stars，ChatClient+@Tool+Advisor，生态绑定优先，深度绑定 DashScope）、AgentScope Java 2.0（阿里达摩院，2026.7 GA，ReActAgent+HarnessAgent+Subagent，Agent 原生优先）；11 个维度深度对比：Agent 抽象层级（AgentScope 最高，HarnessAgent 是完整运行时）、多 Agent 协作（AgentScope 双轨制 Supervisor+SubagentDeclaration）、MCP 支持（仅 AgentScope 原生声明式）、工具系统（AgentScope 显式注册表）、生产就绪度（会话持久化/记忆压缩/沙箱/事件流/工作区管理/Trace ID 六项全）、A2A 协议（仅 AgentScope 原生）、模型支持（LangChain4j 最开放 10+，AgentScope OpenAI 兼容）、错误处理（AgentScope FallbackModel+Token 窗口+工具超时+循环保护）、可测试性（AgentScope Eval Probe）、部署模式（AgentScope 自描述 workspace 包）、社区生态；选型决策树四路径（快速集成→LangChain4j，阿里云→SAA，确定性图→LangGraph4j，生产多 Agent→AgentScope）；核心观点「LangChain4j 让 Agent 能跑，AgentScope 让 Agent 能自主」；编者注补充 Spring AI Alibaba v1.1.2.0+ 已有 Supervisor/A2A 能力

## [2026-08-11] ingest: AgentScope 高级特性：MCP 协议集成与沙箱

- 归档《AgentScope 高级特性：MCP 协议集成与沙箱》至 sources/agentscope-mcp-sandbox.md（微信公众号：老梁 agent，2026-08-11）
- 无配图（纯文字）
- 内容摘要：MCP（Model Context Protocol）作为 Agent 领域「USB 协议」，AgentScope 作为 MCP Client 通过 tools.json 声明式配置连接 MCP Server 自动发现注册远程工具；workspace 三文件机制（tools.json/AGENTS.md/MEMORY.md）；沙箱方案将工具调用隔离到 Docker 容器（readonly 只读、network none、timeout 超时），工具执行在容器中完成后销毁；会话持久化通过 AgentStateStore 插件接入 Redis，支持多实例共享会话；中间件链（Logging/RateLimiting/Timeout）；权限控制 PermissionMode.REQUIRE_CONFIRM；结构化输出 JSON→Java Record；MCP vs @Tool 选择法则「Agent 自己的手用 @Tool，共享基础设施用 MCP Server」

## [2026-08-06] ingest: AgentScope 多 Agent 协作：SubAgent 与 Supervisor 模式

- 归档《AgentScope 多 Agent 协作：SubAgent 与 Supervisor 模式》至 sources/agentscope-multi-agent.md（微信公众号：老梁 agent，2026-08-06）
- 无配图（纯文字）
- 内容摘要：多 Agent 协作核心模式「Agent 即工具」——通过 SubAgentConfig 将 ReActAgent 注册为 Supervisor 的 Toolkit 工具，LLM 自主决定调哪个专家；SubAgentConfig 两个字段：toolName（LLM 看到的工具名）和 description（判断依据）；Router 模式一对一分发（适合单一领域问题）vs Supervisor 模式多步协作（适合跨领域综合问题）；@Tool vs SubAgent 选择法则「调用 API 就能得到正确答案用 @Tool，需要 LLM 判断和推理用 SubAgent」；与传统微服务对比：流程控制从「代码定义」变成「LLM 理解 sysPrompt 后自主规划」；关键收益：关注点分离、LLM 自主路由（无需 switch/if-else）、可扩展（新增专家只加 SubAgent 声明）

## [2026-08-05] ingest: AgentScope 事件系统与流式输出

- 归档《AgentScope 事件系统与流式输出》至 sources/agentscope-events.md（微信公众号：老梁 agent，2026-08-05）
- 无配图（纯文字）
- 内容摘要：streamEvents() 返回 Flux 把 Agent 整个推理过程实时推送给前端，28 种 AgentEventType 分 5 类：生命周期（AGENT_START/END/RESULT）、文本流（TEXT_BLOCK_START/DELTA/END 打字机效果）、思考过程（THINKING_BLOCK_START/DELTA/END）、工具调用（TOOL_CALL_START/ARGUMENT_DELTA/END/RESULT_START/TEXT_DELTA/DATA_DELTA/END）、交互与异常（REQUIRE_USER_CONFIRM/USER_CONFIRM_RESULT/EXTERNAL_ACTION_REQUIRED/EXCEED_MAX_ITERS/ALL_TOOLS_REJECTED）；StreamOptions 按需订阅事件类型过滤；SSE 端点桥接 Flux 和前端 EventSource，前端按事件类型渲染（打字机/工具调用面板/思考折叠区/确认弹窗）；与 LangChain4j TokenStream 对比（只有一种文本事件 vs 28 种事件）；设计价值：思考过程可视化提升用户信任、解耦 Agent 行为和 UI 渲染、天然可观察性

## [2026-08-04] ingest: AgentScope 工具系统：@Tool、@ToolParam 与 Toolkit

- 归档《AgentScope 工具系统：@Tool、@ToolParam 与 Toolkit》至 sources/agentscope-tools.md（微信公众号：老梁 agent，2026-08-04）
- 无配图（纯文字）
- 内容摘要：@Tool 注解两个必填字段 name 和 description（进入 LLM function calling schema）；@ToolParam 声明参数描述；工具方法规范：返回 String、public、非 static；Toolkit 注册工具并绑定 Agent，LLM 通过反射调用工具方法；工具调用流程 6 步（LLM 生成 function call → 框架反射调用 → 返回 String → 包装 ToolResult → LLM 继续推理）；五种权限模式（DEFAULT/ACCEPT_EDITS/EXPLORE/REQUIRE_CONFIRM/DENY）；工具设计三原则：description 决定用法、一个工具做一件事、返回 JSON 结构化数据而非自然语言

## [2026-08-03] ingest: AgentScope 核心概念与 ReActAgent 深度解析

- 归档《AgentScope 核心概念与 ReActAgent 深度解析》至 sources/agentscope-reactagent-core.md（微信公众号：老梁 agent，2026-08-03）
- 无配图（纯文字）
- 内容摘要：8 个核心概念（Model/ReActAgent/Tool/Toolkit/sysPrompt/Msg/RuntimeContext/AgentEvent），全部是接口非具体实现；ReAct 循环 Thought→Action→Observation→循环直到最终答案，LLM 自主决策多步推理可中断；ReActAgent.builder() 构建器参数全解：name/sysPrompt/model/toolkit/maxIters/generateOptions/middlewares，sysPrompt 四层信息（角色/工具/约束/流程）；call() 返回 Mono+Msg（含文本/图片/工具调用/工具结果）vs streamEvents() 返回 Flux 实时事件流；记忆管理「会话即记忆」模型：同一个 sessionId 共享记忆，AgentState 框架自动管理对话历史/摘要/迭代计数/工具状态，AgentStateStore 插件持久化到 Redis；与 LangChain4j ChatMemory 对比：自动摘要压缩 vs 手动选窗口大小

## [2026-07-31] ingest: 为什么我们要把 Agent 引擎从自研换成 AgentScope

- 归档《为什么我们要把 Agent 引擎从自研换成 AgentScope》至 sources/why-migrate-to-agentscope.md（微信公众号：老梁 agent，2026-07-31）
- 无配图（纯文字技术长文）
- 内容摘要：工业 AI Agent 项目（Java 21 + Spring Boot 3.3 + LangChain4j 1.16.3 + DeepSeek）架构决策——自研引擎 18 个文件不到 3000 行，5 个专家 Agent，Supervisor 多 Agent 协作；三个痛点：多 Agent 靠 if-else/switch、LLM 调用与 Agent 行为耦合、每新增专家要新建类；评估三框架：LangGraph4j（图编排编译时确定拓扑、Java 版 0.x 不成熟、缺 MCP/记忆/沙箱）、Spring AI Alibaba（绑定阿里云、原文称无多 Agent 故事）、AgentScope（Java 原生、MCP+A2A+沙箱全内置、Supervisor+SubagentDeclaration 原生支持、Flux 事件流、达摩院维护）；六阶段渐进迁移策略（环境准备→单 Agent 验证→工具迁移→多 Agent 协作→清理验证→高级能力），薄封装层隔离 AgentPort 接口可回退；不选 AgentScope 的 4 种场景：单 Agent 对话、深度绑定阿里云、确定性图编排、不想引入响应式编程；核心观点「从写代码决定 Agent 怎么协作变成描述 Agent 能做什么让 LLM 决定」
- **补充说明**：发布后收到读者指正——Spring AI Alibaba v1.1.2.0 起以独立组件引入 Supervisor/A2A，v1.1.2.2 起深度融合 AgentScope，两者优势互补（SAA 以 Graph 为核心，AgentScope 以 Agentic 为核心），可以配合使用；读者还指出 AgentScope 特色是分布式多 Agent，技术含量不突出，Java 团队用 SAA 足够，当前业务痛点不需要分布式拆分 Agent，无状态服务+本地编排+两层 Supervisor+自定义 Graph 即可解决；AgentScope 2.0 变化大 bug 不少；作者回复「框架不是单选题，需要的时候配合使用」

## [2026-08-13] ingest: AgentScope HarnessAgent：高级封装与生产级特性

- 归档《AgentScope HarnessAgent：高级封装与生产级特性》至 sources/agentscope-harnessagent.md（微信公众号：老梁 agent，2026-08-13）
- 无配图（纯文字技术长文）
- 内容摘要：HarnessAgent vs ReActAgent 对比——ReActAgent 是引擎（基础原语），HarnessAgent 是整车（生产级封装）；Workspace 三文件机制：tools.json（MCP 声明式工具发现，启动自动注册到 Toolkit）、AGENTS.md（Agent 能力自描述/简历，SubAgent 时被上层 LLM 参考）、MEMORY.md（长期记忆文件，注入 sysPrompt）；内建三个中间件：CompactionMiddleware（上下文压缩，60k token 阈值，保留系统消息+最近 N 条）、PlanMiddleware（任务规划，自动分解子任务，最多 5 步）、SkillMiddleware（技能管理，curated skills + skill promotion 将高频工具提升为 Skill）；SubAgent 注册（构建时/运行时），子 Agent 调用创建独立 AgentState 不污染主 Agent；生产级特性：会话持久化（DatabaseAgentStateStorage）、工具沙箱（Docker 容器隔离）、权限系统（Allow/Deny/Ask 规则）、流式输出（Flux 事件流）；选择指南：原型用 ReActAgent，生产用 HarnessAgent

## [2026-07-31] ingest: 为什么我们要把 Agent 引擎从自研换成 AgentScope

- 归档《为什么我们要把 Agent 引擎从自研换成 AgentScope》至 sources/why-migrate-to-agentscope.md（微信公众号：老梁 agent，2026-07-31）
- 无配图（微信采集版本不含图片）
- 内容摘要：工业 AI Agent 项目（Java 21 + Spring Boot 3.3 + LangChain4j 1.16.3 + DeepSeek）架构决策——自研引擎 18 个文件不到 3000 行，5 个专家 Agent，Supervisor 多 Agent 协作；三个痛点：多 Agent 靠 if-else/switch、LLM 调用与 Agent 行为耦合、每新增专家要新建类；评估三框架：LangGraph4j（图编排编译时确定拓扑、Java 版 0.x 不成熟、缺 MCP/记忆/沙箱）、Spring AI Alibaba（绑定阿里云、无多 Agent 故事）、AgentScope（Java 原生、MCP+A2A+沙箱全内置、Supervisor+SubagentDeclaration 原生支持、Flux 事件流、达摩院维护）；六阶段渐进迁移策略（环境准备→单 Agent 验证→工具迁移→多 Agent 协作→清理验证→高级能力），薄封装层隔离 AgentPort 接口可回退；不选 AgentScope 的 4 种场景：单 Agent 对话、深度绑定阿里云、确定性图编排、不想引入响应式编程；核心观点“从写代码决定 Agent 怎么协作变成描述 Agent 能做什么让 LLM 决定”

## [2026-07-26] ingest: AgentScope 2.0 深度解析

- 归档《AgentScope 2.0 深度解析：它真正重写的，是 Agent 的运行边界》至 sources/agentscope-2.0-deep-dive.md（微信公众号：code2rich，2026-07-26）
- 6 张配图（八区域三边界概念图、Message/Event、Agent Core、Toolkit、Permission/Workspace、Agent Service）
- 内容摘要：基于 AgentScope 2.0.5 源码的模块深度拆解——八区域：Message/Event/Agent Core/Toolkit/State-Memory-RAG/Permission-Workspace/Middleware-Observability/App-Service-Team；三边界：语义边界（内容 vs 过程）、执行边界（Toolkit 动作/Permission 决策/Workspace 环境）、产品边界（Agent Core 单次循环 vs App 层多租户服务）；Event 流式异步生成器把控制权从黑盒循环拿出来；Toolkit 统一注册 Tool/MCP/Skill/ToolGroup，Skill 不是工具；五种 PermissionMode 映射三档权限；Workspace 支持 Local/Docker/E2B/OpenSandbox/K8s/Daytona；Agent Service 基于 FastAPI 多租户多会话，默认拒绝跨所有者访问；核心观点”最小生产单元是事件链而非 prompt"

## [2026-08-14] ingest: 国产 AI 应用三剑客：AgentScope、WorkBuddy 和 DS-Harness

- 归档《国产 AI 应用三剑客：AgentScope、WorkBuddy 和 DS-Harness》至 sources/three-chinese-ai-tools.md（微信公众号：老马，2026-08-14）
- 无配图（纯文字短文）
- 内容摘要：对比三剑客定位差异——WorkBuddy（闭源成品桌面软件，面向终端用户零代码上手，兼容 OpenClaw Skills，适合小微企业）；DS-Harness（开源轻量底座，Cordis 元框架，一切皆插件，插件加载+依赖管理+事件总线，开发者预览版有破坏性变更风险，适合中小团队验证原型）；AgentScope（阿里 Apache2.0 企业级框架，多智能体协作+分布式+沙箱+全链路追踪+审计，双模调度 AI 推理/Workflow，架构偏重，适合大型机构）；赛道展望：AI 落地分化三条路线（成品工具/轻量底座/工程框架），另有第四条折中方案（吸收架构思想自研）；核心观点“模型决定上限，运行底座决定能否落地”

## [2026-07-21] ingest: 我用阿里 AgentScope 复刻了一个 WorkBuddy

- 归档《我用阿里 AgentScope 复刻了一个 WorkBuddy》至 sources/agentscope-workbuddy.md（微信公众号：叶小钗，2026-07-21）
- 29 张配图（AgentScope 介绍、组织生态、模型管理、Toolkit 架构、权限系统、审批流程、四层工具架构等），2 张压缩（841KB→150KB、360KB→56KB）
- 内容摘要：用 AgentScope 框架复刻 mini-WorkBuddy 的完整实践——AgentScope 是阿里开源的 Agent 开发框架（核心能力：模型对接、工具调用/MCP、Skill 执行、消息上下文、ReAct、多 Agent 协作、追踪调试）；AgentScope-AI 组织含 Runtime/Java/Studio/Samples 多个项目；模型配置层用 Credential+模型族，项目外层维护 workspace/models.json 管理多模型；工具层用 Toolkit 容器管理 Tool/MCP/Skill/ToolGroup 四类，显式注册六个通用工具；权限层五种模式（DEFAULT/ACCEPT_EDITS/EXPLORE/BYPASS/DONT_ASK），mini-WorkBuddy 映射为三档（默认/自动审批/完全放行）；PermissionRule 支持自定义规则（tool_name+rule_content+behavior+source）；审批流程通过 PendingApproval+ConfirmationBatch 管理；最后按四层架构整理工具体系

## [2026-08-15] ingest: 我的第一个 DSH Plugin 诞生，还推了官方 PR

- 归档《我的第一个 DSH Plugin 诞生，还推了官方 PR》至 sources/my-first-dsh-plugin-pr.md（微信公众号：itr-del，2026-08-15）
- 无配图（纯文字长文）
- 内容摘要：飞书 bot 桥接 DSH Agent 的完整开发历程——选型三方案（Python SDK 桥 vs Cordis 插件 vs MCP 服务），选 Cordis 因为完整事件流同进程；6 个真实调试坑：patch 位置错、飞书 WS 被抢、环境变量污染、agents.create 漏传 meta.cwd、agent/status 是 scoped 事件、SessionId 导出包错；7 步开源管道（Contents API 绕过 git 协议）；PR#127 被 review 4 项修复后合并；6 条开源清单（README 安装流程、dsh.bundle.patch 声明、patch 不写 credentials、包名不用占位 scope、中英文 README、单行 description）

## [2026-08-16] ingest: 实体抽象 vs 规则抽象

- 归档《实体抽象 vs 规则抽象》至 sources/entity-vs-rule-abstraction.md（微信公众号：木鱼脑壳在，2026-08-16）
- 无配图（纯文字短文）
- 内容摘要：读 Cordis 论文《A Programming Paradigm for Spatiotemporal Composability》(北大+DeepSeek)的心得——拆干净的两条数学条件（时间上逆序复原、空间上依赖声明自动配好），“干净”不是物理还原而是观感等价；核心对比 pi 抽象“实体”（组装好的电脑）vs dsh 抽象“规则”（怎么组电脑），维度差一阶（下棋规则 vs 一枚棋子）；最终判断框架“维度高是可能性大不是能力大，能力=可能性×落地质量”，“够用顺手拆得开比参数好看更重要”

## [2026-08-14] ingest: 高强度用了一天 Deepseek Harness 有兴奋有悲伤

- 归档《高强度用了一天 Deepseek Harness 有兴奋有悲伤》至 sources/one-day-dsh-experience.md（微信公众号：nigo，2026-08-14）
- 12 张配图（安装界面、Web UI、插件安装、迁移过程、Token 用量、WorkBuddy 对比等）— 已去广告段和广告图（原 14 张，删掉课程二维码 2 张）
- 内容摘要：高强度使用 DSH 一天的体验——兴奋点：长时任务跑一天用 deepseek v4 flash 处理 6 亿 token，缓存命中 100%，opencode go 订阅月仅需 30 元（用量仅 3%），dsh 中 flash 效果可比 glm 5.2；悲伤点：同事用 WorkBuddy 发现 skill 管理分发、office 实时操作等功能齐备，感觉自己的系统白写了，随时可能被大厂功能替代；建议学通用 AI Agent 工具“学会手动档再会自动档”

## [2026-08-17] ingest: DSH 插件推荐清单

- 归档《DSH 插件推荐清单：DeepSeek Harness 必装的 14 个插件》至 sources/dsh-plugin-recommendations.md（微信公众号：AI 架构师，2026-08-17）
- 无配图（纯文字列表短文）
- 内容摘要：14 个 DSH 必装插件分三梯队——第一梯队基础能力（ModLens 识图、@引用文件、粘贴拖拽、Office 读写、内嵌浏览器、桌面操作）；第二梯队体验增强（插件自动查找、任务看板全家桶、图表渲染、一键回退、消息编辑）；第三梯队进阶玩法（多 Agent 协作、跨会话记忆、模型故障切换、飞书机器人）；插件索引 github.com/topics/dsh-plugin 已收录 1000+

## [2026-08-18] ingest: [Alan の手札] Pi-vs-dsh (DeepSeek-Harness) 全方位技术对比

- 归档《[Alan の手札] Pi-vs-dsh (DeepSeek-Harness) 全方位技术对比》至 sources/pi-vs-dsh-alan.md（微信公众号：Alan Hsu，2026-08-18）
- 6 张配图（架构流图、Cordis 论文图、上下文压缩策略、Cordis effect、选型决策树）
- 内容摘要：32 项技术维度全景对比——Pi 5 包 monorepo(500 文件) vs DSH 50+包(8600 文件)，Pi 固定 Agent Loop vs DSH Agent Loop 也是插件，Pi 生命周期钩子 vs Cordis 4 种类型化事件(emit/waterfall/parallel/serial)，Pi 人可读纯文本压缩 vs DSH 回放安全 surface 替换，Pi 手动清理退出 vs Cordis effect 自动逆序撤销+inject 依赖追踪，Pi 0.028 美元/任务 vs DSH 暂无基准；结论“不是替代是分化，Pi 用 Agent 干活 vs DSH 造 Agent 给别人用”

## [2026-08-18] ingest: Hello Harness 04 · Model Provider 抽象

- 归档《Hello Harness 04 · Model Provider 抽象》至 sources/hello-harness-model-provider.md（微信公众号：一灰灰 blog，2026-08-18）
- 3 张配图（架构图、运行 Demo）
- 内容摘要：Hello Harness 系列第 4 章，第一次真正的架构抽象——定义与 Provider 无关的 Model 接口（generate+stream），将 OpenAI 实现收进 src/model/openai.ts，应用层 index.ts 不再 import OpenAI SDK；核心收获：可换（换 Provider 只需换实现文件）、可读（应用层干净）、可测（FakeModel 不联网跑通）、可演进（Agent Loop 挂 Model 接口上）；引入的新代价：每个 Provider 都要写样板实现、接口只有一个实现时说服力不足、错误类型仍裸着

## [2026-08-18] ingest: AI 时代对抗软件规模与复杂度的战争：救命、治病、养生（下篇）

- 归档《AI 时代对抗软件规模与复杂度的战争：救命、治病、养生（下篇）》至 sources/ai-complexity-war-part2.md（微信公众号：茹炳晟+AI，2026-08-18）
- 无配图（纯文字长文）
- 内容摘要：茹炳晟 2023 年三段论框架在 AI 时代的重心迁移——救命：可解释性真空+配置漂移导致定位变难，AI 灭火器反而更依赖确定性裁判；治病：AI 理解是统计性非因果性，分工原则“AI 做可验证理解，人做不可验证判断”；养生：治理对象从人扩展到模型约束，新增“驾驭系统维护”预算项和“驾驭债”指标，养生份额应比 80%更高；核心警句“AI 时代复杂度治理的失守发生在’暂停养生’的决定里”

## [2026-08-18] ingest: GPT-5.6 之后，Superpowers 可以卸载了

- 归档《GPT-5.6 之后，Superpowers 可以卸载了》至 sources/superpowers-uninstall.md（微信公众号：意琦行 / 探索云原生，2026-08-18）
- 4 张配图（封面、工作流对比图、SVG 数据图表×2）
- 内容摘要：GPT-5.6 Sol 出现后 Superpowers 等通用 AI 编程 Skill 的价值下降；Comet Native 模式（0.4.0-beta.7）去掉 OpenSpec+Superpowers，仅保留 Shape/Build/Verify/Archive 四阶段，思路“过程放松结果收紧”；官方 96 次实验结果：pass@3 均 100%但 Native 总 Token 降 76.8%、成本降 75.1%、Agent 轮次减半；核心观点“通用 Skill 被模型和 Runtime 内化，垂直 Skill（私有知识/专属执行能力/业务边界）才能长期保留”

## [2026-08-03] ingest: 从进程到进程组：Linux 组调度背后的公平性重构

- 归档《从进程到进程组：Linux 组调度背后的公平性重构》至 sources/linux-group-scheduling.md（微信公众号：程序员学习随笔，2026-08-03）
- 5 张配图（内核结构图和代码流程图）
- 内容摘要：Linux 组调度解决多用户场景下进程公平≠用户公平的问题，基于 CFS 扩展 sched_entity（my_rq 指针区分进程/进程组）和 task_group（per-CPU 调度实体+运行队列），实现两层调度（组间分配→组内分配）和树形分层；核心递归逻辑 pick_next_task_fair 用 do-while 循环从根队列逐层选择直到叶子进程，CFS 核心算法零改动；机制与策略分离（内核只按组分配，用户态定义分组维度）

## [2026-08-17] ingest: Hello Harness 03 · Streaming 流式输出

- 归档《Hello Harness 03 · Streaming 流式输出》至 sources/hello-harness-streaming.md（微信公众号：一灰灰 blog，2026-08-17）
- 4 张配图（含 2 张 GIF 转 PNG）
- 内容摘要：Agent Harness 流式输出实践，将模型输出从 Promise 换成 `AsyncIterable<ModelEvent>` 异步迭代器；核心抽象 `ModelEvent` 判别联合（content 增量事件 + usage 收尾事件），是第 15 章完整 Event System 的最小种子；感知延迟从“总生成时间”降为“首 token 时间”；可观察性升级（首 token/总耗时/token 用量量化可见）；新架构引入的事件判别/错误处理/类型膨胀等问题为下一章 Model Provider 抽象铺路

## [2026-08-17] ingest: 从零搭建 Harness——三个 Skill 打造懂你的 Agent

- 归档《从零开始，搭建你的 Harness，定制化懂你的 Agent》至 sources/harness-three-skills.md（微信公众号：空格丶，2026-08-17）
- 9 张配图（第 8 张无法下载）
- 内容摘要：SpaceZephyr 开源三个 Harness 相关 Skill——star-your-harness（从零搭建目录骨架，问四问题后生成含 CLAUDE.md/上下文/记忆/协议/工具五层结构）、better-your-harness（五层体检：安全隐私/上下文质量/工具装备/记忆学习，产出 34 项 HTML 报告+修复提示词）、view-your-harness（可视化工作台，文件按文档/代码/数据/图片分类卡片墙+Skill 管理）；核心理念——“有了属于自己的 Harness，不管换什么 Agent 都能无缝衔接”

## [2026-08-16] ingest: Web 出海之反查网站作者的其他站和 sitemap 游戏监控站

- 归档《Web 出海之反查网站作者的其他站和 sitemap 游戏监控站》至 sources/web-haichuang-pinterest.md（微信公众号：独元殇，2026-08-09）
- 1 张配图
- 内容摘要：AI Web 出海实操笔记——Pinterest 引流（精准流量、审美参考）；反查网站作者的其他站（PubSpy 通过 Adsense pub 编号反查 + sitedata 查推广历史）；游戏词跟踪 sitemap 选站（群友 humphrey 分享）

## [2026-08-16] ingest: 你以为是你在拍板——真拍板完整版

- 归档《你以为是你在拍板：假拍板与真拍板（完整版）》至 sources/假拍板-完整版.md
- 无配图
- 内容摘要：完整拆解三种假拍板（情绪/模型/人群），真拍板三问（依据说得清/反问扛得住/撤回条件有），做/看/不三格安置方法，20 分钟清假拍板执行流程；关键洞察——闷声发财的本质是“把拍板权攥在自己手里”

## [2026-08-16] ingest: 你以为是你在拍板——三种假拍板

- 归档《你以为是你在拍板：情绪、模型、人群，三个替你签字的东西》至 sources/假拍板.md（微信公众号：袁锐钦，2026-08-11）
- 无配图
- 内容摘要：假拍板比不拍板更危险——情绪/模型/人群三个替签者；真拍板三问（依据说得清/反问扛得住/撤回条件有）；做/看/不三格安置；20 分钟清假拍板执行流程；作者自曝“人群拍板无法撤回”是推翻 AI 初稿后补

## [2026-08-16] ingest: AgentScope Java 2.0 Workspace——大脑外化

- 归档《AgentScope Java 2.0 工作区 Workspace —— “大脑外化”》至 sources/AgentScope-Workspace.md（微信公众号：一灰灰 blog，2026-07-31）
- 4 张配图（2 JPEG + 2 WebP）
- 内容摘要：AgentScope Java 2.0 Workspace 机制深度拆解，核心范式“代码定义 Agent→文件定义 Agent"，AGENTS.md 定义人格/MEMORY.md 沉淀记忆/两层记忆架构（日记本+整理笔记）/三次 LLM 调用流水线/每轮推理重新加载文件/迭代速度从周级别到秒级别

## [2026-08-16] ingest: AI Video 产品竞品调研报告

- 归档《AI Video 产品竞品调研报告》至 sources/AI-Video 竞品调研.md（微信公众号：Corly，2026-08-15）
- 3 张配图
- 内容摘要：30+产品 AI 视频赛道全景调研，11 种产品形态拆解，“健身房模式”（无限套餐=概率生意），核心结论“模型是成本，工作流才是商品，成片才是价值”，“画布负责复杂度，Agent 负责降低复杂度，表单负责转化率”，电商复刻和 AI 短剧是最先工业化的两个场景

## [2026-08-16] ingest: 月入万刀周报

- 归档《【周报 1.19】一个创业 10 年的程序员，走上了一人开发之路，月入万刀》至 sources/月入万刀.md（微信公众号：Corly，2026-01-19）
- 2 张配图
- 内容摘要：大厂 10 年创业 4 次的程序员辞职一人公司首月复盘，MRR 逼近 1 万美金，核心观点“正反馈>计划”、“个体开发者应从用户需求出发”、“编程已进入不看代码只看结果的奇点时代”、“套壳价值被严重低估”

## [2026-08-16] ingest: 26 年的回乡文学——关于 AI 的思考

- 归档《26 年的回乡文学——关于 AI 的思考》至 sources/回乡文学关于 AI 的思考.md（微信公众号：Corly，2026-02-26）
- 无配图
- 内容摘要：20 年互联网从业者的春节回乡冷静观察，核心观点包括“代码是日抛的但思想不是”、“编程不再是文本编辑行为”、"Agent 是过渡品终局是大厂平台内嵌“、"AI 不能替代人类思考（概率≠智慧）"、”工具不是命运“

## [2026-08-16] ingest: SEO 出海速成指南

- 归档《SEO 出海速成指南》至 sources/SEO 出海速成指南.md（微信公众号：Corly，2026-02-28）
- 无配图
- 内容摘要：15 分钟出海 SEO 速成，7 步路线图（基础准备→关键词→开发上线→三方对接→发布运维→提升排名→坐等收钱），核心公式 SEO 排名→自然流量→转化→变现，强调 AI 可替换开发环节、跑通 10-20 站即可规模化收入

## [2026-08-16] ingest: AI 创业半年复盘

- 归档《AI 创业半年复盘：从 1 万美元到 5 万美元，从一个人到 5 个人》至 sources/AI 创业半年复盘.md（微信公众号：Corly，2026-08-06）
- 3 张配图
- 内容摘要：AI SaaS 独立站半年 bootstrap 复盘，MRR 从 1 万→5 万美元，团队 1→5 人，技术路径从 Agent 探索到“Agent+Workflow+控制层”智能工作流方案，行业判断“AI 创业不晚”，核心感悟“认知>技术”

## [2026-08-16] ingest: 独立开发选品避坑指南

- 归档《独立开发选品避坑指南：如何选对方向，尽快赚到第一个美金》至 sources/独立开发选品避坑指南.md（微信公众号：Corly，2026-01-21）
- 4 张配图（3 PNG，1 JPEG）
- 内容摘要：创业 10 年程序员独立开发选品实战指南，三阶段路线（新热点小工具→聚合站→品牌站），案例 Nano Banana/Viddo/Medeo，强调“先活下来再谈理想”，核心目标是赚到第一个美金验证付费假设

## [2026-08-16] ingest: 如何在一天里重启你的人生

- 归档《如何在一天里重启你的人生》至 sources/一天重启人生.md（微信公众号：Corly，2026-01-18，外网阅读量破亿）
- 无配图
- 内容摘要：从目的论心理学、控制论和心智层级三个视角拆解改变失败的根本原因，提供一套一天人生重置协议（反向审计→愿景/反愿景→目标层级与约束），核心观点“所有行为都有无意识目标，真正的改变需要先改变视角再改变行为”

## [2026-08-16] ingest: 2025 年，我在 AI 独立站出海追过的所有风口

- 归档《2025 年，我在 AI 独立站出海追过的所有风口》至 sources/ai-独立站出海复盘.md（微信公众号：Corly，2026-01-16）
- 无配图
- 内容摘要：AI 独立站出海从业者全年风口复盘，核心结论“风口是窗口期而非趋势”，时间线覆盖推理模型(1 月)→Sora 2(10 月)→卖课迭代(Prompt/Agent/Workflow/Skill)→Manus 被 Meta 收购，最终观点“独立站是做资产不是追概念”

## [2026-08-16] ingest: 创业半年回顾

- 归档《创业半年回顾》至 sources/创业半年回顾.md（微信公众号：出海那些事，2025-08-16）
- 11 张配图（8 张 JPEG，3 张 PNG）
- 内容摘要：北京 10 年网赚/AI 软件从业者辞职创业半年复盘，记录了 AI 产品（聊天/音乐/数字人）市场遇冷、副业踩坑（抖音小游戏/网盟广告/小程序被割）、最终转向软件外包的心路历程

## [2026-08-11] ingest: 花 1 万积分、熬一个通宵，我整理了教育场景下所有 AI Skills

- 归档《花 1 万积分、熬一个通宵，我整理了教育场景下所有 AI Skills》至 sources/edu-skills-catalog.md（希希说 AI，2026-08-06）
- 9 张配图（3 张压缩 JPEG，6 张 PNG）
- 内容摘要：Skills = Agent 的动态能力，像手机 App + 标准化 SOP。作者通宵整理教育场景 100 个 Skills、11 大功能分类（备课与课程设计/课堂教学/记忆与学习科学/评估与批改/读写与学科技能/教研与论文/班级与学生身心/AI 素养/治理与决策/内容创作/学伴与通识）。实战案例：Course-designer 一句话生成 16 页数学教学设计 Word 文档，Teachany-interactive-courseware 生成生物光合作用互动网页课件

## [2026-08-11] ingest: 程序员必备的 Design Skills，不要让 UI 成为产品短板

- 归档《程序员必备的 Design Skills，不要让 UI 成为产品短板》至 sources/design-skills-programmer.md（数字边界 EdgeX，2026-03-17）
- 9 张配图（全 PNG，无需压缩）
- 内容摘要：程序员 UI 设计四大阶段对应 Skills：① 无设计图（Taste Skill + UI UX Pro Max）从 0 生成 ② 存量优化（UI Skills + UI Design Brain）统一规范 ③ 有设计图（Impeccable + Vercel Web Design Guidelines）提高还原度 ④ 自动化（Anthropic frontend-design + stitch-skills + Designer Skills Collection）规模化复用。按角色给出 Skill 组合建议：独立开发者/非前端工程师/初级前端/高级前端/技术负责人

## [2026-08-11] ingest: 8 个优质的设计 Skills 解决 AI 设计难题

- 归档《8 个优质的设计 Skills 解决 AI 设计难题》至 sources/design-skills-eight.md（rico，2026-03-17）
- 8 张配图（6 JPEG + 1 PNG + 1 WebP）
- 内容摘要：8 个 Design Skills 分四大类。创意方向：Anthropic Frontend Design（95k Stars，禁止 Inter/Roboto/紫白配色，四维度思考目的/基调/约束/差异化）、Impeccable（17 个设计命令 /polish/audit/distill/enhance/refine）、Taste Skill（4 子技能：taste/redesign/output/soft，让东西看起来昂贵）。设计智能：UI UX Pro Max（43K Stars，50+ UI 风格/97 调色板/57 字体搭配/99 UX 指南/25 图表类型，无障碍第一）、UI Design Brain（60+ 组件最佳实践库，5 种设计风格，反模式库）。质量合规：UI Skills（15 个专项 skills，fixing-accessibility/fixing-metadata/fixing-motion-performance/12-principles-of-animation）。工程模式：Designer Skills（63 skills/27 命令，8 大设计领域）、UX Researcher Designer（23K Stars，用户研究方法论/可用性测试/信息架构）

## [2026-08-11] ingest: 发现一个好用的 AI 设计 Skill：baoyu-design

- 归档《发现一个好用的 AI 设计 Skill：baoyu-design》至 sources/baoyu-design-skill.md（AI 探索，2026-06-17）
- 无配图
- 内容摘要：baoyu-design 是 Agent Skill 而非网页工具，可生成 UI 设计稿/原型/线框图/落地页/Dashboard/移动 App/PPT/动画视频/自包含 HTML。核心产物是可编辑的本地文件。亮点：动画逐帧拍照导出 MP4（headless Chrome + ffmpeg），比录屏更稳定可复现。安装：npx skills add JimLiu/baoyu-design，支持指定 claude-code/cursor/codex Agent

## [2026-08-11] ingest: 逆向 Claude Design：huashu-design 深度解析

- 归档《逆向 Claude Design：huashu-design 深度解析》至 sources/huashu-design-deep-dive.md（Agent 工程化，2026-04-21）
- 1 张配图（PNG）
- 内容摘要：huashu-design（花叔 Design，Alchain）深度解析。四大核心机制：品牌资产协议（5 步硬流程，稳定性提升 5 倍）、设计方向顾问（5 流派×20 种设计哲学）、Junior Designer 工作流（4 轮迭代）、反 AI Slop 规则。源码分析：SKILL.md（56KB 规则引擎）、animations.jsx（Stage+Sprite 动画引擎）、deck_stage.js（1920×1080 Web Component）、render-video.js（Playwright 两阶段录制架构）。技术亮点：16 条动画踩坑实录、Tweaks 实时变体系统、5 维度专家评审、跨 Agent 兼容设计

## [2026-08-11] ingest: 当 AI 出图引爆设计圈，huashu-design 直接掀翻了设计交付链

- 归档《当 AI 出图引爆设计圈，huashu-design 直接掀翻了设计交付链》至 sources/huashu-design-workflow.md（有料黑科技，2026-04-22）
- 8 张配图（1 PNG + 7 压缩 JPEG）
- 内容摘要：huashu-design 定位为「交付型设计 skill」，HTML 作为中间层解决 4 个结构性断裂：格式断裂（直出 prototype/deck/PPTX/MP4/GIF/PDF）→ 上下文断裂（吃真实品牌资产）→ 方向断裂（先给 3 个方向再选路）→ 责任断裂（增强人的工作流而非伪装全自动）。与常见设计 AI 工具区别：结果终点从视觉结果变为工作流产物

## [2026-08-11] ingest: 网站上线前，先用这个免费工具做一次 SEO 体检

- 归档《网站上线前，先用这个免费工具做一次 SEO 体检》至 sources/seo-audit-tool.md（苏打 da 汽水，2026-07-13）
- 2 张配图（全 PNG，无需压缩）
- 内容摘要：哥飞社群分享的 On Page SEO 体检工具 seo.web.cafe/audit/。输入 URL+关键词自动选出聚焦度最高的主关键词做体检，分三组检查：关键词覆盖（Title/Description/H1/H2/URL/开头 100 词）、页面基础项（Meta/内容质量/关键词优化/链接/图片/结构化数据/抓取）、页面状态数据（状态码/加载耗时/词数/内外链/语言）。适合页面和 pSEO 批量上线前轻量自查。支持「复制报告给 AI」让 Agent 自动改一版

## [2026-08-11] ingest: 独立开发者的网页杂活，可以交给这款免费 Agent 浏览器

- 归档《独立开发者的网页杂活，可以交给这款免费 Agent 浏览器》至 sources/ego-lite-browser.md（苏打 da 汽水，2026-07-05）
- 4 张配图（全 PNG，无需压缩）
- 内容摘要：Ego Lite（citrolabs/ego-lite）免费 Agent 浏览器工作台。基于 Chromium，可导入 Chrome 设置/Cookie/扩展/历史记录，解决 Agent 登录态问题。核心功能 Space 将人和 Agent 工作区分隔，支持并行多任务。Semantic Snapshot 压缩页面 Token。Benchmark：抓取 X 账号近 7 天主帖 81.8s vs Agent Browser 282.9s（快 3.5 倍）。适合增长动作/后台巡检/上线前检查三类场景

## [2026-08-11] ingest: 一个让独立产品更正规的免费小功能：Cloudflare 域名邮箱转发

- 归档《一个让独立产品更正规的免费小功能：Cloudflare 域名邮箱转发》至 sources/cloudflare-email-routing.md（苏打 da 汽水，2026-06-28）
- 2 张配图（全 PNG，无需压缩）
- 内容摘要：Cloudflare Email Routing 免费域名邮箱转发服务。前提：有域名并在 Cloudflare 管理。Workers Free 计划免费使用。限制：每域名 200 条 routing rules、每账号 200 个 destination addresses、单封 25MiB。配置步骤：Onboard Domain → 添加 Destination Address → 验证 Gmail → 创建 routing rule → 测试。重要限制：只能收信转发，回复时发件人仍是 Gmail

## [2026-08-11] ingest: 做海外产品推广，可以先把这个外链表跑一遍

- 归档《做海外产品推广，可以先把这个外链表跑一遍》至 sources/mkdollar-backlinks.md（苏打 da 汽水，2026-06-18）
- 4 张配图（全 PNG，无需压缩）
- 内容摘要：MkDollar（mkdollar.com）外链提交管理工具，适合出海产品/AI 工具/SaaS/工具站。整理一批可提交产品的网站，标注 DR/Traffic/Pricing/Dofollow/Account/Category。筛选支持 Free + Dofollow 组合过滤。管理功能：Dashboard 输入产品域名自动拉取信息，产品详情页跟踪外链状态（Unknown/Submitted/Approved/Rejected）

## [2026-08-11] ingest: 独立开发者必收藏：带 Prompt 的 AI 图库，省掉创意难题

- 归档《独立开发者必收藏：带 Prompt 的 AI 图库，省掉创意难题》至 sources/ai-image-prompt-libraries.md（苏打 da 汽水，2026-06-07）
- 5 张配图（4 JPEG + 1 PNG，无需压缩）
- 内容摘要：AI 图灵感库合集（mkimage.ai/meigen.ai/gpt-image2.canghe.ai），形态：图片瀑布流+分类筛选。每张图关键信息：Prompt（可复制）、出处（可追踪）、模型信息、License 说明。CC BY 4.0 协议可商用需注明来源。meigen.ai 特色：Prompt 一键翻译中文。三步用法：找创意→拿 Prompt 微调→生成放入页面。小技巧：把候选图丢给 Coding Agent 生成预览 HTML 页面批量比对主题色

## [2026-08-11] ingest: 我把 Claude 官方教师 Skill 装进了自己的备课系统

- 归档《我把 Claude 官方教师 Skill 装进了自己的备课系统》至 sources/claude-teacher-skill.md（李小祖逸，2026-08-08）
- 12 张配图（7 张压缩 JPEG，5 张 PNG）
- 内容摘要：Anthropic 公开 K-12 教师 Skill（k12-lesson-planning + k12-lesson-differentiation）到 GitHub。安装后在 WorkBuddy 上为七年级生物「生物与非生物」备课，一套 Skill 生成 3 份 Word（教案/学生讲义/观察模板），第二套生成 4 份（分层方案+A/B/C 三组材料），合计 7 份关联文件。三个教学判断：① AI 备课不能只靠万能模板，要按学科调用教学原则 ② 差异化应改变支持而非降低目标 ③ AI 生成材料需出厂检验

## [2026-08-11] ingest: 超详细！Matt Pocock 的 Skills 到底应该怎么用

- 归档《超详细！Matt Pocock 的 Skills 到底应该怎么用》至 sources/matt-pocock-skills-use.md（LC，2026-07-12）
- 18 张配图（全 PNG，无需压缩）
- 内容摘要：Matt Pocock Skills 完整使用流程演示，以 Hermes 项目为例。覆盖 8 个核心 Skill：setup-matt-pocock-skills（配置）→ ask-matt（建议）→ teach（分课教学）→ grill-with-docs/grill-me（问答澄清需求）→ to-prd（输出需求文档）→ to-issues（拆分 Issue）→ implement（实现+测试）→ handoff（交接文档）。注意原始 to-issues Skill 会自动 commit，需删掉自动提交命令描述

## [2026-08-11] ingest: 做事的原则与决策基础

- 归档原创整理《做事的原则与决策基础》至 sources/decision-principles.md
- 无配图
- 内容摘要：两种决策依据——坚持只做正确的事（有积累有价值的长远之事）vs 做眼前利益最大的事（收割短期收益）。建议经济实力不允许时二者兼顾，财务自由后应以 80%以上精力做正确的事。强调底线不可丢，短期妥协但长期方向不能偏

## [2026-08-11] ingest: 关于努力——成长、投资与自我修养

- 归档原创整理《关于努力——成长、投资与自我修养》至 sources/on-effort-and-growth.md
- 无配图
- 内容摘要：关于努力、成长与自我修养的随笔集。涵盖短板理论（成就由最强能力决定，发挥程度由最弱能力决定）、外练筋骨内练一口气、战术勤奋 vs 战略懒惰、最好的投资是投资自己、深度思考比浅薄努力更重要、大学教育中的价值取向与自由选择、面子与创业的五个阶段、习惯养成与做减法

## [2026-08-11] ingest: 刘守英毕业典礼致辞

- 归档刘守英《以个人的确定性应对世界的不确定性》人大经院毕业典礼致辞至 sources/certainty-in-uncertain-world.md
- 无配图
- 内容摘要：以个人确定性应对世界不确定性。在自己心中藏一块高地；以机会而非成本给自己定价；对认定了的事情要较真；靠伎俩或计谋走不了太远；扩大眼界是一辈子的事情

## [2026-08-11] ingest: 学习的飞轮效应：思维模型与高效学习

- 归档原创整理《学习的飞轮效应：思维模型与高效学习》至 sources/learning-flywheel.md
- 无配图
- 内容摘要：学习即逻辑推理，知识通过深度思考和思维模型训练相互打通，形成学习促进思维模型完善、思维模型完善促进高效学习的良性飞轮效应

## [2026-08-11] ingest: 面向对象/JVM 内存/并发编程综合笔记

- 归档原创整理《面向对象/JVM 内存/并发编程综合笔记》至 sources/java-oop-jvm-concurrency.md
- 无配图
- 内容摘要：综合技术笔记涵盖面向对象编程思想、JVM 内存模型（堆/栈/方法区/元数据区、新生代/老年代 GC）、并发编程（线程与进程/并行与并发/同步与异步）、管程模型（MESA/Hasen/Hoare）、Lock 接口实现（AQS/CLH 队列）、ThreadLocal 原理、接口吞吐量优化方案

## [2026-08-11] ingest: 自学方法论全指南

- 归档《如何自学一个领域？这里有一份全指南》至 sources/self-study-guide.md
- 内容摘要：系统性自学方法论，7 层框架（框架→概念→网络→主题→迁移→模型→更新），涵盖搭框架、概念澄清、知识网络构建、主题聚焦、知识迁移、模型创造、持续更新，附常见问题与建议

## [2026-08-11] ingest: 程序设计思想与思维养成

- 归档原创整理《哲学之思——程序设计思想与思维养成》至 sources/programming-philosophy-thoughts.md
- 无配图
- 内容摘要：程序设计与思维养成哲学。4w 模型（what/why/when/how）、写代码=逻辑推演、够用原则（一半思考一半编码）、程序员需学的八门学科（物理/化学/生物/历史/文学/建筑/艺术/经济）、记忆提取与线索依赖遗忘、编程范式即世界观与方法论、泛型/元编程/切面/事件驱动范式、State Machine 与 Tree 的编程本质、AOP 三种实现、Controller 参数校验（JSR303/@Valid）、4w 应用、学习即学历史

---

## [2026-08-15] ingest: 陈以强 Agent Flow 到 AI Native

- 归档《从 Agent Flow 到 AI Native：为什么通用 Agent 是「饮鸩止渴」》微信公众号至 sources/agent-flow-vs-general.md
- 下载 4 张配图至 images/agent-flow-vs-general/
- 内容摘要：Agent Flow（symphlo）用自然语言描述目标、LLM 生成/修改/运行 Flow 编排多个 Node（QwenWork/Codex CLI/影刀/千牛等）；核心观点：通用 Agent 不是恰当目标，用户要的是确定地、可靠地完成复杂任务；Hardcode 在 LLM 时代是美丽的（代码维护者变成 LLM，if else 比抽象工厂更容易理解）；AI Native 本质是解决问题让用户付费，不是贴 AI 皮；基建和权限要 LLM-friendly，组织链路要足够短

## [2026-08-15] ingest: 希里安 Agent Sandbox

- 归档《Agent Sandbox：K8s SIG 沙箱编排项目》微信公众号至 sources/agent-sandbox-k8s.md
- 无配图
- 内容摘要：kubernetes-sigs/agent-sandbox 项目，声明式 CRD 编排隔离有状态单例沙箱，WarmPool 预热池 + RuntimeClass 接 gVisor/Kata，Agent 执行层基础设施

---

## [2026-08-15] ingest: Linux 中断管理概述

- 归档《Linux 中断管理概述》微信公众号至 sources/linux-interrupt-overview.md
- 下载 5 张配图至 images/linux-interrupt-overview/
- 内容摘要：顶半部/底半部分层架构；三大底半部机制（Softirq/Tasklet/Workqueue）：Softirq 不可休眠执行极快用于网络收发，Tasklet 基于 Softirq 同类型串行执行是驱动开发便捷接口，Workqueue 运行在进程上下文允许休眠适合磁盘 IO；核心原则：顶半部必须原子操作极速返回，只有底半部允许复杂进程调度

---

## [2026-08-15] ingest: teach skill（Matt Pocock）

- 归档《Teach Skill——一个好用的教学 Skill》至 sources/teach-skill.md
- 下载 1 张配图至 images/teach-skill/
- 内容摘要：Matt Pocock 的 teach skill，将 AI 从「百科全书式应答器」转化为「有状态的学习教练」；持久化教学空间（MISSION.md/RESOURCES.md/learning-records/NOTES.md/lessons/reference）；前置动机澄清环节；递进式课时 + 可验证预测题；将动机理论/间隔重复/检索练习/支架式教学封装为可复用 Agent Skill

---

## [2026-08-15] ingest: 认知债与意图债（聂晓龙）

- 归档《当理解成为瓶颈：AI 编程时代的认知债与意图债》至 sources/cognitive-intent-debt.md
- 下载 9 张配图至 images/cognitive-intent-debt/
- 内容摘要：三元债模型（技术债/认知债/意图债），AI 降低技术债但加速认知债与意图债累积，理解的本质是为了参与（Geoffrey Litt），Vibe Coding 的自我修正（95%开发者需额外修正），Agentic Engineering 替代 Vibe Coding，「你可以外包你的思考，但不能外包你的理解」

---

## [2026-08-15] ingest: 批量采集 3 篇（网络/内核/SEO）

- **网络数据包传输** → sources/packet-network-flow.md（xiaokang1998）：分包、封装（Encapsulation）、TCP/IP 四层数据流、各层头部结构（5 张配图）
- **task_struct 进程管理** → sources/linux-task-struct-process.md（往事敬秋风）：进程标识/状态/调度/内存/文件/亲缘关系六类字段，fork 创建与僵尸进程，CFS 调度器核心，面试五问
- **SEO 索引闸门策略** → sources/seo-index-gate-strategy.md（袁锐钦）：AI 扩候选 + 人工四问闸门，五格判断表，版本词与近义词铺页策略

---

## [2026-08-15] ingest: AI Infra 进阶 大模型输出确定的结果

- 归档腾讯程序员《AI Infra 进阶：如何让大模型输出确定的结果》至 sources/llm-batch-invariance.md
- 下载 36 张配图至 images/llm-batch-invariance/
- 内容摘要：GEMM/RMSNorm/Attention/NCCL 四大算子的 Batch Invariance 实现；根因是浮点加法不满足结合律 + 动态组批导致 Reduction Tree 拓扑变化；vLLM 解决方案：GEMM 固定 BLOCK_K+禁用 Split-K、RMSNorm 锁定 block_size=1024、FlashAttention 强制 num_splits=1、NCCL 固定 Tree+Simple+Channel=1

---

## [2026-08-15] ingest: 批量采集 LLM/Agent 基础系列（4 篇）

- **LangGraph** → sources/langgraph-agent-framework.md：LangChain 官方低阶 Agent 编排框架（33,900+ Stars），图结构编排 + Checkpointer + HITL + 子图，vs AutoGen/CrewAI 对比
- **Function Calling** → sources/function-calling-mechanism.md：工具调用三步流程（判断/执行/回传），Schema 定义，finish_reason 详解，多工具多轮循环
- **LLM Chat Completion API** → sources/llm-chat-completion-api.md：LLM 生成文本本质（预测下一个 token），messages 角色体系，Token 与上下文窗口
- **DeepSeek API 多轮对话** → sources/deepseek-api-call-multiturn.md：环境准备、OpenAI 兼容调用、对话循环，最基础的「记忆」
- 配图：4 张（仅最后一篇有 2 张）

---

## [2026-08-15] ingest: 微软开源 AutoGen 多智能体框架

- 归档《微软开源 AutoGen：让 AI Agent 真正「对话起来」的多智能体框架》微信公众号至 sources/microsoft-autogen-multagent.md
- 无配图
- 内容摘要：微软研究院开源 Multi-Agent 框架（GitHub 36k+ Stars，MIT 协议），核心抽象「对话即代码」；ConversableAgent 万物皆可对话，GroupChat 团队协作；v0.4 async-first 完全重写，actor 模型+事件驱动+分布式运行时；与 LangGraph（状态图/确定性流程）/CrewAI（角色任务/快速原型）对比；实战场景：代码生成+评审、论文写作、客服系统、数据分析

---

- 归档用户分享的 Claude Design + Baoyu-Design Skill 工作流至 sources/baoyu-design-workflow.md
- 内容摘要：先原型后功能，原型与功能保持一致的工作流。Claude Design 产出 React 代码和 JSON，通过 git diff 追踪版本变更，Agent 参考 diff 实现功能。Baoyu-Design Skill 维护原型

## [2026-08-09] ingest: PPT Skill 7 项目实测对比

- 归档《PPT Skill 哪家强？实测 GitHub 上 7 个热门项目》微信公众号至 sources/pptskill-comparison.md
- 下载 8 张配图至 images/pptskill-comparison/
- 内容摘要：同一篇文章交给 7 个 PPT Agent Skill 并行生成，盲评 PPT Master 第一（76/80），open-kimi 第二（75/80），Bento 第三（71.5/80）。覆盖原生 PPTX、PPTD、单 HTML 三种格式

## [2026-08-09] ingest: DeerFlow Dynamic Workflow 开源复刻

- 归档《Harness 101：复刻 Dynamic Workflow（含代码）》飞书文档至 sources/deerflow-dynamic-workflow.md
- 内容摘要：Dynamic Workflow 是模型针对当前任务临时编写的 JavaScript 脚本，结合程序稳定性与 Agent 灵活性。Deer Workflow 开源自研 TypeScript 实现，支持 Codex CLI/Claude 双 Agent Runtime，提供 Journaled Replay 断点续接

## [2026-08-09] ingest: Codex 创造力工作流

- 归档《拥有创造力的人，就像是一只边牧》微信公众号至 sources/codex-creativity-workflow.md
- 下载 41 张配图至 images/codex-creativity-workflow/
- 内容摘要：非设计背景作者用 Codex 一个月干完大半年活——品牌视觉统一、20 个 Skill 兵工厂、微信读书/Notion/Cubox 集成、Agent 替甲方开会、职业规划 Agent、企业管理 Agent。核心观点：Codex 让人类像边牧一样，有灵感就停不下来

## [2026-08-08] ingest: opencode-ralph-loop 插件原理

- 归档 GitHub 仓库 opencode-ralph-loop 原理分析文至 sources/opencode-ralph-loop.md
- 内容摘要：自指完成循环（Ralph Loop）的工程实现，零依赖单文件插件。核心是 Agent 承担完成判断责任，通过 `<promise>DONE</promise>` XML 信号规约，插件只做检测信号、注入延续提示、管理状态三件事。两种激活模式（命令驱动 / ebuilder 自动检测）、JSON 状态持久化、inFlight Set 竞态保护、session_id 隔离，含 6 张 Mermaid 架构图

## [2026-08-08] ingest: AdSense 审计 Skill

- 归档 web.cafe 帖子《adsense 审计 skill》至 sources/adsense-site-auditor.md
- 下载 1 张配图至 images/adsense-site-auditor/
- 内容摘要：AdSense 审计 Skill 的用法 Prompt 集合，五种审计场景（完整审计/仅线上/仓库+线上/拒审诊断/修复后复审），逐项检查 ADS-* 要求
- 新增 patterns/adsense-site-auditor.md

## [2026-08-08] ingest: Loop Engineering 深度思考

- 归档《对 Loop Engineering 的思考》吕昊俣公众号（腾讯云开发者）至 sources/loop-engineering-thoughts.md
- 下载 21 张配图至 images/loop-engineering-thoughts/
- 内容摘要：五代工程演进（Prompt→Context→Harness→Loop→Graph），控制论四大公理映射，吴恩达三个环，Loop 五大组件（Automations/Worktrees/Maker-Checker/Connectors/Memory），TDD 作为反馈信号，三种方法让模型说“不”（TDD/证据链/预算思维），小闭环起步原则
- 新增 concepts/loop-engineering-thoughts.md

## [2026-08-08] ingest: HarnessAgent 声明式策略

- 归档《从源码拆解 AgentScope Java 2.0 的 HarnessAgent：声明式策略统一管理 Skill/MCP/@Tool/SubAgent》唐成公众号至 sources/agentscope-harnessagent-declarative.md
- 无配图
- 内容摘要：HarnessAgent 用组合/委托而非继承把裸 ReActAgent 升级为生产级，四种资源统一抽象（Skill/MCP/@Tool/SubAgent），声明式注册+中间件治理，MCP 六步权限评估管线，静态 vs 动态分层（Skill>SubAgent>MCP），注意“自助创建与自助发现”的缝隙
- 新增 concepts/agentscope-harnessagent-declarative.md

## [2026-08-08] ingest: AgentScope 2.0 Managed Agents

- 归档《专为 Managed Agents 而生的 Harness 底座：AgentScope 2.0》刘军公众号至 sources/agentscope-managed-agents.md
- 下载 10 张配图至 images/agentscope-managed-agents/
- 内容摘要：Brain/Hands 分离架构，Harness 责任从业务开发者转移到平台，Anthropic 三层递进（CLI→SDK→Managed），三种 Worker 模式（Local/Cloud Sandbox/Self-hosted），控制面/数据面/Worker 三层职责，AgentScope 2.0 作为 Managed Agents 运行时底座
- 新增 concepts/agentscope-managed-agents.md

## [2026-08-08] ingest: DeepSeek V4 Flash + OMP/Pi 配置

- 归档《换掉 Claude Code，DeepSeek V4 Flash + OMP / Pi 太丝滑了！》小 G 公众号至 sources/deepseek-v4-omp-pi.md
- 下载 9 张配图至 images/deepseek-v4-omp-pi/
- 内容摘要：DeepSeek V4 Flash 正式版四项 Agent 基准超 V4 Pro Preview，原生 Responses API + 内置联网搜索，OMP 和 Pi 均已内置 provider 无需手写配置，极低价格，环境变量配置即用
- 新增 concepts/deepseek-v4-omp-pi.md

## [2026-08-08] ingest: AgentScope Skills 技能系统

- 归档《AgentScope Skills 技能系统：Agent 的“上下文链接器”》一灰灰 blog 公众号至 sources/agentscope-skills.md
- 下载 3 张配图至 images/agentscope-skills/
- 内容摘要：Skills = Agent 世界的动态链接器，四步加载（符号表→重定位→加载→卸载），SkillRepository 对标 LD_LIBRARY_PATH（四种来源+优先级覆盖），Tool 动态可见性，SKILL.md 文件协议，确定性协处理器（概率计算→确定性执行）
- 新增 concepts/agentscope-skills.md（AgentScope 系列第 8 篇）

## [2026-08-08] ingest: 后端架构 AI Friendly

- 归档《后端架构 AI Friendly 的标准与路径：面向无人值守开发时代的系统重构》刘瑞洲公众号至 sources/ai-friendly-backend.md
- 下载 10 张配图至 images/ai-friendly-backend/
- 内容摘要：AI Friendly = 建设「可被智能体维护的系统」，六类事实层（架构/服务/领域/接口/数据/运行），四大产物（Architecture Map/Service Card/领域模型/SKILL），Harness 七层安全轨道，测试从防人出错升级为约束 AI，分级权限 L0-L5，架构即代码，三阶段演进（Copilot→Coworker→Operator 黑灯工厂），11 步可落地 Roadmap
- 新增 concepts/ai-friendly-backend.md

## [2026-08-07] ingest: Agent 本质万字长文

- 归档《【万字】Agent 的本质：用 Token 换架构》叶小钗公众号至 sources/agent-token-architecture.md
- 下载 7 张配图至 images/agent-token-architecture/
- 内容摘要：Agent vs Workflow 核心取舍（Token 换架构简洁度），三年技术脉络（ReAct→FC→MCP→Skills），Function Calling/MCP/Skills 技术详解，ReAct 与 CoT 关系
- 新增 concepts/agent-token-architecture.md

## [2026-08-07] ingest: AI Coding 方法论

- 归档《【万字】Gemini 到底能不能杀死程序员？聊聊 AI 编程》叶小钗公众号至 sources/gemini-ai-coding.md
- 下载 44 张配图至 images/gemini-ai-coding/
- 内容摘要：自然语言编程时代，AI 编程六步方法论（需求拆解→架构→提示词→迭代→集成→部署），TRAE 案例实操，工具选择维度，AI 编程局限性（数据边界+ROI 过低）
- 新增 concepts/ai-coding-methodology.md

## [2026-08-07] ingest: 腾讯 Agent Memory

- 归档《别再让每个 Agent 从零学习了，腾讯开源了一套团队记忆中枢》TJ 公众号至 sources/tencentdb-agent-memory.md
- 下载 4 张配图至 images/tencentdb-agent-memory/
- 内容摘要：TencentDB Agent Memory v2.0.0，四类资产（Chat Memory/Skill/Wiki/CodeGraph），L0-L3 分层记忆，Memory Hub 治理，对接 Claude Code
- 新增 concepts/tencentdb-agent-memory.md

## [2026-08-07] ingest: 阿里云 AgentLoop Skill 评估

- 归档《基于阿里云 AgentLoop 的 Skill 评估与优化最佳实践》钟玟公众号至 sources/agelloop-skill.md
- 下载 15 张配图至 images/agelloop-skill/
- 内容摘要：Skill 评估优化六步闭环（创建→可观测→离线评估→Bad Case 优化→迭代验证→发布），8 维评估体系，Skill+Harness 双线策略，CMS 运维 Skill 真实调优案例
- 新增 concepts/agelloop-skill.md

## [2026-08-08] ingest: CF Worker CPU Time

- 归档《AI 长文章总是生成一半，到底是哪里出了问题？》小拾公众号至 sources/cf-worker-cpu-limit.md
- 无配图
- 内容摘要：Cloudflare Workers 免费版 CPU Time 限制导致 AI 流式输出中断，排查与解决（Worker 主链路拿掉、Chunk 合并）
- 新增 concepts/cf-worker-cpu-limit.md

## [2026-08-08] ingest: B2C 转化思路

- 归档《学会国外爆卖 B2C 转化思路，帮你提升独立站下单转化率》小拾公众号至 sources/b2c-conversion.md
- 无配图
- 内容摘要：拆国外 B2C 竞品网站的七个转化套路（标题卖情绪/卖点写用户所得/为什么选你/语气舒服/现在买理由/尺寸指南/信任证据），先模仿再创新
- 新增 concepts/b2c-conversion.md

## [2026-08-08] ingest: Codex Security

- 归档《OpenAI 开源的这个安全插件，是每个 Vibe Coding 的人都必装的神器》数字生命卡兹克公众号至 sources/codex-security.md
- 下载 24 张配图至 images/codex-security/
- 内容摘要：Codex Security（原 Aardvark）开源，AI 安全研究员自动扫描漏洞/验证/补丁，三种接入方案，214 文件检出 21 个安全问题，成本与交叉扫描建议
- 新增 concepts/codex-security.md

## [2026-08-08] ingest: 哥飞 SEO 关键词教程

- 归档《【哥飞 SEO 教程】先收集关键词，再规划网站结构》哥飞公众号至 sources/gefei-seo-keywords.md
- 下载 6 张配图至 images/gefei-seo-keywords/
- 内容摘要：关键词优先的网站结构规划（多入口收词→补搜索量→清理词表→意图分组→URL 清单→人工删减→先做 5-10 页），4 个常见坑
- 新增 concepts/gefei-seo-keywords.md

---

## [2026-08-07] ingest: AgentScope 收尾篇

- 归档《搭一个企业级 Agent 平台（六·收尾）：扩展生态，以及如果我来做 3.0 会怎么清债》唐成公众号至 sources/agentscope-finale.md
- 无外部图片
- 内容摘要：扩展生态治理（SPI 收口方案）、5 处双轨债 3.0 清理方案（附版本时间表）、P0-P3 上生产决策地图（可勾选 checklist + 选型决策树）
- 新增 concepts/agentscope-finale.md

---

## [2026-08-07] ingest: AgentScope 多 Agent 编排

- 归档《搭一个企业级 Agent 平台（五）：多 Agent 编排——spawn、超时晋升、跨副本路由》唐成公众号至 sources/agentscope-multi-agent.md
- 下载 2 张配图至 images/agentscope-multi-agent/
- 内容摘要：多 Agent 编排三件套——spawn/send 原语、超时收编后台任务（不丢弃）、子事件并入父流、跨副本三段式路由（live+registry+materialize）
- 新增 concepts/agentscope-multi-agent.md

---

## [2026-08-07] ingest: Agent 的本质（用 Token 换架构）

- 归档《【万字】Agent 的本质：用 Token 换架构》叶小钗公众号至 sources/agent-token-architecture.md
- 下载 7 张配图至 images/agent-token-architecture/
- 内容摘要：Agent 本质是用 Token 成本换架构简洁度（控制流从开发期迁移到运行时），技术脉络 ReAct→FC→MCP→Skills，记忆模块仍是老大难
- 新增 concepts/agent-token-architecture.md

---

## [2026-08-07] ingest: AgentScope 治理子系统

- 归档《搭一个企业级 Agent 平台（四）：治理——权限、停机、事件流》唐成公众号至 sources/agentscope-governance.md
- 下载 2 张配图至 images/agentscope-governance/
- 内容摘要：权限六步管线（独立引擎+固定顺序+HITL+DONT_ASK）、优雅停机三原则（先存后断+阶段边界+按 requestId）、统一事件流（31 种 typed event+CustomEvent 逃生舱）
- 新增 concepts/agentscope-governance.md

---

## [2026-08-07] ingest: AgentScope 分层架构

- 归档《AgentScope Java 2.0 源码拆解：分层的艺术》唐成公众号至 sources/agentscope-layering.md
- 下载 3 张配图至 images/agentscope-layering/
- 内容摘要：AgentScope 三层架构（无状态 ReAct 内核/组合式外壳/18 类扩展），洋葱 4 点+管道 1 点中间件，HarnessAgent 委托 ReActAgent，112 处 @Deprecated 双轨债，7 条工程铁律
- 新增 concepts/agentscope-layering.md，更新 concepts/agentscope-enterprise-platform.md 交叉引用

---

## [2026-08-07] ingest: 企业级 Agent 平台工程外壳

- 归档《搭一个企业级 Agent 平台（三）：工程外壳——workspace、沙箱、skill》唐成公众号至 sources/agentscope-enterprise-shell.md
- 下载 1 张配图至 images/agentscope-enterprise-shell/
- 内容摘要：AgentScope Java 2.0 工程外壳拆解——workspace 文件化角色/记忆/技能、沙箱 SPI + 状态持久化、skill 自学习闭环，含坑点（命令级安全、跨副本锁）
- 新增 concepts/agentscope-enterprise-platform.md，更新 harness-engineering 概念页引用

---

## [2026-08-07] ingest: 招聘信息商业模式分析

- 归档《把 BOSS 直聘当免费的商业模式数据库》公众号至 sources/boss-business-model.md
- 下载 1 张配图至 images/boss-business-model/
- 内容摘要：用招聘信息反向推断公司商业模式——岗位类型暴露获客/销售/交付模式，横向对比 20+ 公司拼出行业地图，含局限性交叉验证
- 新增 concepts/boss-business-model.md

---

## [2026-08-07] ingest: SDIO 总线硬件原理

- 归档《小白也能懂——SDIO 总线：硬件原理篇》公众号至 sources/sdio-bus-hardware.md
- 下载 3 张配图至 images/sdio-bus-hardware/
- 内容摘要：SDIO 总线硬件原理全面科普——SD 家族区分、引脚定义、1-bit vs 4-bit 模式、命令帧格式、上电初始化时序、硬件设计踩坑合集
- 新增 concepts/sdio-bus.md

---

## [2026-08-07] ingest: 互斥锁演化史

- 归档《互斥锁是如何一步步被发明出来的？》xiaokang1998 公众号至 sources/mutex-evolution.md
- 下载 4 张配图至 images/mutex-evolution/
- 内容摘要：从 count++ 竞态条件出发，推导互斥锁演化路径——关中断→Peterson 算法→原子指令→自旋锁→互斥锁→读写锁，含死锁四条件
- 新增 concepts/mutex-evolution.md

---

## [2026-08-07] ingest: 循环工程实践指南

- 归档《一份不靠你亲自上阵的循环工程实践指南》ThinkInAI 公众号至 sources/loop-engineering-practice-guide.md
- 下载 3 张配图至 images/loop-engineering-practice-guide/
- 内容摘要：loop-engineering 框架完整技术拆解——6 步递归目标周期、6 原语、7 个核心模式、CLI 工具链、安全与故障模式
- 更新 concepts/loop-engineering.md 添加框架实现细节

---

## [2026-08-07] ingest: 哥飞 SEO 基础

- 归档《【SEO 基础】哥飞跟大家聊聊 HTTP 协议、互联网、爬虫和外链》微信公众号至 sources/seo-basics-http-crawlers-backlinks.md
- 下载 6 张配图至 images/seo-basics-http-crawlers-backlinks/
- 内容摘要：哥飞科普 HTTP 协议、互联网、爬虫、外链四个基础概念，解释为什么各 SEO 平台外链数据不一致，以及为什么 AI 搜索不自建爬虫

---

## [2026-07-23] indie-hub-gefei-keyword ingest

- **Source**: 哥飞 AI 社群 (new.web.cafe/chat)
- **Images**: 无外部图片
- **Content**: SEO 找关键词方法论：9 渠道穷尽（谷歌下拉/相关搜索/Similarweb/Semrush/Ahrefs/趋势/平台下拉/Ads/竞品反查）+ 7 步评估筛选 + 跨平台数据对齐（Ads 规划工具为准）+ AI 辅助网站规划
- **Patterns**: [[SEO]] [[关键词研究]] [[KDROI]] [[内容营销]] [[AI 辅助建站]]

---

## [2026-07-23] indie-hub-gefei-game-site-guide ingest

- **Source**: 哥飞 AI 社群 (new.web.cafe/chat)
- **Images**: 无外部图片
- **Content**: 游戏站完整操作指南：什么是游戏站/为什么入门/收入参考/找词方法/三种建站方式/页面布局/两种策略/变现/部署/常见坑
- **Patterns**: [[游戏站 SEO]] [[Adsense]] [[iframe 嵌入]] [[域名策略]] [[Cloudflare Pages]]

---

## [2026-07-23] indie-hub-gefei-game-site-advanced ingest

- **Source**: 哥飞 AI 社群 (new.web.cafe/chat)
- **Images**: 无外部图片
- **Content**: 游戏站深度补充：找词三阶段/Sitemap 监控/Google Trends API/外链策略/游戏资源获取(CMS/模拟器/原生代码)/广告变现/程序化 SEO 警告/极速上线案例
- **Patterns**: [[游戏站 SEO]] [[找词自动化]] [[外链策略]] [[游戏 CMS]] [[程序化 SEO]]

---

## [2026-07-23] indie-hub-gefei-game-site-phase2 ingest

- **Source**: 哥飞 AI 社群 (new.web.cafe/chat)
- **Images**: 无外部图片
- **Content**: 游戏站深度补充阶段二：Adsense 养号/Blank 冠军 SOP Similarweb 找词/结果季军域名抢注+大站账号矩阵外链/广告布局最佳姿势
- **Patterns**: [[游戏站 SEO]] [[Adsense 养号]] [[Similarweb 找词]] [[域名抢注]] [[外链策略]]

---

## [2026-07-23] indie-hub-seo-game-site ingest

- **Source**: 哥飞 AI 社群 (new.web.cafe/chat)
- **Images**: 无外部图片
- **Content**: 游戏站 SEO 建设 FAQ：平台选择(itch.io/Newgrounds)、版权注意(大厂游戏不能碰)、iframe 外链问题、域名策略(单游戏单域名 vs 聚合站)、快速上手路线(iframe+Cloudflare Pages)
- **Patterns**: [[游戏站 SEO]] [[iframe 嵌入]] [[版权]] [[域名策略]] [[Cloudflare Pages]]

---

## [2026-07-19] indie-hub-anthropic-plugins ingest

- **Source**: Anthropic 官方知识工作插件集开源 (X 帖)
- **Content**: Anthropic knowledge-work-plugins（16k Stars），11 个插件（销售/客服/产品/营销/财务/数据/法务/生物研发+3 个通用），连 HubSpot/Snowflake/Figma，Cowork+Claude Code 两套，全 markdown 可自定义
- **Patterns**: [[Anthropic]] [[Claude]] [[Knowledge Work Plugins]]

---

## [2026-07-22] indie-hub-website-launch ingest

- **Source**: [网站上线后 24 小时之内马上要做的事情是什么？](https://mp.weixin.qq.com/s/AoaSCinIab1nssNNqI7jQw) (SlowGrowth.慢速生长)
- **Images**: 9 张 → `images/indie-hub-website-launch/`
- **Content**: 网站上线 24 小时四链路（可访问/可统计/可发现/可追踪）：外部检查/GSC 验证/sitemap 提交/Bing 接入/GA4 配置，IndexNow 加速发现，不保证收录只保证入口
- **Patterns**: [[网站上线]] [[SEO]] [[GSC]] [[IndexNow]] [[GA4]]

---

## [2026-07-22] indie-hub-tdd-diagnosing ingest

- **Source**: [用户报 Bug，Agent 立刻猜根因？Matt Pocock 这 2 个 skill 把它拉回正轨](https://mp.weixin.qq.com/s/kefeCAyFKRtpCOQ0_wDc-A) (运维有术)
- **Images**: 4 张 → `images/indie-hub-tdd-diagnosing/`
- **Content**: Matt Pocock diagnosing-bugs 六阶段调试（red-capable command 入场券/falsifiable 假设/correct seam）+ tdd 核心（Seam 缝合线/Pre-agreed seam/红绿循环），反馈信号是 Agent 速度上限
- **Patterns**: [[Matt Pocock]] [[diagnosing-bugs]] [[TDD]] [[red-capable command]]

---

## [2026-07-21] indie-hub-computer-data ingest

- **Source**: [图解：计算机中的数据表示与存储系统](https://mp.weixin.qq.com/s/_87UlR8TDzE1cOZAIk1odA) (Debug 蟹老板)
- **Images**: ⚠️ 125MB 太大，push 阻塞，仅推送了 md 文本，图片需重新下载压缩后再归档
- **Content**: 计算机数据表示与存储：二进制/十进制/十六进制，位权计数法，原码/反码/补码，IEEE 754 浮点数，ASCII/Unicode 字符编码，存储层次，大小端
- **Patterns**: [[二进制]] [[补码]] [[IEEE 754]] [[ASCII]] [[大小端]]

---

## [2026-07-21] indie-hub-grill-with-docs ingest

- **Source**: [还在用 grill-me？Matt Pocock 建议 grill-with-docs](https://mp.weixin.qq.com/s/Yia6XDvAkw8ygjRXFmPmgg) (运维有术)
- **Images**: 5 张 → `images/indie-hub-grill-with-docs/`
- **Content**: Matt Pocock grill-with-docs：两个原语（grilling 追问+domain-modeling 落字），CONTEXT.md 术语表（glossary only），ADR 三条门槛（Hard to reverse/Surprising without context/Real trade-off），四反模式（过早记录/术语过多/写成 spec/代码漂移）
- **Patterns**: [[Matt Pocock]] [[grill-with-docs]] [[CONTEXT.md]] [[ADR]] [[术语对齐]]

---

## [2026-07-21] indie-hub-forex-basics ingest

- **Source**: [外汇交易基础概念：货币对、点差、汇率、直盘、交叉盘、外汇保证金等](https://mp.weixin.qq.com/s/HAZiRj953OpPT1IxFoT4uw) (光速白眉)
- **Images**: 无外部图片
- **Content**: 外汇交易基础：货币对（基础货币/报价货币）、直盘 vs 交叉盘、点差（Bid/Ask）、汇率（浮动/固定）、保证金（Margin/追保/强平）、滑点（负滑点/正滑点/限价单）
- **Patterns**: [[外汇交易]] [[货币对]] [[点差]] [[保证金]] [[滑点]]

---

## [2026-07-21] indie-hub-codex-eat-pc ingest

- **Source**: [Codex 吞掉了浏览器，下一口是整台电脑](https://mp.weixin.qq.com/s/AYlYfVp_dSPuHM589rgrHw) (成峰)
- **Images**: 6 张 → `images/indie-hub-codex-eat-pc/`
- **Content**: Atlas 死了但 Agent 能力活在 Codex 里，阅读起点从「打开资料」变「审核结果」，四个标签页 Codex 一次读完，AgentOS 雏形：Agent App = Agent + 工具 + Skills + 上下文
- **Patterns**: [[Codex]] [[AgentOS]] [[Atlas]] [[浏览器]]

---

## [2026-07-21] indie-hub-git-worktree ingest

- **Source**: [一个人如何管理几十个 AI 程序员？](https://mp.weixin.qq.com/s/zxjYSGzgEoDyrcpdupEQ-w) (刘小排)
- **Images**: 6 张 → `images/indie-hub-git-worktree/`
- **Content**: Git Worktree 管理多 AI 程序员：分支管路线 Worktree 管现场，五种情况（main 直改/只开分支/同分支多 Worktree/分支+Worktree/全矩阵），独立开发者三条建议（拆任务/地基先于功能/当产品经理）
- **Patterns**: [[Git Worktree]] [[AI 并行开发]] [[Agent 管理]]

---

## [2026-07-20] indie-hub-dontbesilent ingest

- **Source**: [dontbesilent 平时怎么用 Codex？我分析了他的 534 个会话](https://mp.weixin.qq.com/s/9DRoXsv4fu1S1496ML4-uQ) (dontbesilent)
- **Images**: 无外部图片
- **Content**: dontbesilent 四层工作体系（任务/工作流/方法/系统），534 会话分析，短 Prompt+厚环境设计，SOURCE_OF_TRUTH.md，Skill 真源治理，递归改进（用 Codex 改造 Codex），个人 AI 组织
- **Patterns**: [[Codex]] [[Skill 治理]] [[知识真源]] [[Agent 组织]] [[递归改进]] [[dontbesilent]]

---

## [2026-07-19] indie-hub-agentic-rl ingest

- **Source**: [长程 Agent 训练九 best practices](https://mp.weixin.qq.com/s/joyd7o0cCbiuIvoE0tsV8A) (若飞/JiaGouX)
- **Images**: 3 张 → `images/indie-hub-agentic-rl/`
- **Content**: 长程 Agent 训练三循环（执行/学习/治理），九项实践：可验证边界选任务/可重置环境/完整轨迹保存/奖励拆分四本账/失败分六类/验证器对抗化/Horizon 渐进/轨迹带版本/监控 TemplateCollapse，五份合同
- **Patterns**: [[Agentic RL]] [[长程 Agent]] [[Harness]] [[Template Collapse]]

---

## [2026-07-19] indie-hub-d2 ingest

- **Source**: [专为程序员打造的画图神器，斩获 24k Star](https://mp.weixin.qq.com/s/SOztOQf-Sch3v_yNfFOsuA) (韩数同学)
- **Images**: 5 张 → `images/indie-hub-d2/`
- **Content**: D2 声明式图表工具（terrastruct/d2，24.7k Stars），专为程序员设计，代码代替拖拽，支持流程图/时序图/ER 图，19 种主题，AI 友好语法
- **Patterns**: [[D2]] [[声明式图表]] [[架构图]]

---

## [2026-07-19] indie-hub-7-xhs-skills ingest

- **Source**: 小红书图文卡片 Skill 七剑客清单 (X 帖)
- **Content**: 7 个小红书 Skill 完整管线：baoyu-skills(16k)×48 组合/BLCaptain(35 版式)/Viral Writer(审核 100%)/xhs-content(调研 5h→几分钟)/Qianjin(长文拆 6 平台)/henry-ai(三平台互转)/Qiaomu(海报)
- **Patterns**: [[小红书运营]] [[Codex Skills]] [[内容创作]]

---

## [2026-07-19] indie-hub-10-content-skills ingest

- **Source**: 一人顶个编辑部：中文创作最强 10 个 Skill (归藏 X 帖)
- **Content**: 中文内容创作 TOP10 Skill 排名，marketingskills(32.4k)/guizang-ppt-skill(17.3k)/Humanizer-zh(9.9k)/awesome-gpt-image-2(7.3k)/anything-to-notebooklm(5.1k)/guizang-social-card-skill(3.6k)/oh-story-claudecode(2.4k)/wewrite(2.3k)/Youtube-clipper-skill(2k)/Deep-Research-skills(1.1k)，累计 8 万+Stars
- **Patterns**: [[Codex Skills]] [[内容创作]] [[guizang-ppt-skill]] [[Humanizer-zh]]

---

## [2026-07-19] indie-hub-7-content-skills ingest

- **Source**: 自媒体人必看，7 个 Skill 从选题到交付全搞定 (X 帖)
- **Content**: 7 个 Codex Skills：Agent Reach(选题)/opencli(资料搜集)/cheat-on-content(爆款判断)/ljg-plain(白话表达)/guizang-social-card(封面)/ian-xiaohei-illustrations(IP 配图)/kami(文档交付)
- **Patterns**: [[Codex Skills]] [[内容创作]] [[选题]] [[封面设计]]

---

## [2026-07-19] indie-hub-loop-engineering-pro-con ingest

- **Source**: [Loop Engineering，应该赞成还是反对？](https://mp.weixin.qq.com/s/Jt3YDLxcygO7xO0B2IOdjw) (若飞/JiaGouX)
- **Images**: 3 张 → `images/indie-hub-loop-engineering/`
- **Content**: Loop Engineering 有条件赞成：73.2%人跟随 AI 错误建议（Cognitive Surrender），任务准入四条件（目标清楚/可验证/可撤回/长期维护），控制面写进协议，规则变更要慢于执行 Loop，四步上线（复盘→影子→候选→低风险）
- **Patterns**: [[Loop Engineering]] [[Cognitive Surrender]] [[Harness]] [[渐进放权]]

---

## [2026-07-19] indie-hub-two-traffic-words ingest

- **Source**: [两个流量暴涨的词](https://mp.weixin.qq.com/s/u1bZA6fpQ1CImxRaQGtUsg) (小拾)
- **Images**: 3 张 → `images/indie-hub-two-traffic-words/`
- **Content**: Google Trends 发现两个流量暴涨词：palworld 1.0 breeding guide、doki doki dialog generator，GitHub 有开源可研究包装
- **Patterns**: [[流量挖掘]] [[Google Trends]] [[独立开发]]

---

## [2026-07-19] indie-hub-tech-lead-ai ingest

- **Source**: [AI 编程：未来只需要 Tech Lead 级别的开发人员](https://mp.weixin.qq.com/s/toVFeAdLqxQjzs2w0c1dCA) (少个分号)
- **Images**: 1 张 → `images/indie-hub-tech-lead-ai/`
- **Content**: AI 编程时代团队结构变化：金字塔→扁平，初中级开发被替代，Tech Lead 不可替代（架构设计/需求拆解/跨团队沟通），未来最值钱的是会跟 AI 协作+做技术决策的人
- **Patterns**: [[Tech Lead]] [[AI 编程]] [[团队结构变化]] [[初级开发被替代]]

---

## [2026-07-18] indie-hub-cowrite ingest

- **Source**: [Cowrite 上线，给 Codex 装上可视化创作工作台](https://mp.weixin.qq.com/s/sRL8J9l_iejTwH83hYqXUQ) (数字生命卡兹克)
- **Images**: 12 张 → `images/indie-hub-cowrite/`
- **Content**: Cowrite 可视化写作工作台，封装 10+ Skill 成 GUI，配图/排版/PPT/飞书发布，支持 Claude Code/Workbuddy
- **Patterns**: [[Cowrite]] [[Codex Skill]] [[可视化写作工具]] [[飞书 CLI]]

---

## [2026-07-17] indie-hub-architecture-diagram ingest

- **Source**: [又一个神级画图 Skill 开源，再见 draw.io！](https://mp.weixin.qq.com/s/WtBGpFuCxUfEZd2YjdTXEw) (梦想 de 星空)
- **Images**: 10 张 → `images/indie-hub-architecture-diagram/`
- **Content**: architecture-diagram-generator（6.3k+ Stars）画架构图 Skill + process-flow-diagram-generator 画流程图，支持 Cursor/Claude Code/Windsurf，HTML 输出内置导出
- **Patterns**: [[架构图生成]] [[流程图生成]] [[Claude Code Skill]] [[draw.io 替代]]

---

## [2026-07-15] indie-hub-xiaohongshu-workbench ingest

- **Source**: [GitHub - xiaohongshu-ai-workbench](https://github.com/nihe0909/xiaohongshu-ai-workbench) (王梦珂 X 帖)
- **Content**: 小红书运营 AI 工作台，6 个 Codex Skills（suite/title/profile/topic-planner/comment-reply/conversion-path）
- **Patterns**: [[小红书运营]] [[Codex Skills]] [[内容运营]] [[个人 IP]]

---

## [2026-07-15] indie-hub-agentic-loop ingest

- **Source**: [Agentic Loop：三个循环](https://mp.weixin.qq.com/s/RbMg_AXzOTtf3tcQnoThzQ) (Robert Ross)
- **Images**: 1 张 → `images/indie-hub-agentic-loop/`
- **Content**: Agent 三个循环：推理循环（调用 LLM API）、工具循环（执行工具调用）、人类循环（审批/拒绝工具调用），Temporal 解决持久化问题
- **Patterns**: [[Agentic Loop]] [[推理循环]] [[工具循环]] [[人类循环]] [[agentic-engineer]]

---

## [2026-07-15] indie-hub-pm-skills-rebuild ingest

- **Source**: [用完全网最火的 PM Skills，我决定把 163 个 Skill 推倒重做](https://mp.weixin.qq.com/s/TPbC9HPDvx-fGujacY7hcQ) (空格丶)
- **Images**: 13 张配图 → `images/indie-hub-pm-skills-rebuild/`
- **Content**: Skill 2.0 体系：Plugin/Command/Skill/Hooks 四层，pm-skills 案例，skill-plugin-architect 工具
- **Patterns**: [[Skill 2.0]] [[Plugin]] [[Command]] [[Hooks]]

## [2026-07-15] indie-hub-feishu-agent-os ingest

- **Source**: [7 个案例把飞书用作 Agent 的操作系统](https://mp.weixin.qq.com/s/rDcT6xFqHAkNUzwDuC5tBA) (空格丶)
- **Images**: 13 张配图 → `images/indie-hub-feishu-agent-os/`
- **Content**: 7 个案例：AAMP 协议/Bridge/HyperFrames/GEO 诊断等，飞书作为 Agent 操作系统
- **Patterns**: [[飞书]] [[Agent 操作系统]] [[AAMP 协议]]

## [2026-07-15] indie-hub-onepod-skills ingest

- **Source**: [小宇宙播客也能转文章了！开源 OnePod 全套 Skills](https://mp.weixin.qq.com/s/kRrTqdWHmMV5yb7vrQ6Mww) (空格丶)
- **Images**: 10 张配图 → `images/indie-hub-onepod-skills/`
- **Content**: OnePod 6 个 Skill 开源：youtube-feed/字幕提取/内容提炼/主控编排/口播脚本/小宇宙转文章
- **Patterns**: [[OnePod]] [[播客转文字]] [[Skill 编排]] [[Loop Engineering]]

## [2026-07-15] indie-hub-loop-engineer ingest

- **Source**: [开始 Loop Engineer 之前，请先把 loop、hook、goal 用好](https://mp.weixin.qq.com/s/RWs-wFHYwtyC43-RehoJDw) (空格丶)
- **Images**: 10 张配图 → `images/indie-hub-loop-engineer/`
- **Content**: loop/hook/goal 三大能力详解+实践案例，Loop Engineering 完整 6 模块
- **Patterns**: [[Loop Engineering]] [[hook 机制]] [[goal 驱动]]

## [2026-07-15] indie-hub-social-media-skill ingest

- **Source**: [我用 Agent Skill 搭了一套社媒监控系统](https://mp.weixin.qq.com/s/1_ugBJwHEEPuLw_baP-0zQ) (空格丶)
- **Images**: 5 张配图 → `images/indie-hub-social-media-skill/`
- **Content**: 社媒监控系统 4 个 Skill：小红书账号分析/爆款搜索/公众号爆款/监控日报
- **Patterns**: [[社媒监控]] [[Agent Skill]] [[内容分析]]

## [2026-07-15] indie-hub-knowledge-mgmt-skills ingest

- **Source**: [50 个知识管理 Skill，帮你打造 AI 生产力系统](https://mp.weixin.qq.com/s/xU6T2GWL6TiFAFEwsfcgew) (空格丶)
- **Images**: 4 张配图 → `images/indie-hub-knowledge-mgmt-skills/`
- **Content**: Read Buddy(19) + Design Buddy(19) + Creator Buddy(5) 三大 Skill 仓库，覆盖阅读→整理→创作全链路
- **Patterns**: [[知识管理]] [[AI 生产力]] [[Skill 系统]]

## [2026-07-15] indie-hub-obsidian-writing-skill ingest

- **Source**: [Obsidian 入门 40：把我的写作工作流 Skill 免费分享给你](https://mp.weixin.qq.com/s/26E9jSCWquHB1_efWTPBFQ) (林大友)
- **Images**: 9 张配图 → `images/indie-hub-obsidian-writing-skill/`
- **Content**: wechat-writer（五角色写作天团）+ wechat-director（三步出图），双 Skill 系统，开源在 GitHub
- **Patterns**: [[Skill 设计]] [[写作工作流]] [[多 Agent 协作]] [[checkpoint 机制]]

## [2026-07-14] indie-hub-jason-ai-blogger ingest

- **Source**: [一人公司、半年营收百万，算法工程师转型 AI 博主全复盘](https://mp.weixin.qq.com/s/HAsP5MRk15x_WkrajRglQA) (游牧岛 NEXT)
- **Images**: 14 张配图 → `images/indie-hub-jason-ai-blogger/`
- **Content**: 算法工程师 Jason 转型 AI 博主之路，一年半探索+半年跑通 MCN 商业模式
- **Patterns**: [[数字游民]] [[一人公司]] [[MCN]] [[内容变现]] [[AI 博主]]

## [2026-07-02] prompt-to-harness ingest

- **Source**: [从 Prompt 到 Harness：一文看懂 AI 工程的四次跃迁](https://mp.weixin.qq.com/s/ERajPSZ6vG5LYqtLftfTfw) (瑜的安全谷)
- **Images**: 22 张配图 → `images/prompt-to-harness/`
- **Content**: 大模型应用发展四阶段（提示词工程→工具调用→上下文工程→Harness 工程），Harness = Model + Harness，6 大核心能力
- **Patterns**: [[harness-engineering]] — AI 工程四次跃迁，Harness 工程 = Agent 的心脏

## [2026-06-26] codex-claude-shortcuts registered

- **Codex/Claude 快捷指令速查表** → 资源：[shangtianqiang.github.io/codex-claude-shortcuts](https://shangtianqiang.github.io/codex-claude-shortcuts/)
  - 67 条快捷指令，Win/Mac 双平台标注，支持中英文搜索过滤
  - 覆盖 Codex CLI 会话控制/任务代码/调试审查/沙箱文件/扩展 UI，Claude Code 斜杠命令/终端快捷键/内联快捷键/Agent 快捷方式

## [2026-06-26] loop-engineering-critique wiki-ingest

- **Source**: [Loop Engineering 批判：一个被过度炒作的技术名词](https://mp.weixin.qq.com/s/2HugtDY6FTAty4eTD6Tzag) (飞天闪客)
- **Images**: 15 张配图 → `images/loop-engineering-critique/`
- **Patterns**: [[loop-engineering-critique]] — Loop Engineering 溯源三波炒作（Boris→Peter→Addy），本质是定时任务包装，五组件框架缺陷分析，KOL 利益驱动下的技术名词膨胀现象
- **Note**: 核心洞察—看清词源，回归本质，比追逐新概念重要

## [2026-06-23] infinite-story-engine wiki-ingest

- **Source**: [我造了一台全自动烧 Token 的无限故事引擎](https://mp.weixin.qq.com/s/baWcDi2Q8_NNlRRuqe7zsw) (陌尘在长脑子里了)
- **Note**: Multi-agent 模拟驱动的无限故事引擎，互动小说 APP

## [2026-06-27] ai-programming-structured-requirements wiki-ingest

- **Source**: [大多数团队 AI 编程都卡在结构化需求上](https://mp.weixin.qq.com/s/jNCVsXmzDEG_TrKKZbmUZg) (少个分号)
- **核心洞察**: 需求颗粒度要大、结构化四要素、原型不可缺少、AI 反讲验证

## [2026-06-27] seo-7-google-signals wiki-ingest

- **Source**: [Google SEO 7 大排名信号](https://mp.weixin.qq.com/s/MxKBpXCoEs1pwRX1Ti5sqg) (SlowGrowth)
- **归档**: indie-hub 专栏 — Google 已确认 7 大排名信号：反向链接/搜索意图/新鲜度/HTTPS/移动友好/加载速度/侵入广告

## [2026-06-26] ai-cross-border-ecommerce-research wiki-ingest

- **Source**: [莆、广系跨境电商独立站卖家 AI 细学手册](https://mp.weixin.qq.com/s/b8OZwmQ8u18UBQjkslweYQ) (GOD 哥)
- **归档**: indie-hub 专栏 — 市场/用户/竞品/趋势四大研究框架，AI 整合多平台商业情报

## [2026-06-25] skill-symlink-management 新增

- **Pattern**: [[skill-symlink-management]] — Skills 极客管理方式：软链接工作流，项目内安装而非全局，三步操作让 Agent 帮你干

## [2026-06-25] codex-content-creation-workflow 新增

- **Pattern**: [[codex-content-creation-workflow]] — Codex 中文内容创作者 10 个顶级 Skills，按内容生产线排序：选题/调研/写作/去 AI 味/封面/卡片/信息图/HTML

## [2026-06-25] content-arbitrage-pattern 新增

- **Pattern**: [[content-arbitrage-pattern]] — 跨境内容搬运套利，三招体系 + 一鱼五吃
- **归档**: indie-hub 专栏

## [2026-06-22] ai-productivity-not-website wiki-ingest

- **Source**: [核心不是网站而是利用 AI](https://mp.weixin.qq.com/s/SMeBQGzKviWWKFL-Ccmi1w) (zlbigger)
- **Pattern**: [[ai-productivity-tool-not-the-goal]] - AI 是生产力工具，替换工作流，更快验证

## [2026-06-22] ai-website-passive-income wiki-ingest

- **Source**: [利用 AI 给自己做个网站给养老吧](https://mp.weixin.qq.com/s/rIu6Efw7m54FENXEvqtvyg) (zlbigger)
- **Pattern**: [[ai-agent-content-farm]] - AI Agent 内容农场，躺赚模式

## [2026-06-21] hidden-asset-inheritance wiki-ingest

- **Source**: [隐性资产传承](https://) (小鹅劳斯)
- **Pattern**: [[hidden-asset-inheritance]] - 金钱工具论、机会准备论、城市杠杆、隐性资产传承

## [2026-06-21] first-bucket-consumer-to-producer wiki-ingest

- **Source**: [第一桶金从消费者到生产者](https://) (小鹅劳斯视频文案)
- **Pattern**: [[first-bucket-consumer-to-producer]] - 第一桶金来自消费到生产的转变，任何一端形成优势实现套利

## [2026-06-21] ajie-money-not-important wiki-ingest

- **Source**: [对话阿杰|30 岁以前，挣钱不重要](https://mp.weixin.qq.com/s/KbF1g3W0KF616jDaAfbUxQ) (小鹅/阿杰)
- **Pattern**: [[ajie-money-not-important]] - 信息来源>资金，项目选择三维，优秀创业者三特质

## [2026-06-21] five-days-near-dropout wiki-ingest

- **Source**: [退学边缘的五天里，我得到了一份让我复用终身的资产](https://mp.weixin.qq.com/s/_LMqkF7tJ1kiIZiTDIuLnQ) (小鹅劳斯)
- **Pattern**: [[five-days-near-dropout]] - 重大决策前多问，预见极端风险，短线思维的危害

## [2026-06-21] city-second-birth wiki-ingest

- **Source**: [换个城市，相当于二次投胎](https://mp.weixin.qq.com/s/oMY2FWh-ztDDLX-7Jd9QbA) (小鹅)
- **Pattern**: [[city-second-birth]] - 换个城市逃脱原生家庭惯性，选择新的人生算法

## [2026-06-21] private-domain-arrogance wiki-ingest

- **Source**: [我想不通，原来真的会有人讨厌挣钱…](https://mp.weixin.qq.com/s/2FxSbLu6KxntpKItu7EIsg) (小鹅劳斯)
- **Pattern**: [[private-domain-arrogance]] - 私域傲慢 vs 微商偏见，做好私域+社群的触达率和终身价值

## [2026-06-21] knowledge-payment-value wiki-ingest

- **Source**: [花了五千块学做公众号，感觉被套路了…](https://mp.weixin.qq.com/s/PtcJHya5nJg5N2VwLcktTA) (小鹅劳斯)
- **Pattern**: [[knowledge-payment-value]] - 知识付费三目的三坑，选课三层自我审视

## [2026-06-21] refutation-personality wiki-ingest

- **Source**: [注定贫穷的性格——反驳性人格](https://mp.weixin.qq.com/s/MnNS0M_qEa6PD2zDkUCARQ) (小鹅劳斯)
- **Pattern**: [[refutation-personality]] - 反驳性人格注定贫穷，先听逻辑再判断，保持空杯心态

## [2026-06-21] question-reveals-tier wiki-ingest

- **Source**: [问的每个问题，其实都在暴露你的段位](https://mp.weixin.qq.com/s/2abGj6OnqJAUGZGN66LMrQ) (小鹅劳斯)
- **Pattern**: [[question-reveals-tier]] - 结构化提问体现逻辑能力，问对问题比找到答案更重要

## [2026-06-21] ninth-month-recap wiki-ingest

- **Source**: [鹅的九月复盘](https://mp.weixin.qq.com/s/SvdCOX24wwAC5MnQrwgXbg) (小鹅劳斯)
- **Pattern**: [[ninth-month-recap]] - 解决问题的能力决定命运，超级个体必须学会外放

## [2026-06-21] social-intro-and-king-of-oneself wiki-ingest

- **Source**: [士为知己者死（上）](https://mp.weixin.qq.com/s/7nx6_Ga0JmDw1lfj_nXzrA) (小鹅劳斯)
- **Pattern**: [[social-intro-and-king-of-oneself]] - 向上社交艺术，自我介绍是关键，够用指数，多种种子

## [2026-06-21] income-structure-four-certainties wiki-ingest

- **Source**: [对话杨涛：知识付费防坑指南](https://mp.weixin.qq.com/s/Y8eDZI_ZO0YO0wonj8g_5w) (小鹅/杨涛)
- **Pattern**: [[income-structure-four-certainties]] - 收入结构要健康，四个确定性判断项目，望闻问切防坑

## [2026-06-21] money-shame-and-ai-tool wiki-ingest

- **Source**: [对话虎牙：年轻人，拒绝谈钱羞耻](https://mp.weixin.qq.com/s/uiiIYhAHyboBde9c1u4Zew) (小鹅劳斯对话虎牙)
- **Pattern**: [[money-shame-and-ai-tool]] - 拒绝谈钱羞耻，AI 是工具不能神化，创业趁早试错成本低

## [2026-06-21] four-layer-filter wiki-ingest

- **Source**: [大多数人成不了事儿的原因，就一句话](https://mp.weixin.qq.com/s/Zl6UbmtN9KSKWQ-GI4k58A) (小鹅劳斯)
- **Pattern**: [[four-layer-filter]] - 看见→相信→动手→坚持，市场奖励通过四层筛选的人

## [2026-06-21] ai-writing-micro-business wiki-ingest

- **Source**: [最适合互联网新手的小项目——AI 写作](https://mp.weixin.qq.com/s/2BC2eE1R-m-d_snkvz8wKA) (小鹅劳斯)
- **Pattern**: [[ai-writing-micro-business]] - AI 写作市场洞察+知识付费筛选原则

## [2026-06-21] cannot-play-beyond-character wiki-ingest

- **Source**: [打不出来性格以外的球](https://mp.weixin.qq.com/s/JnXpVzhDjtsmGUPVGQnWLA) (王紫菜)
- **Pattern**: [[cannot-play-beyond-character]] - 具体问题都是性格投射，真正稀缺的是穿过性格那道坎

## [2026-06-21] investment-taste wiki-ingest

- **Source**: [投资中的品味&人的品性](https://mp.weixin.qq.com/s/Blv18YQ4oYsTYioS8JR5Dg) (张秋兴)
- **Pattern**: [[investment-taste]] - 品性>能力，靠谱是投资前置条件，大道至简

## [2026-06-21] single-threaded-imagination wiki-ingest

- **Source**: [退休么](https://mp.weixin.qq.com/s/1SAU9_Jgxa1NqVK1yJG9Pg) (王紫菜)
- **Pattern**: [[single-threaded-imagination]] - 单线程想象的未来经不起推敲，真正的生活远比想象复杂

## [2026-06-21] principles-are-cheap wiki-ingest

- **Source**: [道理重要，还是赚钱重要？](https://mp.weixin.qq.com/s/iynfTqFzUmfm2p5NkQz1Nw) (王紫菜)
- **Pattern**: [[principles-are-cheap]] - 道理在哪都是最廉价的，赢了道理输了感情

## [2026-06-21] trust-quantifiable wiki-ingest

- **Source**: [再谈信任](https://mp.weixin.qq.com/s/yjtMOv0gFZ0D656uVISQ4Q) (王紫菜)
- **Pattern**: [[trust-quantifiable]] - 信任可以量化，有衡量标准，有极强的复利

## [2026-06-21] cognition-outside-money wiki-ingest

- **Source**: [认知外的钱](https://mp.weixin.qq.com/s/uGiNnlw6ykNQQaRi4Itbjw) (王紫菜)
- **Pattern**: [[cognition-outside-money]] - 无法赚到认知以外的钱，面对看不懂的机会先别急着下结论

## [2026-06-21] below-iceberg wiki-ingest

- **Source**: [我为什么更愿意聊冰山之下的内容](https://mp.weixin.qq.com/s/cvYc1GAagyAj3jOZMJPKZw) (王紫菜)
- **Pattern**: [[below-iceberg-thinking]] - 冰山之下是底层逻辑，认知差比执行更重要，信任是核心资产

## [2026-06-21] shenzhen-tennis-court wiki-ingest

- **Source**: [在深圳做了两片网球场](https://mp.weixin.qq.com/s/ZJTzgh6wC7jfp2I4ZAa3YA) (王紫菜)
- **Pattern**: [[execution-speed-trust]] - 执行速度，信任破裂立即切割，世界奖励积极主动的人

## [2026-06-21] no-mate-worship wiki-ingest

- **Source**: [不要乱拜码头](https://mp.weixin.qq.com/s/-K13EeWEDv0W5929txa3mA) (王紫菜)
- **Pattern**: [[deep-trust-relationship]] - 信任稀缺性，克制让人脉发挥最大作用，10 倍比 2 倍更容易

## [2026-06-21] wiki-ingest: no-partner-startup + luck-and-mysticism

- **Sources**:
  - [创业不要合伙！！！](https://mp.weixin.qq.com/s/9fIs47-ZsFHVFwEYdX_Ahg) (小鹅劳斯)
  - [运气和玄学](https://mp.weixin.qq.com/s/V1eWrG-chA4gh3AV8sAb7A) (小鹅劳斯)
- **Patterns**:
  - [[solo-startup]] - 创业不要合伙，定期分钱不分股权，掌握稀缺资源
  - [[life-anti-fragility]] - 多重支点，时间周期拉长运气归零，吃透 vs 浅尝辄止

## [2026-06-19] agent-reach registered

- **Agent Reach** → product: [[agent-reach]]
  - 34,390 Stars, 2,745 Forks
  - AI Agent 多平台搜索工具（Twitter/Reddit/YouTube/GitHub/Bilibili/小红书/微信公众号）
  - 安装：pipx install https://github.com/Panniantong/agent-reach/archive/main.zip
  - ⚠️ 微信公众号支持：需从 v1.3.0 手动复制 wechat.py 到 v1.5.0

## [2026-06-17] ai-basic-concepts wiki-ingest

- **Source**: [一篇文章讲清楚 AI 基础概念](https://mp.weixin.qq.com/s/96bg1YgNQZsR8Q9cMdEMiw) (Harry)
- **Images**: 无外部图片（微信内置图）
- **Patterns**: [[ai-concepts-map]] - AI 概念关系图谱：LLM→Agent→Skill→RAG→Harness
- **Note**: 大部分概念已有，文章主要是梳理关系

## [2026-06-16] saas-payment-methods wiki-ingest

- **Source**: [用户更倾向于选择 Creem 而不是 Paypal](https://mp.weixin.qq.com/s/2ehAIv_X_0_R1YUtsxF3Og) (吴就业)
- **Images**: 无外部图片（微信内置图）
- **Patterns**: [[saas-payment-provider-comparison]] - Creem vs PayPal 费用对比、用户选择数据、EU VAT 影响
- **Products**: [[creem]], [[paypal]], [[wise]]

## [2026-06-16] WeChat archives completed

- **claude-code-shortcuts.md** → source: Claude Code 快捷键 (Jay 的觉醒之旅)
- **gefei-seo-long-tail.md** → source: 哥飞 SEO 教程：新词老词策略
- **Patterns**: long-tail-reverse-eating-main-keyword, seo-new-vs-old-keyword, seo-homepage-signal, seo-roi-analysis
- **Note**: 两篇微信文章均无外部图片（微信内置图），无需本地化

## [2026-06-14] llm-for-i-report registered

- **LLM for i-Report** → product: [[llm-for-i-report]]
  - 0 Stars, Python
  - 专为 i 人设计的低阻力碎片化记录与智能汇报工具，命令行记录 Done/Todo，LLM 一键生成日/周/月报

## [2026-06-14] one-job-one-resume registered

- **One-Job-One-Resume** → product: [[one-job-one-resume]]
  - 10 Stars, Python
  - 一岗一件定制化简历，帮助应届生精准展示与目标职位匹配度

## [2026-06-14] legado registered

- **legado (阅读 3.0)** → product: [[legado]]
  - gedoor/legado: 46,891 Stars, 5,777 Forks
  - 开源 Android 阅读器，自定义来源阅读网络小说
  - 用户 fork: FountainChan/legado

## [2026-06-14] tgo registered

- **tgo** → product: [[TGO]] (tgoai/tgo)
  - 495 Stars, 96 Forks, TypeScript
  - 开源 AI Agent 客服平台：多渠道接入、RAG 知识库、Agent 编排、人工协作
  - 核心提取：Web Widget + RAG 知识库 + MCP 工具 → 可作为网站智能客服

## [2026-06-13] More sources processed

- **code-x-lof-arbitrage.md** → patterns: [[ai-replaces-junior-dev]], [[lof-arbitrage]]
- **go-stock.md** → product: [[go-stock]]
- **ai-website-cloner-template.md** → patterns: [[ai-website-cloning]], [[parallel-agent-build]]

## [2026-06-13] Bulk processing

- **geju-skill.md** → pattern: [[geju-skill]]
- **flipbook-canvas.md** → product: [[flipbook-canvas]]
- **ddd-harness-microservices.md** → product: [[ddd-harness-microservices]]
- **ai-era-wealth-creation.md** → pattern: [[wealth-leap-formula]]
- **claude-prompt-strategies.md** → patterns: [[structured-prompt]], [[first-principles-reasoning]], [[multi-perspective-validation]]

## [2026-06-13] ai-agent-team-9-stages

- **Source**: [从零搭建 AI Agent 团队：9 个阶段](https://mp.weixin.qq.com/s/UIEzO9_w06iRB7qpULnIQA)
- **Images**: none (text-only article)
- **Patterns**: agent-loop, context-engineering, typed-tool-schema, isolated-sub-agent, orchestrator-pattern, shared-task-list, memory-persistence-sandbox, evaluation-pipeline, permissions-file
- **Products**: Anthropic-Claude (编排器用 Opus, 子 Agent 用 Sonnet/Haiku)
- **Concepts**: multi-agent-architecture, agent-team

## [2026-06-13] ai-local-brain

- **Source**: [一个 Obsidian、三个入口、一台常驻 Mac：我的 AI 个人工作流](https://mp.weixin.qq.com/s/m_y0k7Gm15vZn9EVHgyUEQ) (kaitox)
- **Images**: 5 images → `sources/images/ai-local-brain/` (already existed)
- **Patterns**: local-data-backbone, always-on-mac, three-entry-points, four-layer-workflow, skill-based-integration, lan-nas-access
- **Products**: codex, hermes-agent, obsidian, futu
- **Fix**: date 格式修正 (2026 年 6 月 1 日 10:00 → 2026-06-01)

## [2026-06-13] agent-skill-iterative-writing

- **Source**: [Agent skill 迭代式编写实战](https://mp.weixin.qq.com/s/59Z2eVOg914_bpRD6-WsYg) (物流技术团队)
- **Images**: 16 images (001.gif, 002.webp, 003-016.png, 010.gif, 013.jpg) → `sources/images/agent-skill-iterative-writing/`
- **Patterns**: progressive-disclosure, decision-tree, negative-constraint-with-alternative, self-review-mechanism, eval-mechanism, faas-analogy, skill-file-structure
- **Products**: skill-creator, skill-judge, skills-sh, Claude-Skills, Agent-Skills, Cursor, OpenCode, Qoder, LangGraph, ReAct
- **Concepts**: agent-skill

## [2026-05-29] init: 初始化 wiki 结构

- 创建 `docs/md/wiki/` 目录结构（concepts/、products/、patterns/、comparisons/、entities/、summaries/、synthesis/、sources/）
- 创建 `docs/md/wiki/index.md`（分类索引 + 当前知识体系概览）
- 创建 `docs/md/wiki/log.md`（本文件）
- 注入 schema 约定到本项目 AGENTS.md
- 首期收录：llm-wiki 模式本身 + 3 个核心插件 + 2 个专栏入口
- 后续来源：公众号抓取、skill 蒸馏、HV 分析报告

## [2026-06-03] ingest: Pensieve 知识库归档

- 创建 `columns/agentic-engineer/pensieve/` 目录（含 index.md 入口）
- 将 `columns/agentic-engineer/11-pensieve-architecture.md` 移入 `columns/agentic-engineer/pensieve/pensieve-architecture.md`（Pensieve 架构深度分析）
- Pensieve 四层架构：sources/（原始原文）、summaries/（精读摘要）、concepts/（知识页）、artifacts/（产出物）
- 更新 wiki/index.md 分类索引

## [2026-06-01] ingest: 让 AI 站在我全部数据上

- 归档《让 AI 站在我全部数据上》公众号长文至 sources/ai-local-brain.md（原始原文）
- 精读摘要写入 summaries/ai-local-brain.md
- 知识提炼写入 concepts/ai-local-brain.md（Wiki 概念页）
- 下载 6 张配图至 images/ai-local-brain/
- 内容摘要：Obsidian 本地知识库 + 常驻 Mac + 微信/Codex Mobile/Obsidian Sync 三入口 + Skill 系统，四层架构实现 AI 持续帮我
- 注：sources/ = 原始原文（不可变），summaries/ = 精读摘要（LLM 重写），concepts/ = 提炼知识页

## [2026-06-04] ingest: Auto-PPT Harness 分析

- 归档 GitHub Auto-PPT 仓库至 sources/auto-ppt-harness.md
- 内容摘要：React 代码写 PPT 的 Harness，一仓库多套 PPT，Annotated 三字段，固定 1920×1080 画布，双反馈循环（Content loop + Layout loop），28 Stars
- 分类：products/

## [2026-06-04] ingest: Claude Cookbooks 官方菜谱集

- 归档 GitHub claude-cookbooks 至 sources/claude-cookbooks.md
- 内容摘要：Anthropic 官方 Claude 使用菜谱，Jupyter Notebook 示例，44.9k Stars，涵盖 Tool Use、RAG、Multi-modal、Prompt Caching 等
- 分类：resources/

## [2026-06-04] ingest: AI 研发自动化 Wiki+Skill 包

- 归档公众号《AI 研发自动化：Wiki 知识库+技能包》至 sources/ai-rd-automation-wiki-skill.md
- 32 张配图本地化至 images/ai-rd-automation-wiki-skill/（3MB）
- 精读摘要写入 summaries/ai-rd-automation-wiki-skill.md
- 知识提炼写入 concepts/ai-rd-automation-wiki-skill.md（与 [[llm-wiki]]/[[harness-engineering]]/[[ai-local-brain]] 关联）
- 内容摘要：阿里哥伦实战——LLM-Wiki + 6 大领域 Skill（写方案/写代码/评审/测试/答疑/排障）+ Harness 规则体系（门禁/编排/护栏/回滚），目标“用户给 PRD，剩下全交给 agent"
- AGENTS.md 同步新增“稍后读”流程规范（触发词/文件/格式/反例）

## [2026-06-04] ingest: 40 种顶级思维模型

- 归档掘金《40 种顶级思维模型》至 sources/40-thinking-models.md
- 41 张配图本地化至 images/40-thinking-models/（1MB）
- 内容摘要：40 个模型分 8 大能力模块（学习力 6/思考力 4/创造力 5/设计力 5/共情力 5/故事力 5/领导力 5/整合力 5），每个给“一句话应用”
- 分类：思维模型/

## [2026-06-04] fix: sidebar.js extractTitle 读取 frontmatter title

- P0 修复：`docs/.vitepress/sidebar.js` 的 `extractTitle()` 改为优先读 frontmatter title，其次 H1，最后 fallback 文件名
- 影响：22/47 个无 H1 文件的侧边栏标题立刻显示 frontmatter 工整标题（如 `(第二章 抽象）.md` → `(第二章 抽象）`）
- 待办：P1 清理 4 组同名重复文件 + P2 命名规范化

## [2026-06-04] ingest: MyCC AI 研究机器（四层架构）

- 归档 X 推文「MyCC」至 sources/mycc-notebooklm-obsidian.md
- 内容摘要：Claude Code + NotebookLM + Obsidian 四层研究流水线，执行层/定制层/分析层/记忆层，30 分钟搭建，越用越懂你
- 分类：patterns/

## [2026-06-04] ingest: COSS UI + HeroUI 组件库对比

- 归档 X 推文「两个比 shadcn/UI 更漂亮的组件库」至 sources/coss-heroui.md
- 内容摘要：COSS UI（Base UI，简洁考究，484 Particles）+ HeroUI（React Aria，色彩鲜艳，theme 丰富，MCP + Agent Skills）
- 分类：products/

## [2026-06-04] ingest: LLM Wiki 产品深入分析

- 归档 X 推文「登记资源：LLM Wiki」至 sources/llm-wiki-product.md
- 下载 3 张配图至 images/llm-wiki/（logo.jpg、overview.jpg、llm_wiki_arch.jpg）
- 内容摘要：Karpathy 方法论工程化实现，跨平台桌面应用，两步 Chain-of-Thought 入库，4 信号知识图谱 + Louvain 社区发现，Deep Research + Chrome 剪藏，本地 HTTP API + Agent Skill，Obsidian 零迁移
- 10.3k Stars，1.3k Forks，v0.4.19

## [2026-06-04] ingest: GenericAgent 自我进化 Agent 框架

- 归档 GitHub GenericAgent 至 sources/genericagent.md
- 内容摘要：3K 行种子代码，9 原子工具，~100 行 Agent Loop，5 层记忆系统，自主固化为 Skill，6x Token 节省，12.5k Stars
- 分类：concepts/

## [2026-06-04] ingest: DDD Harness Microservices 样板

- 归档 GitHub ddd-harness-microservices 至 sources/ddd-harness-microservices.md
- 内容摘要：Java 11 / Spring Boot + Vite / Vue 3 全栈，DDD 四层架构（adapter/application/domain/infrastructure），service-bff + service-base + service-domain-demo
- 分类：patterns/

## [2026-06-04] ingest: Yao Open Skills 公开 Skill 合集

- 归档 GitHub yao-open-skills 至 sources/yao-open-skills.md
- 内容摘要：OpenYao Skill 合集，1.1k Stars，yao-expert-skill（行业学习）、yao-crux-skill（主次矛盾）、yao-bayesian-skill（贝叶斯决策）等
- 分类：patterns/

## [2026-06-04] ingest: ky-design-to-html 视觉还原 Skill

- 归档 GitHub ky-design-to-html-skill 至 sources/ky-design-to-html-skill.md
- 内容摘要：UI 截图转 HTML/CSS，拆解→资产分离→画布适配→截图验证→误差修正，57 Stars
- 分类：patterns/

## [2026-06-04] ingest: weread-exporter 微信读书全本导出

- 归档 GitHub weread-exporter 至 sources/weread-exporter.md
- 内容摘要：Playwright + Canvas fillText Hook 提取微信读书全本正文（含付费书），输出 Markdown，47 Stars
- 分类：products/

## [2026-06-04] ingest: 5 个 AI UI 设计 Skill

- 归档 GitHub 5 个项目至 sources/
  - taste-skill.md：AI 前端防丑 Skill 合集，34.1k Stars，三档旋钮（VARIANCE/MOTION/DENSITY）
  - web-designer-plugin.md：48 个 Award 级设计模式，参考 38 个优秀网站，43 Stars
  - emil-kowalski-skill.md：UI 细节打磨，交互/动效/组件状态精致化，2.1k Stars
  - magic-slide.md：HTML 演示稿生成，Magic Move 平滑转场，PipeLLM 图生，147 Stars
  - awesome-design-md.md：72+ 品牌 DESIGN.md 集合，AI 按风格生成界面，87.8k Stars
- 分类：patterns/

## [2026-06-04] ingest: guizang-social-card-skill 小红书图文/公众号封面对

- 归档 GitHub guizang-social-card-skill 至 sources/guizang-social-card-skill.md
- 内容摘要：Claude Code / Codex 小红书图文 + 公众号封面对生成，Editorial × Swiss 双视觉系统，28 版式骨架，10 主题预设，3k Stars
- 分类：patterns/

## [2026-06-04] ingest: skillshare 跨平台 Skills 同步管理

- 归档 GitHub skillshare 至 sources/skillshare.md
- 内容摘要：一个命令同步 Skills 到 60+ AI CLI 平台（Claude Code/Codex/OpenClaw/OpenCode 等），内置安全审计，2.1k Stars
- 分类：patterns/

## [2026-06-04] ingest: ai-website-cloner-template AI 网站克隆模板

- 归档 GitHub ai-website-cloner-template 至 sources/ai-website-cloner-template.md
- 内容摘要：输入 URL 用 AI 克隆网站为 Next.js 代码，/clone-website 单命令，Reconnaissance→Component Specs→Parallel Build→QA，16.4k Stars
- 分类：patterns/

## [2026-06-04] ingest: go-stock AI 赋能股票分析工具

- 归档 GitHub go-stock 至 sources/go-stock.md
- 内容摘要：AI 赋能股票分析，市场/个股情绪分析，AI 热点资讯分析，K 线技术指标，支持 A 股/港股/美股，6.1k Stars
- 分类：products/

## [2026-06-04] ingest: AiToEarn AI 全自动自媒体内容变现平台

- 归档 GitHub AiToEarn 至 sources/aitoearn.md
- 内容摘要：AI 内容生产 + 全平台分发（抖音/小红书/B 站/TikTok 等）+ 自动互动运营 + CPS/CPM 变现，Monetize/Publish/Engage/Create 四大 Agent，18.2k Stars
- 分类：products/

## [2026-06-04] ingest: geju（格局）Skill，专治 Codex 过度谨慎

- 归档 hai-stack/geju Skill 至 sources/geju-skill.md
- 内容摘要：专治 Codex “苟帝”综合征，8 种打开格局打法（从终局倒推/零历史包袱/杀错误概念/十倍问题/反向约束等），触发词「格局打开」，48 Stars（hai-stack）
- 分类：patterns/

## [2026-06-04] ingest: flipbook-app，点击探索 AI 生成知识树

- 归档 GitHub flipbook-app 至 sources/flipbook-app.md
- 内容摘要：长按图片任意位置，系统联网搜索相关内容，生成带标注的子图，层层递进，无限探索；支持 OpenAI/Nano Banana/Seedream 多图生引擎，语音叙事，静态网站导出，142 Stars
- 分类：products/

## [2026-06-06] ingest: Serenity 白发女股神 Skill 合集（7 个仓库）

- 归档 7 个 Serenity 相关 GitHub 仓库至 sources/
  - stock-skill：三人美股框架合议（Serenity 卡脖子 × TraderS 宏观 × 恨铁技术执行），16 Stars
  - serenity-aleabitoreddit：完整推文档案（5813 条推文 + 4 篇 X 长文）+ 供应链卡点 Skill，112 Stars
  - serenity-skill-0xagata：粉丝站，4740 条推文，Claude Project + ChatGPT 双入口，14 Stars
  - serenity-aleabitoreddit-skill：卡点投资分析技能，多 Agent 多市场适用，23 Stars
  - serenity-skill-zad：供应链卡点逆向投资方法论，Claude Code 专用，2071 条推文提炼，15 Stars
  - serenity-skills-xvhaoran：跨市场版（A 股/美股/港股/台股/日股/欧洲），贝叶斯更新框架，7 Stars
  - serenity-stock-choke：A 股适配版，六步推理链路，12 Stars
- 内容摘要：Serenity（@aleabitoreddit，白发女股神）供应链卡脖子投资框架，45 倍 YTD 自述，从 Reddit WSB 散户到 50 万粉丝，AI 半导体/光通信/CPO 供应链逆向分析
- 分类：patterns/

## [2026-06-06] ingest: muxuuu/serenity-skill，第 8 个 Serenity Skill，356 Stars（Stars 最多版）

- 归档 GitHub muxuuu/serenity-skill 至 sources/serenity-skill-muxuuu.md
- 内容摘要：Serenity 式供应链卡点股票研究 Agent Skill，中文优先，356 Stars，支持 Codex/Claude Code/Hermes/OpenClaw 等，从热点拆解产业链到优先研究清单，完整研究流水线
- 分类：patterns/

## [2026-06-06] ingest: ComposioHQ/awesome-codex-skills，Codex Skills 精选列表，13k Stars

- 归档 GitHub ComposioHQ/awesome-codex-skills 至 sources/awesome-codex-skills.md
- 内容摘要：Codex Skills 精选列表，40+ Skills 覆盖开发/协作/写作/数据分析，13k Stars，1.3k Forks，Composio 出品，每个 Skill 独立安装
- 分类：patterns/

## [2026-06-06] ingest: cclank/cell-architecture-studio，3D 细胞结构交互画廊

- 归档 GitHub cclank/cell-architecture-studio 至 sources/cell-architecture-studio.md
- 内容摘要：React + Three.js 3D 细胞结构画廊，7 种细胞类型，高保真 GLB 模型，AI Tutor 面板，对比模式，1k Stars，224 Forks
- 分类：products/

## [2026-06-07] ingest: 广州工业品店群实战文章

- 归档公众号文章《搞副业最猛的城市：广州》至 sources/guangzhou-industrial-ecommerce.md
- 内容摘要：广州工业品店群实战，采集+代发+工厂场景，从“出租屋一周没咨询”到“一个人管 20 个店”，番禺农机/花都工程材料/白云小型机械供应链路由
- 分类：patterns/

## [2026-06-07] report: 一件代发（Dropshipping）商业模式横纵分析报告

- 输出位置：business/business-models/dropshipping.md（从 wiki/商业分析/案例专栏/ 迁移）
- 内容摘要：全球 dropshipping 从邮购时代到店群时代的完整纵向（1990s-2026），三段模式横向对比（全球版 vs 无货源店群 vs 广州工业品），横纵交汇产出三个未来剧本（红海持续/降维打击/品牌化出路）
- 关联：guangzhou-industrial-ecommerce.md（广州案例为一件代发的中国进化版）
- 分类：商业分析/

## [2026-06-08] ingest: jackwener/wx-cli，微信本地数据 CLI

- 归档 GitHub jackwener/wx-cli 至 sources/wx-cli.md
- 内容摘要：微信本地数据 CLI 工具，Rust 实现，内存扫描提取 SQLCipher 4 密钥解密，支持会话/聊天记录/搜索/联系人/群成员/朋友圈/公众号文章/收藏/统计/导出，零依赖跨平台，3.3k Stars，AI Agent Skill 支持
- 分类：products/

## [2026-06-08] ingest: bingshuoguo/linus-torvalds-skills，Linus 式工程品味 Skill

- 归档 GitHub bingshuoguo/linus-torvalds-skills 至 sources/linus-torvalds-skills.md
- 内容摘要：Linus Torvalds 工程品味 AI Skill，四大原则（好品味/永不破坏用户空间/实用主义/极度求简），Claude Code/Cursor/Codex 通用，5 Stars
- 分类：patterns/

## [2026-06-08] ingest: inhai-wiki/video-highlight-skill，AI 视频高光剪辑 Skill

- 归档 GitHub inhai-wiki/video-highlight-skill 至 sources/video-highlight-skill.md
- 内容摘要：AI 视频高光 Skill，FFmpeg 剪辑 + SRT 字幕 + YouTube 风格回顾页，支持会议/课程/直播/短视频，7 Stars
- 分类：products/

## [2026-06-08] wiki-ingest: claude-skills

- 从 sources/top-claude-skills-ui-ux-engineers.md 提炼概念页 concepts/claude-skills.md
- 核心概念：Claude Skills 生态扩展机制，渐进式加载、可执行代码、跨平台移植
- 更新 index.md 新增 claude-skills 条目

## [2026-06-08] ingest: Code X LOF 基金套利实战

- 归档《被裁了，用 Code X 做了个赚钱工具》微信公众号至 sources/code-x-lof-arbitrage.md
- 内容摘要：被裁程序员用 AI 工具（Code X）9 分钟完成全栈 LOF 基金溢价率监控工具，揭示 AI 对初级开发者的替代威胁，提出 AI 失业基金会等社会解决方案
- 分类：vibe-coding/

## [2026-06-08] wiki-ingest: ai-finance-tool-dev

- 从 sources/code-x-lof-arbitrage.md 提炼模式页 patterns/ai-finance-tool-dev.md
- 核心模式：AI 辅助金融量化工具开发，知识导入→自动抓取→实时计算→语音迭代
- 更新 index.md 新增 ai-finance-tool-dev 条目

## [2026-06-08] ingest: 企业级知识库检索优化

- 归档《知识库检索不准？看我们是如何做的》微信公众号至 guide/ai/intelligent-customer-service/19-rag-knowledge-base-optimization.md
- 内容摘要：企业非结构化数据检索痛点，从传统 RAG 到 Graph RAG 的演进方案，含数据清洗、索引构建、查询精排全流程
- 分类：intelligent-customer-service/

## [2026-06-08] ingest: 用 Claude Code 建站

- 归档《不写代码，嘴喷 AI6 小时后，我也能建站了？！》微信公众号至 sources/claude-code-build-site.md
- 内容摘要：非程序员用 Claude Code 6 小时完成 SEO 建站全流程：需求挖掘→产品文档→设计优化→SEO 布局→部署上线
- 分类：vibe-coding/

## [2026-06-08] wiki-ingest: claude-code-build-site

- 从 sources/claude-code-build-site.md 提炼概念页 concepts/claude-code-build-site.md
- 核心概念：用 Claude Code 建站，非程序员 6 小时完成 SEO 建站全流程
- 更新 index.md 新增 claude-code-build-site 条目

## [2026-06-11] ingest: meigen.ai 出海建站案例

- 归档《月访 500 万的 AI 生图站 meigen.ai 技术拆解》微信公众号至 sources/meigen-ai-tech-breakdown.md
- 下载 19 张配图至 images/meigen-ai-tech-breakdown/
- 内容摘要：meigen.ai 月访 576 万，SSR + 积分制 + 程序化 SEO，T3 国家市场策略，推客矩阵驱动自然增长

## [2026-06-11] ingest: Hermes Agent + Obsidian 知识库

- 归档《我把 Hermes Agent 接进 Obsidian 后，知识库终于不只是“存资料”了》至 sources/hermes-obsidian-knowledge-base.md
- 下载 1 张配图至 images/hermes-obsidian-knowledge-base/
- 内容摘要：Obsidian 做底座，Hermes Agent 做执行层。Source→Topic→Draft→Published 四步流转链路，知识库从仓库变生产线

## [2026-06-11] ingest: Claude 100 个提示策略

- 归档《Claude 的真正上限：100 个提示策略构建你的 AI 思维系统》至 sources/claude-prompt-strategies.md
- 下载 11 张配图至 images/claude-prompt-strategies/
- 内容摘要：10 大场景分类（结构化提示、推理框架、内容创作等），思维框架比模型版本更重要

## [2026-06-11] ingest: 9 个 API 平台出海

- 归档《出海产品从 0 到 1：我常用的 9 个 API 平台，语言、图片、视频、地图全整理》至 sources/ai-api-platforms-overseas.md
- 下载 3 张配图至 images/ai-api-platforms-overseas/
- 内容摘要：9 个常用 API 平台（语言/图片/视频/地图），API 组合是普通人出海产品的加速器

## [2026-06-11] ingest: Harness 工程化实践

- 归档《AI 不缺智商缺纪律：一场 Harness 工程化实践》至 sources/harness-engineering-practice.md
- 下载 24 张配图至 images/harness-engineering-practice/
- 内容摘要：harness 四阶段演进、三层加载架构、19 节点链路、G1-G8 门禁、7 维评测体系

## [2026-06-11] wiki-ingest: harness-engineering

- 更新 concepts/harness-engineering.md（原有概念页）
- 补充四阶段演进、thin controller 原则、19 节点链路、7 维评测体系
- 新增 sources/harness-engineering-practice 为关联来源

## [2026-06-11] ingest: 野生小虎出海 SEO 100 万 UV（降级为稍后读）

- X 帖子嵌入文章需登录访问，无法抓图归档
- 降级为稍后读，保留链接待后续采集

## [2026-06-11] ingest: AI 时代造富效应 + Agent 团队 9 阶段

- 归档《AI 时代的造富效应》至 sources/ai-era-wealth-creation.md（无图片）
- 归档《从零搭建 AI Agent 团队：9 个阶段》至 sources/ai-agent-team-9-stages.md（9 张图）
- 内容摘要：造富公式/三路径/四赛道 + Agent 团队三层九阶段架构

## [2026-06-11] wiki-ingest: ai-era-wealth-creation + ai-agent-team-9-stages

- 新建 patterns/ai-wealth-creation.md（AI 时代造富模式）
- 新建 patterns/multi-agent-architecture.md（多智能体架构 9 阶段）
- 关联 sources → patterns 双向引用

## [2026-06-11] wiki-ingest: claude-prompt-strategies + hermes-obsidian + meigen-ai

- 新建 patterns/prompt-engineering.md（提示工程 100 策略）
- 新建 patterns/ai-knowledge-workflow.md（AI 知识管理工作流）
- 新建 patterns/ai-product-seo-launch.md（AI 产品 SEO 冷启动）
- 关联 sources → patterns 双向引用

## [2026-06-11] wiki-ingest: ai-api-platforms + flipbook-app + go-stock + guangzhou-ecommerce

- 新建 patterns/ai-api-integration.md（AI API 集成模式）
- 新建 products/flipbook-app.md（交互式知识图谱）
- 新建 products/go-stock.md（AI 股票分析工具）
- 新建 patterns/guangzhou-industrial-ecommerce.md（广州工业品电商模式）
- 关联 sources → patterns/products 双向引用

## [2026-06-11] wiki-ingest: aitoearn + agent-reach + ai-local-brain + 40-thinking-models

- 新建 products/aitoearn.md（AI 全自动自媒体内容平台）
- 新建 products/agent-reach.md（AI Agent 互联网能力扩展）
- 新建 patterns/personal-ai-infrastructure.md（个人 AI 基础设施）
- 新建 patterns/thinking-models.md（40 种思维模型）
- 关联 sources → patterns/products 双向引用

## [2026-06-11] wiki-ingest: codex-skills + magic-slide + vibe-coding + ai-unemployment

- 新建 products/codex-skills.md（Codex Skills 精选列表）
- 新建 products/magic-slide.md（HTML 演示稿生成 Skill）
- 新建 products/personal-ai-infrastructure.md（PAI 个人 AI 操作系统）
- 新建 patterns/engineering-taste.md（工程品味）
- 新建 products/taste-skill.md（AI 前端防丑 Skill）
- 新建 patterns/vibe-coding.md（氛围编程建站模式）
- 新建 patterns/ai-unemployment-pattern.md（AI 失业危机与应对策略）
- 关联 sources → patterns/products 双向引用

## [2026-06-11] wiki-ingest: serenity + ui-polish + geju + open-design + social-card + design-to-html

- 新建 patterns/serenity-stock-research.md（供应链卡点投研）
- 新建 patterns/ui-polish.md（UI 精致打磨）
- 新建 patterns/geju-decision 打开策略.md（AI 决策打开策略）
- 新建 products/open-design.md（开源 Claude Design 替代）
- 新建 products/social-card-design.md（社媒封面图生成）
- 新建 products/design-to-html.md（UI 截图视觉还原）
- 关联 sources → patterns/products 双向引用

## [2026-06-11] wiki-ingest: claude-skills-ui-ux + weread-exporter + awesome-design-md

- 新建 patterns/claude-skills-ui-ux.md（UI/UX 工程师顶级 Skills）
- 新建 products/weread-exporter.md（微信读书全本导出）
- 新建 products/awesome-design-md.md（72+品牌设计系统文档集合）
- 关联 sources → patterns/products 双向引用

## [2026-06-11] wiki-ingest: auto-ppt + ddd-harness + video-highlight

- 新建 products/auto-ppt.md（React 代码制作 PPT）
- 新建 patterns/ddd-four-layer-architecture.md（DDD 四层架构微服务样板）
- 新建 products/video-highlight-skill.md（AI 视频高光剪辑）
- 关联 sources → patterns/products 双向引用

## [2026-06-11] wiki-ingest: ai-rd-automation + skillshare + cell-architecture

- 新建 patterns/ai-rd-automation.md（AI 研发自动化 Wiki 知识库+技能包）
- 新建 products/skillshare.md（AI CLI Skills 跨平台同步）
- 新建 products/cell-architecture-studio.md（3D 细胞结构交互画廊）
- 关联 sources → patterns/products 双向引用

## [2026-06-11] wiki-ingest: tolaria + obsidian-hermes + openai-plugins

- 新建 products/tolaria.md（Markdown 知识库桌面管理）
- 新建 patterns/obsidian-hermes-knowledge-factory.md（Obsidian+Hermes 知识库生产线）
- 新建 products/openai-plugins.md（OpenAI Codex 官方插件示例集合）
- 关联 sources → patterns/products 双向引用

## [2026-06-11] wiki-ingest: gstack-skills + ai-website-cloner + generic-agent

- 新建 patterns/gstack-skills.md（AI 编程助手团队化）
- 新建 products/ai-website-cloner.md（网站克隆为 Next.js）
- 新建 concepts/generic-agent.md（自我进化 AI Agent 框架）
- 关联 sources → patterns/products 双向引用

## [2026-06-11] wiki-ingest: claude-cookbooks + google-skills + serenity-stock-trading

- 新建 products/claude-cookbooks.md（Anthropic 官方使用菜谱集）
- 新建 products/google-skills.md（Google 官方 Skills 合集）
- 新建 patterns/serenity-stock-trading.md（三人合议制投资框架）
- 关联 sources → patterns/products 双向引用

## [2026-06-11] wiki-ingest: serenity-skill family consolidation

- 新建 concepts/serenity-investment-methodology.md（AI 供应链卡脖子分析统一方法论）
- 新建 products/serenity-skill-fansite.md（粉丝站版本）
- 新建 products/serenity-aleabitoreddit.md（完整推文档案）
- 新建 products/serenity-skill-zad.md（ZadAnthony 版本）
- 关联 sources → concepts/products 双向引用

## [2026-06-11] wiki-ingest: serenity-cross-market + serenity-aleabitoreddit-skill + career-ops + last30days + pm-skills

- 新建 products/serenity-cross-market-skill.md（跨市场供应链卡点）
- 新建 products/serenity-aleabitoreddit-skill.md（WYP 版本）
- 新建 products/career-ops.md（AI 求职系统）
- 新建 products/last30days-skill.md（近 30 天趋势研究）
- 新建 products/pm-skills.md（产品经理 Skills 市场）
- 关联 sources → products 双向引用

## [2026-06-11] wiki-ingest: web-designer + turbovec + meigen-ai

- 新建 products/web-designer-plugin.md（48 个 Award 级设计模式）
- 新建 products/turbovec.md（向量检索库）
- 新建 products/meigen-ai.md（AI 生图平台）
- 关联 sources → products 双向引用

## [2026-06-11] wiki-ingest: multi-agent-architecture + prompt-engineering + harness-engineering-practice

- 更新 patterns/multi-agent-architecture.md（多 Agent 协作架构）
- 更新 patterns/prompt-engineering.md（100 个提示策略）
- 新建 patterns/harness-engineering-practice.md（Harness 工程化实践）
- 关联 sources → patterns 双向引用

## [2026-06-11] wiki-ingest: ai-era-wealth-creation

- 更新 patterns/ai-wealth-creation.md（AI 时代造富效应）
- 关联 sources → patterns 双向引用

## [2026-06-11] wiki-ingest: ai-api-platforms + guangzhou-ecommerce + react-component-libraries

- 新建 patterns/ai-api-platforms-overseas.md（出海 API 平台）
- 新建 patterns/guangzhou-industrial-ecommerce.md（广州工业品电商）
- 新建 comparisons/react-component-libraries.md（React 组件库对比）
- 关联 sources → patterns 双向引用

## [2026-06-11] wiki-ingest: mycc-research-machine + llm-wiki-product

- 新建 patterns/mycc-research-machine.md（AI 研究机器四层架构）
- 新建 products/llm-wiki-product.md（LLM Wiki 知识管理产品化实现）
- 关联 sources → patterns/products 双向引用

## [2026-06-15] ingest: Claude Code 18 款 UI/UX 设计 Skill 指南

- 归档《Claude Code UI/UX 设计最佳 18 款 Skill 完整指南》博客至 sources/claude-code-18-ui-ux-design-skills.md
- 下载 3 张配图至 images/claude-code-18-ui-ux-design-skills/
- 内容摘要：解决 Claude Code 生成界面千篇一律的“分布收敛”问题，18 款设计 Skill 详细介绍（Anthropic Frontend Design、UI/UX Pro Max、Taste Skill、Impeccable 等），含对比表和安装命令
- 分类：products/design-skills

## [2026-06-15] ingest: Claude Design 10 个高级提示词

- 归档《Claude Design 的 10 个高级提示词：Senior UX 设计师工作流》博客至 sources/claude-design-10-prompts.md
- 下载 1 张配图至 images/claude-design-10-prompts/
- 内容摘要：10 个可直接复制粘贴的实战提示词（信息架构师、零预算用户研究员、设计系统、微文案、引导设计师、可用性审计师、数据看板、无障碍专家、表单设计师、原型测试员），按角色/上下文/约束/输出格式参数化
- 分类：products/design-skills

## [2026-06-16] ingest: 8 个优质设计 Skills 解决 Vibe Coding 设计难题

- 归档《8 个优质的设计 Skills 解决 Vibe Coding 设计难题》博客至 sources/8-design-skills-vibe-coding.md
- 下载 8 张配图至 images/8-design-skills-vibe-coding/
- 内容摘要：涵盖创意方向（Frontend Design、Taste Skill、Impeccable）、设计智能（UI/UX Pro Max、UI Design Brain）、质量合规（UI Skills）、工程模式（Designer Skills、UX Researcher Designer）四大类别
- 分类：products/design-skills

## [2026-06-16] ingest: Taste Skill 实测 - 从能看变成能商用

- 归档《Taste Skill 实测：把 AI 设计从能看变成能商用》博客至 sources/taste-skill-302ai-review.md
- 下载 9 张配图至 images/taste-skill-302ai-review/
- 内容摘要：37k Stars 的 Taste Skill 深度实测，三大案例（Ferrari Luce 落地页、Nano Banana Pro 老项目优化、302.AI 品牌重塑），展示数值化参数系统如何打破 AI 界面平庸套路
- 分类：products/design-skills

## [2026-06-16] ingest: RAG 准确率翻倍的优化实践

- 归档《RAG 准确率翻倍，我做了这些优化。。。》公众号至 guide/ai/intelligent-customer-service/23-rag-accuracy-optimization.md
- 下载 2 张配图至 images/23-rag-accuracy-optimization/
- 内容摘要：从文档解析到生成的全链路优化（文档清洗→切分策略→混合检索→Rerank→Prompt 打磨），包含 Java 生产级实现代码和效果评估指标
- 分类：guide/ai/intelligent-customer-service

## [2026-06-16] ingest: 程序员的底层思维 - 16 种底层思维能力

- 归档《程序员的底层思维：解密 16 种底层思维能力》掘金至 columns/cognition/programmer-underlying-thinking.md
- 下载 1 张配图至 images/programmer-underlying-thinking/
- 内容摘要：《程序员底层思维》阅读笔记，介绍基础思维能力（抽象、逻辑、结构化、批判性、维度、分类、分治、简单、成长型）和专业思维能力（解耦、契约、模型、工具化、量化、数据、产品）共 16 种
- 分类：columns/cognition
- 新增认知专栏：创建 columns/cognition/index.md，更新 columns/index.md

## [2026-06-29] ingest: Vibe Coding 必备的两个 Prompt

- 归档《分享 2 个 Vibe Coding 必备的超实用 Prompt》公众号至 sources/vibe-coding-two-prompts.md
- 下载 8 张配图至 images/vibe-coding-two-prompts/
- 内容摘要：数字生命卡兹克近一年 Vibe Coding 实践最高频的两个 Prompt——**第一性原理**（生成端，强制 AI 跳脱类比推理回到问题本质）和**对抗式审查**（验证端，多 Agent 并发模拟恶意用户找 BUG），构成完整闭环。适用范围远超 Vibe Coding，可用于文章审查、商业方案审视、人生决策。配真实案例（AIHOT 飞书推送 BUG / OOM 死循环 / 未来时间污染）
- 分类：sources（vibe-coding / prompt-engineering / first-principles / adversarial-review）

## [2026-06-29] ingest: AI 美女账号 9.4 万粉月入 2.8 万 - Ina 案例

- 归档 X 长文《AI 美女账号 9.4 万粉月入 2.8 万》(@0xluffy_eth) 至 sources/ai-virtual-model-account-case-study.md
- 下载 6 张配图至 images/ai-virtual-model-account-case-study/
- 内容摘要：拆解 AI 虚拟模特账号 Ina（明牌 AI，145 条内容，9.4 万粉，Patreon 1169 付费会员，月入 6.35-28.3 万人民币）。核心洞察——**AI 美女账号赚钱核心不是脸，是「角色付费系统」**：①明牌筛选 ②Patreon 三档定价（高价档 $49.99 最受欢迎）③三层漏斗（主页涨粉 → 故事精选预热 → Patreon 收费）④涨粉型 vs 盈利型本质差异 ⑤高价档筛选高意愿用户 ⑥矩阵化复制成本低 ⑦门槛不在技术，在运营
- 分类：sources（ai-virtual-influencer / subscription-model / private-domain-monetization / content-matrix）

## [2026-06-29] ingest: 闲鱼导流实操手册 - 从 0 到 1 全攻略

- 归档 X 长文《闲鱼导流实操手册》(@AmberTreelet) 至 sources/xianyu-private-domain-guide.md
- 下载 1 张配图至 images/xianyu-private-domain-guide/
- 内容摘要：闲鱼作为「精准商品属性平台」与小红书「内容电商」互补的获客方法论。9 大模块——生态条件、6 个适合品类（服务/资料/教学/引流品/同城/高客单前端）、基建准备（1-5 台干净安卓机+鱼小铺）、7 天养号大法、调研同行做搜索词表、服务类实操模板、数据复盘表（曝光-浏览-想要）、导流技巧（夸克网盘）、微信聊天、后期维护。**核心原则：搜索电商占关键词，弱内容强交易，私域才是真正变现处**
- 分类：sources（private-domain / customer-acquisition / xianyu / e-commerce）

## [2026-06-29] archive: OpenSpec + Superpowers 工作流

- 新建 concepts/openspec-superpowers-workflow.md
- 内容：公司内推的 AI 辅助开发工作流整合——OpenSpec 管规格/记忆，Superpowers 管设计/执行。6 步闭环：① 提案（/opsx:propose）→ ② 人工审查 → ③ 设计（brainstorming + writing-plans）→ ④ 构建（TDD + 子代理读 specs/）→ ⑤ 交付（verification）→ ⑥ 归档（/opsx:archive）。**核心价值：解决 AI 开发的两个最大痛点——缺记忆 + 缺纪律**
- 分类：concepts（ai-workflow / spec-driven-development / multi-agent）

## [2026-06-29] archive: 独立 App 实战手册（Adam Lyttle 88 集整理）

- 整页爬取 https://app-playbook-site.pages.dev/ 至 docs/public/app-playbook/（VitePress 公共目录，含 index.html + styles.css + script.js + favicon.svg）
- 知识库版摘要 docs/md/columns/indie-hub/app-playbook/index.md 使用 `<HtmlViewer>` 组件内嵌呈现
- indie-hub/index.md 系列索引表新增入口
- columns/index.md 专栏总览新增 Indie Hub 入口
- 内容：6 阶段独立 App 实战——①找点子和真实需求 ②锁定细分方向 ③开发 MVP ④上架与 ASO ⑤冷启动与第一批用户 ⑥转化/留存/增长飞轮。每步含「工具/方法/通过标准/产出」。配套 7 天行动计划 + 工具速查表。**核心方法论：先验证再开发，单渠道打透再扩，付费墙放在价值被理解之后**
- 分类：columns/indie-hub（indie-app / app-store-optimization / mvp / cold-start / growth-loop）

## [2026-06-30] ingest: Codex 零基础小白上手指南

- 归档《Codex 零基础小白上手指南（附实战全流程）》X Article 至 sources/codex-beginners-guide.md
- 下载 22 张配图至 images/codex-beginners-guide/
- 内容摘要：阿西的 Codex 入门教程，对比 Claude Code 三大痛点（部署难/额度贵/封号），介绍两种模式、四种场景：配图、PPT、自动化任务、Computer Use。
- 分类：sources/tools（codex / ai-coding-agent / beginner-guide）

## [2026-06-30] ingest: Codex 视频制作 6 个 GitHub Skills

- 归档《Codex 视频制作：6 个必装 GitHub Skills》至 sources/codex-video-production-skills.md
- 内容摘要：整理 Codex 做视频的 6 个 GitHub Skills：HyperFrames（动效视频）、video-use（剪辑）、Remotion Skills（批量视频）、Generative Media Skills（AI 生成工具箱）、videocut-skills（中文剪辑）、seedance2-skill（即梦提示词）。含推荐搭配方案。
- 分类：sources/tools（codex / video-production / github-skills）

## [2026-06-30] ingest: GPT-Image 2 提示词模板开源

- 归档《苍何：GPT-Image 2 的 329 条提示词模板开源》X/Twitter 至 sources/gpt-image2-prompts.md
- 下载 23 张配图至 images/gpt-image2-prompts/
- 内容摘要：苍何逆向 329 个 GPT-Image 2 案例为 Prompt-as-Code 结构化模板，开源在 GitHub（freestylefly/awesome-gpt-image-2），支持 Agent 自动化调用。覆盖直播画面/手绘地图/海报/拆解图/技术详解/朋友圈截图/个人网页/诗词图/长卷图等场景。核心创新：原子化 Schema 注入 + 零配置工作流 + 多维决策矩阵。
- 分类：sources/tools（ai-image-generation / gpt-image / prompt-engineering）

## [2026-07-02] ingest: Codex App 从 0 到 1 完整入门教程

- 归档《Codex App 从 0 到 1 完整入门教程》X/Twitter @gengdaJ(逸尘) 至 sources/codex-app-beginner-tutorial.md
- 下载 19 张配图至 images/codex-app-beginner-tutorial/
- 内容摘要：550 行实测入门长文，覆盖下载安装、三者区别(ChatGPT/Codex App/云端 Codex)、主界面左中右三栏地图、6 大入口、11 个设置页（重点：常规/外观/个性化/MCP/电脑操控）、5 类权限边界、6 个常见踩坑、9 步上手路线。明确 Code App 比 Claude Code 更适合小白。
- 新增概念页 [[concept-codex-app]]：OpenAI 桌面端 AI 工作台——四大能力扩展(Plugin/Connector/Skill/MCP) + Computer Use + 自动化 + 个性化偏好。
- 分类：sources/tools + concepts（codex / desktop-ai-agent / beginner-tutorial / openai）

## [2026-07-02] ingest: AI 全自动生成图书号短视频

- 归档《AI 全自动生成图书号短视频》X/Twitter @Bytec99(Bytec) 至 sources/ai-book-short-video-pipeline.md
- 下载 5 张配图至 images/ai-book-short-video-pipeline/
- 内容摘要：基于 @369Serena 流程改造的图书号短视频自动化链路。6 个核心工具(HyperFrames + 微信读书 Skill + VoxCPM + faster-whisper + FFmpeg + yt-dlp)，12 步流水线只保留 2 个确认点（文案+图片）。关键经验：图片不放文字、旁白一次生成、字幕只借时间不用文字、BGM ducking 用 sidechaincompress、HyperFrames 自检三步走。核心观点：“把内容品类做成可复用的生产流程”。
- 新增概念页 [[concept-ai-content-pipeline]]：AI 内容工厂流水线——把内容生产从一次性生成变成可复用工程，人负责挑选微调，AI 跑完全流程。
- 分类：sources/tools + concepts（ai-content-pipeline / short-video / automation / codex / hyperframes / voxcpm / ffmpeg）

## [2026-07-02] ingest: Claude 能做到这一切（16 个 Power Features + 4 角色 Prompt）

- 归档《Claude 能做到这一切，但大多数人完全不知道》X/Twitter @Etudecn(淘沙者) 至 sources/claude-power-features-guide.md
- 下载 9 张配图至 images/claude-power-features-guide/
- 内容摘要：382 行覆盖 16 个 Claude 真实功能的位置和用法——Projects/Artifacts/Adaptive Thinking/Memory/Chrome/Cowork/Scheduled Tasks/Skills/CLAUDE.md/Claude Code/Claude Design/Prompt Caching，加 4 个角色 Prompt（CBT 咨询师/严厉导师/魔鬼代言人/私人教练）。核心观点：大多数人只用 5% Claude 能力，今天设好一个功能就能赢一半。
- 新增概念页 [[concept-claude-role-prompts]]：4 个改变提问方式的角色框架——本质是「重新分配对话注意力资源」而非「让 AI 假装是 X」。
- 分类：sources/tools + concepts（claude / power-features / role-prompts / cbt-framework）

## [2026-07-02] ingest: 月入 23w 复盘（自媒体复利模型）

- 归档《月入 23w，我把自己拆给你看》X/Twitter @Pluvio9yte(雪踏乌云) 至 sources/compound-growth-selfmedia-journey.md
- 下载 1 张配图至 images/compound-growth-selfmedia-journey/
- 内容摘要：02 年应届生 8 个月推特运营复盘，从外包/体力劳动转向自媒体+真需求产品。核心观点：流量只是起点，围绕流量构造产业链才是护城河；账号是地基，真需求产品是出口；公开赚钱=出来卖，公开是信任建设。8 个月时间线 + 5 个值得研究人物（卫斯理/涛哥/天赐/熠辉等）。
- 新增概念页 [[concept-selfmedia-compound-model]]：自媒体复利模型——4 层变现漏斗（流量→信任→真需求→收入闭环），复利 vs 体力劳动 6 个判断标准，自媒体变现 4 阶段路径。
- 分类：sources/tools + concepts（selfmedia / content-business / compound-thinking / growth-hacking）

## [2026-07-02] ingest: AI 产品沉思录（流量先行 + 小产品/工具）

- 归档《AI 产品沉思录：流量先行，窄业务、小产品/工具》微信公众号 zlbigger 至 sources/ai-product-reflection-zlbigger.md
- 下载 28 张配图（含 11 张重复）至 images/ai-product-reflection-zlbigger/
- 内容摘要：zlbigger 一年多 AI 一人公司复盘，5 条收入线全跑通（流量/订阅/知识付费/按需，ToB 暂时不碰）。核心方法论 4 步走：AI 大模型实现最小单元 PMF → RPA 规模化 → 形成 SOP → 无限复制。暴论：同样 1 万盈利，别人 5 人 vs 我 1 人 = 效率秒杀。关键判断：大模型是技术不是产品，不必纠结「一定做 AI 应用」。N 个小产品叠加 IP 流量，跨语种覆盖全球。
- 新增概念页 [[concept-ai-oneperson-company]]：AI 一人公司方法论——PMF→RPA→SOP→无限复制，N 个小产品叠加 IP 流量，跟在大模型屁股后面吃红利。
- 分类：sources/indie-hub + concepts（ai-product / one-person-company / indie-business / pmb-2-sop）

## [2026-07-02] ingest: 利用 AI 给自己做个网站给养老吧（裸晒项目实操）

- 归档《利用 AI 给自己做个网站给养老吧，“躺”着把钱挣》微信公众号 zlbigger 至 sources/ai-website-lay-flat-income-zlbigger.md
- 下载 14 张关键配图至 images/ai-website-lay-flat-income-zlbigger/
- 内容摘要：zlbigger 上次没融到钱没找到团队，这次直接裸晒项目 linggan.io（动漫 OOTD 站）。完整 6 个 AI 打工人分工（写主题/画图 prompt/标题党/分词/description/正文创作），全部输出 5 语种 JSON（es/zh/jp/kr/en）。关键 SEO 设计：多语种子路径 URL + 默认 301 重定向防内容重复 + friendly URL 部分不翻译 + 标签页本地化。定时任务每 5 分钟提交一个主题 → 每天 288 个内容页。成本：域名 100/年 + 搬瓦工空间 + Cloudflare 白嫖 + 文本 API 几乎免费（图片 API 是隐藏技巧）。
- 新增概念页 [[concept-ai-lay-flat-income]]：AI 躺赚多语种站——选流量主题 + 6 AI 打工人分工 + JSON 多语种输出 + 定时任务调度 + 全球被动收入。核心："AI 加成普通 CMS，不是做 AI 应用”。
- 分类：sources/indie-hub + concepts（ai-stie-builder / lay-flat-income / multi-lang-cms / passive-income / seo-pipeline）

## [2026-07-02] ingest: 我借助小龙虾把『做个网站养老吧』升级了（Agent 自主调度）

- 归档《我借助小龙虾把“做个网站养老吧”升级了！》微信公众号 zlbigger 至 sources/xiaolongxia-agent-automation-zlbigger.md
- 下载 19 张关键配图至 images/xiaolongxia-agent-automation-zlbigger/
- 内容摘要：zlbigger 系列第 3 篇——从手动调度 6 个 AI 打工人升级到 Agent 自主调度 + 远程触发。展示 8 个真实在跑的自动化流水线：壁纸站凌晨自动化/穿搭素材管理/AI 资讯自动筛选/报告解读多渠道分发/商机→产品→开发三阶段流水线/AI 工具返佣/网盘拉新/电商联盟。关键突破：手机微信/飞书远程触发 Agent（Agent-as-a-Employee）。核心金句：“设计代码部署运维 AI 自己搞定，剩下的就是你创意、策略、业务、执行”。
- 新增概念页 [[concept-agent-autonomous-pipeline]]：Agent 自主调度 + 三阶段流水线（商机→产品→开发），从手动触发升级到 7×24 Agent 自主 + 远程触发。
- indie-hub 专栏同步归档 columns/indie-hub/xiaolongxia-agent-automation-zlbigger.md
- 分类：sources/indie-hub + concepts（agent-autonomous / ai-oneperson-company / remote-trigger / three-stage-pipeline）

## [2026-07-02] ingest: 用 AI 来做一个高质量行业信息站（细分付费）

- 归档《用 AI 来做一个高质量行业信息站，帮你卖行业报告文档》微信公众号 zlbigger 至 sources/ai-report-info-station-zlbigger.md
- 下载 10 张配图至 images/ai-report-info-station-zlbigger/
- 内容摘要：zlbigger 系列第 4 篇——具体场景落地（行业报告文档站）。核心方法：花 200 块买 VIP 当资源池 + AI 自动 PDF→HTML 总结 + 88/年订阅或单篇下载。注意知识星球 30-40% 抽成 + 苹果支付再抽 30%。arXiv 论文赛道更简单（URL 直接提交）。关键洞察：“同样的代码复制到母婴、汽车、AI 等多个细分行业”。
- 概念沿用 [[concept-ai-oneperson-company]]（方法论已覆盖），本篇作为细分场景案例。
- indie-hub 专栏同步归档 columns/indie-hub/ai-report-info-station-zlbigger.md
- 分类：sources/indie-hub（ai-report-station / info-station / content-subscription / passive-income / vertical-niche）

## [2026-07-02] ingest: 像更新文章一样创建 AI 小应用（占位符 prompt 模板）

- 归档《像更新文章一样创建 AI 小应用并以最小成本快速验证》微信公众号 zlbigger 至 sources/ai-mini-app-creation-zlbigger.md
- 下载 11 张关键配图至 images/ai-mini-app-creation-zlbigger/
- 内容摘要：zlbigger 系列第 5 篇——AI 小应用批量创建后台。核心机制：用 [input1] [input2] 占位符把 prompt 抽象成可复用模板，后台填 5 个字段（名称/简介/角色/输入提示/字段数）几分钟上线独立站。后台内置“SEO 专员”AI + 多语种自动。爆款逻辑：单应用 90% 不火，但 10 个里有 1 个火了就值回成本（自媒体爆款逻辑复用）。8 种爆款方向（作者体/梗图/小语种翻译/名人回信/品牌海报/儿童故事/菜谱/复习卡片）。
- 新增概念页 [[concept-ai-mini-app-template]]：AI 小应用模板化创建——占位符模板 + 后台批量 + 多语种 + SEO 自带。从“写 prompt”到“规模化分发 prompt”的关键中间层。
- indie-hub 专栏同步归档 columns/indie-hub/ai-mini-app-creation-zlbigger.md
- 分类：sources/indie-hub + concepts（ai-template / placeholder-prompt / mini-app-creation / indie-tool / prompt-as-code）

## [2026-07-02] ingest: 写给普通人的 AI 工具使用指南（5 大类工具地图）

- 归档《写给普通人的 AI 工具使用指南：免费用起来再说》微信公众号 zlbigger 至 sources/ai-free-tools-guide-zlbigger.md
- 下载 68 张关键配图至 images/ai-free-tools-guide-zlbigger/
- 内容摘要：481 行 68 张截图的 5 大类工具地图（文本/图像/视频/音乐/语音），覆盖 30+ 国内可用工具。**核心心法：额度用完换下一个继续免费用**（利用信息差 + 多供应商轮换）。文本类主力 Kimi，图像类 Liblib + WHEE，图像修改百度 AI 图片助手，视频快影 + 海螺 + 即梦，音频网易天音 + 通义听悟。
- 新增概念页 [[concept-ai-free-quota-rotation]]：AI 工具免费额度轮换策略——信息差 + 多供应商永久免费循环 + 工具目录变现。
- indie-hub 专栏同步归档 columns/indie-hub/ai-free-tools-guide-zlbigger.md
- 分类：sources/indie-hub + concepts（ai-tools / free-quota / tool-catalog / indie-tool / arbitrage）

## [2026-07-13] ingest: 出海一周年稳定万刀——12 模块 200+ 篇实战文章方法论地图

- 归档《出海一周年，稳定万刀，网站出海内容整理》X 推文（droidHZ @hezhiyan7）至 sources/hezhiyan7-outsea-oneyear-10000usd.md
- 下载 2 张配图（封面 + aichuhai.dev 站截图）至 images/hezhiyan7-outsea-oneyear-10000usd/
- 内容摘要：droidHZ 出海 1 周年 3 月达到月入万刀（稳定），把整年微信公众号每日分享按 12 大模块做了系统整理：需求挖掘（28 篇，最大）/SEO（35 篇，最大）/开发（22）/流量（20）/支付（17）/复盘（14）/ads（12）/数据分析（11）/产品设计（9）/外链（9）/工具推荐（5）/部署上线（4）。每篇文章都链向具体微信公众号实战文章。SEO 文章密度最高（约 35 篇），反映独立站流量高度依赖搜索的本质。
- 新增概念页 [[concept-indie-site-builder-skill-stack]]：独立网站出海创业 12 大能力栈——按业务重要性而非时间排序的实战密度地图，SEO 模块最大，AI 工具深度嵌入每个环节，跨境合规闭环是基础门槛。
- 新增产品页 [[product-aichuhai-dev]]：droidHZ 配套导航站 aichuhai.dev——把 200+ 篇实战文章按 12 模块做二次分类整理，开放话题提交入口，本身就是 AI 内容运营样板。
- 5 大核心洞察：(1) SEO 是最大战场 + GEO 成为新变量；(2) AI 工具是基础设施不是单点；(3) 跨境合规闭环是基础门槛；(4) 心态是“种树故事”——1 年稳定万刀是正常节奏；(5) 复盘模块提供“上下文锚点”让你知道这条路能走多远。
- 分类：sources/indie-hub + concepts/product（seo / indie-business / outsea-oneyear / site-builder / cross-border-payment / passive-income / ai-tools）
- 整理推文中的 227 个微信公众号原文链接：B 方案精选 50 篇进 TODO.md（按 7 个二级主题：复盘总结 20/部署上线 4/需求挖掘 10/开发 5/SEO 5/支付 3/流量 3），全量 227 篇归档到 indie-hub 专栏 columns/indie-hub/hezhiyan7-outsea-oneyear-toc.md（按 12 大业务模块分类的完整 TOC，53KB）。
- 12 模块文章密度：SEO 45 + 需求挖掘 29 + 开发 29 + 支付 23 + 流量 23 + 复盘 20 + ads 14 + 数据分析 14 + 产品设计 11 + 外链 10 + 工具推荐 5 + 部署上线 4 = 227。
- TODO.md 顶部加引用说明指向原文 sources/，底部加「全量归档说明」段落。
## [2026-07-13] 试点爬取 5 篇微信公众号文章（droidHZ 出海系列）：
  - **first-time-dollar-oneyear** — 《第一次赚美元！纯新手深度复盘网站出海》：赫兹第一视角全流程，从付费 7000+ 学费到 5 个站 + 1 千元收入，含 28 节课程
  - **ai-traffic-geo** — 《如何查看 AI 流量，做好 GEO》：3 个 AI 流量来源分类（推荐位/搜索框/答案引用）+ 4 个查看方法 + 5 类适配建议
  - **sell-air-mvp** — 《卖空气验证需求》：Pieter Levels 预售《MAKE》案例 + 4 步 SOP（落地页→AI 生成→Stripe→广告）
  - **nextjs-vuln-bill** — 《重大 Next.js 漏洞问题，小心账单爆炸》：真实漏洞事件 + 4 个解决方案（退款/限资源/Upstash/迁 Astro）
  - **template-sop** — 《基于模板的上站 SOP》：3 大类模板（建站/Landing Page/完整 SaaS）+ AI 编程适配 + 价格对比
- 全部精读重写为 sources/ 归档（不等同原始摘录，重新组织结构、加 ## 层级、提炼核心方法论）
- 10 张图片下载到 sources/images/{slug}/
- 5 篇都归到现有 [[concept-indie-site-builder-skill-stack]] 12 模块下，作为具体方法案例，不单独立 concept 页
- TODO.md 对应 5 条状态从 pending 改为 done，附归档链接

## [2026-07-13] ingest: 借力才能赚大钱（indie-hub-leverage-thinking）

- 归档《借力才能赚大钱：人生四阶段的杠杆思维》{广东 2026-07-11 微信公众号} 至 sources/indie-hub-leverage-thinking.md
- 原文无图片，纯观点文
- 精读重写结构：人生三阶段 + 四大杠杆（媒体/人才/被动收入/资金）+ 递进逻辑
- 关键洞察：Agent 和 Skill 是 AI 时代的新型人才杠杆；四杠杆层层递进不可跳过
- 关联到 [[40-thinking-models]]、[[ai-era-wealth-creation]]

## [2026-07-13] ingest: 周报 #107 - Multica + Impeccable 双工具工作流

- 归档《周报 #107 - 基于 Multica 与 Impeccable 的开发/设计工作流》{pseudoyu 2026-04-19 pseudoyu.com} 至 sources/weekly-review-107-multica-impeccable.md
- 13 张配图全部下载至 images/weekly-review-107/001-013
- 精读重写聚焦两套工具：
  - **Multica** — Runtime + Agent 员工 + Issue 指派的协作平台，把本地 Coding Agent 装上共享知识库
  - **Impeccable** — 设计流程命令化（/teach /craft /audit /polish），告别“为某页面一次性的设计代码”
- 提取对比表 + 共同点（同把“隐性的个人流程”显性化）
- 归到现有 concept-indie-site-builder-skill-stack，不单独立 concept
- 微信反爬 IP 解除后（之前 captcha 失败因 IP 被标记），抓取叶小钗《我用 WorkBuddy 搭了一套 AI 招聘流水线》一文 → sources/recruit-workbuddy.md（255 行精读 + 12 张配图）
- **新建智能招聘专栏** `columns/recruitment/`，包含 index.md（系列索引 + 核心路径 + 评分标准）
- 新增 2 个概念页：[[concept-hr-resume-skill]]（Skill+连接器+自动化 三层架构）、[[concept-recruitment-workbuddy]]（WorkBuddy HR 落地方案）
- 评分核心：6 维（学历 10% / 经验 30% / 技能 10% / 项目 30% / 稳定 10% / 潜力 10%）+ 加权后总分 ≥ 8 分自动推送业务负责人
- columns/index.md 加智能招聘专栏入口
- 分类：recruitment/hr-automation + concepts（workbuddy / ai-recruiting / resume-screening / feishu-bitable / hr-resume-skill）
- **droidHZ 19 篇复盘总结抓取受阻**：再次启动后，captcha 仍生效（IP 仍被微信标记为爬虫 IP），复盘系列全部 0/19 抓取成功。已尝试 4 种方案（headless/headed/r.jina.ai/defuddle/gstack browse + cookie import）均失败。
- 验证 IP 状态：叶小钗同一台服务器可抓（叶小钗那篇成功），droidHZ 那台公众号 IP 被锁。**两个公众号 IP 状态独立**。
- **策略调整**：放弃 droidHZ 那 19 篇（保留 TODO 中，不强行反复触发 captcha）。后续智能招聘专栏如需扩展，由用户直接提供可抓 URL。
- 采集空格丶《是时候让 Agent 上线你的个人网站了》→ sources/agent-launch-personal-site.md（219 行精读 + 16 张配图）。
- **核心 6 步部署**：买域名→加 Cloudflare→改 DNS→装 gh+wrangler CLI→授权→一句话部署
- 技术栈极简：只有 `gh` (GitHub CLI) + `wrangler` (Cloudflare CLI)，授权一次靠嘴部署
- 4 模块收敛（我是谁 / 做过什么 / 想过什么 / 能提供什么）→ 网站是实时对外的窗口，不是博客
- 归档到 indie-hub 专栏（与 first-time-dollar-oneyear、template-sop 形成「口喷建站」系列）
- 分类：indie-hub + vibe-coding + agent-deploy + personal-site + cloudflare-pages
- 采集 Heidixie 呀《职场人学习要诀：问题驱动的学习车轮》→ sources/problem-driven-learning-wheel.md（精读，4 张配图）
- **新概念页** [[concept-problem-driven-learning-wheel]]：Charles Handy 的双环学习模型
- **新增子目录**：guide/career/learning/（首个文件）
- 同步挂入 [[columns/cognition/index|认知专栏]] + wiki index
- 核心洞察：5 步实操法（独立思考 → 问题本 → 求解 → 实践反思 → 月度输出）。月度输出要达到「能给 30+ 人会场分享」的程度
- 4 个车轮卡住的常见原因：麻木 / 停在问题 / 脱离实践 / 缺乏反思
- 分类：career/learning + cognition + problem-driven-learning + 学习车轮 + 双环学习
- 登记 AI 编程资源：Moore-developers/moore-wechat-article-downloader 公众号内容情报库 Skill → products/moore-wechat-article-downloader.md
- 同步挂到 [[guide-ai-ai-programming-resources]]「生产力与知识管理」分类 + wiki index
- 核心：4 大场景（同步/研究/微信收藏/链接归档）+ SQLite 状态管理 + 评论互动写回 Markdown
- 与本仓 [[wiki-ingest-article]] 互补：本仓 skill 偏精读归档，moore 偏批量同步
- 采集阿加曦《AdSense 美国税务信息填写指南》→ sources/adsense-us-tax-form.md（精读 + 15 张操作截图）
- **核心要点**：W-8BEN 表 10 分钟填表 + 三大预扣税率（YouTube 版税 10% / AdSense 服务 0% / 电影电视版税 10%）
- 关键易错点：姓名必须写拼音（ZHANG SAN）+ 外国纳税人识别号填身份证 + 必须选 W-8BEN（中国非美国人）
- 3 工作日审核通过（Google 提示 7 天）
- 同步挂入 wiki index + indie-hub 专栏索引
- 分类：indie-hub + adsense + w-8ben + 跨境变现 + 广告变现
- 采集空格丶《做了个专写 10 万+ 标题 Skill，创作必备》→ sources/baokuan-title-generator-skill.md（精读 + 7 张配图）
- 新建产品页 [[product-baokuan-title-generator-skill]]：SpaceZephyr/creator-buddy 仓库下的标题 Skill
- **核心洞察**：公众号新规则下「震惊体」已死 → 口语化 / 观点 / 接地气 / 情绪化 容易火
- **16 种标题模板**：数字反差 / 生活痛点 / 揭秘 / 对话剧本 / 悬念留白 / 极值 / 认知反转 / 隐藏机制 / 场景画面 ...
- **双模型协同方法论**：fable5（精准戳中人）+ GPT-5.6（覆盖广）= 锋利方法 + 完整框架
- 两种用法：①大纲→标题（推荐）②文章→换标题
- 与 [[sources/agent-launch-personal-site]] 同作者（空格丶）
- 分类：indie-hub + vibe-writing + title-skill + 公众号 + AI-创作 + creator-buddy

## [2026-07-17] X 推文批量采集（7 条）

- **Tw93**(@HiTw93)《非技术人上手 AI Coding》→ guide/ai/tw93-ai-coding-non-tech.md（精读 + 21 张配图）
- **知识猫图解**(@GeekCatX)《用 Codex 快速入门任何领域》→ guide/ai/geekcat-codex-domain-learning.md（精读 + 1 张配图）
  - 核心：把 Codex 当「领域学习工程师」，搭建可运行/可迭代/可测试的学习仓库
  - 方法：AGENTS.md + Skills + 知识地图 + 练习题 + 测验 + 项目 + 复盘
- **苍何**(@canghe)《腾讯 WorkBuddy 实战蓝皮书》→ guide/ai/canghe-workbuddy-bluebook.md（精读 + 17 张配图）
  - 核心：5 人联合开源 WorkBuddy 蓝皮书，覆盖安装/日常办公/实战案例
  - 分类：indie-hub + 工具 + 腾讯 + WorkBuddy
- **季白羽**(@vbjby3)《Codex + Remotion 唐朝纸片分层动画》→ guide/ai/vbjby3-codex-remotion-tang.md（精读 + 5 张配图）
  - 核心：分层素材制作 + Remotion 代码驱动运动的完整视频流水线
- **Adrian Punk**(@AdrianPunk115)《黄蓝配色扁平大字封面 Prompt》→ prompts/design/adrianpunk-yellow-blue-prompt.md（精读 + 4 张配图）
  - 核心：深蓝+明黄+暖白扁平化封面提示词模板
- **淘沙者**(@Etudecn)《2026 年构建你的第一个 AI 循环》→ guide/ai/etudecn-2026-ai-loop.md（精读 + 10 张配图）
  - 核心：从手动 prompt → 循环设计（OpenClaw + Claude Code 循环实例）
- **Kimberly**(@king1818888)《Codex 图书号视频全流程》→ guide/ai/king18188-codex-book-video.md（精读 + 1 张配图）
  - 核心：选题→文案→语音→剪辑→成片的完整 AI 工作流
- 采集方式：baoyu-danger-x-to-markdown（bun 脚本 thread 模式）
- 图片：59 张，下载到各 guide/ai/images/ 对应目录
- 分类：ai-tools + AI-Coding + video + prompt + 循环 + 工作流

## [2026-07-17] Docker MySQL 教程归档

- **内容**：Docker 安装 MySQL 完整流程（快速启动→持久化→中文字符集→管理命令）
- **路径**：guide/dev/docker/docker-mysql-setup.md
- **核心**：Volume 挂载实现数据持久化，my.cnf 配置 utf8mb4
- 分类：devops + docker + mysql + 数据库

## [2026-07-20] 空格丶《50 Skills AI 创作系统》

- **内容**：空格丶的 50 个 Skill 串成四层创作系统（数据→创作→排版→分发）
- **路径**：columns/indie-hub/50-skills-ai-creation-system/index.md
- **核心洞察**：收藏 100 个 Skill 不如把自己的 10 个串成系统
- **四层架构**：数据层（RSS/YouTube/播客/OCR）→ 创作层（热点/标题/全文）→ 排版层（封面/PPT/视频）→ 分发层（待建）
- **三个仓库**：read-buddy / creator-buddy / design-buddy
- **产品化**：Cowrite（Codex 可视化创作工作台）
- **图片**：8 张
- 分类：indie-hub + AI-创作 + skill 系统 + 内容工厂 + 四层架构

## [2026-07-20] 采集《简单聊聊 Agent 自进化》
- **来源**：微信公众号
- **作者**：haoran
- **文件**：sources/guard-model-evolution.md
- **摘要**：从 Model、Harness、Artifact 三个维度解析 Agent 自进化，将自进化分为产物迭代优化、Harness 系统进化、模型学习三类，提出判断自进化的三个问题
- **图片**：6 张（已下载到 wiki/images/guard-model-evolution/）


## [2026-07-20] skill-system-prompt-design

- **变更类型**：sources 新增
- **文件**：`wiki/sources/skill-system-prompt-design.md`
- **图片**：30 张（`wiki/images/skill-system-prompt-design/`）
- **描述**：AI 代码生成率 94%——腾讯企业微信团队用 Skill 跑通需求开发全流程。8 阶段流水线、五步定位法、三级金字塔知识库、红线机制、跨会话知识传承（TECH_SPEC.md）。

---

## [2026-07-20] feat(search): enable local search on Vercel

- **变更类型**：config 变更
- **文件**：`docs/.vitepress/config.js`
- **描述**：去掉 `isLowMemoryBuild` 对搜索的限制，Vercel 上启用 VitePress 本地全文搜索。同时修复 `skill-system-prompt-design.md` 中 Vue 模板解析错误（`<xxx>` 标签用反引号包裹）。
- **验证**：本地构建 101.71s 通过，Vercel 构建成功，搜索框正常显示。

---

## [2026-07-20] top10-agent-skills-for-frontend-product-ui

- **变更类型**：sources 新增 + skills 安装
- **文件**：`columns/vibe-coding-and-design/top10-agent-skills-for-frontend-product-ui.md`
- **描述**：Pas 推荐的面向前端/产品/UI 的 10 个 Agent Skills。含 frontend-design、figma-implement-design、playwright、react-best-practices 等。
- **安装状态**：9/10 已安装到 `.claude/skills/`（frontend-skill 在 OpenAI 仓库中不存在）
- **来源仓库**：openai/skills、anthropics/skills、vercel-labs/agent-skills

## [2026-07-21] Ahrefs SEO 系统教程采集

**操作**：批量采集 Ahrefs 官方中文版 SEO 教程（10 篇）
**位置**：`columns/indie-hub/seo/ahrefs/`
**文章**：
1. SEO 基础知识 (seo-basics)
2. 搜索引擎如何工作 (how-do-search-engines-work)
3. AI 搜索引擎如何工作 (how-ai-search-engines-work)
4. AI 对 SEO 意味着什么 (what-ai-means-for-seo)
5. 关键词研究 (keyword-research)
6. 页面 SEO (on-page-seo)
7. SEO 内容 (seo-content)
8. 技术 SEO (technical-seo)
9. 链接建设 (link-building)
10. 本地 SEO (local-seo)

**图片**：约 190 张已下载到本地 `images/` 目录
**编排**：按学习路径分三阶段（理解搜索引擎 → 核心技能 → 进阶策略）
**更新**：seo/index.md 增加系统教程板块

## [2026-07-22] spec-superflow-intro 采集

**操作**：采集微信公众号文章对比 Matt Pocock skills 与 spec-superflow 工作流
**位置**：`sources/spec-superflow-intro.md`
**图片**：6 张已下载到 `images/spec-superflow-intro/`
**摘要**：Matt Pocock 开源 agent skills 以 small/composable 理念提供 /grill-me、/tdd 等独立 skill，适合个人项目和英文生态；spec-superflow 通过 8 状态路由和 execution-contract 硬约束强制「Spec First」，适合中文团队和大项目。作者建议小需求用 Matt 快速过，大功能走 spec-superflow。

## [2026-07-27] Linux 上使用 Draw.io Desktop 命令行功能

**操作**：归档 Draw.io Desktop 在 Linux 上的安装与 CLI 导出方法
**位置**：`sources/linux-drawio-desktop-cli.md`
**内容**：5 种安装方式（Snap / AppImage / DEB / Flatpak / Docker），drawio CLI 导出命令示例，rlespinasse/drawio-cli 已废弃提示

## [2026-07-30] ingest: Matt Pocock wayfinder + handoff

**操作**：归档微信公众号文章《Matt Pocock wayfinder + handoff：AI Agent 跨 5 次会话接力赛不掉链》至 sources/
**位置**：`sources/h1httNlFmRqN9jyOAO380A.md`
**图片**：4 张已下载到 `images/h1httNlFmRqN9jyOAO380A/`
**内容摘要**：Matt Pocock 的 wayfinder（多会话共享地图）与 handoff（会话边界交接）接力协议解析。smart zone vs dumb zone 机制（~120K tokens 阈值），三场景选择框架（main flow / handoff / wayfinder），5 次会话接力真实案例，setup-matt-pocock-skills 地基说明

## [2026-07-28] ingest: 林一 Cloudflare Zero Trust Access ingest: 林一 Cloudflare Zero Trust Access

**操作**：归档微信公众号文章《林一的 Cloudflare 通关记》第 12 篇至 sources/
**位置**：`sources/9BiipNeCgOvBnVvCzY0FkA.md`
**图片**：6 张已下载到 `images/9BiipNeCgOvBnVvCzY0FkA/`
**内容摘要**：零信任（Zero Trust）网络安全模型——“永不信任，始终验证”，vs 传统城堡模型。Cloudflare Access 免费 50 用户实现零信任访问控制，身份即服务（IdaaS）概念，Access 工作原理（反向代理 + JWT 验证 + 策略引擎），与阿里云 IDaaS/腾讯云身份管家对比

**操作**：归档微信公众号文章《Matt Pocock wayfinder + handoff：AI Agent 跨 5 次会话接力赛不掉链》至 sources/
**位置**：`sources/h1httNlFmRqN9jyOAO380A.md`
**图片**：4 张已下载到 `images/h1httNlFmRqN9jyOAO380A/`
**内容摘要**：Matt Pocock 的 wayfinder（多会话共享地图）与 handoff（会话边界交接）接力协议解析。smart zone vs dumb zone 机制（~120K tokens 阈值），三场景选择框架（main flow / handoff / wayfinder），5 次会话接力真实案例，setup-matt-pocock-skills 地基说明

## [2026-07-31] ingest: OpenCodex 统一管理 Codex 模型切换

**操作**：归档微信公众号文章《用 OpenCodex 统一管理 Codex 的模型切换》至 sources/
**位置**：`sources/Saq_dHCQ40IbHRgJPOdWDw.md`
**图片**：6 张已下载到 `images/Saq_dHCQ40IbHRgJPOdWDw/`
**内容摘要**：OpenCodex 本地代理层解决 Codex 多模型切换痛点——以前换模型需开工具改配置重启 Codex 导致 session 丢失，现在 Codex 固定指向本地 OpenCodex（127.0.0.1:10100），所有上游 provider 在 OpenCodex 统一管理，session 不丢失

## [2026-07-31] ingest: Matt Pocock 三类 on-ramp 分流

**操作**：归档微信公众号文章《周一 30 issue + 3 bug + 1 新模块：先做哪个？Matt Pocock 用 3 条 on-ramp 帮你分流》至 sources/
**位置**：`sources/Obn3th61vpLSsi7eZs-DKg.md`
**图片**：5 张已下载到 `images/Obn3th61vpLSsi7eZs-DKg/`
**内容摘要**：Matt Pocock 三类 on-ramp 输入分类器：/triage（别人提的 issue）、/diagnosing-bugs（突然变红的回归 bug）、/wayfinder（模糊新模块）。按输入来源分类，不是按优先级。判断依据是来源和形态，不是工作量大小。

## [2026-07-31] ingest: MCP 为什么不用 RPC 协议

**操作**：归档微信公众号文章《MCP 为什么不用 RPC 协议》至 sources/
**位置**：`sources/IkiF31FcXDrd2zmliufxJQ.md`
**图片**：7 张已下载到 `images/IkiF31FcXDrd2zmliufxJQ/`
**内容摘要**：MCP（Model Context Protocol）与 RPC 协议的核心差异——MCP 是 pub/sub 模式而非请求/响应，tool call 是双向 streaming，支持 concurrent requests，不是传统 RPC 的 C/S 模型

---

## [2026-07-31] ingest: MCP 新版本无状态可缓存可扩展

**操作**：归档微信公众号文章《一文看懂 MCP 新版本：无状态、可缓存、可扩展》至 sources/
**位置**：`sources/mcp-new-version-stateless-cacheable-scalable.md`
**图片**：3 张已下载到 `images/mcp-new-version-stateless-cacheable-scalable/`
**内容摘要**：MCP 2026-07-28 最大更新——从有会话双向 RPC 变为无状态请求/响应协议。移除 initialize 握手和 Mcp-Session-Id，改用 MRTR 多轮往返请求替代 Server-to-Client RPC，支持缓存（ttlMs/cacheScope）、按需订阅、Tasks 正式扩展、OAuth 签发校验

---

## [2026-07-31] ingest: Linux 内核进程上下文切换

**操作**：归档微信公众号文章《不懂上下文切换，无法真正吃透 Linux 内核进程管理》至 sources/
**位置**：`sources/linux-kernel-context-switch.md`
**图片**：1 张已下载到 `images/linux-kernel-context-switch/`
**内容摘要**：从原理到源码到线上排查，全面讲解 Linux 进程上下文切换——本质是 CPU 执行权转移，进程 vs 线程切换开销差异来自地址空间，switch_to 汇编核心栈切换，EEVDF 取代经典 CFS，线上排查工具链（vmstat/pidstat/perf sched）

---

## [2026-07-31] ingest: 数字产品副业

- **Source**: 微信公众号 (小拾随语)
- **Images**: 1 张已下载到 `images/sell-digital-products/`
- **Content**: 数字产品副业指南：PDF/Prompt/模板，国内卖 19.9 国外卖 9 美元，Gumroad/Payhip/Sellfy/Stan Store 平台对比
- **Concepts**: [[digital-products-side-income]]

---

## [2026-07-31] ingest: Mission Driver Loop Engineering

- **Source**: 微信公众号 (可逆计算)
- **Images**: 4 张已下载到 `images/mission-driver-loop-engineering/`
- **Content**: Mission Driver 声明式任务驱动引擎，多层 Loop 嵌套实现局部容错与稳定保障，AGE 理论核心组件。22 天 154 模块 ERP 实战案例
- **Concepts**: [[mission-driver]] [[loop-engineering]]

---

## [2026-08-04] ingest: AI 资产地图

- **Source**: 微信公众号 (云与数字化)
- **Images**: 无外部图片
- **Content**: 企业 100+ Agent 管理盲区（资产/责任/权限/依赖/审计）→ AI 资产地图三层能力（注册表/关系/控制面）→ 八类信息 → 六条关系 → CMDB 扩展 → 动态授权 → 四步建立最小可用地图 → 12 问自检清单
- **Concepts**: [[ai-asset-map]] [[agent-governance]] [[cmdb-extension]]

---

## [2026-08-05] ingest: Milvus 3.0 官宣开源

- **Source**: 微信公众号 (运维有术)
- **Images**: 4 张配图至 images/milvus-3.0-open-source/
- **Content**: Milvus 3.0.0 GA 深度解读 — Storage V3 / Loon manifest 列存 → 4 个改变工作流的能力（Online Schema / External Collection / TEXT + Sparse Index / Woodpecker WAL）→ 3 个门槛 + 2 个已知 bug → 3.1 路线图
- **Concepts**: [[milvus-3.0]] [[vector-database]] [[lake-native-architecture]]

---

## [2026-08-05] ingest: Linux 火焰图

- **Source**: 微信公众号 (goldbeef)
- **Images**: 1 张配图至 images/linux-flame-graph/
- **Content**: Linux 性能分析火焰图 — 6 种类型（On-CPU / Off-CPU / Wakeup / Off-Wakeup / Page Fault / Memory），万物皆可火焰图的核心思想
- **Concepts**: [[flame-graph]] [[linux-performance-analysis]]

---

## [2026-08-06] ingest: 独立开发者赚钱方法拆解

- **Source**: 微信公众号 (空格丶)
- **Images**: 13 张已下载到 `images/bilibili-history-money-method/`
- **Content**: 独立开发者通过「用户群体、产品形态、收费模式」三维度找需求，以 B 站无限历史记录插件为例，拆解如何找到「官方不管、用户很痒、有人愿意付钱」的需求
- **Concepts**: [[indie-product]] [[product-market-fit]] [[personal-developer]]

---

## [2026-08-06] ingest: setup-matt-pocock-skills 深度解析

- **Source**: 微信公众号 (运维有术)
- **Images**: 5 张已下载到 `images/setup-matt-pocock-skills-not-script/`
- **Content**: 深入拆解 Matt Pocock Skills 体系中 setup-matt-pocock-skills 的设计哲学——prompt-driven 对话式配置，先 explore 再提问，把「工单在哪、标签叫什么、文档放哪」三个决策落地
- **Concepts**: [[setup-matt-pocock-skills]] [[engineering-skills]] [[agent-configuration]]

---

## [2026-08-06] ingest: FFmpeg 9.0 Lei 版

- **Source**: 微信公众号 (风筝)
- **Images**: 5 张已下载到 `images/ffmpeg-9-lei/`
- **Content**: FFmpeg 9.0 代号「Lei」纪念中国音视频开发者雷霄骅，回顾 FFmpeg 26 年历史、Fabrice Bellard 传奇、以及 FFmpeg 在 AI 时代作为核心基础设施的地位
- **Concepts**: [[ffmpeg-9-lei]] [[ffmpeg]] [[multimedia-framework]]

---

## [2026-08-06] ingest: 复杂业务团队的 AI Coding 交付实践

- **Source**: 微信公众号 (物流技术)
- **Images**: 22 张已下载到 `images/ai-coding-delivery-practice/`
- **Content**: 复杂业务场景下 AI 研发交付的实践方案，三层架构（命令协议层/知识资产层/RD 过程资产层），分层知识库设计（main/applications/candidate/personal/template），文件化 RD 流程，前置质量门禁
- **Concepts**: [[AI-coding-delivery]] [[RD-flow]] [[layered-knowledge-base]] [[quality-gate]]
- **New page**: [[concepts/ai-coding-delivery]]

---

## [2026-08-06] ingest: LLM 缓存机制详解

- **Source**: 微信公众号 (朱小厮的博客)
- **Images**: 5 张已下载到 `images/llm-cache-mechanism/`
- **Content**: LLM 缓存三层机制——模型内部的 KV Cache、显存优化（GQA/PagedAttention/量化/淘汰）、跨请求前缀缓存（Prompt Caching），以及 Claude Code 与 Codex 的工程实践对比
- **Concepts**: [[KV-cache]] [[prefix-caching]] [[prompt-caching]] [[llm-inference-optimization]]
- **New page**: [[concepts/llm-cache-mechanism]]

---

## [2026-08-06] ingest: 医疗知识图谱智能问答机器人

- **Source**: GitHub (liuhuanyong / 同济子豪兄)
- **Images**: 5 张已下载到 `images/medical-kg-qa/`
- **Content**: 基于 Neo4j 的医疗知识图谱问答系统，7 类实体 4.4 万、11 类关系 30 万，18 类问答意图，实体识别 + 意图分类 + Cypher 查询
- **Concepts**: [[medical-kg-qa]] [[knowledge-graph]] [[neo4j]]
- **New page**: [[concepts/medical-kg-qa]]

---

## [2026-08-06] ingest: 虚拟内存发明历程

- **Source**: 微信公众号 (xiaokang1998)
- **Images**: 7 张已下载到 `images/virtual-memory-invention/`
- **Content**: 从物理寻址到虚拟内存的完整推导：重定位→覆盖→分页→MMU→缺页中断→TLB，以及隔离保护/空间放大/碎片化分配三大价值
- **Concepts**: [[virtual-memory-invention]] [[virtual-memory]] [[paging]]

---
## 2026-08-22

### 新增来源文章

| 时间 | 来源 | 标题 | 链接 | 分类 |
|------|------|------|------|------|
| 2026-08-22 12:20 | [Mozilla Public Suffix List](https://publicsuffix.org/list/public_suffix_list.dat) | Public Suffix List (公共后缀列表) | https://publicsuffix.org/list/public_suffix_list.dat | 技术参考 |

## [2026-08-08] ingest: 哥飞 AdSense 系列文章 5 篇

- **Source 1**: [AdSense 提交网站申请的小细节](./sources/adsense-site-application-details.md) — 必须先验证 ads.txt 文件，再验证 JS 代码段，最后提交
- **Images**: 11 张到 `images/adsense-site-application-details/`
- **Concepts**: [[adsense-site-application-details]]

- **Source 2**: [AdSense 账号注册、审核、网站审核经验](./sources/adsense-account-registration.md) — 完整注册流程，养号、双验证、流量优先审核
- **Images**: 12 张到 `images/adsense-account-registration/`
- **Concepts**: [[adsense-account-registration]]

- **Source 3**: [AdSense Pin 码与实名认证](./sources/adsense-pin-verification.md) — Pin 码平信丢失处理，人工审核上身份证+地标照
- **Images**: 3 张到 `images/adsense-pin-verification/`
- **Concepts**: [[adsense-pin-verification]]

- **Source 4**: [SEO+AdSense 收入从 800 到 2000 美元](./sources/adsense-seo-800-to-2000.md) — 技术重写+站内 SEO+广告位优化，三管齐下
- **Images**: 25 张到 `images/adsense-seo-800-to-2000/`
- **Concepts**: [[adsense-seo-800-to-2000]]

- **Source 5**: [英文站 AdSense 赚钱入门 8000 字](./sources/adsense-english-site-guide.md) — 单域名单词策略、站内 SEO 细节、工具站 vs 内容站选择
- **Images**: 10 张到 `images/adsense-english-site-guide/`
- **Concepts**: [[adsense-english-site-guide]]

## [2026-08-11] ingest: 程序员的数学修养

- 归档 Evernote 笔记《程序员的数学修养》(李烨) 至 sources/programmer-math-cultivation.md
- 内容摘要：讨论程序员是否需要数学、AI 是否依赖数学、数学的碎片化学习特征、AI 技术岗必需的数学知识清单（微积分/概率统计/线性代数/最优化方法）、以人为轴和手脑并用的学习方法、数学思维的训练方法。包含主动学习 vs 被动学习理论、数学符号系统、桶排序/栈/优先级队列等算法示例。

## [2026-08-11] ingest: 程序员能力层次与思考力三要素

- 归档原创整理《程序员能力层次与思考力三要素》至 sources/programmer-skill-hierarchy.md
- 无配图
- 内容摘要：程序员能力四层次（软能力/模式和思想/语言和平台/框架和库），四个常见误区，思考力三要素（大小/方向/作用点）

## [2026-08-11] ingest: 珍藏许久的短句——50 句治愈语录

- 归档微博文章《珍藏许久的短句——50 句治愈语录》至 sources/treasured-quotes.md
- 无配图
- 内容摘要：50 句经典名言语录合集，涵盖村上春树、莎士比亚、泰戈尔、尼采、木心等中外名家，以及人生感悟、现代人崩溃无声等独立段落。来源为作文纸条/微博。

## [2026-08-11] ingest: 关于代码编写习惯与设计思想

- 归档原创整理《关于代码编写习惯与设计思想》至 sources/coding-habits-and-design-thinking.md
- 无配图
- 内容摘要：讨论编码习惯 vs 规范、设计思想（解耦/抽象/封装）、初学者成长方式、学习 API 框架与理解实现原理的层次关系（使用→实现→设计思想），以及代码量越少越好、findbug 检查、性能与可读性的权衡等实践心得。
## [2026-08-12] ingest: 多 Agent 子 Agent 通信

- 归档《多 Agent 项目中，子 Agent 之间是如何通信的？》微信公众号至 sources/multi-agent-communication.md
- 下载 7 张配图至 images/multi-agent-communication/
- 内容摘要：主流多 Agent 编码工具（Claude Code / Codex / Anthropic Research）中子 Agent 基本不直接通信，采用“编排者—执行者”父子树拓扑；两条通道（任务下发+压缩摘要回传、产物直接写文件系统）；Claude Code 三档（Subagents / Agent Teams / CLI 管道）；多 Agent token 投入约单 Agent 15 倍，性能约高 90.2%
## [2026-08-12] ingest: Hermes Agent LLM Wiki Skill

- 归档 Hermes Agent 官方文档《Karpathy's LLM Wiki》至 sources/hermes-llm-wiki-skill.md
- 无配图
- 新增 summaries/hermes-llm-wiki-skill.md，更新 concepts/llm-wiki.md 与 index.md
- 内容摘要：Hermes v2.1.0 将 LLM Wiki 落实为可执行协议，覆盖会话定向、三层架构、来源 SHA-256 漂移检测、页面阈值、冲突与置信度标记，以及 Ingest/Query/13 步 Lint 三种核心操作
- 交叉引用：[[concepts/llm-wiki]]、[[concepts/ai-rd-automation-wiki-skill]]、[[concepts/harness-engineering]]

## [2026-08-12] ingest: Harness 工程理论溯源

- 归档《【AI Harness 系列】追本溯源，从“科学管理”和“老三论”看 Harness 工程》微信公众号至 sources/harness-engineering-scientific-management.md
- 下载 4 张配图至 images/harness-engineering-scientific-management/
- 内容摘要：AI Harness 工程的理论溯源——泰勒科学管理（价值治理）、控制论（动态稳态）、系统论（全局架构）、信息论（数据底座），三层双向闭环运行体系
>>>>>>> 4aac4d05 (prompt: 采集 Harness 工程理论溯源文章)

## [2026-08-12] ingest: Coding Agent 项目记忆五步法

- 归档 Phodal《别再反复教 Coding Agent：让项目记住自己如何工作的五个步骤》微信公众号至 sources/coding-agent-project-memory-five-steps.md
- 下载 6 张配图至 images/coding-agent-project-memory-five-steps/（5 张压缩为 JPEG）
- 内容摘要：Better Harness 框架下的 Agent Work Loop 五步法——AGENTS.md 项目地图、核心文档知识路由、Skill 提炼、CLI/MCP 工程接口、经验闭环沉淀

## [2026-08-12] ingest: 得物复合检索 Agent 系统设计

- 归档 得物技术《知识问答：复合检索 Agent 的系统设计实践》微信公众号至 sources/dewu-knowledge-qa-composite-retrieval-agent.md
- 下载 11 张配图至 images/dewu-knowledge-qa-composite-retrieval-agent/（1 张 GIF→PNG，1 张 PNG→JPEG 压缩）
- 内容摘要：基于 AgentScope 2.0 HarnessAgent 架构的复合检索系统——四源融合检索（知识库+飞书文档/消息/妙记）、三阶段质量 Pipeline（FastPass→Reranker→LLM Grading）、Agent 自主决策+Middleware 兜底、多模态截图即提问、多实例 SSE 断点续传

## [2026-08-12] ingest: 设备树本质解读

- 归档《扒一扒设备树的外皮，看看它本质上是在做什么？》微信公众号至 sources/device-tree-essentials.md
- 下载 2 张配图至 images/device-tree-essentials/（001 压缩为 JPEG）
- 内容摘要：设备树原理入门——硬件描述与驱动逻辑分离、compatible 匹配机制、reg/interrupts/status 字段、.dtsi 与 .dts 分层

## [2026-08-12] ingest: 虚拟内存发明演进史

- 归档 小康《虚拟内存是如何一步步被发明出来的？》微信公众号至 sources/virtual-memory-step-by-step.md
- 移动 5 张内容配图至 images/virtual-memory-step-by-step/（001 压缩为 JPEG；保留课程广告相关 2 张不归档）
- 内容摘要：分九步推演虚拟内存的诞生——物理内存直操 → 多程序冲突 → 地址重定位 → 覆盖技术 → 虚拟地址假象（MMU）→ 分页页表 → 缺页中断 → TLB 加速 → 隔离/大空间/碎片化三大好处

## [2026-08-13] ingest: Multica 深读

- 归档 朱小厮《Multica 深读：把编码 Agent 变成真正的队友》微信公众号至 sources/multica-deep-dive.md
- 下载 5 张配图至 images/multica-deep-dive/
- 内容摘要：开源 Managed Agents 平台 Multica 架构深读——不造循环只做控制面、三段式架构（前端+Go 后端+本机 Daemon）、一个 Backend 接口封装现成 CLI、一次性流式 vs 持续 stdio 会话、ResumeSessionID 跨 run 恢复、技能/Squads/Autopilot

## [2026-08-13] ingest: Codex + OpenKnowledge + Teach 教学链路

- 归档 摸鱼界 AI 上分手册《把文档变成课堂》微信公众号至 sources/codex-openknowledge-teach-pipeline.md
- 下载 1 张配图至 images/codex-openknowledge-teach-pipeline/
- 内容摘要：用 Codex（运行层）+ OpenKnowledge CRDT 知识库（存储层）+ teach 技能（教学法层）搭互动教学链路——五环：Codex 配置、OK MCP 集成、URL 抓取、三层知识库门控、teach 合意困难教学，合并享反馈回路自更新

## [2026-08-13] ingest: AI 编码会话边界决策树

- 归档 术哥《AI 编码会话的 5 次边界抉择：为什么 /compact 垫底》微信公众号至 sources/ai-coding-phase-boundaries.md
- 下载 5 张配图至 images/ai-coding-phase-boundaries/（全部压缩为 JPEG，未用 005 已删除）
- 内容摘要：解构 Matt Pocock PHASE-BOUNDARIES.md 五问决策树——6 处 phase boundary 走查、五选项成立条件、一手 vs 二手损耗交换模型、Context Rot 退化来自长度、顺序即逻辑、四个选错反例。核心：能继续就继续，/clear 上下文无关，/handoff 有东西旅行，subagent 能 AFK，/compact 兜底垫底

## [2026-08-13] ingest: ForceInjection Skill 项目周报

- 归档 GrissomFI《AI 原力注入 Skill 项目一周更新综述》微信公众号至 sources/forceinjection-skills-weekly-update.md
- 无配图
- 内容摘要：ForceInjection 四个仓库周更新——awesome-skills 中英双语化+质量治理流程化、DDD 技能验证覆盖补全+子模块→文本引用、OpenSpec-practise 升级 v1.7.0+版本锁定、ai-native-devops 范式综合+案例沉淀

## [2026-08-13] ingest: Pi Agent 接入 DeepSeek-V4-Pro 到 Codex

- 归档 空格丶《用 Pi Agent 把 DeepSeek-V4-Pro 接入 Codex》微信公众号至 sources/pi-agent-deepseek-v4-pro-codex.md
- 下载 15 张配图至 images/pi-agent-deepseek-v4-pro-codex/（011 压缩为 JPEG）
- 内容摘要：Pi Agent（做减法 Harness，千 token 级提示词）+ codex-host 项目嫁接 Codex GUI 与 DeepSeek-V4-Pro，实测前端与 Qwen3.8 相当，工具调用好，性价比极高（1.3 千万 tokens 两块多）

## [2026-08-13] ingest: DSH DeepSeek Harness 与 V4 Pro

- 归档 若飞《DSH 来了：从 DeepSeek V4 Pro 看 Agent 的模型、协议与运行时》微信公众号至 sources/dsh-deepseek-harness-v4-pro.md
- 下载 4 张配图至 images/dsh-deepseek-harness-v4-pro/（QR 码未归档）
- 内容摘要：DeepSeek 三层架构——V4 Pro 模型层（Terminal Bench 87.9/DeepSWE 62.7）、Responses API 协议层（无状态、接入 Codex）、DSH 运行时层（插件式 Cordis 架构、4 种模式、会话事件日志、seam 接缝）、价格切换高峰/非高峰

## [2026-08-13] ingest: 渐进式探索源代码逆向工程 Skill

- 归档 何明璐《基于 Harness 工程和渐进式探索的源代码逆向工程》微信公众号至 sources/harness-progressive-exploration-reverse-engineering.md
- 下载 1 张配图至 images/harness-progressive-exploration-reverse-engineering/
- 内容摘要：九阶段逆向工程 Skill——从“总结报告”到“可导航元模型”（可导航/可钻取/可更新/可验证），三个原则（先地图后细节/先索引后展开/先稳定后可变），六个落地机制（入口索引/深度三档/完成标准/进度检查点/最小上下文/增量重扫），证据分级（事实/推断/假设）对抗记忆漂移，一致性校验 0 ERROR

## [2026-08-14] ingest: /goal 命令实现原理

- 归档 朱小厮《/goal 是怎么实现的：让智能体自己判断「干完了没有」》微信公众号至 sources/goal-command-completion-judgment.md
- 下载 4 张配图至 images/goal-command-completion-judgment/（QR 码未归档）
- 内容摘要：/goal 核心原理——在 Stop 事件上插入完成判定，Haiku 小模型读会话记录判断（证据而非感觉），Codex 版（线程内状态+预算+状态机）vs Claude Code 版（Stop 钩子封装），好目标四要素（终态/验证面/约束/受阻兜底）

## [2026-08-14] ingest: DeepSeek Harness 架构分析

- 归档 唐成《从 DeepSeek Harness 的架构，看 Agent Runtime 该怎么设计》至 sources/deepseek-harness-agent-runtime-architecture.md
- 下载 2 张配图至 images/deepseek-harness-agent-runtime-architecture/
- 内容摘要：DSH 无特权核心架构、append-only session log 事件流、Seam 三角色设计、Profile+Bundle+Patch 三层组合、turn/step 两级生命周期

## [2026-08-14] ingest: DSH Agent 蒸馏

- 归档 唐成《DeepSeek Harness 做 Agent 蒸馏——天然蒸馏数据工厂》至 sources/deepseek-harness-agent-distillation.md
- 1 张配图至 images/deepseek-harness-agent-distillation/
- 内容摘要：DSH append-only 事件流天然产出完整 ReAct 轨迹，headless 批量跑任务→JSONL 导出蒸馏数据，session fork 扩充样本多样性，pre-step 钩子过滤脏数据

## [2026-08-14] ingest: 架构文档四段式写法

- 归档 唐成《写架构文档，四段式骨架扛住八成评审追问》至 sources/architecture-document-four-section-framework.md
- 1 张配图至 images/architecture-document-four-section-framework/
- 内容摘要：四段式架构文档（总体方案/详细设计/部署方案/演进规划），每段写法和 Agent 平台案例，强调“决策密度”和“不选什么”

## [2026-08-14] ingest: 技术方案五步法

- 归档 唐成《技术方案总挨批？五步法拆透企业 Agent 平台》至 sources/technical-proposal-five-step-method.md
- 1 张配图至 images/technical-proposal-five-step-method/
- 内容摘要：五步法（需求介绍→需求分析→复杂度分析→备选方案→360 度环评），以企业 Agent 管理平台为贯穿案例，强调数据推导替代拍脑袋

## [2026-08-14] ingest: DSH 插件运行机制深度解析

- 归档 何明璐《深入解析 DeepSeek Harness 插件运行机制和当前的 Harness 技术工程能力》至 sources/deepseek-harness-plugin-architecture-deep-dive.md
- 4 张配图至 images/deepseek-harness-plugin-architecture-deep-dive/
- 内容摘要：DSH 四层架构（装配层→Cordis 运行时→Agent 控制层→能力生态层），Cordis 插件机制（Context/Service/Event/Effect），Agent Loop Turn/Step 生命周期，8 大核心能力插件化实现

## [2026-08-14] ingest: BFF 架构实践指南

- 归档 面汤放盐-uzong《BFF 架构实践指南》至 sources/bff-architecture-practice-guide.md
- 无配图（19 张均为重复的装饰性节分割图，已清理）
- 内容摘要：BFF vs API 网关区别、数据聚合（CompletableFuture/Reactor）两种方式、避坑指南、落地约束、拆分方案、Trade-off 讨论

## [2026-08-14] ingest: AI Native 团队协同重构

- 归档 天猫技术团队《重构协同：关于 AI Native 团队的思考》至 sources/ai-native-team-collaboration-rethink.md
- 2 张配图至 images/ai-native-team-collaboration-rethink/（006.jpg 压缩 596KB→112KB，010.png 127KB）
- 内容摘要：消费侧 vs 生产侧分析，串联者从人→Agent，AI Native 三层形态（知识底座+Agent+人），软件是被固化的知识，存量业务知识底座三道坎

## [2026-08-14] ingest: 批量上站 30 站仅赚 30 美金

- 归档 易焘《看完圈友自动化上站赚 3700 刀，我也冲了：30 个站，只赚了 30 美金》至 sources/bulk-website-building-30-sites-30-dollars.md
- 6 张配图至 images/bulk-website-building-30-sites-30-dollars/（流量和收入截图）
- 内容摘要：用 AI Skills 批量上站 30 个出海游戏网站，有流量但收入仅 30 美金，反思自动化是放大器而非印钞机，先跑通 0~1 更重要

## [2026-08-14] ingest: Cloudflare 部署游戏站指南

- 归档 易焘《学会这样部署出海游戏站，每年帮你省下几千上万》至 sources/cloudflare-deploy-game-website.md
- 无配图（35 张均为 Cloudflare UI 操作截图，已清理）
- 内容摘要：CF 添加域名→切换 Nameserver→GitHub 提交代码→CF Pages 部署→绑定自定义域名，全程免费

## [2026-08-14] ingest: 出海游戏站简单指南

- 归档 易焘《出海游戏网站，比你想象的要简单得多》至 sources/overseas-game-website-simple-guide.md
- 1 张配图至 images/overseas-game-website-simple-guide/
- 内容摘要：开发游戏站≠开发游戏，通过 iframe 嵌入 HTML5 游戏，三种实现方式（纯静态/NextJS/WordPress）

## [2026-08-14] ingest: Pi AI 编程 Agent 解析

- 归档 苏三《为什么越来越多人用 Pi？》至 sources/pi-ai-coding-agent-popularity.md
- 2 张配图至 images/pi-ai-coding-agent-popularity/（webp 误标→重命名为 jpg）
- 内容摘要：Pi 由 libGDX 创始人 Mario Zechner 开源，200 Token 系统提示词+4 原语工具，99.93% 缓存命中率，不锁模型支持 15+ 供应商，兼容 Claude Code Skill/AGENTS.md，MIT 开源

## [2026-08-14] ingest: 数据治理五大概念辨析

- 归档 商业智能研究《数据治理最容易混淆的 5 个概念》至 sources/data-governance-concepts.md
- 15 张配图至 images/data-governance-concepts/
- 内容摘要：系统辨析元数据、数据元、元模型、数据字典、数据模型五个概念的定义、区别和实际治理中的联动关系

## [2026-08-14] ingest: 闲置域名做游戏站

- 归档 王杨《别把闲置域名当摆设！手搓几个游戏站试一下！》至 sources/idle-domain-game-site.md
- 1 张配图至 images/idle-domain-game-site/
- 内容摘要：利用闲置域名通过九游 CPS 搭建游戏站，手动搬运游戏和资讯内容实现域名价值变现

## [2026-08-14] ingest: 游戏养站系统工具

- 归档 王杨《40 块 1 个站点游戏下载站模板+海量游戏数据的 SEO 功能游戏养站系统》至 sources/game-seo-system.md
- 24 张功能截图至 images/game-seo-system/
- 内容摘要：一套面向入门 SEO 站长的游戏养站系统，集成 400 套模板、CPS 接口、自动文章更新、蜘蛛池、友链部署等功能

## [2026-08-14] ingest: 游戏下载站成本核算

- 归档 王杨《游戏下载站养站 30 个网站成本核算明细分享》至 sources/game-station-cost-breakdown.md
- 无配图（纯文字成本计算）
- 内容摘要：30 个游戏下载站年成本约 6090 元（域名 1590 + 服务器 2500 + 技术支持 2000），回收单个小站约 5000-8000 元

## [2026-08-14] ingest: 游戏下载行业入门指南

- 归档 王杨《1 篇文章带你入门游戏下载行业！学会不用求人！》至 sources/game-download-industry-entry.md
- 3 张配图至 images/game-download-industry-entry/
- 内容摘要：三步入门游戏下载行业——找高权重站参考内容、接入游戏 CPS 后台、保持日常更新

## [2026-08-14] ingest: 下载站小站模式

- 归档 王杨《下载站又出 8000！一定要掌握小站模式规律！》至 sources/small-station-model.md
- 1 张配图至 images/small-station-model/
- 内容摘要：分享小站模式五大要点——只选下载行业、COM 域名优先、首页收录是前提、外链接要多、注重出站历史价值

## [2026-08-14] ingest: DeepSeek Harness 开源解析

- 归档 林大友《Agent = Model + Harness：DeepSeek 把模型的「壳」开源了》至 sources/deepseek-harness.md
- 提炼概念页至 concepts/deepseek-harness-agent-formula.md
- 6 张配图至 images/deepseek-harness/（压缩后）
- 内容摘要：DeepSeek 开源 DeepSeek Harness（dsh），提出 Agent = Model + Harness 公式，一切皆插件架构、极简模式、可追溯会话日志、开源定地基圈生态

## [2026-08-15] ingest: BestBlogs 早报

- 归档 ginobefun《BestBlogs 早报 · 08-15》至 sources/bestblogs-2026-08-15.md
- 7 张配图至 images/bestblogs-2026-08-15/（004 压缩）
- 内容摘要：三篇精讲——GLM-5.3 编程/网络安全能力迁移（Terminal-Bench 4.6→28.3）、Addy Osmani 实用循环工程（goal vs loop + 执行验证分离）、大淘宝 AI Native 团队（编码≠交付，三层结构+知识底座）；速览含开放模型观察、DeepTutor 34K Star、dLLM、LTX-2.5 等

## [2026-08-15] archive: OpenKnowledge

- 归档 Inkeep《OpenKnowledge：AI 原生 Markdown IDE 与 LLM Wiki》至 sources/open-knowledge-inkeep.md
- 无配图（GitHub 项目页）
- 内容摘要：Inkeep 开源 AI 原生 Markdown IDE 和 LLM Wiki 工具，3458 Stars，GPL-3.0，关联 llm-wiki-karpathy、pkm、second-brain 等概念，与本站 LLM Wiki 实践方向一致

## [2026-08-15] ingest: 流动摩擦概念

- 归档 Phodal《设计流动摩擦：AI 原生团队的核心能力》至 sources/flow-friction-ai-team.md
- 提炼概念页至 concepts/flow-friction.md
- 2 张配图至 images/flow-friction-ai-team/（压缩后）
- 内容摘要：AI 将开发变成最快环节后，需求/设计/Review/测试之间的节奏不匹配成为真正的瓶颈；三种摩擦表现（上游饥饿+下游拥堵、歧义固化成代码、并行开发增加共有成本）+ 设计流动摩擦六节点

## [2026-08-15] ingest: Mission Driver 补充说明

- 归档 可逆计算《关于 Mission Driver：Loop Engineering 的一种通用参考实现的补充说明》至 sources/mission-driver-supplement.md
- 提炼概念页至 concepts/age-mission-driver.md
- 1 张配图至 images/mission-driver-supplement/
- 内容摘要：AGE 吸引子引导工程体系（状态空间/吸引子/轨迹/控制四概念）、与 Harness 和 Loop Engineering 的层级关系、Mission Driver 与普通工作流引擎的三大根本区别、与 LoopX 的对比、三层“AI 全自动”定义、nop-app-erp 22 天案例、关键命题“不是让 Agent 记住项目，而是让项目本身不再遗忘自己”

## [2026-08-15] ingest: DeepSeek + Pi 王炸组合

- 归档 Tina《DeepSeek + Pi 王炸组合跑赢 Claude Code？》至 sources/pi-deepseek-benchmark.md
- 提炼概念页至 concepts/harness-multiplier-effect.md
- 9 张配图至 images/pi-deepseek-benchmark/（压缩后）
- 内容摘要：Composio 用 DeepSeek V4 Flash 在 8 种 Harness 中跑 30 项高难度任务，Pi Agent 66.7% 成功率第一（$0.028/任务，Claude Code $0.195）；Harness 乘数效应，干净 Harness 胜率逻辑；DeepSeek 前缀缓存机制（Reasonix 五原则 + pi-deepseek-cache 三层设计），成本降幅 98-99%；DeepSeek 官方 Harness 即将发布


## [2026-08-15] ingest: 我做了个「一键生成学习网站」的 skill

- 归档大风 AI 编程《我做了个「一键生成学习网站」的 skill，把自己惊艳到了》至 sources/student-learning-website-builder.md
- 8 张配图（课程设计模板、Trae 操作界面、网站开发过程、成功案例）
- 内容摘要：作者将课程设计→教学设计→互动网站全流程打包为 student-learning-website-builder skill，用 Trae 辅助开发，十天压缩到十分钟。核心亮点：8 模块互动学习网站、AI 苏格拉底式学习伙伴、四维素养雷达图、纯 HTML 零框架双击即开，比 PPT 多出了动手能力、AI 交互和进度追踪


## [2026-08-15] ingest: 如何半小时上线一个小游戏网站

- 归档哥飞《如何半小时上线一个小游戏网站》至 sources/half-hour-game-site.md
- 42 张配图（域名注册、Cloudflare DNS、GitHub 创建仓库、Claude 代码生成、Vercel 部署、自定义域名配置、最终上线效果）
- 内容摘要：以 MemoryTest.io 为例，演示从选域名到 Vercel 部署的完整流程：域名注册 → Cloudflare DNS 迁移 → GitHub 创建仓库 → Claude 生成 game.html → Vercel Import 部署 → 自定义域名 + SSL（Cloudflare 完全严格模式）→ Claude 生成 SEO 落地页。核心结论：半小时可上线一个小游戏站，一小时含写文章讲解


## [2026-08-15] ingest: 刘小排 5 分钟做个网站

- 归档刘小排《5 分钟做个网站，人人都能学会》至 sources/bolt-new-5min-site.md（哥飞转载）
- 11 张配图（Bolt.new 生成界面、生成效果、代码结构、clicktest.me 案例、变现说明、部署截图等）
- 内容摘要：用 Bolt.new + Claude 五步 Prompt 5 分钟生成运势网站。核心观点：语文功底 > 技术能力。推荐付费测试产品方向（MBTI、智商测试），变现三步走（流量→广告→付费），流量流派（SEO/投放/大 V/自传播）


## [2026-08-15] ingest: Cordis 到底解决了什么

- 归档架构师（JiaGouX）《Cordis 到底解决了什么：DSH 与 Pi 的两种答案》至 sources/cordis-dsh-vs-pi.md
- 4 张配图（对比图、两条变化路径、SessionStore 回收机制、签名图）
- 内容摘要：Cordis（@deepseek-ai/cordis@4.0.1）是 DSH 的插件生命周期管理器。Pi 把清理交给扩展作者（session_shutdown/session_start），DSH 借 Cordis 把跨插件关系记进运行时。Cordis 回答三个问题：系统想让谁运行（Loader）、资源由谁撤销（Fiber+effect）、依赖失效影响谁（Service+inject）。DSH 有两条 Provider 变化路径：注册表路径（轻，调用时取当前）和 Service 拓扑路径（重，让旧 Consumer 退出）。所有权规则：谁通过 ctx.effect() 登记副作用，撤销责任就跟着谁。生成器 effect 支持半途失败回滚


## [2026-08-15] ingest: Day 90 收官 出海工具站全路径清单

- 归档袁锐钦《Day 90 收官：90 天 89 篇，出海工具站真正剩下的只有这一页清单》至 sources/day-90-checklist.md
- 无配图
- 内容摘要：90 天出海工具站系列收官，六阶段全路径清单（启动期 Day1-15→流量期 Day16-30→变现期 Day31-45→规模化期 Day46-60→进阶技术期 Day61-80→搜索型出海 Day81-90），三条贯穿教训（标题案例钩子/新词>热词/止损线），一页纸可贴显示器执行清单


## [2026-08-15] ingest: 外贸独立站避开内卷 纯血小语种策略

- 归档 SEO 小平《外贸独立站：避开内卷，选择大于努力》至 sources/fxiaoyuan-site-seo.md
- 7 张配图（内卷现状、本地工厂逻辑、本土域名、关键词挖掘、视频 AI 翻译、联系方式、微信二维码）
- 内容摘要：外贸工厂英语市场内卷严重，建议转向纯血小语种独立站。核心三要素：100%本土化（.de/.fr/.jp 域名+本地服务器）、SEM/Ahrefs 挖真实搜索量关键词、AI 原生创作而非机器翻译。全渠道优势：SEO 竞争 1/3、广告点击成本低 30%、品牌信任高、生成式搜索红利


## [2026-08-15] ingest: 前端 Skill 驱动的团队 AI Coding 实践

- 归档王僖（阿里云团队）《前端 Skill 驱动的团队 AI Coding 实践》至 sources/frontend-skill-team-coding.md
- 14 张配图（封面、技术债、认知转变、五维结构、样板、案例图表、国际化对比、R2C 流程、结语动画）
- 内容摘要：把前端规范做成 Skill 前置到 AI 写代码前，解决全员 AI Coding 下的风格漂移/技术栈错配/自创轮子问题。an-frontend-skill 五维结构：When(触发场景)/What(选型矩阵)/Don't+Why(8 条硬约束)/How(4 套样板)/Map(设计+国际化)。落地四案例：Status 看板 3 周/CFD 升级 3 天(原 1-2 周)/AIOps 设计直码复用率 70-80%/国际化三平台 2 周(原 2 月)。R2C 需求转代码 8 阶段全链路。核心观点：能力沉淀>个人提效，Skill 是把底线抬高而非让强者更快


## [2026-08-15] ingest: Node 搭 Agent 实战 LangChain.js v1 公众号流水线

- 归档唐成《Node 搭 Agent 实战：用 LangChain.js v1 手把手跑通公众号流水线》至 sources/langchain-agent-wechat.md
- 1 张配图（流水线架构图）
- 内容摘要：七步搭 Agent 流水线（接 DeepSeek/MCP/Skill 排版/SubAgent 写作/ReActAgent/Harness 外壳/跑通日志）。LangChain.js v1 + LangGraph.js v1.4.9 选型理由。DeepSeek V4 双模型分工（flash 主控编排/pro 写作）。8 个避坑（模型名/API 弃用/MCP peer 依赖/doocs/md 装不来/MemorySaver 双重挂等）。核心观点：Agent = 一个会调工具的循环 + 一层会打回重做的外壳


## [2026-08-15] ingest: 多 Agent 系统的设计哲学

- 归档架构精进之路《多 Agent 系统的设计哲学》至 sources/multi-agent-design.md
- 8 张配图（封面、六层架构、天花板、角色边界、通信方式、反模式、结语动画、签名）
- 内容摘要：多 Agent 六层架构（任务/编排/Agent/工具/记忆/评估）；单 Agent 四天花板（上下文/角色冲突/缺乏对抗/无法并行）；五种角色（Manager/Explorer/Developer/Reviewer/Tester）；三种协作模式（中心化/流水线/对等协商）；四种通信方式（结构化输出/Manager 中转/共享文件/环境变量）；七项生产难点（可观测/可恢复/权限/成本/冲突/人工/验证）；五实践五反模式；七判断标准


## [2026-08-21] ingest: 哥飞 SEO Agent 对 Mulan.pro 的 SEO 诊断报告

- 归档哥飞《SEO Agent 对 Mulan.pro 的 SEO 诊断报告》至 sources/mulan-pro-seo-diagnosis.md
- 无配图（原文纯文字）
- 内容摘要：哥飞 SEO Agent 对 Mulan.pro（AI 视频工作流产品）进行完整 SEO 诊断，发现八个问题：纯前端渲染（首 HTML 仅 2.4KB 空壳）、根目录按浏览器语言跳转、robots/sitemap 被跳回首页、不存在 URL 返回 200（soft 404）、测试环境被 Google 收录、无 canonical/hreflang、无 H1/内链/OG/JSON-LD、关键词全为品牌词。修复顺序：① SSR/SSG 渲染 + 稳定根目录 ② 补齐 robots/sitemap + 错误状态 ③ 隔离测试环境 ④ 完善页面信号和关键词入口。核心观点：团队从一开始就没把 SEO 放进网站建设流程，先让 Google 拿到正确页面，再谈关键词建设



## [2026-08-21] ingest: QwenPaw 2.1.0 Checkpoint 功能展示

- 归档 QwenPaw《读懂 QwenPaw 2.1.0｜Agent 会话「存档点」：Checkpoint 功能展示》至 sources/qwenpaw-210-checkpoint.md
- 新增专栏文章至 columns/qwenpaw/checkpoint-guide.md
- 无配图（原文纯文字，含大量重复格式行，已清洗重建）
- 内容摘要：QwenPaw 2.1.0 新增 Checkpoint 功能（类似游戏存档点）。三种节点：命名快照（手动，不参与 GC）/ 自动检查点（按数量时间规则清理）/ 恢复前安全点（恢复前自动创建）。恢复范围：当前会话（默认含）/ 长期记忆（默认不含）/ 工作区文件（预览后选）。七条魔法命令：/checkpoint、auto、snapshot、timeline、restore、gc、reset。关键参数：--dry-run 预览 / --confirm 确认 / --include-memory / --include-files / --files / --all-sessions / --compact。与项目 .git/ 分离，恢复后形成新时间线分支。核心价值：Agent 走偏时提供可靠返回点


## [2026-08-15] ingest: Agent Sandbox K8s SIG 项目

- 归档希里安（阿里云）《Agent Sandbox》至 sources/agent-sandbox-k8s.md
- 无配图
- 内容摘要：Kubernetes SIG 项目 kubernetes-sigs/agent-sandbox，在 K8s 上用声明式 API 管单实例、有状态、得隔离的沙箱运行时。核心 CRD：Sandbox（稳定身份+持久存储+生命周期）、SandboxTemplate、SandboxWarmPool（预热池）、SandboxClaim。真正强隔离交给 RuntimeClass 背后的 gVisor/Kata。Agent 链路中只管执行环境层（跑代码/装依赖/落文件/联网），不管推理规划和工具协议。四个值得关注的理由：Workload 形态在变/安全默认升档/冷启动体验/可编程消费

## [2026-08-23] ingest: 产品开发好了，域名怎么买？

- 来源：微信公众号，2026-08-23
- 归档《产品开发好了，域名怎么买？》至 sources/weixin-domain-guide.md
- 3 张配图已下载至 images/weixin-domain-guide/

## [2026-08-27] ingest: 从 ReAct 到 Ralph Loop：AI Agent 的持续迭代范式（阿里云云原生 / 丹坤）

- 来源：`https://www.cnblogs.com/alisystemsoftware/p/19540015`
- 核心概念：Ralph Loop —— 通过 Stop Hook 拦截 + 明确完成条件，强制 AI Agent 持续迭代直到真正完成任务
- 关键机制：与 ReAct/Plan-and-Execute 的区别在于外部强制循环而非 LLM 自我评估退出
- 状态持久化三件套：progress.txt / prd.json / Git 提交记录
- 最佳实践：HITL→AFK、prd.json 结构化任务、反馈循环、Docker 沙箱、成本控制
- 写入 `docs/md/wiki/sources/ralph-loop-ai-agent.md`
- 创建概念页 `docs/md/wiki/concepts/ralph-loop.md`

- 内容摘要：面向独立开发者的域名购买入门指南。覆盖：localhost 笑点解读、国内/海外注册商对比（Porkbun/Dynadot/Namecheap 支持支付宝）、ICP 备案规则与流程（7~15 个工作日）、域名后缀选择（.com/.io/.ai/.dev 适用场景）、.ai 域名与安圭拉国家的有趣故事

## [2026-09-07] ingest: 为什么工业不能照搬 Palantir Ontology + AI Agent 时代语义层

- 归档《为什么工业不能照搬 Palantir Ontology》微信公众号至 sources/why-industry-cant-copy-palantir-ontology.md
  - 下载 16 张配图至 images/why-industry-cant-copy-palantir-ontology/
  - 核心观点：Palantir Ontology 是运营世界模型（决策闭环），工业本体是物理世界形式化模型，两者不可互替；提出“决策闭包”六要素与工业双层本体架构
- 归档《AI Agent 时代，需要的不是更多数据，而是一个语义层》微信公众号至 sources/ai-agent-semantic-layer.md
  - 下载 11 张配图至 images/ai-agent-semantic-layer/
  - 核心观点：UnifiedModel 用 Set+Link+Field 三原语构建对象图语义层，让 Agent 按对象读数、沿关系定位根因；DataAgentBench 实验旗舰模型提升 10-20pp

## [2026-09-07] ingest: 技术栈推荐：围绕 AI 反馈闭环做选型

- 归档《技术栈推荐：围绕 AI 反馈闭环做选型》微信公众号至 sources/ai-feedback-closed-loop-tech-stack.md
- 下载 2 张配图至 images/ai-feedback-closed-loop-tech-stack/
- 内容摘要：lencx 分享围绕 AI agent 反馈闭环的技术栈选型——pnpm v12 + TS v7 + Vite v8 + Oxlint/Oxfmt + React/Astryx，配合 lencx/skills 和 Matt Pocock Skills 实现架构治理与开发约束的自动化

## [2026-09-08] ingest: Agent 长记忆落地——摘要+检索+衰减三层方案

- 归档《Agent 长记忆落地》微信公众号至 sources/agent-long-term-memory-layered.md
- 下载 7 张配图至 images/agent-long-term-memory-layered/
- 内容摘要：作者实践总结 Agent 长记忆分层方案——滚动摘要压缩旧对话、向量检索召回相关记忆、时间衰减淘汰过期条目；全量塞上下文导致 Token 账单爆炸，三层架构压缩率 93%，回答质量反升

## [2026-09-08] ingest: OpenKnowledge —— 让 Claude、Codex、Cursor 共用一套知识库的 Markdown IDE

- 归档《4.1K Star！OpenKnowledge》微信公众号至 sources/open-knowledge-markdown-ide.md
- 下载 6 张配图至 images/open-knowledge-markdown-ide/
- 内容摘要：Inkeep 团队开源的 Markdown IDE，人用可视化编辑器写文档，Agent 通过 MCP/Skills 读取；同一批文件多人协作，Git 记录版本，解决 Claude、Codex、Cursor 各自重复理解背景的问题

## [2026-09-08] ingest: 太好说话的人，为什么更穷？

- 归档至 sources/nice-vs-kind-agreeableness.md
- 内容摘要：心理学论文《好人垫底》揭示随和与财富的反向关系；Adam Grant 区分“门垫式给予者”与“不随和的给予者”；核心建议：动机上给予，外壳上有边界，区分 nice（让人舒服）和 kind（对人好）

## [2026-09-08] ingest: 手机电脑无缝衔接跑任务——Vibecoding 的完全体

- 归档至 sources/vibecoding-mobile-computer-seamless.md
- 下载 19 张配图至 images/vibecoding-mobile-computer-seamless/
- 内容摘要：作者分享 Vibecoding 工作流——通过 UU 远程在手机查看 Codex/GPT 任务进度，实现多任务并发（网页、工具、测试同时进行），突破必须在电脑前等待确认的限制

## [2026-09-08] ingest: 词太小上不去？从已验证的页面往上下游挖，比找新词稳

- 归档至 sources/seo-upstream-downstream-keyword-mining.md
- 内容摘要：SEO 方法教程——利用 GSC 找出「门口词」（有展示、排名 8-30、CTR 低），往下游走长尾变体（限定词/疑问词/格式对），往上探边界词，落回页面三种方式（扩标题/加章节/新开页），形成可循环的挖矿流程

## [2026-09-09] ingest: 企业级 MultiAgent Plan 模式

- 归档《企业级 MultiAgent 落地：Plan 模式与主子 Agent 协作》微信公众号至 sources/dewu-multiagent-plan-subagent.md
- 内容摘要：基于 AgentScope Java 的企业级 MultiAgent 平台设计，介绍 Plan 全生命周期、主/子 Agent 协作、A2A 跨服务协议及多租户隔离、全链路追踪等企业级能力保障

## [2026-09-11] ingest: GA4 探索报告完整指南（微信公众号 Haran）

- 归档《GA4 探索报告完整指南：如何选择自由形式、漏斗、路径、同类群组和细分》至 sources/ga4-exploration-guide.md
- 下载 6 张配图至 images/ga4-exploration-guide/
- 内容摘要：GA4 探索报告 7 种核心分析方法详解——自由形式、漏斗、路径、细分重叠、用户分层、同类群组、用户生命周期，以及细分/对比项/筛选条件的区别

## [2026-09-14] ingest: 哥飞 SEO 作业竞品分析 SOP（微信公众号·刘辣可 AI 出海）

- 来源：`https://mp.weixin.qq.com/s/G2jnOpIzyuJqB9HombnMIA`
- 主题：竞品 SEO 分析五步法 — SimilarWeb 流量摸底 → 非品牌关键词挖掘 → AITDK 页面解剖 → SERP 无限循环
- 核心框架：5 分钟摸家底（总流量+粘性指标+流量构成）→ 挖非品牌词（理解用户真实需求而非品牌知名度）→ 页面拆解（Title/Description/H1/词频分析）→ SERP 滚雪球（验证真实战场+发现新对手）
- 关键洞察：分析品牌词只能知道多有名；分析非品牌词才能知道如何通过满足“未知用户”需求变得有名
- 写入 `docs/md/wiki/sources/geofei-seo-homework-analysis.md`
- 下载 20 张配图至 `images/g2jn-opi-zyuJqB9HombnMIA/`

## [2026-09-15] ingest: Codex + Hypit 视频复刻工作流

- 归档 Rachel（@Zesee）X 线程至 sources/hypit-agent-video-workflow.md
- 下载 1 张演示视频封面至 images/hypit-agent-video-workflow/；原始视频约 40 MB，仓库无 Git LFS，未纳入版本库
- 新增精读摘要 summaries/hypit-agent-video-workflow.md，并更新 concepts/ai-content-pipeline.md
- 内容摘要：Hypit 把人物、台词、字幕、B-roll 和特效绑定到文字与叙事事件，而非绝对时间点，使 Codex 等 Agent 能把一次视频复刻沉淀为可局部修改、换人换语言和批量生成的视频工作流

## [2026-09-15] ingest: Stripe 香港个人账户注册 + X 创作者收益教程三件套

- 归档 nemo《无需公司！手把手注册 Stripe 香港个人账户》至 sources/stripe-x-account-setup.md
  - 下载 24 张配图至 images/stripe-x-account-setup/
- 归档 AYi《2026 最新 X 创作者收益开通 + 身份认证 + Stripe 收款教程》至 sources/x-creator-monetization-2026.md
  - 下载 2 张配图至 images/x-creator-monetization-2026/
- 归档苍何《2026 年最新最全 X 认证 + Stripe 绑定教程》至 sources/canghe-x-stripe-tutorial.md
  - 下载 22 张配图至 images/canghe-x-stripe-tutorial/
- 新增精读摘要 summaries/stripe-x-account-setup.md、summaries/x-creator-monetization-2026.md、summaries/canghe-x-stripe-tutorial.md
- 内容摘要：nemo 详解 Stripe 香港 Individual 个人账户注册全流程，护照 KYC，美元结算账户降低汇损；AYi 完整拆解 X 创作者收益开通七步（资格门槛→环境伪装→身份验证→Wise/港卡→W-8BEN→审核），核心铁律是姓名一致性；苍何补充 X 认证 + Stripe 绑定的四步闭环实操，众安银行优先于汇丰

## [2026-09-16] ingest: 2026 Google SEO 排名因素专家调查

- 归档 Yangyi《2026 年 Google SEO 高排名核心影响因素》微信公众号至 sources/google-seo-ranking-factors-2026.md
- 下载 9 张配图（1 张 PNG 转 JPEG 压缩）至 images/google-seo-ranking-factors-2026/
- 新增精读摘要 summaries/google-seo-ranking-factors-2026.md
- 内容摘要：Zyppy Cyrus & Dawn Shepard 联合 131 位一线 SEO 专家完成 2026 年最大规模 Google 排名因素调研，13,665 数据点：相关性/外链/内容质量仍前三；用户信号（Navboost）大幅跃升成板上钉钉；AI 内容无原罪，规模化灌水才是问题；品牌搜索量 = 新的外链

## [2026-09-15] ingest: Codex + Hypit 视频复刻工作流

## [2026-09-16] ingest: Stripe 收款全链路指南 × 2 + Stripe Agent Toolkit 动态

- 归档诺鸭船长《Stripe 全网最全使用指南：从入门到榨干》至 sources/stripe-noahduck283-guide.md
  - 下载 8 张配图至 images/stripe-noahduck283/
- 归档 sitin《出海网站 Stripe 支付接入实战：从 0 到收款全流程》至 sources/stripe-sitinme-guide.md
  - 下载 26 张配图至 images/stripe-sitinme/
- 新增精读摘要 summaries/stripe-noahduck283-guide.md、summaries/stripe-sitinme-guide.md
- 内容摘要：诺鸭船长以 7 大章节覆盖 Stripe 全链路——Payment Links/Invoice/Checkout 选型、Billing 订阅管理、Tax vs MoR 责任划分、费用与 payout 现金流、Webhook 安全设计、中国开发者主体路径（Atlas/MoR/Stripe 阶段表）；sitin 补充 Stripe CLI 本地测试 Webhook、受限 API Key、常见坑（验签 secret 搞混/金额单位/优惠码）的实操视角；同期 Stripe 宣布 Agent Toolkit（github.com/stripe/ai），允许 AI 代理通过函数调用实现支付链接生成、发票开具、虚拟卡发行等财务能力

## [2026-09-16] ingest: Multica 系列（知乎/CSDN/it235）+ 内网穿透 frp + 知识库选型

- 归档知乎专栏《从 Multics 到 Multica：AI 编码 Agent 的项目经理》至 sources/multica-agent-project-manager.md
  - 下载 2 张配图至 images/multica-agent-project-manager/
- 归档 CSDN（白衣阿南）《人机 Agent 团队协同：从 Managed Agents 原理到 Multica 实践》至 sources/multica-managed-agents-practice.md
  - 下载 8 张配图至 images/multica-managed-agents-practice/
- 归档君哥的学习笔记《Multica 私有化自托管部署指南（Docker & K8s）》至 sources/multica-self-hosted-deployment.md
  - 下载 5 张配图至 images/multica-self-hosted-deployment/
- 归档君哥的学习笔记《Multica 实战使用手册：Workspace、Issue 与 Squad 协同》至 sources/multica-usage-guide.md
  - 下载 1 张配图至 images/multica-usage-guide/
- 归档君哥的学习笔记《玩转内外网互通：主流内网穿透方案对比与 frp 企业级自建实战》至 sources/network-piercing-frp-guide.md
  - 下载 32 张配图至 images/network-piercing-frp-guide/
- 归档君哥的学习笔记《企业级知识库选型与架构：LLM Wiki vs RAG》至 sources/enterprise-knowledge-base-selection.md
- 新增对应的 6 篇精读摘要页至 summaries/
- 内容摘要：Multica 系列系统剖析了编码 Agent 控制面理念、Managed Agents 标准解耦（大脑/双手/记忆）、Docker/K8s 私有化部署与产研看板协同（Issue/Squad 闭环）；内网穿透详尽评测主流工具并给出高可用 frp 自建方案；知识库选型深度拆解 LLM Wiki 编译复利模型与 RAG 检索的优劣势场景与系统工程闭环

## [2026-09-20] ingest: X 帖子两篇（AIGC 带货流水线 / 验证码自动转发）

- 归档疯狂的烤妹儿《单人操盘 590 位博主、拿下 26 亿播放：海外顶级 AIGC 搞钱流水线》至 sources/crazykaomei-aigc-hook-pipeline.md
  - 下载 1 张配图至 images/crazykaomei-aigc-hook-pipeline/
- 归档刘佳怡《短信验证码自动转发邮件》至 sources/liujiayi1111-sms-code-forward.md
  - 下载 6 张配图至 images/liujiayi1111-sms-code-forward/
- 新增精读摘要 summaries/crazykaomei-aigc-hook-pipeline.md、summaries/liujiayi1111-sms-code-forward.md
- 内容摘要：①单人调度 590 位博主拿下 26 亿播放的 AIGC 流水线，0 项目经理 / 0 文案 / 0 数据分析师；前 3 秒钩子缺失则播放平均暴跌 4.2 倍（统一开场 12,333 vs 自由发挥 2,921）；13 万条真实买家评价喂 AI，禁止策划凭空写；按开场骨架而非话题分类；附 3 个可直接跑的中文 Prompt 模版。②iPhone 快捷指令两条个人自动化把备用机短信验证码自动送进邮箱：方案一被动转发（信息 → 关键词 → 邮箱，关键坑点：必须再点变量选「内容」取出纯文本）、方案二主动查询（邮件标题触发 → 查未读短信合并回发并标记已读）；零第三方、零月费。

## [2026-09-20] ingest: X 帖子（Codex 做小红书 2 天涨 1000 粉）

- 归档 Andy L《我是怎么用 Codex 做小红书，2 天涨了 1000 粉》至 sources/andyl5cc-xiaohongshu-codex-workflow.md
  - 下载 3 张配图至 images/andyl5cc-xiaohongshu-codex-workflow/
- 新增精读摘要 summaries/andyl5cc-xiaohongshu-codex-workflow.md
- 内容摘要：AI 时代做内容不要从 0 构思——先找到已跑出来的内容模型，拆成选题/流量/视觉三层，再用 Codex 批量复刻同一套路；Andy 在小红书 2 天涨 1000 粉、累计 105 万曝光 18 万观看、封面点击 17.9%；本人只做定方向+审核，选题到排版全丢 Codex；选题硬标准 = 必须有「信息差」，看到答案后没有「原来这东西还有名字」感觉的不做；核心方法论：发现 → 拆解 → 模仿 → 迭代

## [2026-09-20] ingest: X 帖子（WorkBuddy + SRT 做 HTML 视频）

- 归档 MixAILab 万象 AI 实验室《手把手教你用 WorkBuddy 做 HTML 视频》至 sources/mixailab-workbuddy-html-pipeline.md
  - 下载 13 张配图至 images/mixailab-workbuddy-html-pipeline/
  - 下载 2 个示例视频至 videos/mixailab-workbuddy-html-pipeline/
- 新增精读摘要 summaries/mixailab-workbuddy-html-pipeline.md
- 内容摘要：用 WorkBuddy（Codex/Claude Code 同款 AI Agent）+ HyperFrames 把口播稿批量做成 HTML 动画视频；核心创新是把 SRT 字幕直接当「画面排期表」喂给 AI，解决传统 AI 视频配音与画面不同步的痛点；四步流水线（写口播稿→录音频→导出 SRT→丢给 Agent 渲染）；HTML 模板完整保留后后续视频只换 mp3+srt 就能复用同款视觉风格；适合知识讲解/产品介绍/不露脸口播

## [2026-09-20] ingest: X 帖子（Sandbox 入门——AI 的工作间）

- 归档 Kg《AI 的工作间：Sandbox 入门（小白从零学习 Sandbox）》至 sources/dannykkg-ai-sandbox-primer.md
  - 下载 1 张配图至 images/dannykkg-ai-sandbox-primer/
- 新增精读摘要 summaries/dannykkg-ai-sandbox-primer.md
- 内容摘要：Sandbox 不是 Docker 也不是 VM 而是一套「控制程序能力 + 缩小爆炸半径」的方法论；六类受限资源（文件系统/进程/网络/身份凭据/计算资源/生命周期）；进程必须跟随整棵进程树限制；凭据最佳做法是「代办窗口」不把真 Token 放进 Sandbox；预分配 + 使用时拦截双层防御；三道防线（创建时少给/操作前规则检查/运行时强制执行）；7 问自检表判断 Sandbox 真伪；面向 AI Agent 新增要求——系统要用机器可理解的方式说明「为什么被拒、允许范围、下一步怎么安全继续」

## [2026-09-20] ingest: X 帖子（闲鱼虚拟资料自动化）

- 归档冬青《闲鱼虚拟资料自动化：从选品、制作、上架到自动发货的思路及工具分享》至 sources/dongqingai-xianyu-virtual-product-automation.md
  - 下载 5 张配图至 images/dongqingai-xianyu-virtual-product-automation/
- 新增精读摘要 summaries/dongqingai-xianyu-virtual-product-automation.md
- 内容摘要：闲鱼虚拟资料自动化赚钱公式 = 找到付费需求→快速做成产品→持续上架→自动交付；执行链路 = AI 选品（goofish-cli 闲鱼 MCP）→ AI 写资料（同时出上架素材）→ 百度网盘 MCP 上传（stdio 模式）→ 闲鱼 MCP 批量上架（限流风控）→ 自动发货（易店现成方案或 xianyu-auto-reply 开源自建）；人只剩定方向 + 质量检查 + 处理异常三件事；卖的是「整理效率」不是文件本身；放大方式是持续增加有效商品 + 持续淘汰无效商品；网盘 MCP 本地上传必须 stdio 模式是易踩坑

## [2026-09-20] ingest: X 帖子（Jev 模型从 0 到 1 小白教程）

- 归档黄小木《Jev 模型从 0 到 1 小白教程》至 sources/ai-xiaomu-jev-decision-model-primer.md
  - 下载 7 张配图至 images/ai-xiaomu-jev-decision-model-primer/
  - 下载 1 个示例视频至 videos/ai-xiaomu-jev-decision-model-primer/
- 新增精读摘要 summaries/ai-xiaomu-jev-decision-model-primer.md
- 内容摘要：Jev 是 TypeSafe AI 2026-09-15 发布的 System-1 决策模型（前 OpenAI 研究员 Diogo Almeida 创办）；核心创新 = 把「问答」变成「填表」，返回答案格式数学上锁死不可能跑出表格外；每个答案自带 confidence 字段，支持「高把握自动处理 / 中把握请求确认 / 低把握转人工」分级兜底；快 200 倍、便宜 400 倍（70-500ms 响应）；三种问题形式（单选/评级 0-N 分/判断 0-1 概率）可并行同步问，官方鼓励「能多问就多问」；典型场景：客服分流/内容审核分级/招聘打分/LLM 质检/大数据打标签

## [2026-09-21] ingest: X 帖子（Inference Engineering 书精读）

- 归档 meng shao《深读免费书「Inference Engineering」：Prefill 吃算力、Decode 吃带宽》至 sources/shao-meng-inference-engineering-prefill-decode-cuda.md
  - 下载 1 张配图至 images/shao-meng-inference-engineering-prefill-decode-cuda/
- 新增精读摘要 summaries/shao-meng-inference-engineering-prefill-decode-cuda.md
- 内容摘要：Baseten 出品的推理工程书系统化讲「自建推理怎么跑得快/省/稳」，覆盖 CUDA 内核到 Kubernetes 全栈；核心分析工具是「算力受限 vs 带宽受限」（H100 ops:byte ≈ 295）— prefill 算力受限、decode 带宽受限、视频生成算力受限；优化即权衡管理（NFL 球员类比）；选模型是最大性能决策、TTFT+TPS 是两大核心指标、P90/P99 才是真相；三大引擎 vLLM/SGLang/TensorRT-LLM 各有侧重；五大加速手段（量化/投机解码/缓存/并行/分离部署）按组合评估；MoE 稀疏性红利在批量生产里会打折需 EP 挽回；故障是常态（约每 5 万 GPU 小时一次）；所有单点优化过不了基础设施这关就没有意义

## [2026-09-21] ingest: X 帖子（WorkBuddy+飞书搭公众号内容飞轮）

- 归档 zhouluobo《我用 WorkBuddy+飞书，搭了一条公众号内容自动飞轮》至 sources/zhouluobo-workbuddy-feishu-content-flywheel.md
  - 下载 21 张配图至 images/zhouluobo-workbuddy/（其中 2 张视频缩略图已过滤）
  - 下载 2 个示例视频至 videos/zhouluobo-workbuddy/
- 新增精读摘要 summaries/zhouluobo-workbuddy-feishu-content-flywheel.md
- 内容摘要：公众号创作时间黑洞不是写稿是「搬运+排版+推送」这些窗口切换；WorkBuddy（腾讯自研 AI 智能体桌面工作台）连接飞书后把链路压成三环飞轮 — 飞轮第一环（多维表格当选题库 + WorkBuddy 自动写入选题）、飞轮第二环（状态从「待定」改「选中」触发 WorkBuddy 读选题+历史文风 → 出初稿）、飞轮第三环（排版 skill + 公众号 API 推草稿箱 + 自动封面）；公众号开放能力 5 分钟搞定（扫码登录→我的业务→AppID+AppSecret→IP 白名单）；多维表格「备注栏」是 prompt 决定质量的真正抓手；WorkBuddy 不抢判断的活，AI 只干搬运+排版这些机械劳动；偏理论/情感/时事 AI 可打底、教程类 AI 写不了

## [2026-09-21] ingest: X 帖子（WorkBuddy 加两个自建 skill 公众号自由）

- 归档 zhouluobo《WorkBuddy 加两个自建的 skill，我实现了公众号自由》至 sources/zhouluobo-workbuddy-skill-wechat-article-pipeline.md
  - 下载 21 张配图至 images/zhouluobo-skill/
- 新增精读摘要 summaries/zhouluobo-workbuddy-skill-wechat-article-pipeline.md
- 内容摘要：「公众号自由」真意不是甩手，是把排版/配图/传草稿这些体力活外包给 Agent；萝卜哥续篇在 WorkBuddy+飞书飞轮基础上自建两个 skill（**文章排版**+**文章视觉**）上架开放平台专攻「写完到进草稿箱」这一段；公众号开发信息是平台官方能力绝对安全；跑通一次推送后让 WorkBuddy 流程固化成一个 skill 下次免输密钥 = 「一次性操作→可复用资产」关键一步；「去 AI 味」用某大佬开源的 283 万字语料训练的 skill 效果显著；对话式扩展能力（一句话让 WorkBuddy 继续干）；自动发布绝对不碰 — AI 送进草稿箱就行，封号风险没必要冒

## [2026-09-21] ingest: X 帖子（流量套利到底怎么赚钱）

- 归档 Peter Yang《3 分钟讲清楚流量套利到底怎么赚钱》至 sources/affnom-y-traffic-arbitrage-3min-primer.md
  - 下载 8 张配图至 images/affnom-y/
- 新增精读摘要 summaries/affnom-y-traffic-arbitrage-3min-primer.md
- 内容摘要：「流量套利」不是把同一个人从 Facebook 搬到另一个平台就赚差价，而是「先花钱买访问/点击→让对方行为结算收入→能不能打正」的全链路账；三种出口钱从哪来完全不同（搜索套利 = 搜索广告主分成 / 产品变现 = 产品方或联盟按 CPI-CPL-CPS / 网站广告 = 广告主预算经平台按 RPM）；每个出口配 100 美元买量示例账（搜索套利赚 20/产品变现赚 50/网站广告赚 20）纠掉「广告主整笔点击费 = 我的收入」的最常见误解；普通人不要先注册平台 — ① 选变现项目搞清结算 ② 数据接起来 ③ 才花钱测试 ④ 才扩量；AI 只交重复工作，收入确认规则/亏损上限/停投条件不能省；永久佣金陷阱（多年续费分成不能当今天已赚）
| 2026-09-26 | 《Codex + Excalidraw 带你一句话出片：手绘白板风格视频，不露脸、不剪辑、高质感》 | 采集 + 15 张图 | sources/codex-excalidraw-whiteboard-video.md |
| 2026-09-26 | 《销售羞耻症克服指南》 | 采集 + 1 张图 | sources/sales-shame-guide.md |

## [2026-10-05] ingest: Agent Sandbox 调研与选型

- 归档《Agent Sandbox｜智能体任务沙箱调研与选型》微信公众号·闲云至 sources/agent-sandbox-survey.md
- 下载 4 张配图至 images/agent-sandbox-survey/（架构图、六层分层图、训练解耦图、选型矩阵）
- 内容摘要：深入梳理 Agent Sandbox 六层基础设施架构（从多智能体协作到底层隔离运行时），横向对比 Google AX、Agent Substrate、DeepSeek DSec、OpenSandbox、K8s SIG Agent Sandbox、OpenKruise Agents、CubeSandbox、E2B Runtime、BoxLite 九大主流方案，给出企业分阶段落地选型建议——当前推荐 OpenSandbox + K8s SIG Agent Sandbox / OpenKruise + gVisor/Kata 路线

## [2026-10-08] ingest: Marc Lou 卖身体广告

- 来源：`https://mp.weixin.qq.com/s/X63pmCizdAifLFOyM_cVDg`（微信公众号：Victor 在西雅图）
- 归档《他把自己的身体卖了 11.2 万美元：Marc Lou 的钱早就不从代码里来了》至 `sources/marc-lou-body-sell.md`
- 下载 1 张配图至 images/marc-lou-body-sell/
- 内容摘要：独立开发者 Marc Lou 靠 ShipFast 成名，但收入结构已从代码模板转向 TrustMRR 平台（交易撮合抽佣）和个人品牌（身体广告拍卖）。分析其 18 个产品收入排序、TrustMRR 5 天 MRR 到 1.8 万的起飞路径、拒绝 120 万收购报价的逻辑，以及「卖身体」拍卖设计的三个传播机制——规则即传播、退款降门槛、故事带结局。核心结论：代码模板会被 AI 越做越便宜，一个人的注意力却越来越贵。
## [2026-10-14] ingest: 9 条 X 推文批量采集

- 来源：x.com/Yooeec3、kongge_space、DongQingAsk、0xlangeai、aehyok、eze_is_1、wquguru、CloudHuxxx（X/Twitter）
- 归档以下 9 篇文章至 `sources/`：
  - `yooeec3-dating-guide.md` — 恋爱教母版 Yooee：小红书主页打造与约见实操指南（含陪拍切入邪修）
  - `kongge-space-custom-feed.md` — 空格：定制化个人信息流教程（被小红书抖音禁了）
  - `dongqing-xhs-product-selection.md` — 冬青：小红书选品七看法与监控软件开发指南
  - `0xlangeai-spacesxi-subscription-guide.md` — 蓝哥 AI：SpaceXSI 订阅大一统详解（Grok/Cursor/X 合并套餐）
  - `aehyok-grokbot-viral-monitor.md` — AI 少年：Grok Bot 自动监控爆款工作流（开源）
  - `eze-grokbot-multi-bot-workflow.md` — 一泽 Eze：Grok Bot 10 条经验与 multi-bots 工作流设计
  - `wquguru-magpie-ai-agent-dev.md` — WquGuru：magpie 全 AI 自动化构建深度分析（19 天 1204 版本）
  - `cloudhu-ai-writing-taste.md` — CloudHu：AI 味来源分析（分布收敛与“不是...而是...”句式）
  - `cloudhu-ai-overseas-website-tutorial.md` — CloudHu：面向小白的 AI 出海建站全流程教程
- 内容摘要：本批次涵盖 AI 工具使用（Grok Bot/Cursor/SpaceXSI 订阅）、小红书选品方法论、AI 自动化开发工作流（magpie 项目）、AI 写作风格分析等主题

## [2026-10-14] ingest: 9 条 X 推文知识页提炼

- 归档至 `sources/` 后提炼为以下知识页：
  - **概念页（4 个）**：`concepts/shared-weekly-pool`、`concepts/bot-vs-codex-context`、`concepts/xhs-product-selection`、`concepts/distributional-convergence`
  - **模式页（3 个）**：`patterns/error-notebook-pattern`、`patterns/agent-router-table`、`patterns/viral-content-monitoring`
- 新增交叉引用：Grok Bot multi-bots → [[concepts/bot-vs-codex-context]]、magpie agent dev → [[patterns/error-notebook-pattern]] + [[patterns/agent-router-table]]

## [2026-10-14] ingest: 夏林果出海 56 个实战工具清单

- 来源：`https://x.com/momo_peggy/status/2110301714876346822`（X/Twitter：夏林果的出海日记）
- 归档《出海必备的 56 个实战工具清单》至 `sources/momo-peggy-56-overseas-tools.md`
- 提炼知识页：
  - **概念页**：`concepts/overseas-tool-stack`（7 大方向全景图）
  - **模式页**：`patterns/payment-platform-selection`（Stripe/Paddle/Lemon Squeezy 选择）、`patterns/competitor-research-four-step`（竞品调研四步法）、`patterns/analytics-four-piece-set`（数据分析四件套）
- 内容摘要：把出海流程拆成 7 大核心方向，整理 56 个经过实战验证的工具，覆盖建站、获客、支付、增长运营，强调工具是手段、变现才是目标。

## [2026-10-14] ingest: ChatGPT 代充副业指南

- 来源：`https://x.com/0xraco/status/2110310125609144512`（X/Twitter：Raco | 玉米须）
- 归档《ChatGPT 代充副业新手完整指南》至 `sources/0xraco-gpt-proxy-recharge-guide.md`
- 内容摘要：原文明确标注“纯教程文，无任何价值导向”，涵盖代充原理（区域差价利润）、充值方式（session 获取/卡密兑换/直充）、长期经营建议、各平台获客策略。作者 7 天日均访客 10w 后关站。仅归档原始来源，未提炼知识页。

## [2026-10-14] ingest: ChatGPT 代充副业知识页提炼

- 提炼知识页：
  - **概念页**：`concepts/gpt-proxy-arbitrage`（区域定价套利原理）、`concepts/session-token-acquisition`（Session Token 获取技术）
  - **模式页**：`patterns/gray-market-customer-acquisition`（各平台获客与风控博弈策略）
- 内容摘要：提炼了区域差价套利机制、技术实现要点（session 提取）、平台获客风险与策略。

## [2026-10-15] ingest: 三篇公众号批量采集与知识页提炼

- 来源：华仔聊技术（Pi 与 DSH 输入归属）、微信公众号《从 Vibe Coding 到工程化 AI Coding》、微信公众号《Anthropic 为何 Unix 哲学才是 Agent 协作终局》
- 归档至 `sources/`：
  - `pi-dsh-input-attribution.md` — Pi 与 DSH 输入归属第三篇（三条裁决规则）
  - `vibe-coding-to-engineering-ai-coding.md` — 工程化 AI Coding：Spec/Context/Quality Gate/Workflow
  - `anthropic-unix-agent-collaboration.md` — Unix 哲学多 Agent 协作终局
- 提炼知识页（concepts/）：
  - `input-attribution` — 三条裁决规则（steering/follow-up/直接注入）+ 四层模型对应
  - `skeleton-and-port` — 骨架与插口哲学（规则共享/参数各异）
- 配图本地化：pi-dsh（10 张）、vibe-coding（9 张）、anthropic-unix（6 张）
- 内容摘要：本批次聚焦 Agent 工程化核心问题——输入归属裁决机制、Vibe Coding 的工程化升级路径、多 Agent 协作的 Unix 管道架构

## [2026-11-11] ingest: Google Ads API 免费查关键词精确搜索量

- 来源：`https://x.com/guishou_56/status/2120081653813084565`（X/Twitter：Niko）
- 归档《Niko：10 分钟搞定 Google Ads API，免费查关键词精确搜索量》至 `sources/guishou-google-ads-api-keyword-volume.md`
- 内容摘要：申请 Google Ads API Explorer（秒批）→ 品牌信息发布为正式版 → 验证/发布品牌 → 申请 Basic 访问级别（每天 15,000 次）→ 建桌面 OAuth 客户端 → 交给 AI 写代码调用关键词规划接口，免费获取关键词精确搜索量。引用其上一条推文：停止投放后关键词规划工具只显示区间不显示具体搜索量。未提炼知识页。

## [2026-11-11] ingest: Google Ads 关键词规划工具停投后只显示区间

- 来源：`https://x.com/guishou_56/status/2120028093792555217`（X/Twitter：Niko）
- 归档《Niko：Google Ads 关键词规划工具停投后只显示区间的问题》至 `sources/guishou-google-ads-keyword-planner-interval.md`
- 内容摘要：停止投放后关键词规划工具只显示区间、不显示精确搜索量。解决方案：①开每天几美元的小搜索广告跑几天 ②用正在投放的 MCC 经理账户查 ③用第三方工具（作者原本选 DataForSEO，后续改用 Google Ads API，见 `sources/guishou-google-ads-api-keyword-volume.md`）。未提炼知识页。

## [2026-11-11] ingest: AI 产品 2 个月 10 万访问量——只靠 SEO 和社媒

- 来源：`https://x.com/kkkeric_ai/status/2120113607421894940`（X/Twitter：KKKK (@kkkeric_ai)）
- 归档《AI 产品 2 个月 10 万访问量｜只靠 SEO 和社媒拿到大结果》至 `sources/kkkeric-ai-100k-visits-seo-social.md`（X Article / 长文，24 张配图本地化）
- 内容摘要：BeatAPI 运营第 2 个月访问量 10 万+。方法论：增长=曝光→注册→激活→付费全流程；出海增长 4 条路（SEO/GEO、社媒、红人、广告）及小白优先级；SEO & GEO 上千个页面策略（competitor comparison 页效果最好、GEO 与 SEO 一起做、专门的 SEO 体检 Bot 巡检）；社媒 5 种语言 20+ 渠道一渠道一 Bot（找对标→拆对标→扒真实痛点→换成自己产品重写）；开源项目反哺产品（DR dofollow 外链、开发者获客）；附 SEO 体检提示词（已去广告、改为中性接口描述）和社媒 Bot 开工包思路。文末 BeatGTM 社群推广与产品 CTA 已删除，推广链接已去。未提炼知识页。

## [2026-11-11] ingest: X 工程团队重写 x.com Web 应用（blog.x.com）

- 来源：`https://blog.x.com/en/engineering/rebuilding-the-global-town-square-from-scratch`（X Blog，2026-11-04，作者 Yagiz Nizipli, Principal Engineer）
- 归档至 `sources/x-blog-rebuilding-global-town-square.md`
- 采集方式：原站被 Cloudflare 拦截（403），经 Wayback Machine（2026-11-10 快照）取正文；7 张架构图从 Sanity CDN 下载本地化（SVG）
- 内容摘要：X 用 AI 编码代理 6 个月重写 x.com Web：rweb 浏览器渲染 + rweb SSR + Jetfuel SSR 三个服务器合并为一个（React + Relay + Fastify / Platformatic Watt + Rust 链接预览图服务），慢速连接首帖展示 23.9s→2.7s；先服务登出流量与爬虫，再按国家放量登录用户；含回滚预案与后续性能工作（JS 在 stylesheet 加载后才启动等）。未提炼知识页。

## [2026-11-11] ingest: 7 篇 X 推文批量采集

- `sources/xuxuanzhou-five-new-word-sites-review.md` — 绪轩：一个月上线 5 个新词站的复盘（ozil ai 国家定价：高价档付款率 41.5% vs 低价 12.1%；tiny desk ai：84% 美国用户、约 12% 转化；dime dime baby 犹豫一天窗口即关；state property meme 换说法切入；新词监控信息密度控制）。哥飞社区双十一推广链接已删。
- `sources/dtdt666-ai-self-learning.md` — 看不懂的 SOL：如何利用 AI 自学一切（why-what-how 拆解、费曼出题、知识树 + 喂资料、Agent+Obsidian+Tutor SOP；附可复制 prompt）。
- `sources/3three-ai-2026-side-hustle-top10.md` — 三个三：2026 下半年副业 TOP 10（AI 编程+1732%、AI 漫剧+1425%、AI 内容商单、AI PPT+264% 等）。
- `sources/leviwoyun-fable-life-advice.md` — Levi 卧云：与神对话给的 10 条人生建议（Fable 5.2）。其余 3 条 skill/宣传片产品推广推文已删除。
- `sources/tiagerbao-shadcn-improve-strong-plan-cheap-exec.md` — 旺旺：shadcn/improve（强模型审查出 Markdown 方案、便宜模型独立 worktree 执行、验收测试+diff、人决定合并）。
- `sources/growaiskills-gsc-old-page-refresh.md` — Marvin：GSC 旧内容改造 5 步（筛排名 3–20 的查询→挑有持续曝光+贴近业务的缺口词→URL 归集→标题/答案前置/意图匹配→2–4 周复盘）。
- `sources/yaohongan-gsc-content-decay-prompt.md` — 虹安：内容衰减诊断 prompt（12 个月 GSC 数据→ChatGPT 找掉量页、诊断归因、Top 10 修复清单；不许编数据）。
- 共 8 篇（含 X Blog），未提炼知识页。

## [2026-11-11] ingest: 三条 X 推文（Magpie 省额度玩法 / Agent 记忆系统 / DeepSeek Harness 自媒体工作台）

- `sources/chasen-liao-magpie-gemini-proxy-grok-bot.md` — Chasen：Magpie 反代 Jio Gemini Pro，仅监听 Tailscale 内网，CCW 接 Pi，Grok Bot 只想与验收、执行走 Gemini 额度；注意不要在 Bot 电脑上用 Antigravity/Codex 订阅账号（IP 拥挤）。
- `sources/suercha-agent-memory-system-design.md` — 苏茶：Agent 记忆系统设计框架——记什么/怎么存/怎么用三问 + 9 项工程约束（何时记、记什么、存哪里、冲突一致性、生命周期、何时读、检索、注入、安全隐私与权限）。
- `sources/goan-deepseek-harness-media-desk.md` — G 哥：DeepSeek Harness 开源自媒体工作台 dsh-media-desk（github.com/woniuniuniu/dsh-media-desk）：灵感→脚本→封面→资产库→排期→复盘流水线；引用其上一条 Fable 5.2 零素材生成 CF like 游戏（550 美元）；视频封面已本地化为 001.jpg。

## [2026-11-11] ingest: kejun skills 审计代码验证成熟度

- 来源：`https://x.com/kejunz/status/2120158874770739453`（X/Twitter：kejun）
- 归档至 `sources/kejun-skills-audit-verification-maturity.md`
- 内容摘要：skills 审计新增代码验证层成熟度模型——8 个风险维度 + 21 类验证方法（skill：github.com/kejun/squad 的 audit-verification-maturity 目录）；引用上一条推文：重新认识「代码验证」（配套站点 kejun.github.io/code-verification-atlas）。配图本地化 1 张。未提炼知识页。

## [2026-11-11] ingest: 微信视频号下载工具 wx_channels_download

- 来源：`https://x.com/0xGky/status/2120225728562094363`（X/Twitter：Gk (@0xGky)）
- 归档至 `sources/0xgky-wx-channels-download.md`
- 内容摘要：开源工具 wx_channels_download（github.com/ltaoo/wx_channels_download，10.5K star）：PC 微信视频底部自动出现下载按钮、可选画质；覆盖公众号视频/视频号原始视频/B 站/快手/YouTube/直播，支持 MCP 让 AI Agent 建下载任务；Windows/Linux/macOS。配图本地化 1 张。未提炼知识页。

## [2026-11-11] ingest: 三条 X 推文（Fable 5.2 做 SEO / Nouplo 小语种工具站 / GPT 推荐不出单）

- `sources/growaiskills-fable-5-2-seo.md` — Marvin：如何用 Claude Fable 5.2 做 SEO（选词→按下单前问题组织内容→上线前检查→每周只改 3 页，排名 5–15；附可复制任务单）。
- `sources/intentplex-nouplo-small-language-tool-site.md` — Wyong：每日起量新站案例 Nouplo——靠小语种（法/德/西/意/韩）小需求 61 天拿 13 个谷歌第一，按当地规矩做工具（德 1-6 分制等），600+ 工具 × 9 语言，€2.79 24 小时通行证、Pro €4.5/月；几乎不靠外链。
- `sources/qianshuixia-gpt-recommend-conversion-fix.md` — 浅水虾：新站被 GPT 推荐带来流量、谷歌曝光，却零开单；请教哥飞后按渠道分组（GPT/其他）调整积分规则；顺带分享其自研多会话终端管理工具。

## [2026-11-11] ingest: AI 10 分钟写完代码，你 2 小时还在验？——验收 Agent

- 来源：`https://mp.weixin.qq.com/s/k2LwwM4-u0OnPKvQqwlAWw`（微信公众号：吴思，腾讯云开发者 2026-11-11）
- 归档至 `sources/tencent-ai-code-acceptance-agent.md`，配图 17 张本地化
- 内容摘要：医疗业务研发团队 OPT（One Person Team，CodeBuddy 等 CLI 为运行时）给 AI 代码生成补上后端验收 Agent——AI 真实调用接口，结合接口返回/业务状态/日志/DB 逐层验证需求是否真正实现。主流程 5 阶段：变更接口分析→编译发布与接口验证→Gherkin 测试→TAPD 预测试→验收结果输出（证据链）；效果：人工投入减少 80%、问题前置、验收能力复用；“看代码”走向“看结果”。去掉关注/入群/代金券等引流内容。未提炼知识页。

## [2026-11-17] ingest: 生姜 Iris《大厂高薪毒药》——从字节离职后的白金螺丝钉观察

- 来源：`https://x.com/WeiYipei/status/2122185638577598926`（X/Twitter：生姜 Iris @WeiYipei，发布于 2026-11-16）
- 归档至 `sources/weiyipei-big-tech-high-salary-poison.md`（单推无配图）
- 提炼知识页：`summaries/weiyipei-big-tech-high-salary-poison.md`（精读摘要：核心结论 + 8 条关键洞察 + 结构性解释 + 适用边界）
- 内容摘要：前字节 3 开头职级员工的离职观察——大厂之所以是「高薪毒药」，不在钱少而在高薪同时买走了「眼里有光」与对单块业务的 ownership。根因链：一年被迫换三次业务线 → ownership 缺失；季度 OKR 自上而下 data-driven 且无 blueprint 权限；分工过细导致上通下达沟通成本过高，「很多人也就没意识去思考全局了——或者说，本来也没有权限去思考」。结果是除战略部门外所有人都是执行方、高职级者也只是「漂亮的白金螺丝钉」；3 开头同时观察 2/4 开头后「没觉得谁更自由」。作者诚实收尾：2025 年 2 月起就在思考自己的 passion，至今仍迷茫。

## [2026-11-17] ingest: droidHZ《让 AI 每天帮我盯 SERP》——双频次 SERP 定时监控

- 来源：`https://mp.weixin.qq.com/s/45hzfj2-mIcOSwa9JJeB6A`（微信公众号：droidHZ 赫兹，发布于 2026-11-17 08:25）
- 归档至 `sources/hezhiyan7-serp-monitor-ai-cron.md`，配图 3 张本地化（`images/hezhiyan7-serp-monitor-ai-cron/`，已转 WebP）
- 提炼知识页：`summaries/hezhiyan7-serp-monitor-ai-cron.md`（精读摘要：双频次方法论拆解 + 两条可复用提示词 + AI Overview 引用格局 + 成本核算 + 适用边界）
- 内容摘要：用 AI 定时任务盯 SERP——**自己的词每天跑（告警：新站冒头、自己掉出前 10、AI Overview 换引用），大词每周跑（趋势：看 Google 方向与 AI Overview 偏好引用什么样的页面）**。第三方 SERP API（glasser）一个 key 接进 Claude Code，按次付费免订阅，$0.002/词、每月约 $0.09；定时也交给 Claude Code 跑。提示词必须显式点名 SERP 模块（AI Overview / 视频 / Reddit）且两次查询要有可比基线（冷启动用历史 SERP 快照兜底）。作者实测 5 个 AI 视频/图片大词（Google 美国站）发现 **Canva 被 4 个词的 AI Overview 引用、Adobe 3 个、YouTube 视频 3 个**，HeyGen / Magic Hour / Higgsfield / VEED / Picsart 各 2 个——这张引用表比“排名第几”更能说明 AI Overview 偏好什么样的页面。作者诚实指出局限：**大词风向单周变化太小，需要持续观察数月才有意义**。已去掉社群优惠码等导流内容。

## [2026-11-17] ingest: 23 条 X 推文（Roland ChainEpic 系列 12 篇 + Viking / 赵纯想 / 卡兹克 / 九江月 / jexchan / Levi 卧云 等）

- 抓取与归档：通过 `scripts/x-pipeline.py` 完整跑通 `fetch → images → build → normalize → check`
- 去广告处理：已剔除自有产品推广、互推话术、推广链接（Ro.cafe 付费咨询页、腾讯专家 AFF 链接、AT/ROAD 等）；保留事实数据与方法论
- 配图本地化：`images/chainepic-overseas-moneymaking-ultimate-guide-2026/`（2 张，含启动资金表）、`images/chainepic-tractordata-dinosaur-site-case/`、`images/chainepic-diskprices-amazon-arbitrage-site/`、`images/chainepic-ai-original-page-game-motion-case/`、`images/chainepic-tencent-expert-aff-postmortem/`、`images/chainepic-human-based-overseas-navigation/`（随后删除因系作者自营产品截图）、`images/leviwoyun-aesthetic-rescue-plan-100-color-palettes/`（21 张）
- 归档列表（23 篇，均为 X/Twitter）：
  1. `sources/chainepic-overseas-moneymaking-ultimate-guide-2026.md`（Roland 万字长文《2026 全球化搞钱终极指南》+ 精读摘要 `summaries/chainepic-overseas-moneymaking-ultimate-guide-2026.md`；配图 2 张）
  2. `sources/chainepic-tld-domain-arbitrage-musically-ly.md`（musically.ly → 字节 10 亿的 .ly 域名套利案例）
  3. `sources/chainepic-tld-domain-arbitrage-time-is.md`（Time.is 用冰岛 .is 凑完整句子、月流量破 500 万案例）
  4. `sources/chainepic-sales-is-the-core-email-marketing.md`（Roland：商业的本质还是销售，用 Grok Bot 把邮件营销自动化）
  5. `sources/chainepic-tractordata-dinosaur-site-case.md`（TractorData 90 年代风格网站、每天 6 万 PV、年入约 $55 万、AdSense + 农机导流变现）
  6. `sources/chainepic-diskprices-amazon-arbitrage-site.md`（DiskPrices 全文字比价站，亚马逊 AFF，装机/NAS 圈“必看”）
  7. `sources/chainepic-ai-original-page-game-motion-case.md`（给游戏网站加游戏交互动效名词展示：Gemini 写代码 → Cursor 适配 → 提交搜索引擎，AI 原创页面案例）
  8. `sources/chainepic-respect-others-fate.md`（尊重他人命运——Niko 成都聚会感悟转推）
  9. `sources/chainepic-human-based-overseas-navigation.md`（Roland：出海导航应该以人为本，不是以工具为本）
  10. `sources/chainepic-fourteen-months-three-rules.md`（Roland 离职 14 个月的 3 条准则：不纯聊天、不劝说不在一个频道的人、零物欲）
  11. `sources/chainepic-aff-three-rules-selection.md`（AFF 选品 3 条规则：刚需高频复购、结算痛快、自带免费试用）
  12. `sources/chainepic-aff-repost-trap.md`（AFF 的误区：别人发了再去就是捡别人吃剩下的；先过一遍受众和推广方式）
  13. `sources/chainepic-tencent-expert-aff-postmortem.md`（腾讯专家邀请计划 40 专家注册 / 24 小时近 800 元返佣）
  14. `sources/chainepic-email-outreach-four-steps.md`（Email Outreach 4 步工作流）
  15. `sources/chainepic-christmas-ultraman-overseas.md`（把国内奥特曼定制生日视频做成圣诞版出海各大视频平台）
  16. `sources/chainepic-big-data-b2b-data-play.md`（真实数据就是大道至简——医美/足浴/健身房/口腔医院爬数据做 App）
  17. `sources/chainepic-free-token-burn-projects.md`（Token 就要重置了，做什么项目能不浪费——8 个可立即复现的项目方向 + 变现方式）
  18. `sources/vikingmute-three-ways-to-stay-focused.md`（Viking：三种保持专注的方式——写作/单项目/看老美剧）
  19. `sources/chunxiangai-prompt-era-over-agent-loop.md`（赵纯想：提示词时代结束——让 AI 自主 loop 直到 9 分）
  20. `sources/khazix-10-agent-era-most-used-prompts.md`（数字生命卡兹克：Agent 干活最爱用的 10 句提示词，从根因到复盘沉淀）
  21. `sources/0xmaxs-yc-lauren-tan-slack-agent-potato.md`（九江月.hl 转 Lauren Tan YC 访谈：新功能全流程在一个 Slack 里跑完，Potato 启动 Cursor 云端智能体）
  22. `sources/jexchan-software-engineering-handbook-2026.md`（jexchan 推荐 AI 时代软件工程手册《The Software Engineering Handbook》，附 PDF 链接）
  23. `sources/leviwoyun-aesthetic-rescue-plan-100-color-palettes.md`（Levi 卧云：100 种世界级顶级配色，文章封面配色拯救计划，含配色卡与 OpenCode/Claude Code Skill 说明）
- 内容摘要：本批次覆盖四条主线——① **出海变现的全景框架**：Roland 的万字长文 + 10 篇案例拆解（五大赛道 × 三大套利逻辑，AdSense/老牌 SEO/比价 AFF/垂直数据/数字商品），配启动资金表与见效周期；② **Roland 的个人线理**：离职 14 个月准则（不纯聊天、不劝说不一个频道的人、零物欲）、邮件 Outreach 工作流、对 AFF 的自我觉察（别人发过你再去是捡剩下的）；③ **Agent 时代的工作方式**：Viking 保持专注的三法、赵纯想的「提示词的时代结束 / 让 AI 自主 loop 到 9 分」、卡兹克的 10 句 Agent 高频提示词、jexchan 推荐的 AI 时代软件工程手册（从写代码转向定义需求/架构/测试证据）；④ **视觉与设计**：Levi 卧云的 100 种色卡配色方案（做成 Claude Skill）。索引与日志均已更新；去广告已执行；_sandbox 临时产物已清理。

## [2026-11-17] ingest: 海拉鲁编程客《Codex 还原 UI 程度很高》——/goal 截图对比到不差即可

- 来源：`https://x.com/hylarucoder/status/2122317669139722405`（X/Twitter：海拉鲁编程客 @hylarucoder，发布于 2026-11-16 13:15 UTC）
- 归档至 `sources/hylarucoder-codex-ui-restore-screenshot-loop.md`（单推无配图）
- 内容摘要：Codex 还原 UI 程度很高，秘诀也只有一句——「`/goal` 每次修改后截图，用 python 和原图比对，直到界面和图片差距不大即可」；其实用 Claude Code 也会发现它爱这么做，只是你不需要把上面那句话提出来。（延伸出价值：这与 [[patterns/agent-iteration-environment]]「人是环境的产物、Agent 也是」的环境论一致——给 Agent 一张截图作为可量化的验收信号，它会自主迭代至合格。）

## [2026-11-19] ingest: 天不生邹子Zihan《CCSwitch严父：Magpie 全网最全教学》——本地网关 + 全可视化

- 来源：`https://x.com/Zihan_dev/status/2110358853405519957`（X/Twitter：X Article 长文，天不生邹子Zihan @Zihan_dev，发布于 2026-10-14 13:15 UTC）
- 归档至 `sources/zihan-magpie-llm-gateway.md`（X Article，9 张配图已本地化）
- 内容摘要：Magpie（github.com/yetone/magpie）把各家供应商的模型汇成一张清单反代给任意 Agent——Claude Code 里跑 GPT、Codex 里跑 GLM 都行，只改 base_url 指向 127.0.0.1:3425 即可；订阅即供应商（ChatGPT / Claude / Copilot / Gemini / Grok / Antigravity 都能挂多个账号），路由组提供 smart / order / rotate / usage / pace 五种策略，另有每日预热与意图路由两个细节；真正的差异点是把「看不见的地方」全可视化——每次调用的费用与 token 构成、上下文占比（实测 83% 是工具定义、真实会话仅 2%）、会话评分与跨 Agent 接力、资源库（MCP 服务器与技能直接落到每个 Agent 目录、RTK 命令行输出瘦身）、识图/生图/生视频统一入口。与 CC Switch 的取舍也讲得实在：API key 为主选 CC Switch，订阅多且要看清 token 去向、跨 Agent 接力则选 Magpie。第八节还复盘了那场推特骂战的关键机制——LESSONS.md 错题本 + 「事不过三」升级为硬规则，版本数从一天 168 个降到每天 15-26 个（与 [[patterns/error-notebook-pattern]] 同源），并点出真正的争议已从「AI 能不能写软件」转向「如何给全自动 AI 开发建立质量保障体系」。

## [2026-11-20] ingest: 微信公众号两篇——Codex Sandbox 权限设计 + 出海 10 赛道

- 来源一：`https://mp.weixin.qq.com/s/DcqSSYb3JQgZqpJNBV_kFQ`（微信公众号「架构师（JiaGouX）」，若飞，发布于 2026-11-19 22:54）
- 归档至 `sources/ruofei-codex-sandbox-permissions.md`（3 张配图已本地化，含 2 段 TOML 配置与 1 张核对表）
- 内容摘要：OpenAI 工程师 Michael Bolin 完整公开 Codex Sandbox 设计，讲清「本机给 Agent 限权」的四个层次——**① 命令启动时限权**：权限配置被翻译成本机沙箱规则后由操作系统执行，`:workspace` 允许写工作区与系统临时目录、默认断网，`.git` / `.codex` / `.agents` / `.aws` 另有写保护，子进程继承约束；**② 本地 stdio MCP 服务另设权限**：默认不套用 Shell 的沙箱配置，需用 `codex sandbox --permission-profile` 单独包裹（MCP 只读本地索引与要连内网的服务需求不同，强行统一断网会导致服务起不来），管理员可在 `requirements.toml` 限定可用配置；**③ 域名规则靠代理执行**：`network.enabled` 只开网络不够，还必须开 `features.network_proxy`，否则域名表不生效——代理按域名放行，绕过代理的直连由操作系统沙箱兜底，两层缺一不可；**④ 三套系统三种实现**：macOS 用 `sandbox-exec`（Seatbelt）、Linux 用 bubblewrap（seccomp + no_new_privs + 网络命名空间）、Windows 正迁移到 Microsoft MXC；通配符规则（如 `**/*.env`）在启动前展开，命令启动后才出现的文件不会被补进拒绝规则。最容易被忽略的一点是**文件不继承沙箱限制**——沙箱内被写入的依赖（如 Prettier），下次由沙箱外的编辑器加载执行，Simon Willison 的解法是把 Agent 留在桌面、执行命令交给独立的 Linux 环境。
- 来源二：`https://mp.weixin.qq.com/s/NhTCMzOA-iaZKPNOo2Rv8w`（微信公众号「橙哥」，发布于 2026-11-19 08:05）
- 归档至 `sources/chengge-overseas-10-niches.md`（5 张配图已本地化）
- 内容摘要：出海搞钱 10 个赛道的横向比较，落点是「橘生淮南则为橘，生于淮北则为枳」——有些东西在国内长成枳，挪到海外反而结出橘子。核心判断有三条：① **现金流比想象重要**，有些赛道的现金流稳得跟收房租一样，客户付钱只看账；② **规模化的游戏只奖励有规模的人**，新人冲进去大概率是给别人当分母；③ **数字商品是最轻的起点**（Etsy 可打印手帐、Lightroom 调色预设、Framer 网站模板），成本几乎为零、一份做好卖一万次，没有库存物流退货。作者也提醒：这些赛道的表面门槛低，往下挖三层全是细节，而抠细节恰恰是互联网人最擅长的事。
- 去广告：两篇的引流段（关注 / 星标 / 看在 / 朋友圈 / 技术群微信 / 社群入场券 / 点击文末领取）已删除，作者身份与版权申明保留。

## [2026-11-20] ingest: 微信公众号两篇——B2B 站不建后台拿询盘 + Schwartz 欲望推导

- 来源一：`https://mp.weixin.qq.com/s/r2-53ehUnHK3UJnouMYKSA`（微信公众号「小拾随语」，发布于 2026-11-20 16:55）
- 归档至 `sources/xiaoshi-b2b-sites-inquiries-no-cms.md`（8 张配图已本地化）
- 内容摘要：三个 B2B 站（两个外贸站 + 一个医旅站）陆续拿到询盘，作者把方法沉淀成一套约 20 个技能的技能包（4 类站各一套）。核心判断有三条：① **工具别纠结，核心是方法**——Codex 还是 Claude Code 都一样，方法掌握了用哪个写出来都差不多；② **自己做站用纯 HTML + CSS 就够，没必要搭后台**，询盘提交存库 + 邮件里放 visitor tracking（访问轨迹追踪）就知道客户从哪个国家来、看过哪些页面；自己项目部署全在 Cloudflare，服务器成本为零，只有域名费；给别人建站、对方要自己发博客加页面时才用 Emdash（作者自己做了二改），因为它整体很重。③ **500 块的建站为什么拿不到询盘**——那种纯展示空壳代码里根本没有 SEO / AEO / GEO 结构，搜索与 AI 抓不到；更根本的是没调研目标客户关心的问题，要跟业务员反复沟通产品细节、画采购商画像、研究竞品、分析搜索意图、规划关键词，上线前先搓一套 HTML 原型再动手。另外两条实操经验：**站在买家角度写内容**（不站在工厂自夸角度写采购真正关心的问题）、**放大自己的优势**、**盯紧网站的终始目标**（AI 写的文案容易偏离）；上线后定期翻 GSC 和 GA4 数据补内容；每张图的 alt 都要写清楚——现在的 AI 搜索引擎引用答案时会直接抓取网页里的图片和视频。
- 来源二：`https://mp.weixin.qq.com/s/Q8oXG43D-PZbjVQxIMVwtw`（微信公众号「小拾随语」，发布于 2026-10-08 06:37）
- 归档至 `sources/xiaoshi-schwartz-desire-derivation.md`（纯文字无配图，附可复制的 Prompt）
- 内容摘要：广告数据漂亮却零转化（CTR 4.8%、CPC $0.25、Shopify 0 Orders）时，多数人的第一反应是改落地页、让 AI 写更催泪的故事——方向全反了。Eugene Schwartz《突破性广告》的底层解法是：**购买意图不能凭空创造，文案唯一能做的是把产品功能接入用户早已存在的欲望通道**。文中给出三步推导法：① **拆解功能表现（Performances）**——别问「它是干嘛的」，问「它到底做了什么」，像机械工程师一样穷尽物理动作（睡眠口贴的例子里列了强制闭嘴、引导鼻腔呼吸、减少悬雍垂软组织震动等 6 项物理动作，而不是笼统的「止鼾贴」，丢掉 80% 隐藏卖点）；② **映射日常麻烦（Problems）**——一个物理动作能消灭 5 个生活问题（吵到枕边人失眠、夫妻分房睡感情降温、朋友不敢同住标间、伴侣摔盘子攒怨气、早上口干舌燥），一张映射表就能得到 20~30 个广告切入角度，避开「别再打呼噜了」这条红海；③ **通向被阻挡的欲望（Blocked Desires）**——用户嘴上说「我想止鼾」，表面问题是「我老公搬到客房去睡了」，真正被阻挡的是「我害怕毁掉我们的婚姻、渴望每晚睡前能被他拥抱」的亲密感。文末给出 **USS 评估法则**（紧迫性 / 持续性 / 覆盖面各 1-5 分）挑最高能量的欲望做主素材剧本，并附一份可直接喂给 Claude / ChatGPT 的「购买意图推导」Prompt（物理功能拆解 → 问题映射 → 真实欲望深挖 → USS 筛选 → 产出 3 组 Facebook Hook）。
- 处理：微信抓取器把正文压平、并把同一内容输出两遍（合并版 + 拆分版），已按「列表项/表格单元格保留拆分版、被分号切开的同一句保留合并版、纯文本标题让位给 ## 标题」的规则去重与还原；表格、两个列表、Prompt 块均已重建。

## [2026-11-20] ingest: 白杨SEO《流量在平台，钱在出海里》——平台有流量，官网才是自己的渠道

- 来源：`https://mp.weixin.qq.com/s/8NhItm9e62gYdcTYWaaxDQ`（微信公众号「白杨SEO」，发布于 2026-11-20 12:12）
- 归档至 `sources/baiyang-seo-traffic-platform-money-overseas.md`（3 张配图已本地化）
- 内容摘要：作者把话分成两半——**流量在平台，钱在出海里**。① 「流量在平台」有两层意思：流量都握在平台手里（得研究平台规则做流量），以及流量在平台手里就更要建品牌、把自己的渠道拿回来。他用线下「集市」的比喻讲流量聚集与迁移：门户 → 搜索引擎（电商游戏影市在成为平台之前也是从搜索买流量）→ 微信拿到移动互联网第一张船票、各 APP 成孤岛、搜索引擎抓不动别的平台 → 短视频与小红书崛起 → 如今豆包这类 AI 工具分流，传统搜索流量江河日下，叠加人口流量红利消失，平台从「睁一只眼闭一只眼」变成存量严管（公众号现在连描述里带微信号都会被提示）。作者用「盘石网盟崩盘」作反例：这家当年号称与百度联盟、阿里妈妈并列的三巨头，靠百度流量起家、自建网盟却没有自己的流量壁垒，用户进移动互联网后流量转向微信抖音小红书，据说只能反过来向它们买流量——本质是流量中间商。结论是**企业自己的渠道是官网，平台店铺和平台账号不是**；有品牌才有议价权，才不会把命脉完全交在别人手里，AI 时代官网更重要。② 「钱在出海里」指三点：同样赚一块钱，美元汇率至少 6 倍；同样赚一块钱（哪怕是美元），投入成本没有国内 6 倍；不论品牌方还是服务方都比在国内卷好一些。③ 作者自述履历：2011 年进维库做 SeekIC 平台电话销售，第一次了解搜索排名原理是谷歌；后来转 SEO 做外链建设，2015-2017 带团队做日本市场流量（B2B、B2C、开店运营都做过），2018 年起写公众号、建付费 SEO 圈与知识星球，海外业务则一直以企业顾问方式在做。末尾还怼了两种极端：没深入就发爆论、以及为了流量互踩的营销方式。
- 去广告：出海群限时免费进群、社群成员收益截图（9 张）、星标关注话术、自家旧文推荐与服务介绍页均已删除；作者身份与经历保留。

## [2026-11-20] ingest: 为本批 6 篇来源补齐 summaries 与 concepts 两层

- 触发：sources 层连着补了 6 篇（Magpie 网关 / Codex Sandbox / 出海 10 赛道 / B2B 站 / Schwartz 欲望推导 / 流量在平台），但只停在原文层。按 llm-wiki 的四层结构，这批来源值得往上抽两层。
- summaries（6 篇，LLM 重写，每篇含核心结论 + 关键洞察 + 速查表）：
  - `summaries/zihan-magpie-llm-gateway.md`
  - `summaries/ruofei-codex-sandbox-permissions.md`
  - `summaries/chengge-overseas-10-niches.md`
  - `summaries/xiaoshi-b2b-sites-inquiries-no-cms.md`
  - `summaries/xiaoshi-schwartz-desire-derivation.md`
  - `summaries/baiyang-seo-traffic-platform-money-overseas.md`
- concepts（6 篇，抽出的可复用抽象，每篇含一句话定义表 + 机制 + 失效模式 + 与既有页面的关系）：
  - `concepts/magpie-local-model-gateway.md` —— 订阅即供应商：来源/汇聚/协议/调度/观测五层，以及缓存粘性、预热、意图路由三个易忽略的设计
  - `concepts/codex-sandbox-permission-model.md` —— 限权按启动路径生效（Shell / MCP / 域名三个独立生效点），文件不继承沙箱限制
  - `concepts/blocked-desire-model.md` —— 功能→麻烦→欲望三步推导 + USS 筛选，含两条文案路径的成交动力对照
  - `concepts/platform-traffic-vs-own-channel.md` —— 流量在平台、渠道在自己，官网才算自有渠道
  - `concepts/b2b-inquiry-site-minimal-stack.md` —— 不做后台的 B2B 站技术栈与「90% 时间在前期调研」
  - `concepts/overseas-niche-selection-map.md` —— 10 条赛道按「你能控制什么」排序，三个筛选器
- 索引：concepts/index.md 追加 6 条；wiki/index.md 在「Agent 工程模式 / AI 变现与套利 / 出海工具与方法」三节各追加对应条目。
- 校验：12 篇新页面的 wikilink 全部可解析（0 悬空），frontmatter / 图片引用 / HTML 标签检查全过。

## [2026-11-20] ingest: X 推文批量采集 18 条（Agent 工程 / 出海 / 商业）

- 批次：一次采集 18 条 X 推文，覆盖三条主线——① **Agent 工程与 Harness**：Pi 的交互式可视化（4 个工具怎么撑起一个 Agent）、AGY `/swarm` 万字拆解（一块黑板 = 两个 JSON 文件 + 一个 JSONL 日志）、Harness CG 论文（能力做成可发现/构造/演化的语法）、LangChain 的 knowledge factory、Lauren Tan 的 Grok Bot 自动化译文、Emil Kowalski 的设计 skills 集合页、Claude Code 的 claude-lead / weekly-retro 技能开源；② **出海与流量**：GEO 大会 Day 1 十五位讲者精华、微信小游戏变现施工单、上站比赛 Day 19（主词量不足改拓词）、热词仿站外链调查（Wix 博客评论不传 nofollow）、视频号直播精准投放微信群；③ **商业与观点**：传统 IT To B 生意归零（没有一款软件是 AI native 的）、独立开发的对手是自己的股票账户、00 后低成本加精准用户的老玩法、Agent 任务要可被 verified 检验。
- 归档：18 篇 `sources/*.md` + 42 张配图本地化（3.6MB），全部 <500KB。
- 处理要点：
  - 5 条短链指向 X Article（Lauren Tan 文章、/swarm 万字拆解、knowledge factory、GEO 大会、微信小游戏），统一还原成 `x.com/i/article/<id>` 形式；其余 t.co 短链（GitHub 仓库、alphaxiv 论文、部署站点等）全部解析成真实地址。
  - 0xChonsy 那条的可粘贴 Prompt 被上游抓取器压成散行，已还原成 122 行 ```text 代码块（这条推文的全部价值就在「能直接粘给 Agent」）。
  - 推文日期按 snowflake ID 反算，不使用流水线默认日期。
- 索引：wiki/index.md 追加 18 行；sources 计数 436→454。

## [2026-11-24] ingest: X 推文批量采集 10 条（工具清单 / 多模型协同 / 出海 SEO / 生意模式）

- 批次一（5 条）：HiTw93 的 2026 年 24 个常用 Mac 软件；如歌的全球 SEO 搜索引擎提交备忘录（Naver / Yandex / 百度 / Seznam / Bing）；牧蓉转述 Vercel Next.js 团队烧 60B tokens 总结的 8 条 AGENTS.md 规则（含「生产环境慎用」警告）；卡兹克的 Claude / GPT / Gemini 协同长文；Zen 推荐的「in your own words」skill。
- 批次二（5 条）：shengxj 的 Claude Code + Magpie 代理 Google 模型 + T3-Code 工作流；Victor Wu「代码即唯一事实源」与 AWS Reverse Spec Flow；Lauren Tan《Automate Anything with Grok Bot》英文原文（与本库已有中文译文互为对照）；Yangyi 的三类生意模式 + 时间/空间约束；Intentplex 把网页游戏做成常青树养老站的三件事与 5 个周度指标。
- 归档：10 篇 `sources/*.md` + 19 张配图本地化，全部 <500KB 且为真 PNG/JPEG，远程图残留 0。
- 处理要点：12 条 t.co 短链全部还原成真实地址（其中 3 条 X Article 转成 `x.com/i/article/<id>`）；推文日期按 snowflake ID 反算；删掉卡兹克文末「点赞评论转发三连」导流段；两处裸标签（poteto 的 `<goal>`）转成反引号避免 Vue 编译器报错。
- 校验：10 篇 × 4 项 pre-commit 检查全过，wikilink 0 悬空；sources 计数 454→464。

## [2026-11-24] ingest: X 推文 2 条（赚钱九步法 / Antigravity 指挥 Codex）

- `sources/amfe1u-nine-steps-million-yuan-playbook.md` —— Amfe1U 的「年入百万 9 步」：卖什么（实体/资料/服务）→ 50 个同行建数据库 → 拆解环节批量生产 → 10 台手机 × 5 平台 × 100 条/天 = 15000 触点/月 → 朋友圈成交 → 招生 → 团队 → 招商加盟 → 联盟后端吃利润差与裂变。
- `sources/chendahuang-antigravity-codex-worker-skill.md` —— 大 Huang：用 Antigravity 指挥 Codex 干活的 skill，GPT 只执行不说话、Gemini 负责跟人沟通；附 antigravity-codex-worker 仓库与截图。
- 处理：2 条 t.co 短链还原（GitHub 仓库 + 原推）；日期按 snowflake 反算；远程图残留 0；sources 计数 464→466。

## [2026-11-24] ingest: 公众号长文 1 篇 + X 推文 6 条（思维体系 / Agent 协作 / 出海案例）

- `sources/heminglu-personal-thinking-system.md` —— 何明璐（人月聊 IT）《思维系列-如何构建个人思维体系》：六段一一对应六个问题——① 思维是加工流水线（感知→注意→记忆→理解→分析→综合→判断→推理），产出四类成品（认知/评价/方案/决策），收口于「造知识」与「用知识」两条线；**思维 = 思考 + 维度**（思考讲先后、维度讲位置）。② 认识的根基：本体论 vs 认识论要分开，亚里士多德四因说与第一/第二实体，经验主义 vs 理性主义、休谟问题与康德的先天架子，辩证法不是和稀泥而是给结论补成立条件。③ 逻辑与自洽：概念/判断/推理三零件，归纳造新知识但只有或然性、演绎用知识但结论已藏在前提里，**三重自洽**（因果对得上、关系放得回、过程接得住）。④ 认知一个事物：黑盒观察→白盒分解（MECE 3-4 层）→动静结合→归纳入库，三个维度（结构/行为/关系）。⑤ 解决问题：问题是一段差距（期望 - 实际），六格定义法，别把方案当问题，目标必须带时空，分解后排序与模式匹配，知识库与经验模式库分开，复盘四步。⑥ 结构化与终身闭环：结构化思维管分解、系统思维管制约；资料库→知识库→经验库→模式库四层沉淀；第一性原理一路追到不用再问为什么；**AI 让廉价思考力泛滥，但感知、反思、把隐性经验说出来这三样机器替不走**。
- X 批次：`sources/tao-antigravity-teamwork-multi-agent.md`（`/teamwork` 多 Agent 协作：协调者 + 独立 worktree 并行的 Workers + 独立验证互审）；`sources/rachid-cross-border-ecommerce-agent-toolkit.md`（38 页跨境运营 SOP 拆成 7 个 AI 员工，约 1.2k Star）；`sources/alinsees-glority-19-apps-case.md`（杭州睿琪 200 人 19 个小 App 年入 1.68 亿美元）；`sources/shenxian-ai-agent-book.md`（开源《深入理解 AI Agent》54k Star）；`sources/dongqing-cps-rebate-bot-0-to-1.md`（返利 CPS 机器人 0 到 1，封号风险与收益爬坡的实话）；`sources/victor-uwerr-in-product-survey-user-persona.md`（等待任务时弹 5 题问卷：自由职业者占七成、AI 聊天机器人来源 31%——画像别靠猜）。
- 处理：3 条 t.co 短链还原（GitHub 仓库 × 2 + 原推）；日期按 snowflake 反算；公众号 28 张配图本地化并补 alt；7 篇检查全过、wikilink 0 悬空；sources 计数 466→473。

## [2026-11-24] ingest: X 推文 5 条（手机自动化 / 卖货 / shipwords / B站 Toy / Muse 起号）

- `sources/aaron-uiautomator2-ai-phone-control.md` —— uiautomator2 + adb 让 AI 操控手机做电商选品调研。
- `sources/amfe1u-find-something-to-sell-four-steps.md` —— 「不想上班就找东西卖」四步：高利润单品 → 先卖别人的货 → 有量再做自有产品 → 成交是起点。
- `sources/gargantua-shipwords-vps-migration.md` —— shipwords v0.3.0 从 CF Workers 搬到 VPS：ffmpeg 跑不了、CF Containers 空转计费、D1 并发问题，「省心但不省钱」。
- `sources/zh-crypto-bilibili-toy-vibe-coding-500rmb.md` —— B 站 Toy 商单：1k–9999 粉一单 500 元，三步投稿 + 刮刮乐交付样例。
- `sources/feljoy-muse-douyin-beauty-account-pipeline.md` —— Muse 出 9:16 竖屏 + Agent-Reach 选题 + social-auto-upload 自动发抖音，美女号六步流水线与 AI 标识提醒。
- 处理：3 条 t.co 短链还原（Agent-Reach / social-auto-upload / shipwords 官网）；日期按 snowflake 反算；远程图残留 0；12 篇检查全过、wikilink 0 悬空；sources 计数 473→478。

## [2026-11-24] ingest: Barret《创业成功的秘诀》

- `sources/barret-entrepreneur-optimism-supply-demand.md` —— 三条：① 极乐观且恢复极快（几小时走出低落，随即冷静复盘：哪里好/不好、问题出在哪、谁能改、要不要坚持）；② 靠观察找创业目标——流量本质是发现并满足用户需求，关注需求自然思考供需关系，不怕失败愿意试；③ 找到供需机会后研究行业 Top 1，以平起平坐或超越为目标：「只要资源和能力全部到位，就没理由干不过对方」。失败正常，重要的是快速走出来。
- 处理：无外部短链与配图；日期按 snowflake 反算；检查全过、wikilink 0 悬空；sources 计数 478→479。

## [2026-11-24] ingest: Zachary《全自动 AI 编程工作流（Cindy / T3 Code）》

- `sources/zachary-ai-coding-workflow-cindy-t3code.md` —— 三步：定稿 PRD.md 与 TechStack.md（GPT 6 Pro 初稿 + Mythos 5.2 交叉验证）→ CLI 工具与密钥（本地 .md 加进 .gitignore）→ 自动开发（AI 拆解/写代码/审查/e2e/提交，人只验收）。三角色：主 Agent 唯一改代码、Reviewer（gpt-6.2-astra）只读看 diff、Advisor（claude-fable-5-2）只在 4 节点判断。四规则：单线串行不开 worktree/子 Agent；不猜不吞错不多写（单文件 ≤1000 行、不写兜底）；Reviewer 上限 5 轮防 edge case 卡死，没过标 [!] 继续；Advisor 四个节点介入。附完整 Prompt 与设计人工兜底。
- 处理：1 张配图本地化；结尾 `## Thread` 外壳由流水线自动剥离；日期按 snowflake 反算；检查全过、wikilink 0 悬空；sources 计数 479→480。

## [2026-11-25] ingest: 桃子《Cobalt 素材库工作流》

- `sources/taozi-cobalt-ai-selfmedia-material-pipeline.md` —— 爆款不靠灵感靠素材：GitHub 开源工具 Cobalt（4.6 万+ Star）可下载 YouTube/TikTok/X/Instagram/B 站公开视频，免费、免注册。工作流：刷到爆款收进素材库 → AI 分析（选题/开头/脚本/镜头/转发点）→ 结合自身定位重创作。分工：工具找素材、AI 拆解、人判断与创造。
- 处理：2 条 t.co 短链还原（GitHub 仓库 + 官网）；1 张配图本地化；日期按 snowflake 反算；检查全过、wikilink 0 悬空；sources 计数 480→481。

## [2026-11-25] ingest: X 推文 2 条（需求生长树 + 千元文章拆解）

- `sources/lxfater-grow-me-grow-loop-skills.md` —— grow-me 把需求问答画成本地生长树（答完开花、追问长枝、改上游自动黄叶提示下游重认、出白话方案与验收表）；grow-loop 给执行装刹车（常规模型修 2 轮→升档强模型修 2 轮→仍不过刹车问人，另模型只读挑刺 2 轮，高风险动作硬拦等人批）；MIT 开源、直连 Claude Code / Codex。
- `sources/aichuhai-raphael-1000-yuan-article-teardown.md` —— 对 1000 元卖了 150 份的 Raphael 文章的冷水拆解：三段增长（差异化曝光→养权重打磨→权重到位后极致自动化；域名权重低别用极致自动化）+「付了钱你也成不了」的三件事（坚持两年、外链不是一切、别迷信自动化外链）。
- 处理：2 条 t.co 短链还原（GitHub 仓库 + X Article）；4 张配图本地化；日期按 snowflake 反算；检查全过、wikilink 0 悬空；sources 计数 481→483。

## [2026-11-25] ingest: X 推文 3 条（大一统工具链 / C端用户提示词 / 发财 20 因）

- `sources/dakln-dsh-magpie-glm-unified-toolchain.md` —— DSH + T3 Code/Paseo 魔改 + Magpie 反代 + GLM 5.4 的大一统套壳：ACP 连接模型、上下文互通、可调用其他 Harness，手机/微信端管控；4 张配图。
- `sources/james-c-end-user-prompt-user-cannot-read.md` —— 给 Claude 的 C 端系统提示词：用户没有记忆力、相当于小学文化，不看三步以上流程、不看三行以上文字，站内内容本质是给 SEO 与 AI 看的。
- `sources/stanley-20-reasons-men-dont-get-rich.md` —— 难发大财的 20 个原因：死要面子、不会卖、胆小、研究大道理、工龄当能力、穷大方、敌视新事物、没有定价权、不会算账、自命清高、无延迟满足等。
- 处理：2 条 t.co 短链还原（DSH Go / phone-dsh 仓库）；日期按 snowflake 反算；检查全过、wikilink 0 悬空；sources 计数 483→486。

## [2026-11-25] ingest: Stanley《虚拟软装服务出口》

- `sources/stanley-virtual-staging-service-export.md` —— 佛山 8 年家具设计师裁员后给澳洲房产中介做虚拟软装：AI 生成家具布置 + 人工按当地审美修图，一张图 25 美元、一套房约 150 美元；小中介每月十几套、维护几个客户月营收四五千美元。核心洞察：技术/电脑/地点都没变，唯一变的是付钱的人；**中国被低估的专业人才 × 海外不值得养全职员工的零碎需求 = 生意**，佛山懂家具的人也能做服务出口。
- 处理：无外部短链与配图；日期按 snowflake 反算；检查全过、wikilink 0 悬空；sources 计数 486→487。

## [2026-11-25] ingest: X 推文 3 条（新词数据工具化 / 无正反馈阶段 / 创业三种题型）

- `sources/harries-new-word-site-data-toolization.md` —— 有人把新词网站 CSV 直接做成可搜索筛选分析的网站，里面甚至有上线一月百万访问的新站；AI 编程打平开发门槛后，拼的是谁发现需求更快、上线更快。
- `sources/chainepic-no-positive-feedback-phase.md` —— 出海必须经历没有正反馈的阶段，比搬砖更糟的是连负面反馈都没有；能否成功取决于如何处理这段时期。
- `sources/chunxiangai-entrepreneurship-three-question-types.md` —— 创业三种题型：完形填空（资源补齐）、选择题（资源充足选赛道）、问答题（回答时代之问）；给分与风险各异，围城效应普遍；清醒观察自己的题型，实事求是，然后就一个字：干。
- 处理：无外部短链与配图；日期按 snowflake 反算；检查全过、wikilink 0 悬空；sources 计数 487→490。

## [2026-11-25] ingest: lbang《谷歌开源 gemini-api-cli》

- `sources/lbang-gemini-api-cli-go-tool.md` —— 纯 Go、零依赖、单文件，让 Claude Code / Codex 顺手调 Gemini；生图、啃 PDF、后台调研都是一行命令，不切窗口、不换客户端、不重讲上下文。附 google-gemini/gemini-api-cli 仓库。
- 处理：1 条 t.co 短链还原（GitHub 仓库）；日期按 snowflake 反算；检查全过、wikilink 0 悬空；sources 计数 490→491。

## [2026-11-25] ingest: X 推文 6 条（Entity SEO 长文 / 知识工厂 / 新词信号 / 反馈环路 / 两类人 / GSC 技巧）

- `sources/kkkeric-entity-seo-2026-guide.md` —— 万字长文：SEO 从 Keyword（按词找页）转向 Entity（先核对品牌实体身份证再决定推不推），Leadde 案例：816 页、月访 33.5 万却核心商业词无排名；22 张配图。
- `sources/xiaohu-langchain-knowledge-factory-dual-agent.md` —— LangChain 知识工厂：干活 Agent 提报错标记、后台馆长 Agent 定期把技能与文档改对；知识库只存技能/业务知识/取数指南，正本留 Snowflake/Databricks 现查。
- `sources/harries-new-word-discovery-four-signals.md` —— 新词挖掘四信号：TikTok 发现需求 → X 验证传播 → Google Trends 验证搜索 → 竞品监测验证商业机会。
- `sources/yangyi-wishful-development-feedback-loop.md` —— 许愿式开发四步：产品内反馈通路 → IM 通知 → 人工确认触发工程 Agent Loop → 合并 PR 自动更新。
- `sources/weiyux-li-yanhong-two-role-organization.md` —— 李彦宏：未来只剩 Builder 与 Seller；企业 AI 花了钱没涨收入是只换电机没改流程；组织进化三原则；百度活跃智能体 0.5 万→3.7 万、周任务 8.4 万→100 万+。
- `sources/shenyuan-gsc-search-console-ai-content-gap.md` —— GSC 导出 12 个月搜索数据喂 AI，找「已有排名但无专门内容覆盖」的关键词并补文。
- 处理：2 条 t.co 短链还原（X Article + 原文文章）；22 张配图本地化、全部 <500KB；日期按 snowflake 反算；6 篇检查全过、wikilink 0 悬空；sources 计数 491→497。

## [2026-11-25] ingest: X 推文 4 条（自媒体放大器 / AI 视频模板平台 / SkillOpt 自优化）

- `sources/qianshuixia-selfmedia-ordinary-person-amplifier.md` —— 潜水侠认同胡子哥：自媒体是普通人的放大器、最没门槛可持续做的事；以力破巧、持续迭代复盘。
- `sources/chainepic-selfmedia-never-detour.md` —— ChainEpic 原文：有影响力账号就饿不死，孤注一掷产品易被颠覆；粉丝不到一万已收到商单/原创/AFF 收益。
- `sources/harries-ai-video-template-platform-vs-new-domain.md` —— 做 AI 视频模板平台而非疯狂注册新词域名：把上新词成本压到几分钟，流量短期、域名权重与用户资产长期。
- `sources/huahuazo-microsoft-skillopt-skill-auto-optimization.md` —— 微软开源 SkillOpt：Agent 自己跑、评、改 Skill；从轨迹挑改进点、不超基准打回、不绑模型可迁移；1 张配图。
- 处理：1 条 t.co 短链还原（microsoft/SkillOpt）；日期按 snowflake 反算；检查全过、wikilink 0 悬空；sources 计数 497→501。

## [2026-11-26] wiki-ingest: Jackie《月订阅费 8000 块，一台手机同时管 9 台电脑、6 个 Agent》

- 路由：微信公众号 → `fetch_weixin.py` + `download-images.py` 两步走；3 张唯一配图（原抓取器重复输出已去重）。
- 四层完整归档：
  - `sources/makerjackie-multi-agent-remote-setup.md` —— 精读正文（去导流邀请链接、还原环境变量代码块与架构图注）
  - `summaries/makerjackie-multi-agent-remote-setup.md` —— 核心结论 + 9 条关键洞察 + 三款工具形态对照
  - `concepts/multi-agent-remote-control-layers.md` —— 抽象出「人控机 / 机连机」两层正交模型 + 四款方案取舍表 + 失效模式
  - `images/makerjackie-multi-agent-remote-setup/` —— 001–003.png
- 核心内容：6 个 Agent（GPT/Claude/Google/OpenCode/DeepSeek/Grok）+ 9 台电脑；UU 免费稳但看不到 Agent 状态、Paseo 局域网顺但出门不稳且配对繁琐、T3 Code 交互上乘但无远程桌面、Vibe42 付费主力（全球加密直连 + 远程桌面 + 跨端续接）；Vibe42 管人控机、Tailscale 管机连机；美国云主机专跑 Claude 隔离防封号。
- 去广告：删除 Vibe42 邀请链接与 3 天/7 天试用返利话术；作者署名保留。
- 校验：3 篇 × 4 项检查全过、wikilink 0 悬空；sources 计数 501→502。

## [2026-11-27] ingest: X 推文 9 条（矩阵评估提示词 / 验收瓶颈 / 垂类 Agent / 去 Staging / 多智能体路线）

- `sources/chainepic-site-matrix-audit-prompt.md` —— 公开商业级多站点矩阵评估提示词：5 维评分 + 留/改/养/弃四象限 + 90 天路线图。
- `sources/barret-ai-verification-bottleneck.md` —— AI 编码提效十倍但验收没解放，瓶颈从生产端转到验收端，AI 越强人压力越大。
- `sources/bozhou-vertical-backlink-agent.md` —— 基于 Pi 搓专用外链 Agent：两小时提交 60 个、低内存低 token，垂类 agent 比通用更适配。
- `sources/teach-fireworks-no-staging-reading-list.md` —— 去 Staging / 生产验证 / 高频合入必读清单（8 篇文章链接全还原）。
- `sources/fiapp-opus-recommends-poteto-skills.md` —— Opus 推荐的四个 verification 类 skill + /reframe。
- `sources/meow-multi-agent-codex-claude-antigravity.md` —— Codex Subagents / Claude Agent Teams / Antigravity Swarm 三条多智能体路线对比（227 行）。
- `sources/vikingmute-lcu-cua-driver.md` —— Antigravity 没有 computer use 的开源替代：Lcu、Cua driver。
- `sources/fankai-paseo-model-ranking.md` —— Paseo 模型组合排行：Gemini 4 Neon 第二主力但推理不稳、过程不透明。
- `sources/cu30rry-pstack-principles-playbook.md` —— pstack 精髓：Principles 先行、Playbook 后行；自我推广句已删。
- 处理：16 条 t.co 短链全部还原（技术文章/官方文档/GitHub/原推）；日期按 snowflake 反算；1 张配图本地化；9 篇检查全过、wikilink 0 悬空；sources 计数 502→511。

## [2026-11-27] ingest: Yangyi《为什么聪明人反而赚不到钱》

- `sources/yangyi-high-cognition-poor-choose-too-much.md` —— 高认知穷人源于选择多：号贩子、卖 API 中转这类朴实机会看不上，偏要做 personal agent 被大厂卷；失业者没别的路反而只能做自媒体、更聚焦。
- 处理：无短链配图；日期按 snowflake 反算；检查全过、wikilink 0 悬空；sources 计数 511→512。

## [2026-11-27] ingest: Zachary《让 AI 写出干净界面的前端规范》

- `sources/zachary-ai-frontend-design-rules.md` —— 5 个规则模块：布局层级（禁嵌套框/解释文字）、视觉色彩留白（90% 中性 + 10% 单一强调、1.5 倍留白）、字体栅格图标（Geist / 4px 栅格 / #181818、#6A6A6A / Reicon 24×24 框）、多级菜单安全三角区、DESIGN.md 落地三步；6 张配图。作者明确「不要使用任何 UI Skill」并强调这只是让出稿不丑的 Guidelines 而非成品 Prompt。
- 处理：无短链；6 张配图本地化全部 <500KB；日期按 snowflake 反算；检查全过、wikilink 0 悬空；sources 计数 512→513。

## [2026-11-27] ingest: 刘小排《一个人如何管理几十个AI程序员？之二：当前最优解》

- `sources/liuxiaopai-orca-worktree-first.md` —— 7 月那篇的续集。痛点：Claude Code / Codex / OpenCode 自动建 Worktree，一个项目默默攒了 37 个隐藏僵尸目录，界面根本看不清。核心解法：Orca 把 Worktree 做成一等公民，一级导航定死「机器 → 项目 → Worktree」，对话降级成 Worktree 里的标签页；切过去就是整套独立现场（专属目录/独立分支/多 Agent/终端分屏/行级 Diff 批注/内置浏览器预览），干完一键提 PR 清理现场。两大惊喜：Orca Bots（11/19 上线）用自有订阅跑 24 小时后台任务、接 Slack/Linear/GitHub、SOUL.md/MEMORY.md 明文可改、卡点集中到 Needs you；手机端国内普通网络下飞快，替掉大半 UU 远程。MIT 开源免费、通吃 34+ CLI Agent。两个坑：用 orca.yaml 共享依赖 + .worktreeinclude 同步 .env 防硬盘爆；Worktree 只隔离代码文件、不隔离网络/SSH 密钥/线上环境变量，生产项目关掉默认跳过权限。
- 处理：8 张配图本地化（3 张 GIF 按规矩提首帧转 PNG）；H2 压平段重建；排版规范化；检查全过、wikilink 0 悬空；sources 计数 513→514。

## [2026-11-30] ingest: X 推文 6 条（微信小游戏认证 / Grokbot 听直播 / Orca 双工具 / 人生认知 / 精力管理）

- `sources/x6n2s-wechat-minigame-verify-300-yuan.md` —— 公司主体公众号 300 元认证后复用认证注册小程序，每月 5 个、关联 10 个可循环，省下每账号认证费；2 张截图。
- `sources/keke-grokbot-listening-live-notes.md` —— 让 Grokbot 听龙门客栈直播、保存 PPT 并做笔记。
- `sources/pluvio-orca-with-cua-ego-lite.md` —— Orca 调度 + Cua 后台电脑操控（按控件不猜坐标、一次一串动作）+ ego lite 带登录态浏览器（不掉 cookie）。
- `sources/eeakz-late-realizations-personal-operating-system.md` —— 20 条人生认知：进攻型人格、欲望、熵与利益视角、异化与环境设计、摆脱社会发条、替代法改习惯。
- `sources/zhibin-survival-first-three-cuts.md` —— 保命优先：自我价值与工作切割、真实需求与消费主义切割；绝不用不可逆健康换微薄工资。
- `sources/stanley-20-high-energy-rules.md` —— 20 条高能量心法四组：身体底层 / 大脑防漏电 / 情绪止损 / 环境赋能。
- 处理：3 条 t.co 还原（原推 × 2 + Grok Bot 页面）；3 张配图本地化；日期按 snowflake 反算；6 篇检查全过、wikilink 0 悬空；sources 计数 514→520。

## [2026-12-01] ingest: X 推文 4 条（AFF 实战清单 / Cua+ego lite / pstack 排障 / 独立开发播客）

- `sources/chainepic-aff-3000-2026-project-list.md` —— 黑五 AFF 赚 3000 美金；一条推文 48 小时拿 1140 元佣金；AFF 产品 vs 联盟区别、三种收款基建（Wise/PayPal/Payoneer）、7 大赛道项目清单；8 张配图。
- `sources/gkxspace-cua-ego-lite-toolkit.md` —— 转述 Pluvio 实测：Cua 后台按控件操作桌面、ego lite 带登录态独立 Space 浏览器；附 OKX onchainos-skills 用 HTTP 402 给 Agent 按次付费、私钥放 TEE；5 条短链还原、2 张配图。
- `sources/qihui-pstack-feature-bugfix-playbook.md` —— pstack 单任务流程：Feature 四关（/architect 定边界、4 项吞吐检查点、写审分离、有序提交对抗审查）+ Bug fix 科学排障（真实表面复现、二分定位、回滚假设改动、真实产物证明）；1 张配图。
- `sources/pennyjoly-indie-dev-ai-product-podcast.md` —— 客座瑜伽姐播客：裸辞/gap/AI 出海/创业/增长/外贸。
- 处理：6 条 t.co 还原（X Article / 官方文档 / GitHub / 播客）；日期按 snowflake 反算；9 张配图本地化；检查全过、wikilink 0 悬空。

## [2026-12-01] ingest: X 推文 3 条（程序员出路：卖产品 / 出来卖 / 把自己当产品）

- `sources/imwsl90-reason-doesnt-work.md` —— 卫斯理：别用长久确定的事解决短期问题；追求短平快是某阶段必须做的事。
- `sources/xiubing567-sell-is-start-of-business.md` —— 修兵：把产品做到 80 分是懦弱，好好出来卖才是商业的开端；引用卫斯理原推。
- `sources/pandatalk8-self-as-product-content.md` —— 5 条 thread：被 AI 干掉后最佳转型是运营社媒、把自己当产品；引纳瓦尔「数字产品/软件/媒体内容」，反对用 AI 制造垃圾内容。
- 处理：三条同主题互为 related；日期按 snowflake 反算（均 2026-11-30）；无短链无配图；检查全过、wikilink 0 悬空。

## [2026-12-01] ingest: X 推文 2 条（pstack 10 选 / Lody 全自动工作流）

- `sources/cu30rry-pstack-10-essential-commands.md` —— 日文：pstack 最常用 10 个操作（复述任务、专家 prompt、验证 Skill、状态图、arena/swarm、how/why/teach、technical-writing、poteto-help、ketchup）；引用 codeartz 提问。
- `sources/zachary-lody-autonomous-ai-coding-workflow.md` —— 把 Cindy/T3 Code 全自动工作流搬到 Lody：advisor（4 个咨询时刻）+ reviewer（对抗审查、两种结论）+ 主 Agent（TASKS.md 逐条实现）三个角色的完整 prompt 与执行规则原文；4 张配置截图。
- 处理：related 指向已有 pstack / Cindy 原贴；日期按 snowflake 反算（均 2026-11-30）；4 张配图本地化；检查全过、wikilink 0 悬空。

## [2026-12-01] ingest: X 译介长文（40 亿播放背后的 5 步叙事框架）

- `sources/cellinlab-addictive-storytelling-5-steps.md` —— 译介 Tuan Le：Stop / Stay / Feel / Finish / Send 五步框架；形式借用、单纯曝光效应、预测加工、信息缺口理论、叙事传输与神经耦合、契诃夫之枪、「但是/因此」法则、6 种情绪弧线、社交货币与高唤醒情绪。
- 处理：删除末尾「关注原作者 / 造物矩阵专栏 / 专栏封面截图」三处导流；18 张配图本地化（最大 144KB）；日期按 snowflake 反算（2026-11-30）；检查全过、wikilink 0 悬空。

## [2026-12-01] ingest: X 短文（大龄程序员离职两个月的多重收入与自由）

- `sources/lengs4189-post-layoff-multi-income-freedom.md` —— 离职后靠 X 分成、失业金、U 卡、香港开户返佣、VPS、AI 代充等拼出多重收入；存款不多但自由，带笔记本旅居、低物欲。
- 处理：related 指向「把自己当产品」与「道理讲不通」；日期按 snowflake 反算（2026-11-30）；无短链无配图；检查全过、wikilink 0 悬空。

## [2026-12-01] ingest: X 短文（普通人如何不让生活陷入混乱 10 条）

- `sources/ksziqgg-10-ways-avoid-life-chaos.md` —— 自我投资、只做变强的事、识别弱者忙乱与目标空转、建立秩序与边界、摆脱内耗、过好自己的日子。
- 处理：日期按 snowflake 反算（2026-11-30）；无短链无配图；检查全过、wikilink 0 悬空。

## [2026-12-01] ingest: X 推文 3 条（健身爽点 / AI 内容海外套利 / Agent 时代独立思考）

- `sources/shibstellara-fitness-bliss-point.md` —— 为什么多数人不健身：没到「爽点」就放弃；附 16 天逐步加量跑到爽点的入门法。
- `sources/songbnc-ai-content-arbitrage-overseas.md` —— 灰产从业者对比：国内拉群收 52 元 vs 海外挂拉新链接每注册 2–5 美金；仅作原文归档，不构成操作建议。
- `sources/markbai-agent-cognitive-surrender-critical-thinking.md` —— 译介 Addy Osmani：认知外包/判断让渡/认知缴械三层滑坡、认知债与理解债、自问清单与验证习惯；3 条短链还原、删 3 处引流话术、1 张封面图。
- 处理：日期按 snowflake 反算（均 2026-11-30）；2 张配图本地化；检查全过、wikilink 0 悬空。

## [2026-12-01] ingest: X 推文 4 条（早起谎言 / 大学精力分配 / 销售 vs 写代码 / 舒适区心态）

- `sources/qitiankeaiduola-5am-lie-focus-first.md` —— 转述 JA Westenberg：早起不重要、无人打扰才重要；7 论点是「前一晚定好唯一一件最难的事、最清醒时先做完」。
- `sources/cdng-college-focus-long-term.md` —— 大学少争辩、少内耗，把精力押在赚钱/健身/投资/自媒体/创业等长期有价值的事。
- `sources/imwsl90-sales-year-vs-code-decade.md` —— 卫斯理：做销售一年比写代码十年更懂社会；引用修饼「出来卖才是商业开端」。
- `sources/gefei55-comfort-zone-mindset.md` —— 哥飞：跳出舒适区都会遇到困难，心态决定成败；1 张配图。
- 处理：2 条短链还原（登录墙 X Article / 自身推文）；日期按 snowflake 反算；1 张配图本地化；检查全过、wikilink 0 悬空、短链残留 0。

## [2026-12-02] synthesize: 前端与 UI 设计 Skills 全景地图

- `concepts/frontend-skills-catalog.md` —— 将本机已安装的前端与 UI 相关 Skills 按「前端实现与框架、视觉设计与风格预设、可访问性/SEO/质量审查、浏览器自动化测试、原型与设计资产工具」五大类整理成对照表，并给出 11 类常见前端场景组合。
- 核验：逐一比对磁盘已安装 Skill 目录，剔除前轮口述中不存在或重复的条目（`rapid-ui`、`vast-ui-auditor`、重复 `premium`），修正显示名与实际 Skill ID 差异（`soft-skill`、`image-to-code-skill`、`vast-agent-skill-reviewer`、`vast-skill-review`），补齐 `anthropic-frontend-design`、`gpt-tasteskill`、`minimalist-skill`、`stitch-skill` 等实体条目；更新 `wiki/index.md` 与 `concepts/index.md`。

## [2026-12-02] ingest: X 长文（Loops and Graphs：Agent 编排的 Loop / Graph 分层）

- `sources/hanakoxbt-loops-graphs-agent-orchestration.md` —— Loop 是节点内部的 produce/check/correct/repeat 闭环；Graph 是节点之间的拆分、并行、依赖、合并与回流。拆解 splitter/worker/code node/gate 四类节点，强调确定性转换不要交给模型；人类只在高后果、低可逆的位置审批最终 merge。
- 处理：删除课程站点、私信、关注与 Telegram 导流；5 张配图本地化；日期按 snowflake 反算（2026-08-23）；related 指向 Loop Engineering、shared task list、agentic architectures；检查全过、wikilink 0 悬空。

## [2026-12-02] ingest: X 短文（请尽快把自己放在第一位）

- `sources/interestxy-put-yourself-first-life.md` —— 段闲云：调整睡眠、照顾身体、关心情绪；减少外界目光与过度使命感，去晒太阳、吃喜欢的食物、见想见的人、去想去的地方，带着健康身体与平静内心享受生活。
- 处理：日期按 snowflake 反算（2026-11-30）；无短链无配图；related 指向生活秩序、保命优先与 Agent 记忆相关页面；检查全过、wikilink 0 悬空。

## [2026-12-02] ingest: X 推文 7 条（多 Agent 编排架构 / Vibe Coding 范式 / pstack 实测 / Code Review / 生活方式 / 内容印钞机）

- `sources/edison-aware-multi-agent-orchestration-architecture.md` —— 译介多 Agent 编排工具四层架构：能力注入（MCP vs CLI+Skill）、通信（RPC vs Mailbox）、状态容错（Outbox + Task/Dispatch）、上下文交接（双层会话表）；7 张配图。
- `sources/cyancould-vibe-coding-paradigm-shifts.md` —— 五点范式变化：Pstack 兴起、代码即事实、不写注释、Loop 即信任、模型排序。
- `sources/fiapp-pstack-reframe-sharpen-experience.md` —— reframe 系统性分析模糊需求 + sharpen 转专家语言。
- `sources/xicilion-no-ai-code-review-verify-by-running.md` —— 不做纯看代码的 AI Review，改为审设计 + Computer Use 实跑验收。
- `sources/cu30rry-pstack-arena-swarm-interrogate.md` —— 日文：pstack 并行三剑客 /arena /swarm /interrogate 用法。
- `sources/yinhongyanma-ideal-lifestyle-list.md` —— 理想生活清单。
- `sources/huangyun-7x24-content-money-printer-loop.md` —— YouTube 信息差→ASR→Agent Loop 打磨→课程上架→SEO 的全自动内容流水线。
- 处理：2 个 t.co 还原（自身推文 / 登录墙 X Article，均属 Edison 批次）；删除翻译宣传与导流话术；日期按 snowflake 反算；7 张配图本地化；检查全过、URL handle 非纯数字、wikilink 0 悬空。

## [2026-12-02] ingest: X 实操（自有域名 + Cloudflare Email Routing 无限邮箱别名）

- `sources/alan-nestcore-cloudflare-email-routing-infinite-alias.md` —— 买域名接 Cloudflare Email Routing + Catch-all，实现免费、无限、可溯源、稳定的注册/收码邮箱别名；含 5 步实操、发信方案、优缺点与其他方案对比；8 张配图。
- 处理：日期按 snowflake 反算（2026-12-02）；无短链；8 张配图本地化且均 < 500KB；检查全过、wikilink 0 悬空。

## [2026-12-02] ingest: X 推文 7 条（域名邮箱 / 出海 Web 复盘 / Agent 客户端选型 / 连续性动画 / AI 管理学 / 投资指南开源 / 抗炎笔记）

- `sources/alan-nestcore-cloudflare-email-routing-infinite-alias.md` —— 自有域名 + Cloudflare Email Routing + Catch-all 做无限邮箱别名，8 张配图。
- `sources/watreejane-overseas-web-monthly-40k-journey.md` —— 1.38 万字出海 AI Web 实战复盘：选需求、产品三原则、破首单搞流量、SEO/Ads、付费转化；14 张配图。
- `sources/qizong007-paseo-vs-herdr-orca-t3code-selection.md` —— Herdr/Orca/T3 Code/Paseo 横向实测，8 痒点选 Paseo、Herdr 太 geek 但最精要。
- `sources/zachary-ui-continuity-animation-guide.md` —— 连续过渡动画六大规则模块 + 完整合并版 Prompt，跨 Web/iOS/Android/Flutter/桌面，1 张配图。
- `sources/khazix-ai-management-3000-agents.md` —— 「AI 管理学」六种能力：定义问题、系统抽象、建立真值、配置智能、判断编译成制度、价值治理；1 张配图，删三连导流。
- `sources/retiredxu-investing-basics-open-source.md` —— GitHub 5.6k Stars 投资入门指南建站永久免费开源。
- `sources/anti-inflammation-18-habit-notes.md` —— 降低身体炎症的 18 条生活习惯。
- 处理：短链还原（retiredxu 投资指南网站）；删导流话术；日期按 snowflake 反算；24 张配图本地化；检查全过、URL handle 非纯数字、wikilink 0 悬空。

## [2026-12-02] ingest: X 推文 4 条（pstack 收官 / 抛弃愧疚 / ast-grep 上下文 / 暴利行业）

- `sources/qihui-pstack-autonomous-shipping-crossplatform.md` —— pstack 无人值守（退出谓词 + 心跳迭代 + 红线 + 晨间审计）、安全合入（非作者 verdict + patch-id 防漂移 + 读回确认）、跨平台适配器；1 张配图。
- `sources/interestxy-drop-guilt-stand-by-yourself.md` —— 抛弃愧疚心/牺牲精神，学博弈与边界维护，坚定站自己这边。
- `sources/chasen-liao-ast-grep-skill-context-slimming.md` —— ast-grep + outline 两个 Skill，实测上下文字符 -85.1%、Token -60%、耗时 -38%；2 张配图。
- `sources/hongyan-18-profitable-industries-by-human-nature.md` —— 按情绪/人口红利/信息差/卖希望四类归纳 18 个行业。
- 处理：短链还原（Chasen-Skills GitHub）；日期按 snowflake 反算；3 张配图本地化；检查全过、URL handle 非纯数字、wikilink 0 悬空。

## [2026-12-02] ingest: X 推文 2 条（pstack Skill 依赖可视化 / 两条设计原则）

- `sources/zerebom-pstack-skill-dependency-visualization.md` —— ひぐ：把 pstack 各 Skill 依赖关系可视化，发现小 Skill 间相互引用很多；1 张配图。
- `sources/cu30rry-pstack-two-design-principles-poteto-router.md` —— cu30rry：pstack 两条设计原则（定义高质量工作流程、Guard the Context Window），/poteto-mode 作为 Router 选择 Playbook，Skill 紧凑且不全量加载，浓密与轻薄平衡。
- 处理：短链还原（引用 zerebom 可视化推文）；日期按 snowflake 反算；1 张配图本地化；检查全过、wikilink 0 悬空。

## [2026-12-02] ingest: X 短文（30 个高回报健康微习惯）

- `sources/stanley-30-health-micro-habits.md` —— Stanley 四类 30 条健康微习惯：饮食喝水、睡眠昼夜节律、姿态微运动、环境与情绪边界；强调把小习惯变成肌肉记忆。
- 处理：日期按 snowflake 反算；无短链无配图；related 指向抗炎笔记、把自己放第一位、理想生活清单；检查全过、wikilink 0 悬空。

## [2026-12-03] wiki-ingest: pstack 工程体系与守护上下文窗口

**Source**: 最近采集的 3 篇 X 推文（zerebom 依赖可视化 / cu30rry 两条设计原则 / Stanley 健康习惯）+ 历史 8 篇 pstack sources
**New pages**: `concepts/guard-the-context-window.md`、`concepts/pstack-engineering.md`
**Updated pages**: `patterns/context-engineering.md`、`concepts/agent-skill.md`、`concepts/index.md`、`wiki/index.md`
**New cross-references**: 新两页互相引用，并链接到 context-engineering / context-window-public-area / progressive-disclosure / agent-skill / isolated-sub-agent / agent-loop / negative-constraint-with-alternative；context-engineering 与 agent-skill 反向引用新页。
**Note**: Stanley 健康微习惯属一次性清单、不会被其他页引用，按抽取阈值不单独成页。

## [2026-12-03] ingest: X 短文（改变生活的 20 个小习惯）

- `sources/ksziqgg-20-life-changing-micro-habits.md` —— Ksziqgg 20 条生活微习惯：作息、饮食、运动、情绪边界与松弛感。
- 处理：日期按 snowflake 反算（2026-12-02）；无短链无配图；related 指向 Stanley 30 习惯、抗炎 18 条、把自己放第一位、理想生活清单；检查全过、wikilink 0 悬空。按抽取阈值不单独建概念页。

## [2026-12-03] ingest: X 短文（pstack + /grill-me 写清 done 条件）

- `sources/vikingmute-pstack-grill-me-done-condition.md` —— Viking：pstack 傻瓜式——给 Agent 明确目标 + 可判定验收标准自验；入口只 /poteto-mode；关键是把 done 条件写详细，用 matt 的 /grill-me 反复提问把模糊想法变清晰计划。
- 处理：用户重复发同一链接三次（参数不同、推文 ID 相同），查重后只抓一次；日期按 snowflake 反算（2026-12-03）；无短链无配图；related 指向 pstack 工程体系与守护上下文窗口概念页；检查全过、wikilink 0 悬空。

## [2026-12-03] ingest: X 短文（AI 性能优化课程：从崩溃到 3 亿用户）

- `sources/marchliu-ai-performance-optimization-course.md` —— 刘鑫：根据真实生产事故设计的性能优化课程，在 AI 帮助下把 300 用户就崩的系统演进到 5 分钟 2000 万 / 1 小时 3 亿用户。
- 处理：短链还原（GitHub speed-is-not-free.md）；日期按 snowflake 反算（2026-12-03）；无配图；检查全过、wikilink 0 悬空。

## [2026-12-03] wiki-ingest: 抢座系统性能优化的演进路径

**Source**: `sources/marchliu-ai-performance-optimization-course.md` 指向的 GitHub 课程文档 `speed-is-not-free.md`（全文 476 行）
**New pages**: `concepts/performance-optimization-seat-reservation.md`
**Updated pages**: `sources/marchliu-ai-performance-optimization-course.md`、`concepts/index.md`、`wiki/index.md`
**New cross-references**: 概念页链接到课程 source、context-engineering、agent-loop；source 反向引用概念页。
**Note**: 课程文档信息量远大于推文短文，按「会被引用才独立成页」阈值提炼为独立概念页；Core 内容含六级演进表、客户端/瓶颈分析、Speed is not free 代价权衡、算术编码与背推附录。

## [2026-12-03] ingest: X 短文（Agent 团队管理：大总管 + worktree）

- `sources/supezen-agent-team-management-workflow.md` —— ZEN：Agent 大总管按职责建工作 Agent、按任务类型建话题、拆分分配跟进、每任务新开 worktree、冲突由工作 Agent 自助解决；todos.dev 开箱即用；1 张配图。
- 处理：2 个短链还原（todos.dev / 自身推文）；日期按 snowflake 反算（2026-12-03）；1 张配图本地化；检查全过、wikilink 0 悬空。

## [2026-12-03] ingest: X 长文（How I work with Agents——陈成的 AI 编程方法）

- `sources/chencheng-how-i-work-with-agents.md` —— 不挑模型/Agent，只关心结果与决策点；Herdr core 驱动 + Mayoi 编辑器（任务执行与 UI 解耦）；研发模式分场景（直接/analyze-then-impl/design）+ worktree + 分场景 review + /loop 盯 PR；每项目配 coordinator + relay server 串多设备。
- 处理：日期按 snowflake 反算（2026-12-03）；无短链无配图；related 指向作者 Mayoi 原文、多机远程控制、Agent 客户端选型、agentic architectures；检查全过、wikilink 0 悬空。

## [2026-12-05] wiki-ingest: Agent 工作流工程

**Source**: `sources/chencheng-how-i-work-with-agents.md`（陈成 How I work with Agents）
**New pages**: `concepts/agent-workflow-engineering.md`
**Updated pages**: `sources/chencheng-how-i-work-with-agents.md`、`concepts/index.md`、`wiki/index.md`
**New cross-references**: 概念页链接回原文、agentic-architectures、multi-agent-remote-control-layers、orchestrator-pattern、parallel-agent-build、agent-team-handoff-model；原文反向引用概念页。
**Note**: 提炼的是「从提任务到自动合并」的通用工作流范式（coordinator/分场景研发模式/worktree/分层 review/relay 多设备），与既有 agentic-architectures、orchestrator-pattern 互补而非重复。

## [2026-12-04] ingest: X 短文（改变软件设计的 12 个词）

- `sources/poteto-12-words-change-how-you-build-software.md` —— 土豆姐 @poteto 的 12 词清单：Coyote Time / Hitstop / Impact Frame / Perceived Latency / Optimistic UI / Graceful Degradation / Progressive Disclosure / Information Scent / Liveness / Deadlock Freedom / Linearizability / Vacuously True；跨 UX 与分布式系统。
- 处理：短链还原（vineerpasam 原推）；日期按 snowflake 反算（2026-12-04）；无配图；related 指向 progressive-disclosure；检查全过、wikilink 0 悬空。

## [2026-12-03] ingest: X 短文（12 个设计词逐个拆——叫得出名字才要得到）

- `sources/dotey-12-words-explained-by-name-you-can-ask.md` —— dotey 转述 poteto 12 词并做逐词讲解视频：每词讲是什么/出处 + 一句能对 AI 说的需求；回答「为何学术语、要不要死记」，结论「好体验早有名字，叫得出才要得到」。
- 处理：日期按 snowflake 反算（2026-12-03）；无短链；related 指向同源 poteto 12 词清单与 progressive-disclosure；检查全过、wikilink 0 悬空。

## [2026-12-05] ingest: X 推文 4 条（TLA 野心提示词 / 克服畏惧 / CreatorHub / 2026 顶级提示词盘点）+ wiki-ingest

- `sources/chunxiangai-tla-ambitious-prompt-hidden-state-machines.md` —— Shopify CEO「提示词野心不足」+ TLA 验证隐式状态机的野心提示词。
- `sources/norax-overcome-fear-by-doing.md` —— 担忧源于想象，真正去做才发现快乐。
- `sources/x-sanjin-creatorhub-local-multiplatform-panel.md` —— CreatorHub 本地 11 平台短视频监控发布面板（4500+ 星），版权需自行把关；1 张配图。
- `sources/kobinflow-2026-top-prompts-antislop-trends.md` —— 2026 X 四大神贴提示词 + 3 个百万星 Skills 仓 + Google 前端 5 库流水线；8 条短链还原；1 张配图。
- **wiki-ingest**：`concepts/twelve-design-words.md` —— 整合 poteto 12 词清单与 dotey 逐词解读，按游戏手感/界面体验/系统可靠三类整理，并回答「为什么还要学术语」；两篇 source 反向引用、concepts/index、wiki/index 更新。
- 处理：日期按 snowflake 反算；12 条短链全部还原；2 张配图本地化；检查全过、wikilink 0 悬空。

## [2026-12-05] ingest: X 推文 17 条（Agent 工程 / 提示词实测 / 出海赚钱 / Orca / 香港连接世界）

- `harries-outsea-doing-over-learning` —— 做出海，做起来比想明白更重要。
- `shenxiankk-qwen-nsfw-pose-skill` —— Qwen-Image 2.1 + ComfyUI 姿态控制绘图 Skill（成人向，仅原文归档，肖像授权风险）。
- `huangyun-05-after-agents-md-engineering` —— 05 后用整套 AGENTS.md + Git 管理 + 测试用例驱动 Agent。
- `yhslgg-douyin-cli-12-agent-playbooks` —— 抖音官方 CLI 的 12 种 Agent 拼法（盯爆款/拆爆款/挖需求/管号）。
- `timojoy-dangerously-good-with-ai-agents-guide` —— Greg Isenberg 七部分指南：记忆/skill/evals/并行；5 张配图。
- `xuanwo-ambition-neon-100x-performance` —— 妄想式提示词让 neon 性能提升最高 81 倍；2 张配图。
- `copperforge-orca-ceo-tiger-philosophy` —— Orca CEO 梁津晶：做 ADE 不做 Harness，5→400 任务并行；5 张配图。
- `danta-overseas-renovation-leads-saas-case` —— 潮汕姑娘用找翻新需求工具做到 1850 订阅、月流水 70 万+。
- `uping-nine-agent-frameworks-control-design` —— 九个 Agent 框架真正比拼控制权设计。
- `yiqiangchen-poteto-audit-unstructured-agent-text` —— 土豆姐审计提示词：把 agent-facing 非结构化文本转成代码/lint/测试。
- `yinhongyanma-anti-internal-friction-5-rules` —— 反内耗五条。
- `qitian-xiaohongshu-diandian-find-virtual-product-demand` —— 用小红书点点找虚拟产品需求，别先搭工作流；3 张配图。
- `kongge-use-ai-build-and-sell-software-2026` —— 2026 用 AI 开发并销售软件。
- `jamesda-orca-ssh-worktree-design-mode-tips` —— Orca 的 SSH 云端算力/5 路 Worktree/Design Mode。
- `hyhongyu-10-info-arbitrage-cases` —— 10 个信息差赚钱案例（含灰产/擦边，仅原文归档，有合规风险）。
- `lawrence-gemini-neon-ambition-prompt-100x` —— Gemini Neon + 妄想式提示词 100 倍提升。
- `jojoco-hongkong-one-day-global-connection-guide` —— 广东人香港一日游：办账户/连接世界，非购物。
- 处理：12 条短链还原；15 张配图本地化；日期按 snowflake 反算；检查全过、URL handle 非纯数字、wikilink 0 悬空。

## [2026-12-06] ingest: X 短文（机缘不是运气——攒的能力碰上需求）

- `sources/wuc436-opportunity-is-prepared-meeting-demand.md` —— Wu：小排「相信能赚钱就不着急，学会等待机缘」；用自己的 TikTok meme 站经历解释机缘=之前做 YouTube shorts 手搓 ffmpeg 切镜工作流攒的能力刚好碰上需求，出单率 100%；与其问别人做什么，不如问自己已经会什么。
- 处理：日期按 snowflake 反算（2026-12-05）；无短链无配图；related 指向出海 Web 复盘/做起来比想明白重要/翻新需求案例；检查全过、wikilink 0 悬空。

## [2026-12-06] ingest: 3 条（10 种 AI 赚钱图卡 / 龙门客栈 88 问答下 / 许愿式编程 10 提示词）

- `sources/chrisslacker-10-ai-money-making-models.md` —— 科技混子 Chris：10 种 AI 赚钱商业模式图卡，10 张配图。
- `sources/longmen-inn-88-outsea-qa-lower.md` —— 龙门客栈 S01E05 下：「不晚」88 个出海实战问答（找词/排名/外链/转化率），装内核后公众号正文抓取成功；无配图。
- `sources/rchen-ambition-wish-programming-10-prompts.md` —— rchen 实测土豆姐许愿式编程，总结 10 条野心提示词。
- 处理：1 条 t.co 还原（指向自身）；10 张配图本地化；日期 snowflake；检查全过、wikilink 0 悬空。

## [2026-12-06] ingest: X 推文 8 条（出海 8 课 / 审计文本实践 / 长文打分 / 许愿编程 / AI Coding 模式 / 视频 Skill）

- `sources/guojifanbill-web-outsea-8-lessons-business-thinking.md` —— 做十几个站仍不赚钱的 8 点复盘：从做网站切换到做生意、找词本质是找需求。
- `sources/indie-maker-fox-audit-agent-text-empirical.md` —— 审计 agent-facing 文本实践：代码即真相，只留 ADR；1 图。
- `sources/poteto-audit-unstructured-text-prompt.md` —— 土豆姐审计提示词原文（两条 thread 合并）。
- `sources/chainepic-x-longform-scoring-system-52.md` —— X 长文多维度打分系统，5 秒评分，自己文章只 52 分；5 图。
- `sources/awefar-ambition-wish-programming-5-prompts.md` —— 许愿式编程 5 条实测；2 图。
- `sources/9hills-ai-coding-patterns-and-antipatterns.md` —— AI Coding 六条模式/反模式（线性>嵌套、内聚>拆分、代码>注释等）。
- `sources/wquguru-cine-director-skill-viral-video.md` —— cine-director 视频 Agent Skill：表演因果 + 参考图试金石，25 套提示词；8 图。
- `sources/poteto-12-words-original-with-reframe.md` —— 12 词原推 + /reframe 学习提示（AlchainHust 转推同内容并入）。
- 处理：8 条 t.co 还原；15 张配图本地化；日期 snowflake；检查全过、wikilink 0 悬空。

## [2026-12-06] ingest: X 推文 2 条（ripgrep 内部优化 / 社会 25 真相）

- `sources/soragoto-ripgrep-internals-literal-optimization.md` —— rg 字面量优化：字节频率表挑罕见字节 + SIMD 预筛选（性能劣化时自动关闭）+ 字面量先行再跑正则；2 条短链还原（BurntSushi 资料）。
- `sources/huaping-25-social-truths.md` —— 25 条社会与人性观察清单。
- 处理：日期按 snowflake 反算；无配图；检查全过、wikilink 0 悬空。

## [2026-12-06] ingest: X 短文（从追新词到先找需求）

- `sources/wuc436-new-word-vs-demand-niche-shift.md` —— Wu 一万刀后反思：基建与出单无直接关系；新词周期短浮躁、老词见效慢，要在两者间找稳定 Niche；思路从「新词=需求」转向「先找需求，词数据只是切入参考」。
- 处理：日期按 snowflake 反算（2026-12-05）；无短链无配图；related 指向 Wuc 机缘篇、出海 8 课、龙门客栈 88 问答；检查全过、wikilink 0 悬空。

## [2026-12-06] ingest: X 推文 3 条（Agent 24h 监控 / Skill 精简 / UIUX 词汇表）

- `sources/chunxiangai-agent-loop-24h-log-monitoring.md` —— Agent loop 24h 监控日志+崩溃报告，日志改造成 AI 友好格式，夜间值班边界不靠破坏性功能修复。
- `sources/vikingmute-skills-shrink-as-models-grow.md` —— 模型越强 skill 越要精简，定时清理、学思路而非堆上下文。
- `sources/jace-spidoodle-uiux-vocabulary-list.md` —— 受土豆姐启发整理的 UI/UX 专业词汇表，10 大类近 70 词。
- 处理：日期按 snowflake 反算；无短链无配图；检查全过、wikilink 0 悬空。

## [2026-12-06] ingest: X 推文 8 条（Gemini 战队 / Cindy 工作流 / UPRC / 剪辑 / Ego-Lite / Orca 教程 / 保命准则）

- `sources/shadouyoua-gemini-neon-8-step-agent-army.md` —— Movez 8 步搭 Gemini 4 Neon Orchestrator 战队；17 图。
- `sources/zachary-cindy-prompt-shrink-workflow-update.md` —— Cindy 缩减 Prompt，新版取消 Goal 模式。
- `sources/zachary-cindy-t3code-full-auto-coding-workflow-prompt.md` —— Cindy/T3 Code 三角色全自动编程完整 Prompt；1 图。
- `sources/chainepic-uprc-personal-ip-guide.md` —— Roland UPRC 个人 IP 理论 + 30 秒自检表；2 图。
- `sources/linlin-12-opening-12-middle-editing-techniques.md` —— 短视频开头 12 剪法 + 中段 12 剪法。
- `sources/gengda-egolite-cua-agent-desktop-framework.md` —— Ego-Lite Space + CUA 桌面底层框架 + 3D/视频 Skill；7 短链、2 图。
- `sources/pluvio-orca-zero-to-one-tutorial.md` —— 万字 Orca 从 0 到 1；31 图。
- `sources/imwsl90-life-safety-rules.md` —— 卫斯理保命准则 + 幸福者退让原则。
- 处理：短链还原（14 条）；51 张配图本地化；日期 snowflake；检查全过、wikilink 0 悬空。

## [2026-12-06] ingest: X 推文 2 条（19 篇平台教程索引 / 36 件好物）

- `sources/dawang-19-platform-tutorials-index.md` —— 抖音/小红书/抖店/闲鱼 19 篇保姆级教程索引 + 使用建议；1 图。
- `sources/hitw93-36-good-things-2026.md` —— Tw93 2026 年买到的 36 件好物（电子设备/生活/吃喝/穿鞋/书籍）；2 图。
- 处理：2 条 t.co 还原（登录墙 X Article）；日期 snowflake；3 张配图本地化；检查全过、wikilink 0 悬空。

## [2026-12-06] ingest: X 长文（243 个工程师买到的好东西 2025）

- `sources/hitw93-243-engineers-good-things-2025.md` —— Tw93 收集 243 位工程师回复、整理 130 条好物推荐；与 2026 年 36 件好物篇互为对照；2 张配图。
- 处理：短链还原（指向可视化比赛推文）；日期按 snowflake 反算（2026-01-24）；检查全过、wikilink 0 悬空。

## [2026-12-06] ingest: X 推文 11 条（对齐规则 / 三层架构 / 抖音 CLI / SEO 自动化 / Story Studio 等）

- `sources/vikingmute-in-your-own-words-alignment.md` —— 土豆姐 In Your Own Words：让 Agent 用自己的话复述需求做对齐。
- `sources/daveylan2-pstack-guide-cn.md` —— pstack 中文指引 + 新词中文解释；2 短链。
- `sources/whitemon-harness-loop-graph-three-layer-architecture.md` —— Harness/Loop/Graph 三层架构（环境/证据/流转）与故障归属排查；8 图。
- `sources/chunxiangai-neon-server-cost-quarter.md` —— neon 把服务器成本砍到 1/4。
- `sources/rainandust-prompt-writing-examples.md` —— 6 条许愿式提示词示例。
- `sources/yanglei-douyin-open-cli-12-plays-tutorial.md` —— 抖音官方 CLI 实测教程 + 12 玩法；5 图。
- `sources/dongge-6-rules-work-smart.md` —— 越努力越穷的 6 条反思。
- `sources/pandatalk8-critical-thinking-guide.md` —— 批判性思维培养指南；1 图。
- `sources/kkkeric-5-ai-employees-seo-automation.md` —— 5 个 AI 员工 + 真实数据接管上千页 SEO，5 张 CSV；11 图。
- `sources/tanghulu-story-studio-video-skill-open-source.md` —— Story Studio 全自动视频号带货开源 Skill；20 图。
- `sources/interestxy-drop-guilt-fight-for-self.md` —— 丢掉愧疚感、培养斗争精神。
- 处理：6 短链还原；44 张配图本地化；日期 snowflake；HTML 裸标签已修；检查全过、wikilink 0 悬空。

## [2026-12-06] ingest: X 短文（pstack /no-prose 的安全用法）

- `sources/stefan-pstack-no-prose-safe-worktree.md` —— Stephan：别在大型项目裸跑审计 prompt，用 pstack 新 /no-prose skill 在独立 worktree 跑、确认后提 PR；软链接 skill 的反例；短链还原到 no-prose SKILL.md。
- 处理：日期按 snowflake 反算（2026-12-06）；无配图；related 指向审计文本三篇与 pstack 概念页；检查全过、wikilink 0 悬空。

## [2026-12-06] ingest: X 短文（出海教学通关小游戏想法）

- `sources/qianshuixia-outsea-learning-game-idea.md` —— 千水：朋友问出海找词/找需求/上站/SEO，想做通关小游戏帮ta，但纠结游戏与学习相悖、远程手把手精力不够。
- 处理：日期按 snowflake 反算（2026-12-06）；无短链无配图；related 指向龙门客栈 88 问答、做起来比想明白重要；检查全过、wikilink 0 悬空。

## [2026-12-06] ingest: X 推文 2 条（Orca bots 编排实践 / SkillBuddy 管理器）

- `sources/oil-oil-orca-bots-neon-orchestration-practice.md` —— 油油：多 Agent bots 按业务分开 + bot 自判开 worker，gemini 4 neon 做编排；没场景别硬换工具；1 短链。
- `sources/chenfacai-skillbuddy-skill-manager.md` —— SkillBuddy 跨 Agent 管理 Skills/MCP/规则文件，可比对副本差异、排查 AGENTS.md/CLAUDE.md 规则冲突；1 图。
- 处理：2 短链还原；日期 snowflake；检查全过、wikilink 0 悬空。

## [2026-12-07] ingest: X 推文 43 条（大批量：Agent 工程 / SEO 战队 / 许愿式编程 / UI 风格 / 出海赚钱 / 健康 等）

- **Agent 工程**：Matt 30 天刷新工作流、Swarm Lead Orchestrator 提示词、Orca 审查看板插件、九框架控制权设计、事件驱动架构、Orca bot 团队视频、BizPeel 案例。
- **SEO**：Gemini 4 Neon SEO 战队课、5 AI 员工接管上千页 SEO、自动化外链 2.0。
- **许愿式编程**：plidezus 实测、shing19/tanglele 学习任务、xuanwo 原理解释、gm365 100x 秒开撞 CF 限速、kevinzhow Neon 专属。
- **UI/设计**：101 渲染术语、10 种网页风格、dinggao 126 件动效库、网页设计规则检查工具、汉服图鉴。
- **健康**：静力训练 30 天方案、每周 2 次力量训练、饮食杠铃策略、年轻人睡眠债。
- **出海/赚钱**：拼豆图纸商单、闲鱼月入 5 万拆解、跨境 UGC 教程、危机抄底千万资产、第一个 100 万的意义、孙宇晨 40 条忠告、赚钱 17 真相、OPC 出路、独立站方向求助。
- **思维/成长**：批判性思维、看透规则、攒 100 万意义、职业建议、AI 时代创造者、穷人富人大方小气。
- **视频**：爆款视频逆向拆解全链路、AI 带货视频教程。
- 处理：约 40 条短链还原（含登录墙 X Article）；大量配图本地化；日期 snowflake；replace_lines 修复重建时的短链回潮；检查全过、wikilink 0 悬空。

## [2026-12-07] ingest: X 实操（招行万事达订阅海外 AI 会员）

- `sources/xiping-cmb-mastercard-ai-subscription-guide.md` —— 希平 7 步：开通跨境支付通、别直付 AI 会员（触发风控）、走谷歌/苹果/PayPal 中转、谷歌地址与卡地址一致、iOS 内购/礼品卡方案；附万事达 IC 借记卡开户流程；6 短链还原；1 图。
- 处理：日期按 snowflake 反算（2026-12-05）；检查全过、wikilink 0 悬空。

## [2026-12-07] ingest: 4 篇（Cindy 全自动工作流 v3 / pstack 24 原则与 correct / pstack Pt.1 验证指南 / sorrycc pstack 深度分析）

- 抓取与归档：X 推文走 `scripts/x-pipeline.py`（fetch → images → build → normalize → check），网页研究报告按原文 Markdown 归档
- 查重：3 条 X 推文 + 1 篇博客均未在库中出现，全部新增
- 配图本地化并转 WebP：`images/zachary-cindy-full-auto-workflow-v3/`（1）、`images/qihui-pstack-24-principles-correct/`（1）、`images/poteto-complete-guide-pstack-pt1-verification/`（6）；sorrycc 报告含 8 张 mermaid 图、无外部图片
- 提炼知识页：`summaries/chencheng-sorrycc-pstack-deep-analysis.md`（8 张 mermaid 图 + 三层顺序 / 验证技能 / Claude Code 四陷阱 / 四级修复阶梯 / ub-mode）
- 双向链接：Zachary / 奇惠 / Lauren Pt.1 三篇 source 均加了指向 sorrycc 深度分析的 wikilink
- 归档列表：
  1. `sources/zachary-cindy-full-auto-workflow-v3.md`（Zachary 12-6 更新：Lead 只调度不写码、5 个 Worktree 并行、AGENTS.md 门禁 verify + 12 条规则 + 自进化、必须关 Goal 模式；附完整主控 Prompt）
  2. `sources/qihui-pstack-24-principles-correct.md`（奇惠：24 条原则分五组、引用原则必须说明改变了哪个决策、5 条体感最强原则、/correct 四级修复阶梯）
  3. `sources/poteto-complete-guide-pstack-pt1-verification.md`（Lauren 亲述 Pt.1：验证技能是关键基础设施、Build the Lever 小 CLI、feature map、技术栈影响代理生产力；英文原文 6 图）
  4. `sources/chencheng-sorrycc-pstack-deep-analysis.md`（陈成 10-22 分析，10-28 补 ub-mode：基于提交 e44668c / 19 条推文 / 两篇长文 / 38 分钟演讲；+ 精读摘要）
- 内容摘要：四篇正好构成 pstack 的完整证据链——① **一手作者原文**：Lauren 的 Pt.1 讲验证技能怎么做（CLI + feature map，100–1000x 产能主张）；② **一手原则体系**：奇惠拆解 24 条纠偏词表与 /correct 四级阶梯（架构 > lint/CI > 行为测试 > 文档）；③ **独立深度分析**：陈成把 pstack 收敛为「验证→流程→规模」三层顺序，并点出 Claude Code 落地的四个陷阱（多模型评审退化、cloud agent 变 worktree、技能靠读文件、外循环缺失），用唯一第三方样本（简单任务贵 1.4 倍）给产能数字降温，还对照了 Uncle Bob 的 ub-mode 精简版；④ **工程化落地**：Zachary 的 Cindy v3 把这套思路做成可复用的多 Worktree 并行工作流（Lead 只调度、门禁 verify、错误自进化）。索引与日志已更新；sources 计数按磁盘实际写 1278；5 篇 hooks 全过、wikilink 0 悬空。

## [2026-12-07] ingest: 公众号（压榨 Cloudflare 免费版能力，网站加速 10 倍）

- `sources/cf-free-accel-10x.md` —— Ben/AI工具进化论：几十个站 Cloudflare 缓存与免费开关全开，首页 476ms→76ms；缓存两怕（登录页缓存给别人、自动跳语言）；开满免费开关+防扫描 WAF；新站 30 分钟定时自动配置；一个 AI 干活另一个 AI 验收；附可复制提示词。
- 处理：Playwright 内核已装、公众号正文抓取成功；4 张微信 CDN 图（.png 后缀实为 JPEG）转真 .jpg 后本地化；日期 2026-12-07；检查全过、wikilink 0 悬空。

## [2026-12-07] create: 一图看懂 Super-agent 执行原理（独立图解文档）

- 产出：`concepts/superagent-execution-flow.md`（非采集，原创整理）
- 素材来源：知识库已有 8 篇 Super-agent 架构资料 + 网上搜索的官方论文《Exploring Super-agent Design: Toward More Autonomous Agent Systems》全文英译（offloop.org）+ `dsh-superagent-prototype` 仓库 README 与 000–008 文档
- 核心产物：一张 mermaid 主流程图，串起完整执行链路——①外部事件源 → ②两级过滤（代码 Fast Path / LLM 语义 Slow Path）→ ③Router 常驻层（全局记忆·派工·无 Bash·合批）→ ④Thread 订阅判定（已订阅直投 / 未订阅新建 Worker+签 Mandate）→ ⑤Worker 隔离执行 → ⑥异步 ReAct Loop（start() 立即回、5 秒转后台）→ ⑦Inline/Spill + Chain of Recall 上下文组织 → ⑧Stored Work / Outbox / Mandate / 推测执行 → ⑨汇报 Router → ⑩按渠道回话；旁路标注 Watchdog 外部控制回路与算存分离
- 配套内容：餐馆类比大白话解读、五模块对照表、5 个易混机制、事实核查边界（研究原型非正式产品 / 论文≠原型 / Watchdog 未落地 / 异步默认未开 / 实验为合成数据）
- 校验：4 个 hooks 全过；8 条 wikilink 全部有效；mermaid 子图/括号结构平衡
- 索引：`wiki/index.md` 加 1 行
- 备注：本分支（main）VitePress 依赖不全（`cross-env` 未安装），Astro 目录无 package.json，无法跑完整构建；mermaid 为客户端渲染，图语法已用结构校验确认

## [2026-12-08] ingest: 公众号（饮食 22 条：防饿的最强王者是烤鹰嘴豆）

- `sources/yinhang-diet-22-rules.md` —— 尹航老师 22 条饮食建议：血糖（甜玉米/苹果醋/杂豆饭）、油脂（吃鱼优于鱼油、猪油被妖魔化、鱼油也有风险）、减肥看总热量（主食减半/烤鹰嘴豆防饿/奶茶热量）、糖盐添加剂（代糖不划算/汤钠超标/致癌物分级）、蔬菜温度（胡萝卜切碎放 48 小时抗氧化物暴增/别超 65 度）、因人而异（小孩别长期吃辣/轻断食与生殖/喝酒脸红脑损伤）、补剂咖啡因（隔玻璃晒太阳无 D/咖啡因上限 400mg）。
- 处理：无配图；title 中嵌套双引号改中文引号避免 YAML 解析失败；日期 2026-12-07；检查全过、wikilink 0 悬空。

## [2026-12-08] ingest: X 4 条 + 公众号 1 条（Agent 工程 / 饮食 / 小游戏站）

- `sources/chasen-liao-mira-0-to-1-tutorial.md` —— 万字 Mira 保姆级教程：多 Bot 当员工的飞书，派活/会话/事项/成员四栏，20 图；登录墙 X Article 还原。
- `sources/achow-grok-engineer-prompt-3tricks.md` —— @poteto 三招反直觉 Prompt：目标带妄想感 / 只提能想象的词（coyote time 等）/ 开源 /reframe 技能；空真陷阱。
- `sources/astronaut-orca-gemini-10000x-optimization.md` —— ORCA + Gemini 4 Neon 系统级 10000 倍架构压缩提示词：四层排查 + 三层降维硬铁律。
- `sources/uping-life-start-gap.md` —— 人与人差距是人生起点：家庭资源决定试错成本，二十岁两种世界。
- `sources/zlbigger-mini-game-site-traffic.md` —— zlbigger 小游戏站实操：60 元 CF 域名 + 免费 Worker 纯静态，上线一周有海外流量；AI 生产/人选品/网站承接/平台分发；6 步（域名/Worker/选品/SEO-GEO/统计/换域名放大）；去广告（删「小游戏站联盟」引流）；10 图压缩本地化。
- 处理：snowflake 日期 2026-12-07；5 短链还原（2 登录墙 X Article）；check 全过、wikilink 0 悬空。

## [2026-12-08] ingest: X 4 条（提示词工程 / Agent 工作台 / pstack）

- `sources/suoha-lauren-prompt-ultimate-guide.md` —— 万字：土豆姐 lauren 提示词终极指南 12 套写法，核心 8 条（狂想目标/复述/别最小改动/be empirical/攒专业词/长文档帮倒忙等），2 图。
- `sources/chunxiang-geb-3-poteto-system.md` —— GEB 3.0 吸收土豆姐全部推文做系统提示词，1 图。
- `sources/jiayuan-multica-team-agent-workbench.md` —— Multica：3~30 人团队研发 Agent 共享看板工作台。
- `sources/qiwihuix-pstack-all-multi-agent.md` —— pstack-all 更新：纯上游同步 60 skills + 多端支持 + 自动路由 Hook + 修复 Antigravity 4x 计费坑。
- 处理：snowflake 日期 2026-12-07；7 短链还原（3 登录墙 X Article）；check 全过、wikilink 0 悬空。

## [2026-12-08] ingest: X 9 条（Orca 实战 / 提示词 / 出海 AI 矩阵 / AI 翻身 / 日常自律）

- `sources/servasyy-orca-9-agent-team.md` —— 万字实战（19 图）：Orca 是 ADE 非 IDE，把 Claude/Antigravity/Codex 编成 9 人团队 24h 自动上班。
- `sources/ai-jacksaku-orca-10-tips.md` —— 通宵玩 Orca 经验 + 10+ 技巧（21 图，含视频版）。
- `sources/kkkeric-ai-era-3-truths.md` —— AI 时代普通人翻身 3 真相（10 图）：自媒体/AI/投资杠杆，别老实打工。
- `sources/qianshuixia-20-ai-projects-matrix.md` —— 同时跑 20 项目的出海 AI 矩阵与任务拆分（3 图）：分段睡眠、Claude/Gemini 互审养号、AI 没瓶颈人才是。
- `sources/antiai-deepseek-harness-series.md` —— 《DeepSeek Harness 设计与实现》15 篇整理（单 Agent 主循环 8 + 多 Agent 编排 5 + 沙箱 1）。
- `sources/yangyi-yin-yang-workplace-growth.md` —— 职场小人是阴阳两面、帮你打怪升级。
- `sources/owen-10-daily-habits.md` —— 每天 10 件事自律清单。
- `sources/zhangmingran-job-hunt-resource.md` —— 远程工作资源 awesome-remote-job。
- `sources/wuc-idle-gpt-web-testing.md` —— 闲置 GPT 接 openbot 做网站交互测试（2 图）。
- 处理：snowflake 日期（2026-12-07~08）；7 短链还原（3 登录墙 X Article）；check 全过、wikilink 0 悬空。

## [2026-12-08] ingest: X 2 条（Orca 源码拆解 / AI GTM 增长工程师）

- `sources/cellinlab-orca-cross-device-source-teardown.md` —— 万字源码拆解（18021 字 / 10 图）：Orca 无云端大脑、本地主权 + 端到端加密盲中继 + 单向长轮询，五角色（账本/指纹门禁/跨机邮局/影子项目/Bot Group），Cloudflare Durable Objects 的 HostRelay/SpliceRelay 分离；`<变量>` 占位符已用反引号包裹避裸标签坑。
- `sources/yangyi-ai-gtm-growth-engineer.md` —— AI GTM 增长工程师吃香：一人多客户、经验复用、实习生给 Agent 纠错，财富向能获取注意力的人聚集。
- 处理：snowflake 日期 2026-12-07；无短链；check 全过、wikilink 0 悬空。

## [2026-12-09] ingest: X 5 条（Orca 实战 / 土豆姐 7 层清单 / 职业倦怠）

- `sources/shadouyoua-orca-6step-agent-team-guide.md` —— 万字实战（352 行 7 图）：Orca 6 步搭建跨模型 Agent 战队，前 10 分钟 5 项必改配置、Worktree 赛马、Diff 批注、Design Mode，即抄模板。
- `sources/poteto-software-factory-dead-7-layers.md` —— 土豆姐本人英文长文：「software factory」该死，把 Agent 判断推入确定性；7 层清单（代码形状/静态分析/测试/形式化方法/运行时/反馈环/agent 判断）；附 AIE talk。
- `sources/stanley-30min-daily-learning-cure-boredom.md` —— 每天 30 分钟学没用的新东西治好职业倦怠，停止输入思维就固化。
- `sources/servasyy-orca-dynamic-dashboard-central-server.md` —— Orca 动态看板 + 中央服务器+3 台 Mac 配对方案（1 图）。
- `sources/wquguru-orca-linux-t3-windows-mira-mac.md` —— Orca=Linux / T3=Windows / Mira=macOS 精妙类比（3 图）。
- 处理：snowflake 日期（2026-12-07~08）；7 短链还原（多为自身引用，1 个 YouTube AIE talk）；check 全过、wikilink 0 悬空。

## [2026-12-09] ingest: X 2 条（100 倍 Prompt 原理 / 图表设计 Skill）

- `sources/khazix-100x-prompt-principle.md` —— 卡兹克 6775 字 / 19 图：100 倍 Prompt 为什么有效——目标量级改变思考层级（10% 沿老路、100 倍逼你跳出框架），排行榜缓存例子（10000 次→1 次），AI 降低探索成本（6 Agent 并行/3 模型独立出方案）；末尾「三连」引流话术已删。
- `sources/yangyi-diagram-design-skill-54-types.md` —— 给 Claude Code 用的图表设计 Skill，54 种图表类型做汇报/复盘图。
- 处理：snowflake 日期（2026-12-07~08）；1 短链还原；去广告（remove_lines 持久化防重建回潮）；check 全过、wikilink 0 悬空。

## [2026-12-09] ingest: X 1 条（MyGo+pstack+Neon+100x 组合）

- `sources/mozi-mygo-pstack-neon-100x-stack.md` —— 短观点：MyGo + pstack + Neon + 100x 系列提示词让开发如黄油般丝滑。
- 处理：snowflake 日期 2026-12-07；无短链无图；check 全过、wikilink 0 悬空。

## [2026-12-09] ingest: X 1 条（Mira vs Orca vs T3 Code ADE 对比）

- `sources/wquguru-mira-vs-orca-t3-ade.md` —— wquguru 5335 字 / 11 图 / 2 视频：Mira 作为第三代协作工作台对比 Orca/T3 Code；三代演进（IDE→ADE→协作工作台）；底层凭证路径与封号风险对比；16.18 秒派出 24 个 Codex 会话并发压测；“待你过目”审批收件箱；AFV（~/.mirasim/ 普通文件落盘）与 T3/Orca 存储对比；Bot/多设备空间/移动端玩法。
- 处理：snowflake 日期 2026-12-08；2 短链还原（1 登录墙 X Article、1 自引）；check 全过、wikilink 0 悬空。

## [2026-12-09] ingest: X 5 条（pstack 口碑/笔记/手册发布）+ 归档 pstack 手册专栏

- `sources/tao100086-matt-pocock-top3-skill-makers.md` —— Tao Wang 转述 Matt Pocock Top 3 Skill Maker（Lauren Tan pstack / Dex Horthy HumanLayer / Emil Kowalski 设计动效 Skills），附 atlasnote 合集链接（1 图）。
- `sources/chenchengpro-pstack-notes-8-points.md` —— 陈成读 pstack 8 点笔记：验证 skill+feature map 先行、CLI/JSON/`--dry-run`、/teach-/how-/why-/recall 补上下文、原型替代部分对抗评审、skill 映射表、Grok Bot 外循环、纠偏四级（架构>lint>skill>人工 review）。
- `sources/libo04693780135-pstack-7-skill-integration.md` —— Tink 把 pstack 实跑门禁揉进自有 7 个开发 Skill：修 completion_gate.py 跨宿主 KeyError、六端版本漂移清理、爆炸半径实跑/对抗验真/两败前提证伪/架构签名对比/性能七级（4 图）。
- `sources/qiwihuix-pstack-manual-release.md` —— qiwihui 发布 pstack 工程实践手册（中英文）https://pstack.qiwihui.com/。
- `sources/bao3-pstack-three-skills-reframe-unslop-interrogate.md` —— Skyfire 推荐 pstack 3 个高价值 skill：/reframe、/unslop、/interrogate（1 图）。
- 专栏归档：`docs/md/columns/agentic-engineer/pstack/` 全量抓取 pstack 手册 28 页（23 章 + 5 篇深度文章）并新增专栏 index；已加入 `columns/agentic-engineer/index.md`。
- 处理：snowflake 日期；10 条短链还原；无引流话术需删除；x-pipeline check 全过、wikilink 0 悬空。

## [2026-12-09] ingest: 1 篇网页 + 1 条 X（DeepSeek SuperAgent / DSH Super-agent Design）

- `sources/aliyun-deepseek-superagent-flock-practice.md` —— 阿里云 AI Agent Handbook（Personal Agent 专题）《关于 DeepSeek 的 SuperAgent，以及我们的实践》：对照 DSH 双层架构/事件驱动/Inline-Spill-Chain of Recall/全双工/计算-状态-环境分离，给出阿里 Flock 协同空间实践（Channel 网、Sessionless、Quest 责任状、动态 DAG、MDC 记忆）；35 张图本地化（大图 31 压缩为 jpg）。
- `sources/deepseekharness-super-agent-design-autonomous-system.md` —— DeepSeek Harness X 长文（46463 字 / 14 图）：Exploring Super-agent Design，Router+Worker、Fast/Slow Path、订阅直通、Chain of Recall、全双工异步工具、Watchdog、原型开源与合成负载实验。
- 处理：网页抓取+图片本地化；X 走 x-pipeline（snowflake 日期 2026-11-01）；补下漏载 1 张架构图；frontmatter/HTML/图片引用/Vue 插值检查通过，wikilink 无悬空。

## [2026-12-09] ingest: 3 条 X + 1 篇微信公众号；补充 AI 编程资源

- `sources/yaojingang-boss-ai-agent-recruiting-system.md` —— 姚金刚开源 Agent 招聘系统（boss-ai/jobai）：候选人用自己的 AI/Agent 完成初面，记录回传自动分析；支持多岗位/数据分析/CLI/飞书机器人（3 图）。
- `sources/jay30494-first-savings-50k-100k.md` —— jay：第一笔 5 万/10 万存款要守住本金、等待机会。
- `sources/stanleysobest-let-go-of-grievance.md` —— Stanley：真正变强是不再反复咀嚼委屈。
- `sources/antigravity-learn-command-avoid-repeat-mistakes.md` —— dev4linux（公众号）：Antigravity `/learn` 把纠错沉淀为规则/技能，配合 `/grill-me`、`/plan`；图片本地化并压缩。
- 资源补充：`guide/ai/ai-programming-resources.md` 新增 `llm-wiki-skill`（Karpathy LLM Wiki 方法论，2.6k stars）。
- 去重：跳过 `lilililiMozi/status/2130003666291859598`（与已入库 `mozi-mygo-pstack-neon-100x-stack` 内容重复）。
- 处理：X 走 x-pipeline（snowflake 日期 2026-12-07~08，2 短链还原）；微信两步抓取+图片本地化；检查通过。

## [2026-12-09] ingest: X 1 条（pstack 5 个常用 Skill）

- `sources/daveylan2-pstack-5-most-used-skills.md` —— Davey Lan：pstack 新手优先试 5 个 skill（/poteto-help、/how、/why、/blast-radius、/unslop），附中文教程链接。
- 处理：snowflake 日期 2026-12-08；1 短链还原；check 通过。

## [2026-12-09] ingest: X 2 条（Poteto 软件工厂/Agent 治理）+ 资源补充

- `sources/qiwihuix-poteto-software-factory-seven-techniques.md` —— qiwihui 转述 Poteto：software factory 语义稀释，应聚焦 7 类可落地技术（代码库形状/静态分析/测试/形式化方法/运行时/反馈环/Agent 判断）；附 AIE talk 链接。
- `sources/0xlangeai-poteto-vs-zohareiny-agent-governance.md` —— 蓝哥AI 梳理 Poteto vs ZoharEiny：信任金字塔 vs 组织级共享治理（1 图）。
- 资源补充：`guide/ai/ai-programming-resources.md` 新增 pstack-guide 中文教程（https://openfabrica.github.io/pstack-guide/）。
- 处理：snowflake 日期 2026-12-07~08；短链还原；check 通过。

## [2026-12-09] ingest: X 1 条（Orca/T3 Code/Mira 横评）

- `sources/noahduck283-orca-t3code-mira-objective-comparison.md` —— Noahduck 客观横评 Orca/T3 Code/Mira：定位/优劣/适合人群、数据收集与收费、多 Agent 配合、9 场景首选备选（4 图）。
- 处理：snowflake 日期 2026-12-07；3 短链还原；check 通过。

## [2026-12-09] ingest: X 5 条（Orca 横评/目录站/AI 5 招/混响营销）

- `sources/noahduck283-orca-t3code-mira-objective-comparison.md` —— Noahduck：Orca/T3 Code/Mira 客观横评（4 图，3 短链还原）。
- `sources/intentplex-golf-directory-ai-one-night.md` —— IntentPlex：AI 一晚上搭好高尔夫目录站，人只花不到 1 小时（1 图）。
- `sources/interestxy-simple-ordered-life.md` —— interestxy：追求简单而有秩序的生活。
- `sources/0xmaxs-poteto-latent-space-5-tips.md` —— 九江月总结 Poteto Latent Space 对谈：AI 使用 5 招。
- `sources/yangyi-reverb-marketing-ai-era.md` —— Yangyi：混响营销（Reverb Marketing）概念（2 图）。
- 处理：snowflake 日期 2026-12-07~08；短链还原；check 通过。

## [2026-12-09] ingest: X 6 条（产业带/T3 Bot/Orca 插件/Orca 17 岗位/Bots 交接/多 Agent 分工）

- `sources/zitanna1227-china-120-source-industry-belts.md` —— Vivi：中国 120 个源头产业带清单（电商/跨境/外贸拿货参考）。
- `sources/leviwoyun-grok-bot-orca-plugin.md` —— Levi 卧云：Grok Bot 一键接入 Orca 开源插件（grok-bot-orca-plugin）。
- `sources/eqbymci-t3-bot-template-orca-soul-memory.md` —— Sanjin：T3 Code 开源 Bot 模板（SOUL.md + Markdown 记忆 + 夜间整理，1 图）。
- `sources/yaohongan2025-orca-17-ai-posts-3-prompts.md` —— VibeCoi：给 Orca 排 17 个 AI 岗位，Codex 额度用完自动换人（附 3 段提示词，9 图）。
- `sources/jinchenma-ai-orca-bots-ade-handoff.md` —— Jinchen Ma：Orca Bots 管多 Agent 交接，ADE 实用形态（1 图）。
- `sources/gengdaj-multi-agent-collab-workflow.md` —— 逸尘：多 Agent 协作分工流程（Gemini/Claude/GPT 角色搭配）。
- 处理：snowflake 日期 2026-12-07~08；短链还原；check 通过。

## [2026-12-09] ingest: X 3 条（LangBot/副业复盘/语录）+ 资源补充

- `sources/xqliu-langbot-multi-platform-bot.md` —— Larry & Jacky：LangBot 多平台 IM 机器人统一接入（1 图，含 GitHub 链接）。
- `sources/lievancool-side-income-7w-all-in-ai.md` —— Eric：副业月入 7 万+，博士退学 All in AI 复盘（4 图）。
- `sources/ksziqgg-sun-yuchen-quotes.md` —— Ksziqgg：孙宇晨经典语录 10 条。
- 资源补充：`guide/ai/ai-programming-resources.md` 新增 LangBot。
- 处理：snowflake 日期 2026-12-08；短链还原；check 通过。

## [2026-12-09] ingest: X 1 条（Poteto 人物志）

- `sources/boss-leo-liu-poteto-ai-profile.md` —— Leo Liu：AI 人物志——土豆姐 Lauren Tan（@poteto）长文汇总（7 图）。
- 处理：snowflake 日期 2026-12-08；无短链；check 通过。

## [2026-12-09] ingest: X 6 条（Orca 精简/Cloudflare 排坑/Agent Loop/日常）

- `sources/ytsfred-builds-orca-keep-2-bots.md` —— Vermont：给 AI 配 5 个员工，4 个闲；换 Orca 只留 2 个（4 图）。
- `sources/yaohongan2025-orca-10-posts-site-automation.md` —— VibeCoi：Orca 调度 10 个岗位做网站自动化（3 图）。
- `sources/qianshuixia2026-cloudflare-d1-agent-guardrails.md` —— 潜水虾：Cloudflare D1 连崩排坑实录 + 10 条 Agent 防崩铁律（6 图）。
- `sources/stanleysobest-daily-hard-learning.md` —— Stanley：每天做“笨拙新手”保持大脑敏锐。
- `sources/edison-aware-google-agent-loop-engineering.md` —— Edison 译：Google 工程师构建生产级 AI Agent Loop（5 图）。
- `sources/yajun350332-breakfast-sleep-first-supplement.md` —— yajun：睡眠是第一大补（1 图，去自链短链）。
- 处理：snowflake 日期 2026-12-08；短链还原/清理；check 通过。

## [2026-12-09] ingest: X 1 条（无效社交）

- `sources/stanleysobest-drop-useless-social.md` —— Stanley：无效社交趁早戒掉，清理圈子。
- 处理：snowflake 日期 2026-12-08；无图无短链；check 通过。

## [2026-12-09] ingest: X 1 条（孙宇晨 23 条建议）

- `sources/ksziqgg-sun-yuchen-23-life-advice.md` —— Ksziqgg：孙宇晨对人生的 23 条建议。
- 处理：snowflake 日期 2026-12-08；无图无短链；check 通过。

## [2026-12-09] ingest: X 1 条（fastsh）

- `sources/dldx028-fastsh-windows-agent-speedup.md` —— Voxpopuli：fastsh 单文件 Rust 工具替代 Windows PowerShell，加速 AI Agent 并省额度。
- 处理：snowflake 日期 2026-12-08；无图无短链；check 通过。

## [2026-12-09] ingest: X 1 条（35 岁感慨）

- `sources/stanleysobest-midlife-crisis-35.md` —— Stanley：35 岁后中年压力感慨。
- 处理：snowflake 日期 2026-12-08；无图无短链；check 通过。

## [2026-12-09] ingest: X 1 条（出海复盘）

- `sources/qianshuixia2026-indie-hacker-retrospective-direction.md` —— 潜水虾：失业出海后 0 反馈瞎忙，靠复盘摆正方向（3 图）。
- 处理：snowflake 日期 2026-12-09；无短链；check 通过。

## [2026-12-09] ingest: X 2 条（出海复盘/边界感）

- `sources/qianshuixia2026-indie-hacker-retrospective-direction.md` —— 潜水虾：失业出海后 0 反馈瞎忙，靠复盘摆正方向（3 图）。
- `sources/luoan-sun-kindness-without-boundaries.md` —— Luoan Sun：心软无边界会被消耗，善良要有尺度。
- 处理：snowflake 日期 2026-12-08~09；无短链；check 通过。

## [2026-12-09] ingest: X 1 条（AI 反馈闭环）

- `sources/kewangx-ai-loop-over-premature-design.md` —— Kewang：先跑通 Loop，再谈优化与模式；AI 降低重构成本。
- 处理：snowflake 日期 2026-12-08；无图无短链；check 通过。

## [2026-12-09] ingest: X 1 条（经济下行感慨）

- `sources/stanleysobest-economic-downturn-anxiety.md` —— Stanley：经济下行期普通人压力与焦虑。
- 处理：snowflake 日期 2026-12-08；无图无短链；check 通过。

## [2026-12-09] ingest: X 1 条（出海收款）

- `sources/chainepic-overseas-income-multi-channel.md` —— 山海尽头：出海广告费 USDT 结算，多种收款方式准备（1 图）。
- 处理：snowflake 日期 2026-12-08；去自链短链；check 通过。

## [2026-12-09] ingest: X 2 条（Antigravity/求职工具）

- `sources/leaf-sanren-antigravity-v2390-china-access.md` —— 山人：Antigravity v2.39.0 系统代理/账号地区门槛变化（1 图）。
- `sources/jizaeyu-zeqi-job-scoring-ai.md` —— VovJiae Yu：zeqi 岗位多维度打分工具（1 图，去引流/短链）。
- 处理：snowflake 日期 2026-12-08；短链还原/清理；check 通过。

## [2026-12-09] ingest: X 2 条（独立开发复盘/Advent 站）

- `sources/guojifanbill-xiaopai-42jing-5-lessons.md` —— VibeCoi：读小排老师 42章经访谈，给迷茫独立开发者 5 点复盘（1 图）。
- `sources/wuc436-advent-site-viral-notes.md` —— Wuc436：Advent 站点增长思考。
- 处理：snowflake 日期 2026-12-08；无短链；check 通过。

## [2026-12-09] ingest: X 1 条（Agent Orchestrator）

- `sources/dahaozi130-agent-orchestrator-multi-agent.md` —— 耗子爱分享：Agent Orchestrator 多 Agent 并行开发编排（1 图，去营销话术/短链还原）。
- 处理：snowflake 日期 2026-12-08；短链还原；check 通过。

## [2026-12-09] ingest: X 1 条（保守生存建议）

- `sources/huapingone-3-year-survival-advice.md` —— 会跑的猫：未来三年保命建议（稳工作/守现金/轻创业/慎房贷）。
- 处理：snowflake 日期 2026-12-08；无图无短链；check 通过。

## [2026-12-09] ingest: X 3 条（生存建议/土豆姐提示词拆解/UI 术语）

- `sources/huapingone-3-year-survival-advice.md` —— 会跑的猫：未来三年保命建议（稳工作/守现金/轻创业/慎房贷）。
- `sources/yupi996-poteto-prompts-simple-core.md` —— 程序员鱼皮：拆解土豆姐爆火提示词（why/性能优化/去 AI 味/简化代码，29 图）。
- `sources/vaneailab-ui-ux-terminology-130.md` —— Vane：130 个决定产品高级感的 UI/UX 专业术语。
- 处理：snowflake 日期 2026-12-08；无短链；check 通过。

## [2026-12-09] ingest: X 1 条（Agent Sandbox）

- `sources/antiaivo-agent-sandbox-process-escape.md` —— 纳米AI：从零设计 Agent Sandbox，防止子进程逃逸（1 图）。
- 处理：snowflake 日期 2026-12-08；无短链；check 通过。

## [2026-12-09] ingest: X 13 条（Sandbox 挂载/Anthropic FDE 手册/网页动效/Meta Ads/Agent 集群等）

- `sources/interestxy-love-yourself-first.md` —— interestxy：优先爱自己（无图）。
- `sources/antiaivo-agent-sandbox-bind-mount.md` —— 纳米AI：沙箱绑定挂载与内存挂载。
- `sources/rwayne-anthropic-enterprise-agent-fde-handbook.md` —— Roland.W：Anthropic 企业 Agent 实战手册评述 + 全文翻译（4 图）。
- `sources/hyhongyu8-essence-of-making-money.md` —— 红鱼：挣钱的本质（5 图）。
- `sources/zhnghu-real-benefactors-are-strangers.md` —— zhnghu：真正的贵人都是陌生人。
- `sources/qianshuixia2026-web-animation-10-effects.md` —— 浅水虾：10 种网页动效 + 可直接发给 AI 的动效指令（10 图）。
- `sources/savvy-luvvvv-grok-build-loop-graph.md` —— Ling：Grok Build 循环 + 图工程。
- `sources/savvy-luvvvv-grok-bot-harness-folder.md` —— Ling：Grok Bot Harness 文件夹完整配置（1 图）。
- `sources/affnom-meta-ads-zero-to-one.md` —— affnom：Meta Ads 从 0 到 1（8 图）。
- `sources/zkyo-cindy-agent-im-communication.md` —— Chris：飞书成为 AI 通讯工具（2 图）。
- `sources/0xtheo520-one-year-gap-and-awakening.md` —— Theo：gap 一年读书的开智经历。
- `sources/yinsen-cherry-studio-agent-cluster.md` —— Yinsen：Cherry Studio 团队 Agent 集群（6 图）。
- `sources/shenyuannext-vibe-coding-launch-checklist-20.md` —— Shenyuan：Vibe Coding 上线前 20 项检查。
- 处理：snowflake 日期 2026-11-21~12-09；短链还原/清理（X 文章链接保留）；check 通过。

## [2026-12-09] 查重跳过：阿里云 DeepSeek SuperAgent 手册页

- 查重跳过：`https://aliyun.github.io/ai-agent-handbook/cases/personal-agent/deepseek-superagent.html` 此前已归档为 `sources/aliyun-deepseek-superagent-flock-practice.md`（2026-12-08 抓取），本次不重复收录。
- 核对：36 个标题层级一致、35 张图注一致、正文逐 30 字窗口比对仅站点页脚与一处标点差异、3 个表格数据齐全；页面最后更新 2026-11-11 早于抓取日，归档已是最新；35 张配图逐张 hash 比对一致（31 号为站内大图按规则压缩为 jpg）。

## [2026-12-09] ingest: X 8 条（收入矩阵/poteto 提示词与仓库/Orca 全集/Harness/多平台分发）

- `sources/chainepic-8-income-streams-matrix.md` —— Roland：8 条收入线分基本盘/睡后资产/影响力变现三梯队，普通人 4 步搭建顺序（5 图）。
- `sources/lievancool-poteto-prompts-what-to-copy.md` —— Eric：poteto 提示词可抄与不该盲学的部分，7 层确定性工程清单把规则压到最后（36 短链还原）。
- `sources/mr-mofun-poteto-20-repos-software-factory.md` —— mr_mofun：poteto 整理的 20 个仓库清单，7 个机器人分工软件工厂（20 短链还原）。
- `sources/boss-leo-liu-orca-20-agents-handbook.md` —— 刘老板：Orca 保姆级实战全集（上手/多 Agent 编队/提示词与插件/避坑边界，5 图）。
- `sources/daveylan2-pstack-html-doc-output.md` —— Z.He：pstack /how 生成带架构图流程图的 HTML 文档（1 图）。
- `sources/stanleysobest-harness-engineering.md` —— Stanley：Agent Harness 七部分拆解。
- `sources/ksziqgg-chenchangwen-advice.md` —— Ksziqgg：陈昌文忠告（财富来自陌生人/灾难来自熟人）。
- `sources/adrianpunk-antigravity-chatcut-9-platforms.md` —— Adrian Punk：Antigravity + ChatCut 15 分钟搭一鱼多吃工作台，一次发 9 个平台（10 图）。
- 去重：跳过 `boss_leo_liu/status/2130271276753457356`（已入库 `boss-leo-liu-poteto-ai-profile`）。
- 处理：snowflake 日期 2026-12-09；59 条短链还原（X 文章链接转 `x.com/i/article/<id>`）；check 通过。

## [2026-12-10] ingest: X 5 条（CCMAX 跑付台子/SEO 关键词猎场/Agent Sandbox Linux/海外联盟营销/疲惫自救）

- `sources/mastercui-ccmax-platform.md` —— 崔棉大师：Claude Code 账号（CCMAX）→台子→token 三层产业链，台子赚对接差价，最怕「断」（5 图；去深圳 AI 资源勾兑群推广）。
- `sources/chainepic-seo-keywords-hunt.md` —— Roland：免费放出细分赛道关键词清单，赌 ins/tiktok/youtube 爆款视频百倍回报（6 图；含圣诞营销倡议引用）。
- `sources/antiaivo-agent-sandbox-linux.md` —— antiAIvo：Agent Sandbox 的 Linux 底层知识，Mount + Namespace，bwrap 被禁时 Landlock 兜底（1 图；系列第 5 篇）。
- `sources/lievancool-affiliate-marketing-01.md` —— Eric：海外联盟营销系列第 1 篇，AI 零服务器建站 + 个人户绕代理 + 7 个烧钱坑（13 图；去空标题残留）。
- `sources/imwsl90-advice-when-exhausted.md` —— 卫斯理：疲惫混乱期的 5 个操作（多睡觉/规律/减自媒体/攒钱/记录）。
- 处理：snowflake 日期 MasterCui 2026-12-06、其余 2026-12-10；1 条短链还原（圣诞倡议引用）；check 通过。

## [2026-12-12] ingest: X 2 条（2027 普通人别做的 10 件事 / 香港 18 件隐藏玩法）

- `sources/wujizhuzhu-2027-ten-things-not-to-do.md` —— 朱无忌无忌（投资版）：2027 年普通人别做的 10 件事，不借钱负债、不全款不买房、不零首付买车、不炒 A 股港股、不抽烟酗酒应酬、不凑热闹、不铺张、不生气打架、不熬夜、不浪费时间（1 图）。
- `sources/stanleysobest-hongkong-18-hidden-experiences.md` —— Stanley：除了办港卡，香港真正值得玩透的 18 件事，跑马地赛马夜、叮叮车穿菜市场、天星小轮、龙脊徒步、大澳棚屋等。
- 处理：snowflake 日期 2026-12-12 / 2026-12-11；Thread 外壳剥离；无远程图残留；check 通过。

## [2026-12-12] ingest: X 1 条（事前验尸 Pre-mortem Prompt）

- `sources/nanyuan0412-pre-mortem-prompt.md` —— 南鸢 nuyoah：把「找缺点」换成 Gary Klein 的「事前验尸（Pre-mortem）」，先假设项目已死再倒推死因，破解 AI 的讨好滤镜，提前排掉 80% 暗雷。
- 处理：snowflake 日期 2026-12-11；Thread 外壳剥离；无图；check 通过。

## [2026-12-12] ingest: X 1 条（值得学的人文硬学科）

- `sources/ksziqgg-worth-studying-humanities-of-power.md` —— 懐玉（知行合一版）：暴论，主流知识只教你当老实人，真正该研究的是营销、心理、博弈、毛选、经济、历史、传播、伦理。
- 处理：snowflake 日期 2026-12-11；Thread 外壳剥离；短帖无图；check 通过。

## [2026-12-12] ingest: X 1 条（Claude Code 账号跑付）

- `sources/mylifcc-claude-code-account-reselling.md` —— lifcc：把 Claude Code 账号挂反代平台卖（跑付），claude ultra 极限月提 1.2 万美元，短期挤掉正经用户、长期逼厂商削减额度收紧封号。
- 处理：snowflake 日期 2026-12-11；Thread 外壳剥离；短帖无图；check 通过。

## [2026-12-12] ingest: X 1 条（用算账考察合伙人）

- `sources/chainepic-partner-calculation-test.md` —— Roland：店铺合伙人拖结算、装糊涂，分成早谈好却特意让对方算，算得接近就继续合作、出入大就说明占便宜（1 图；去文末「跨境电商合作对接」邀约）。
- 处理：snowflake 日期 2026-12-12；Thread 外壳剥离；check 通过。

## [2026-12-12] ingest: X 1 条（不要碰任何贫穷的东西）

- `sources/innerliangliang-avoid-poverty-system.md` —— 内在有光：贫穷背后是一整套麻烦系统（认知混乱、边界缺失、情绪不稳定、亲情勒索、道德绑架、爱占便宜、习惯性索取）。
- 处理：snowflake 日期 2026-12-12；Thread 外壳剥离；短帖无图；check 通过。

## [2026-12-12] ingest: X 1 条（48 套都市女角色 AI 提示词）

- `sources/l_ljq94913-urban-female-character-card-prompts.md` —— Honey：都市漫剧女角色提示词包，9 种气质 × 48 套人设、20 多类职业、36 上衣 / 28 下装 / 16 种丝袜、3 档穿搭尺度 + 32 姿态 / 24 摄影风格，附 GitHub 仓库（11 图；按用户确认完整归档）。
- 处理：snowflake 日期 2026-12-11；Thread 外壳剥离；check 通过。

## [2026-12-15] ingest: X 2 条（出海常青老词工具站 5 层打法 / 社媒裂变分发）

- `sources/stanleysobest-evergreen-old-keyword-tool-sites.md` —— Stanley：追新词是赌风口，做常青老词工具站才是做产品；竞品解剖、8 套非对称找词法、原子级外链与冷启动、5 层转化漏斗 + A/B、心态三关（7 图）。
- `sources/yaohongan2025-social-fission-distribution.md` —— 虹安：请教哥飞，社媒新号发内容石沉大海，不如让用户主动帮你发——流量大站当分发器 + 裂变站邀请解锁（拼多多砍一刀）。
- 处理：snowflake 日期 2026-12-14 / 2026-12-15；Thread 外壳剥离；check 通过。

## [2026-12-15] ingest: X 3 条（提示词优化器判测 / SEO 5 层管道速览 / 5 层获客完整手册）

- `sources/kejunz-prompt-optimizer-llm-as-judge.md` —— kejun：让 agent 教你写提示词的词汇，接成优化器，再与土豆姐 reframe/sharpen 做 LLM-as-a-Judge 判测（6 条短链还原）。
- `sources/marvintangai-seo-5-layer-pipeline.md` —— Marvin Tang：Google「一票否决」5 层管道速览——抓取 / 索引 / 排序 / 地图 / GEO（5 图）。
- `sources/marvintangai-google-chatgpt-5-layer-acquisition.md` —— Marvin Tang：前 FAANG 搜索工程师 @BowTiedBills 的 5 层获客管道完整版，附 6 条反共识结论、5 分钟自检表、30/90 天清单（7 图）。
- 处理：snowflake 日期 2026-12-14 / 2026-12-14 / 2026-12-03；引用推文外壳剥离；check 通过。

## [2026-12-15] ingest: 公众号 1 篇（13 个出海高手台上打架）

- `sources/gefei-2026-winter-13-speakers-four-species.md` —— 不在名单上的人：读完哥飞大会 9 万字复盘后的解读，出海已裂变成四个物种（极客型 AI 印钞机 / 工程化流量资产 / 跨平台搬运+转化手术 / 非 AI 蓝海 B2B 退出），并给出免费还是收费、SEO 与 GEO 同源引擎、公开方法会失效三条反共识（7 图；去「后台回复哥飞出海」导流）。
- 处理：fetch_weixin 输出含整篇拼接重复块，已去重；图片本地化（6 张实为 JPEG 已改扩展名，1 张 PNG）；日期规范化 2026-12-15；check 通过。

## [2026-12-16] ingest: X 3 条（backlink 信任信号 / 日记式记忆库 / 自检提示词）

- `sources/chainepic-backlink-trust-signal-price-test.md` —— Roland：倒计时涨价做 7 天 A/B，把审核通过与打回数量写出来表达严格，买 backlink 买的是权重（1 图；短链还原为原推图片地址）。
- `sources/ppayy23-diary-memory-weekly-summary.md` —— 蒜泥：古法记忆库，先写日记再提炼周总结，按线索串而非日期排，删掉日期还能读通才算回忆不是档案。
- `sources/ppayy23-self-audit-prompt.md` —— 蒜泥：让 AI 当首席工程师兼最挑剔用户自己找问题自己修的提示词，体感为唯一裁判、盯最差一刻、先量后改再量、优先删除。
- 处理：snowflake 日期均为 2026-12-15；Thread 外壳剥离；check 通过。

## [2026-12-16] ingest: X 1 条（UI 设计提示词中文手册推荐）+ 网页归档 1 页

- `sources/ppayy23-ui-terms-manual-recommendation.md` —— 蒜泥：让 AI 做界面要说风格名（Linear-inspired / Bento grid / 1px hairline borders），词给对了差两个档次；附手册链接（短链还原）。
- 网页归档：`https://openfabrica.github.io/pstack-guide/ui-terms/`（AI 生成界面常用修饰词手册，99 组英文词 + 20 张风格实拍）整站离线到 `docs/public/pstack-guide-ui-terms/`，入口页 `columns/pstack-guide/ui-terms-manual.md`，新建 `columns/pstack-guide/` 专栏索引；去广告：删除作者自有产品推荐位（Aster / Glimmer / tidy / mailfabrica / piesi / gridfabrica / wordfabrica）与关注 CTA，保留署名与词表正文。

## [2026-12-16] ingest: X 1 条（最强 agent 出方案 + 日常 agent 做第一版）

- `sources/chainepic-two-agent-site-review-workflow.md` —— Roland：快速上站的两步分工——先让最强 agent 从商业化/SEO/合规/用户体验综合评估并输出含目录结构、落地页、合规隐私、按优先级排的一年规划方案的 MD，再把这份 MD 交给日常 agent 做第一版修改。
- 处理：snowflake 日期 2026-12-15；Thread 外壳剥离；check 通过。

## [2026-12-16] ingest: X 2 条（GFS 接 ChatGPT/Gemini 建站 SOP / 沙箱断网防 Key 外泄）

- `sources/waterxig-gfs-mcp-setup-v1-v15-sop.md` —— 梁朝伟Jason：把 GeFeiSites（GFS）108 个建站工具接进 ChatGPT 网页版与 Gemini Developer Mode 的实拍（令牌分级、4 步接入、5 条硬门槛），并把哥飞 headbop-animation.net 从 V1 磨到 V15 的 802 行对话拆成 6 阶段 15 组提问与 3 条铁律（9 图；去「点赞收藏转发」导流）。
- `sources/antiaivo-agent-sandbox-network-egress.md` —— 纳米AI：沙箱系列第 6 篇，--unshare-net 断网 + 受控出口代理（域名白名单 + 密钥外置注入）堵住「读完 ~/.ssh/id_rsa 再 POST 出去」的后门；结论是 100% 物理封闭不存在，目标是把信任边界缩到最小（1 图；去自引上一集的引用块）。
- 处理：snowflake 日期均为 2026-12-15；Thread 外壳剥离；短链还原；check 通过。
- `sources/guojifanbill-sunday-keyword-research-second-watch.md` —— 国际范 Bill：二刷大会 03 号嘉宾 Sunday 的分享——四方向找词循环与 7 种通用思维、不看通用 KD 而是自己翻 SERP 找软柿子、「51 词根」变「51 个大站根」、看站四查与「云上站」三条线复盘对手起飞、用 AI 对话与浏览历史做客观行为复盘（1 图；去视频号导流与评论区邀约）。

## [2026-12-16] ingest: X 4 条（出海当长期事业 / pstack 6 个命令 / 大会三体会 / 老词 SEO+GEO 流量）

- `sources/sitin-overseas-long-term-compounding.md` —— sitin：把出海当长期事业而不是短期副业；AI 降低产品化门槛后，一个人也能低成本做产品再靠 SEO/社媒/投流积累复利，关键是别让积累一次次归零。
- `sources/szw666888-pstack-6-commands-japanese-dev.md` —— shane wei 译 kaito（日文原帖）：pstack 最该记的 6 个命令与 2 个维护型验证 skill，核心是把自然语言规则往代码检查/运行时验证/形式化验证上推；附日文原帖全文。
- `sources/hezhiyan7-gefei-winter-conference-takeaways.md` —— droidHZ：大会三体会——向内求、数据下钻、社媒 SEO（去视频号导流；已与本站大会归档双向互链）。
- `sources/xbaodao-old-word-seo-geo-traffic.md` —— 宝刀：Shopify 三月一单改独立站当天出款；选老词（问 ChatGPT 找成熟虚拟商品、在谷歌与 ChatGPT 反复换说法问）、长尾反向吃主词、一词一页、SEO 与 GEO 同时做（1 图；去系列预告互动话术）。
- 处理：snowflake 日期 2026-12-15 / 2026-12-16 / 2026-12-16 / 2026-11-08；Thread 外壳与引用块剥离；check 通过。

## [2026-12-16] ingest: X 3 条（SEO 黑帽 cloaking / Fiverr 采购代理 / 保险配置图文）

- `sources/aronhouyu-blackhat-seo-cloaking-job-search.md` —— Aron厚玉：借 Google 求职招聘流量的黑帽玩法——cloaking 给 bot 看正经页面、真人跳转走广告套利，六步操作与示例站点（1 图；按用户确认完整归档）。
- `sources/rachidsettas-fiverr-china-sourcing-service.md` —— MX狗哥：在 Fiverr 帮老外从闲鱼/1688 找货询价（闲鱼 15–25 美元/单、1688 源头工厂 50–100 美元/单），用集运仓不碰货；挑细分圈子 + 国内外价差截图 + 只赚服务费不垫款、假牌违禁品不碰两条纪律。
- `sources/amfe1u-insurance-leak-screenshots.md` —— 七海：原帖正文一句、全在 5 张截图，来源公众号「小蔡碎碎念」的保险配置建议（打工人/50 岁以上父母/孩子三类人的配置顺序与挑产品标准），本站原样归档并补了图注。
- 处理：snowflake 日期 2026-12-15；短链还原；check 通过。

## [2026-12-16] ingest: X 2 条（哥飞黑客松 headbopai.video 复盘 / Google Profile 打通）

- `sources/hiquan4-headbop-hackathon-recap.md` —— Quan：黑客松 200 多支队伍拿第九的复盘——洗澡时撞上 headbop 新词、16 小时发布 39 版、首屏即工具、图交 GPT 代码交 Claude、不满意就推倒重来（首页改 13 版）、为 AI 评委单独做内容，以及模板权限 bug、Claude 额度用完、新词被 AI 判成「别人的产品名」扣 6 分等坑（19 图；补了 5 张空 alt 图注）。
- `sources/chainepic-google-profile-author-authority.md` —— Roland：把文章与本人 Google Profile 关联，站点逐渐成为有作者背书的权威信息源（3 图）。
- 处理：snowflake 日期均为 2026-12-15；短链还原；check 通过。

## [2026-12-16] ingest: X 3 条（本地 Qwen Image 2.1 越狱模型 / AI 数字人房产带看交付 / 赚钱羞耻）

- `sources/wquguru-qwen-image-21-uncensored-local-model.md` —— WquGuru：下载量接近 150 万的 Qwen Image 2.1 越狱量化模型本地部署（含 HuggingFace 链接），并转发了自己另一条讲智源 OpenComplex 开源药物设计引擎 OCDDE 的推文（3 图；引用内容已还原成引用块并标注归属，图片补了 alt）。
- `sources/modengsir-ai-digital-human-real-estate-video-delivery.md` —— Modengsir AI：没去过现场、100 分钟远程交付 44 秒房产带看视频的完整工作流（39% 客户实拍 + 61% 数字人出镜、两个坑、四条省积分技巧、4 步最小闭环，9 图；已删除推广折扣段、体验链接、社群与关注私信 CTA，二维码图片一并删除，产品名按规则去品牌化）。
- `sources/gefei55-money-shame.md` —— 哥飞：习惯了职场就可能有赚钱羞耻，习惯了月薪就忘了自己也能赚钱。
- 处理：snowflake 日期均为 2026-12-15；短链还原；check 与 4 个 pre-commit 钩子通过。

## [2026-12-16] ingest: X 14 条（GEO 6 步 / 哥飞大会复盘 / Pi 架构 / Pi 源码 / Agent 上下文工程 / 土豆姐 8 捷径 / 第一性原理 / VideoHot / 睡眠创造力 / AI Slop 提示词 / 读书搞钱 / AI 游戏变现 / 港卡 8 行 2 证 / 上站第 66 天）

- `sources/qianshuixia2026-gpt-chatgpt-6-step-geo.md` —— 浅水虾：新站拿 ChatGPT 流量的 6 步实操——先查 robots 放行 OAI-SearchBot、定价页预渲染成真实价格、补答案页/对比页/工具页、把「为什么选它」写成人能读的答案、埋 utm_source=chatgpt.com 归因、最后才是付费墙（含「一张表带走」节奏表，6 图；删了书签/常聊 CTA，裸 `<div>` 加反引号）。
- `sources/nopinduoduo-gefei-2026-shenzhen-conference-review.md` —— 我真的没有拼多多：2026 深圳哥飞出海的六条复盘——千刀万刀靠「熬+高质外链」、人机分工把上站摩擦压到零、贼不空手以站找词、接进社媒搜索流、自媒体商单与独立开发互喂、高功能 ADHD 节奏（3 段引用原帖已还原成引用块并标注归属，删了关注/交流群 CTA）。
- `sources/tsaiggo-workflow-to-harness-software-engineering-evolution.md` —— tsaiggo：从连接器时代的 Workflow 到 Coding Agent 元年再到 Harness 的演化，讲清 Agent 如何从「跑通一次」变成「可重复交付」，附 Docs as Truth 与测试质量思考（12 图；引用 tison 推文已还原引用块并还原短链）。
- `sources/jasonbuildai-pi-18-agent-harness-architecture.md` —— A Agent by CAT：拆解 Pi 1.8 源码——Coding Agent 主链路（pi-ai / pi-agent-core / pi-coding-agent）+ 五个配套能力包 + Durable Harness + Evals，含 StreamFn 依赖注入与 Scheduler/Task 状态机细节（19 图；删了点赞关注收藏转发 CTA）。
- `sources/antiai-context-engineering-01.md` —— 纳米AI：Agent 上下文工程学习 01，从提示词工程到上下文工程（1 图）。
- `sources/shing19-poteto-vibe-coding-8-shortcuts.md` —— shing：蒸馏土豆姐的 8 条 Vibe Coding 捷径——语音输入、让 AI 复述反问、3 个开源 Skill 补齐审美、大胆许愿式编程、工程师行话词库、Feature Map、大白话状态图、4 套自动化测试指令，附可复制提示词与实测案例（5 图 + 16 段视频；7 处引用推文已还原成引用块并标注归属，34 行视频链接与「点个关注」CTA 删除）。
- `sources/tz2022-first-principles-chinese-translation.md` —— Tz：如何用第一性原理解决任何问题（中文翻译版，8 图；引用 BookNoteApp 原帖已还原引用块）。
- `sources/tanghulu188-videohot-video-account-explosion-workbench.md` —— 夏木GROW：视频号爆款对标拆解工作台 VideoHot 的保姆级教程——盯对标、抓刚起量的爆款、离线口播转文字并标出带货句、存 Obsidian，附 MCP 接 Claude/Codex 的用法（22 图；GitHub 仓库/下载链接按规则去品牌化为中性描述，删了「关注我一起学习」等 CTA）。
- `sources/interestxy-sleep-creativity-action.md` —— 段闲云：充足睡眠、完全放松、长时间无聊、规律运动会激发创造力与行动力。
- `sources/vikingmute-remove-ai-slop-prompts.md` —— Viking：删掉各种 Skill，只用 Cut the extra words / Remove the slop / Rebuild on a scale 三条简单提示词去掉 AI Slop（1 图；引用原帖已还原引用块）。
- `sources/pandatalk8-understand-china-money-before-reading.md` —— Mr Panda：少花时间读书、多去理解中国社会、多去搞钱，高学历不等于赚钱能力（引用 @imwsl90 原帖已还原引用块）。
- `sources/linlin454136-ai-game-10-monetization-channels.md` —— AI 产品普洱：用 AI 做完小游戏放哪儿能赚钱，国内外 10 个变现渠道盘清（5 图）。
- `sources/xiping-ai-hk-bank-card-8-banks-2-brokers.md` —— 希平：2026-12-04 当天 2 小时申请 8 家香港银行 + 2 家券商全部通过，全程花费 87.61 元，含众安/蚂蚁/中银/恒生/平安/建行港澳的线上开户步骤与开户后入金纪律（23 图；已删除复星证券与都会证券的邀请码/渠道参数，众安邀请码改为中性占位，3 段引用推文已还原引用块）。
- `sources/karnaughk-gefei-shenzhen-66-days-4-hk-cards-hackathon.md` —— 程序员卡诺：上站第 66 天，哥飞深圳大会特种兵行程——半天办 4 张港卡（含四家银行 App 的填表答案与中银卡壳翻盘）、破网改版、黑客松最后 5 分钟解散重传从 50 名外冲到第 32（12 图）。
- 处理：14 条 snowflake 日期 2026-12-12 至 2026-12-16；新增 9 个 t.co 短链全部还原；109 张空 alt 图片按所属小标题补图注；引用内容按 `> 引用推文：` 标记与行区间两种模式还原成引用块并标注归属；去广告去品牌化与 CTA 清理如上；`x-pipeline.py all` 校验与 4 个 pre-commit 钩子全部通过。

## [2026-12-16] ingest: X 2 条（珂米 出海 4 个月 10 条心得 / Roland 先选赛道再做生意）

- `sources/kkkemiweb-4-month-overseas-10-lessons.md` —— 珂米：出海 4 个月复盘——8 月 11 个游戏攻略站、9 月广告收益太低（asterra 只赚 44 刀）迷茫、10 月底订阅站日入百刀、11 月办港卡转 TK 热梗站、12 月想通，10 条踩坑心得（不要一开始做基建/别沉迷自动化/别太依赖 AI/别追热点/别囤信息/行动差拉开差距/跟朋友一起坚持/接受 1 年不赚钱/想清目标/别小看自己，1 图）。
- `sources/chainepic-choose-niche-before-business.md` —— Roland：很多人没在赛道选择上花心思就冲进去，结果僧多粥少；选玩具类电商，一些收藏癖买家上新品必买，一个店十几个这种买家就能吃一辈子。
- 处理：snowflake 日期均为 2026-12-16；无短链、无引用、无广告；check 与 4 个 pre-commit 钩子通过。

## [2026-12-16] ingest: X 1 条（MX狗哥 硬件出海 AI+众筹+ODM 四步闭环）

- `sources/rachidsettas-hardware-overseas-crowdfunding-4-steps.md` —— MX狗哥：硬件出海不等于开模囤货的烧钱重资产。用 AI 和众筹先收全款再找工厂——①亚马逊差评里捡微创新（客单价 100–300 美金的露营灯/咖啡秤/EDC 钛合金工具/桌面充电站）②深圳东莞找 ODM 做轻改模（一两万人民币打 3–5 台手板）③AI 出工业视觉 + 寄样机给本土网红实测 + 投几千块广告测早鸟④众筹上线收全款（129 美金×2000 台≈190 万人民币）再拿老外的钱压工厂价，筹款超 10 万美金后全球代理商自动找上门。无图。
- 处理：snowflake 日期 2026-12-16；无短链、无引用、无广告；check 与 4 个 pre-commit 钩子通过。

## [2026-12-16] ingest: X 13 条（Orca 多项目工作流 / Z-Image 本地写真 / pstack 单 SKILL / Build in Public / 解压网站 / Gemini 4 Neon 海外站 / pstack sharpen / Headbop 复盘 / 外链 7 技巧 / 信息差 8 法 / Orca 10 AI 管 100 事 / 微表情提示词 / AI 智力平权）

- `sources/liziyume-orca-session-base-to-bot-base.md` —— 子玉：过去 5 个月在 Orca 托管 59 个仓库、1045 个 PR。11 月底从 Session-Base 切到 Bot-Base，21 天里多端发 8 款小游戏、Webox 5 天连发 5 个生产版、闭环 242 项任务，本人介入压缩到 12.6%。讲清两者差在哪、真实产出、5 个核心岗位怎么搭，以及 Token 消耗与上下文损耗两个缺点（6 图；删「欢迎聊聊你的做法，多多交流」互动 CTA）。
- `sources/zzuurn-z-image-turbo-low-vram-photo.md` —— 字母圈之主：用阿里通义实验室 60 亿参数单流扩散模型 Z-Image-Turbo，8 步采样本地生成高清私房写真，6GB 显存就能跑。从零搭全中文 ComfyUI 工作流、挑量化版本、避雪花噪点过曝，联动看图反推、骨骼控姿与局部精修（4 图）。按作者声明保留「只用在 AI 生成的虚拟人物、二次元角色、游戏角色上；不要对真实存在的人进行换脸、脱衣」边界。
- `sources/9hills-pstack-single-skill.md` —— 九原客：受够了 60 个 SKILL 塞进 skill 目录，把 pstack 压成单 SKILL 版本，适配了几个 harness。尚未严谨测试，慎用（短链已还原到 GitHub）。
- `sources/antiai-build-in-public-learning-flow.md` —— 纳米AI：学 DeepSeek Harness、沙箱、上下文工程都用这套节奏——先定专题让 AI 列学习计划，把一期拆成五六个小知识点一块块学，每学会一小块整理成推文发出来，攒齐再汇总成长文。
- `sources/chantoziq-satisfying-website.md` —— 牛叔叔：这是谁做的网站啊，太解压了，可以点一天（短链已还原）。
- `sources/vaneailab-gemini-4-neon-frameflow-890-usd.md` —— 不叫韦恩：用 Gemini 4 Neon 搭 FrameFlow 3D 动效小工具，12 月 5 日起量十来天收 $890.83、23 个客户 21 笔真实付款，渲染成本接近 0。拿走开工前 4 条工程铁律的提示词、去 AI 味的 MCP 一行接入命令、5 路并发扩模板拆法、3 个影响转化的小细节（8 图；dinggao.design 设计 MCP 是教程核心步骤，保留）。
- `sources/cu30rry-pstack-sharpen-deep-task.md` —— kaito：给 Agent 派大任务前，pstack 的 /sharpen 会把任务从「大」改成「深」再重写提示词。与其不断加「顺便做这个」，不如把单任务做深：定到哪个输入发生什么才算修好、从几秒到几秒才算变快。
- `sources/aq37377-headbop-40-people-one-keyword.md` —— 不倒翁阿奇：哥飞黑客松 40 家抢 Headbop 词，我拿 200 美元奖金但 13 笔订单实收 0。复盘 6 章——Google SEO 只记名次漏了页面、付费转化 6 个错、新词筛选头一小时、GEO 优化 6 题。对比第 82 名的 Johnson 怎么让四只猫排队点头（12 图；11 处作者自设引用块按原文还原，删「先点个收藏」「先把这篇收藏起来」与「欢迎大家多多指点」CTA）。
- `sources/kkkemiweb-backlink-7-tips.md` —— 珂米：发外链照着同行补、指向首页让权重顺着内链流下去、相关权重高的优先、一天不超 10 条、页脚全站外链不做会被当链接农场、免费导航站提交、低竞争词免费外链够用（作者引用自己早期推文已还原引用块并标注归属）。
- `sources/lzy1082285-eight-info-gap-money-methods.md` —— 不想吃苦瓜：8 个全是信息差的来钱方法——赚两代创业者的设备差价、去 BOSS 直聘找客户、研究政府采购中标公告牵线、捡有钱人搬家的破烂、卖停产家电配件、赚不会搜关键词的人的钱、展会最后一天收样、婚礼鲜花撤场转卖。最后送一招：把机械活交给大学生兼职。
- `sources/lhfflb-orca-10-ai-manage-100-tasks.md` —— Phil：两天把 Orca 摸透，37 篇 10 万字实战笔记压成一张卡。核心四块——≤10 个 Bot 管上百项目的角色拆法（Bot/项目文件夹/副聊天/工单/工人）、工单三张 SQLite 表和邮局唤醒、前场深聊×后场 Bot 自动干活、30 秒认知同步防旁观者（10 图；删「建议直接存图收藏」「评论区直接留言」CTA，作者公开教程站保留作内容归属）。
- `sources/iamrichfree-ai-micro-expression-prompts.md` —— 优俊：AI 美女一眼假不是脸不漂亮，是表情太演。把形容词换成可执行肌肉动作，三层拆开写——眼神层（眼睑/视线/眨眼）、嘴角层（幅度减半）、呼吸层（肩膀/碎发/微红）。同一种脸测叹息/害羞/心动/娇嗔四种表情（删残留 mp4 直链）。
- `sources/gelen5-young-ambition-beyond-background.md` —— Gelen：富裕家庭孩子饭桌上听到的一句话，普通家庭要用十年青春验证。9 章长文讲认知遗产、家庭复利、把 AI 当随时请教的长辈、事前验尸法、一个人身上住一家公司、重新投资五种能力、30 天实验、AI 也可能让穷人更穷、成为家族第一代积累者（4 图）。
- 处理：snowflake 日期 2026-12-15 至 2026-12-16；13 条全部还原短链（github / grok.me / 自引文章）；AQ37377 的 11 处作者自设引用块与 kkkemiweb 的 1 处自引推文均按原文还原成引用块并标注归属；删收藏/评论/指点类 CTA，保留作者归属与工具站链接（dinggao.design、luolaoshi.club、headboplab.com）；iamrichfree 的 amplify 视频直链删除；空 alt 图片按所属小标题补图注；`x-pipeline.py all` 校验与 4 个 pre-commit 钩子全部通过。

## [2026-12-14] ingest: X 1 条（Ian Design Engineer Notes 40 天复盘：3 个站 + 480 人社群）

- `sources/ianneo-design-engineer-notes-3-sites-in-40-days.md` —— Ian（伊恩）：10 月底发出第一篇早鸟帖，40 多天后 Design Engineer Notes 聚了 480+ 人、快 500 人。①先做减法：内容上讲审美判断而不堆复制即用的提示词（模型迭代太快，提示词会失效），形式上放弃长视频改做在线交互文档站（能回看、能随手翻、规则还能丢给 AI 读），11 月初搭站只花域名钱（Spaceship 域名 + Resend 验证码 + Cloudflare 部署 + D1 数据库）。②三个站都是跟着卡点长出来的：课程站把静态截图换成可点交互演示与红笔批注，中途补英文版与暗色模式；Topinspo 推翻旧站重构，收 500+ 灵感作品、80+ 工具、88 个分类设计 Skill；写完第 5 篇《说不出哪里不对，是因为缺词》后改成「看着挤、没重点、发飘发脏、动效生硬」等一眼可见的毛病做入口，每个词配可切开关的交互对比 + 易混词标注 + 一句能发给 AI 的话，先 50 个再每天补 5 个到 100+；伊恩日刊满 100 期、攒 5000+ 条并补齐全量搜索与 MCP。Topinspo 与日刊均未锁付费墙。③复盘 360+ 条推文：进度帖浏览量只有几千，真正拉新的是拿最新模型磨出作品再摊开从 0 到定稿的过程——Gemini 4 Neon 国际航班伴侣界面 24 万+ 浏览 / 1200+ 收藏，五步做法长文 12.5 万+ 浏览 / 1700+ 收藏。模型越强，写太死的规则和长提示词越框住发挥，最后拉开差距的还是审美与判断。④社群自己转起来：日均消息 200+ → 700+，最近 4 天 3000+ 条，群内互问反过来给作者启发（7 图）。
- 处理：snowflake 日期 2026-12-14；6 条 t.co 短链全部还原（denotes.dev、topinspo.design/vocabulary、3 条 x.com/status、1 条 x.com/i/article）；4 处作者自引推文按 `引用推文：` 标注保留归属，删除重复的状态页独立 URL 行；结尾「欢迎来看看」引流 CTA 整行删除、保留作者署名与 ianneo.xyz 归属；空 alt 图片按所属小标题补图注；`x-pipeline.py all` 校验与 pre-commit 钩子通过。

## [2026-12-17] ingest: X 1 条（纳米AI 上下文工程 03 注意力稀释）

- `sources/antiai-context-engineering-03-attention-dilution.md` —— 纳米AI：算力够不等于能把所有资料都塞进上下文。Softmax 算出的权重永远大于 0，矩阵拉到 10 万列时每列只分走微不足道的一点点，合起来就是大头，真正关键的那句「小孩花生过敏」被摊得极薄——这就是注意力稀释。跟人的精力总额有限一个道理（1 图；关联上下文工程 01）。
- 处理：snowflake 日期 2026-12-17；无短链、无引用、无广告；check 与 4 个 pre-commit 钩子通过。

## [2026-12-17] ingest: X 1 条（shane wei 推荐企业级 RAG 架构）

- `sources/szw666888-enterprise-rag-architecture.md` —— shane wei：分享 Akshay Shinde 的 Enterprise RAG Platform Architecture，称是全网最细的企业级 RAG 架构，建议周末跟着啃，比花钱跟 demo 课程管用（3 张架构图；引用 @ConsciousRide 推文已还原引用块并标注归属，「建议先收藏」CTA 删除，2 个 t.co 短链还原）。
- 处理：snowflake 日期 2026-12-17；check 与 4 个 pre-commit 钩子通过。

## [2026-12-17] ingest: X 1 条（虹安 新词站导流品牌订阅站）

- `sources/yaohongan2025-new-word-traffic-to-brand-subscription-site.md` —— 虹安：@mazzaTalk 复盘学到的一招——老词站流量慢周期长，新词站流量快。新词站先拿流量，同时注册品牌域名做订阅站，在新词站首页放两个按钮（继续用/跳品牌站），品牌站一上线就有初始流量冷启动。mazzaTalk 品牌站第 14 天破 1000 刀，SEO 才带来 45 次点击。前提：新词得一直有人搜、两站讲同一件事、品牌站当天就能收钱（1 图；关联社媒裂变）。
- 处理：snowflake 日期 2026-12-17；无短链、无引用、无广告；check 与 4 个 pre-commit 钩子通过。

## [2026-12-17] ingest: X 1 条（Meepo 3 天 DR 0→27）

- `sources/meepodev-dr-0-to-27-no-bot-backlinks.md` —— Meepo：3 天把 DR 从 0 做到 27，没换链、没批量用 Bot 发，就做了几个来源、几个高性价比付费渠道，花了几十刀。分几层——先把能找到的高质量发一层（DR 就 30+），再往下逐层填补不同小池子的外链资源；做导航站的体感 DR 到 50 是个卡点，在此之前都还不难（1 图；关联发外链 7 技巧）。
- 处理：snowflake 日期 2026-12-17；无短链、无引用、无广告；check 与 4 个 pre-commit 钩子通过。

## [2026-12-17] ingest: X 2 条（Bestony 独立开发收款 7 大生态 / 段闲云 别觉得自己是好人）

- `sources/xiqingongzi-indie-dev-payment-7-ecosystems.md` —— Bestony（白宦成）：搞独立开发和 OPC 是出来赚钱的，怎么收款是重要话题，前期省事借助平台收款。推荐先做 iOS——App Store 对个人最友好（中国区小企业计划抽成降到 12%）、Google Play 新个人号要先过 12 人 × 14 天封测、微信小程序支持个人虚拟支付但有 10 万月限额、国内安卓商店个人基本没法开内购。附 7 大生态注册费/抽成/个人与企业收款坑对照表（短链还原到 onebiz.cc）。
- `sources/interestxy-dont-think-youre-a-good-person.md` —— 段闲云：永远不要觉得自己是个好人。不需要老实本分，也不必有情有义，你已经足够重视并遵守社会道德规范了。更需要做的是尽快建立利益意识、看清社会运行法则、培养斗争与博弈的能力。道德无法约束所有人，有时只有利益与变通才能畅通无阻。
- 处理：snowflake 日期 2026-12-16/17；xiqingongzi 是 2 推 thread，第 2 推的对照表链接已还原；无广告、无引用；check 与 4 个 pre-commit 钩子通过。

## [2026-12-17] ingest: X 1 条（国际范 Bill 听浩承复盘）

- `sources/guojifanbill-haosheng-monthly-10k-usd-small-keyword.md` —— 国际范 Bill：浩承是 15 年毕业的普通程序员，月入万刀的站日均只有 200–400 访客，但付费率 2%–4%、客单价 40 刀，一个月 250 个付费用户就摸到万刀。3 个经典大坑、OKR 把「月入千刀」删掉换成「保持节奏」、以及 4 条实操铁律（盯 GSC 和 Clarity、手动发够 100 条外链、卡住找拿到结果的人问、克制加功能冲动）。附直播回放。
- 处理：snowflake 日期 2026-12-17；结尾评论 CTA 已删（保留感谢句）；thread 第 2 推（直播回放预告 + YouTube 链接）与第 1 推开头引言被构建丢弃未归档；无引用、无广告；check 与 4 个 pre-commit 钩子通过。

## [2026-12-17] ingest: X 9 条（Andy Stewart UI 提示词 / 纳米AI 沙箱 8 篇 / 虹安 4 代价 / 浅水虾 出海第一站 / 余温 GEO / 灰太极 11 句 / 泊舟 选题工具 / Storyship 新词站复盘 / Alin A 信息差）

- `sources/manateelazycat-ui-prompt-6-rules.md` —— Andy Stewart（陈斌）：AI 生成界面过于复杂，6 条克制派 UI 规则（单强调色降噪、最少控件、严格对齐、轻量操作、双端布局、友好容错）。
- `sources/antiAIvo-agent-sandbox-8-posts.md` —— 纳米AI：花两周系统学沙箱，写 8 篇设计与实现（能力清单 6 边界、进程隔离、环境变量清洗、Linux 挂载命名空间、文件边界、网络隔离、OverlayFS、生命周期复盘）。
- `sources/yaohongan2025-four-prices-to-get-deep.md` —— 虹安：想抠得跟大佬一样细，得付四个代价（笨功夫深拆、掏小钱买对标、扛难看反馈、忍住不开新坑）；4 图；原文链接还原到公众号。
- `sources/qianshuixia2026-outsea-first-station-6-islands.md` —— 浅水虾：日报站上新「出海第一站」6 站实战工作台（不推付费 SEO 工具、每一步留一手证据）；mp4 删除、作者引用块还原、评论 CTA 删、`<meta>` 加反引号。
- `sources/gkxspace-geo-ai-visibility-method.md` —— 余温：GEO 起效很快的方法——看 AI 现在推荐谁、引用的是哪一页（HeyGen 案例）；两条纯自引推文（Muse Video 2 / Popostai）丢弃；Glasserai 链接还原。
- `sources/ZHUI0011-11-sentences-for-young-people.md` —— 灰太极：写给年轻人的 11 句糙话（社会本质人吃人、金钱解决 99.9% 问题等），verbatim 保留作者观点。
- `sources/bozhou_ai-viral-topic-distill.md` —— 泊舟：开源项目 viral-topic-distill 输入领域自动扒爆款和高赞评论生成选题；GitHub 链接还原。
- `sources/coodersio-new-word-station-day3-number1-postmortem.md` —— Storyship：新词站上线第 3 天排第一、前 4 天 1.5 万点击，比赛却只拿第 82（爬虫代码评分前 2 小时才加上）；3 图；headbop.me 链接还原。
- `sources/Alinsees-cross-platform-info-gap-7-ways.md` —— Alin A：搞钱赚的就是信息差，7 个跨平台路子（海外接单国内交付、搬运硬核装备清单、改造省钱食谱、复刻数字手工、拆解营销案例库、搬运模板教程、长播客图文摘要）。
- 处理：snowflake 日期 2026-12-16/17；无 mp4 残留、无 t.co 残留、无空 alt；check 与 5 个 pre-commit 钩子通过。

## [2026-12-18] ingest: X 19 条（binghe Editroom / 玉伯 Slack+Linear / Manna 7 款复刻对比 / CyanCloud77 Browser MCP / zasonkidd 付费咨询 / zcswl7961 Agent Trace / Tanghulu188 VideoHot / 龙共火火 AI 趋势 / meow poteto.fyi / dashen_wang AI 创业友好度 / daveylan2 双 AI 拆台 / 龙海 第一性原理 / mr_mofun Anthropic 20 篇 / Lonely 爆款复刻 / Jason_091 多肽跨境 / chengyongru persistent / taiyo×2 Canvas 与版本管理 / clanhj611 TapTap 上架）

- `sources/binghe-editroom-jianying-alternative.md` —— 冰河：剪映会员到期不续费，换成 Editroom（开源）；1 图；Editroom 链接还原，图片类 t.co 链接删除。
- `sources/lifesinger-slack-linear-agent-collab.md` —— 玉伯：Slack + Linear + Claude 的 AI 协作方式，verbatim。
- `sources/mannaagi-7-video-replicas-comparison.md` —— Manna：从几十个爆款视频复刻项目里选出 7 个做横向对比；7 图；第 2 推 article 链接还原。
- `sources/cyancloud77-opencode-browser-mcp-vs-ego-lite.md` —— 云辰 Cyan：Opencode 的 Browser MCP 比 Ego Lite 好用（体积 4.3–5.6 MB vs 53–64 MB、内存降幅 97%）；@苏茶 引用块还原；opencode.ai/product/browse 链接还原。
- `sources/zasonkidd-paid-consulting-value.md` —— 张振：一小时 2500 元的付费咨询（出海 SEO 专家、枕头学员两个案例），删掉加入哥飞社群、上线下课程等自有产品推广段。
- `sources/zcswl7961-agent-trace-demo.md` —— 老Z：把 Agent 终面改成「25 分钟排查线上 Trace」，区分 Demo 与生产级 Agent 的 6 道分水岭；3 图；关注 / 评论区 CTA 删除。
- `sources/tanghulu188-videohot-mac-support-release.md` —— 夏木GROW：VideoHot 开源 v1.1.0 支持 Windows、Mac 双端；社区 PR 贡献致谢；下载与开发者招募引导删除。
- `sources/huolongguodomgt-ai-trend-10-points.md` —— 龙共火火：AI 趋势 10 条（80% 国内业务持平或下滑、出海与 AI 10 倍增速、AI token 分发等）；末尾杭州招聘 / 引流段删除。
- `sources/meow2149-poteto-fyi-website-recommend.md` —— meow：推荐 poteto.fyi 中文站（土豆姐提示词整理）；poteto.fyi 链接还原。
- `sources/dashen-wang-china-ai-startup-friendly-rank.md` —— AI最严厉的父亲：2026 中国 AI 创业友好度排行榜（杭州、深圳、上海、北京、苏州、武汉、南京、成都、广州、合肥）；10 个 t.co 全部还原为政府政策 URL，保留全部城市与政策。
- `sources/daveylan2-two-ai-crosscheck-bug.md` —— Z.He：让一个 AI 修 bug、再让另一个 AI 专门拆它的修复（Aster 开源项目提及保留），verbatim。
- `sources/longhaiqwe123-first-principles-thinking.md` —— 龙海：第一性原理长文译文（模仿与推演、五问法、马斯克、最小版本等 17 节）；18 图；原文作者 BookNote（@BookNoteApp）与原文链接保留；`> 原则：` 与开头引用块还原为 `> ` 前缀。
- `sources/mr-mofun-anthropic-20-article-agent-textbook.md` —— 牧枫：Anthropic 自家工程师发布的 20 篇 AI Agent「教科书」文章清单；20 个 t.co 全部还原为 anthropic.com/research 完整链接（外链只做引用，未单独采集）；mp4 与 `[video](` 删除。
- `sources/lonely-mh-ai-viral-replication-matrix.md` —— Lonely：AI 爆款复刻 + 自媒体矩阵分发保姆级教程（安装开源工具 popost、生成复刻指令、8 个复刻要点、一鱼多吃做成多平台版本）；7 图；densancar 引用块还原、4 处 mp4 / video 行删除、popost 的 `?ref=` 推广参数去除、末尾历史文章与关注收藏转发段删除。
- `sources/jason091-shenzhen-crossborder-peptide.md` —— 独立站Jason：深圳城中村跨境运营卖减重多肽到美国，一年赚 200 多万，含美国 Peptide 竞争地图与支付收单风险；6 图，verbatim。
- `sources/chengyongru-openai-persistent-mode.md` —— chengyongru：从自回归推理模型出发推导 OpenAI persistent 模式（感知时间、估计时间成本、自主分配推理强度），并与 /goal 对比；`<eos>` `<low>` `<high>` 加反引号；6 处 mp4 / video 行删除。
- `sources/taiyo-ai-gakuse-ai-ui-design-canvas.md` —— Taiyo Kimura：AI 驱动开发中的 UI 设计做法（用 Canvas 比较 v1 与 v10、边开发边让 AI 写笔记复盘、下一步把笔记 OSS 化）；4 推按主题分节；@rute1203d 引用块还原。
- `sources/taiyo-ai-gakuse-agent-version-control-oss.md` —— Taiyo Kimura：AI 并行实现与人类串行回溯的矛盾，正在开发的 Canvas 版本管理 OSS；1 图；photo 类 t.co 链接删除。
- `sources/clanhj611-taptap-game-public-guide.md` —— clanhj：TapTap 游戏上架实操（开发者认证、Tap 小游戏引擎包与 H5 网页包两种方式、小游戏备案与 ICP、提审资料与发布），全程免费一天上线；11 图。
- 处理：snowflake 日期 2026-12-17/18（按规则表取值）；t.co 全部还原（dashen 10 个政府政策、mr_mofun 20 个 anthropic research、其余按规则表；2 个未给映射的经 curl 解析补全）；无 t.co 残留、无 mp4 / video 残留、无空 alt、无远程 twimg 残留；每篇均通过 check-frontmatter / check-html-tags / check-image-refs / check-image-size / check-vue-interpolation 5 个钩子。

## [2026-12-18] ingest: X 3 条（Victor Behance 外链引流 / 泛函 36 个 10 天 / Young 心气养回）

- `sources/victor-uwer-behance-image-outbound-links.md` —— Victor在西雅图：出海冷启动低成本引流，把站内信息图/对比图做成封面发 Behance（文件名用关键词、alt 写上、项目描述直指该图对应页而非首页、图角标加域名水印）；这类外链大多 nofollow，作用是真实点击与品牌词曝光，做一次顶很久。
- `sources/jingchngch1-year-as-36-tens.md` —— 泛函：对抗焦虑与迷茫的原则，一年本质上是 36 个 10 天，把 10 天内力所能及的最简单的事做好，下一个 10 天的目标和奖励会在第 9 天前出现。
- `sources/young852560-restore-your-qi.md` —— Young：人的心气可以重新养回来（极致独处、大量睡眠、不被灌输观点、大量阅读、极致专注、按时吃饭睡觉、不接受反驳）。
- 处理：3 篇均 0 图 0 链接，verbatim 全文保留；5 个钩子全绿。

## [2026-12-21] ingest: X 2 条（Fox pstack 技能图 / Miles Multi-Agent 2027）

- `sources/indie-maker-fox-pstack-skills-map.md` —— Fox：pstack 技能集建议收藏这张 map（erictechpro.github.io/super-board/pstack）；thread 第 2 条为作者自推产品与关注引流，已删除。1 图。
- `sources/miles-mazy-multi-agent-2027-mainstream.md` —— Miles Ma：Multi-Agent 一定是 2027 年 AI 的主流范式，趁早学起来。8 图（Multi-Agent 卡片图）。
- 处理：snowflake 日期 2026-12-21 / 2026-12-20；t.co 中 photo 类链接（ric6OcjkPW / ih76tfV6Rf）删除；图片下载后压缩至 <500KB；空 alt 按最近标题填充；5 个钩子全绿。

## [2026-12-21] ingest: X 4 条（老Z AI 转型对照 / 小八外贸邮件 Day09 / Kaze 原研药 / 看不懂的SOL 生活方式）

- `sources/zcswl7961-ai-agent-transition-hardcore-comparison.md` —— 老Z · 后端与AI工程：15-35K 调包 CRUD vs 35-60K 工程交付，老后端转 AI Agent 硬核对照表（大厂 JD 5 条暗语翻译、4 组简历改写对照、6 项自查清单）；含阿里/字节 Agent JD 引用；1 图。
- `sources/zhuyiheng36033-foreign-trade-email-bluf-90words.md` —— 小八大王：外贸开发信 Day 09，砍 5 句中式/AI 油腻词 + BLUF 90 词骨架 + 5 大场景 25 句短表达 + 老外 5 句潜台词 + 防 AI 味清洗指令；1 图。
- `sources/kazegogogo-original-vs-generic-drugs.md` —— Kaze：买药能买原研就不买仿制，18 类常见病原研药清单；9 图。
- `sources/dtdt666-best-lifestyle-inside-gfw.md` —— 看不懂的SOL：墙内最爽生活方式清单（独居+孙学+薄肌+万事用 AI+多创造少消费+标普红利+先自由后有钱）。
- 处理：snowflake 日期 2026-12-21；photo 类 t.co（kazego 0tKfzHg1wm）删除、引用链接（zcswl 书签 article、Zhu Day09 article）还原为完整 URL；空 alt 按最近标题填充；图片压缩 <500KB；5 个钩子全绿。

## [2026-12-21] ingest: X 9 条（Grok Bot 搞钱 5 路 / 哥飞大会03 苏苏 / matt pocock 技能图 / Orca 全自动增长 / /no-prose 删废话 / Shift Left 左移 / CC-Pstask 魔改 / SQLite Agent 记忆 / AI+教育开源清单）

- 抓取与归档：用户分批提交 9 条 X 链接（去重后全部唯一），通过 `scripts/x-pipeline.py` 完整跑通 `fetch → images → build → normalize → check`，共入库 9 篇至 `sources/`，配图全部本地化至 `images/<slug>/`。
- 去广告处理：ChainEpic 长文删除 5 处作者自有产品/引流引用块（newname.ai 目录站推广、两处 chuhai.sh「全网第一个」自推、放大招引流、收藏分享引流），并中和 3 处品牌自夸（newname.ai 链接、chuhai.sh 产品经理自夸、作者简介 X 严选群与打造个人 IP）；indie-maker-fox 删除第 2 条关注引流；yaohui 删除「后面会分享」引流末行。
- 短链还原：通过 curl 解析 6 个 t.co 短链为真实 URL（hatchery.build / clavia-labs / builder.a7s.ai / a7s.ai / Chasen-Liao/CC-Pstask / cursor pstack）。
- 归档列表：
  1. `sources/chainepic-2027-grok-bot-5-methods.md`（Roland @ChainEpic，235 行，5 图）：2027 Grok Bot 搞钱终极指南——接海外数字脏活与精准获客、批量外链 SEO、AFF 联盟放大、出海建站冷启动、替代 X API 高阶玩法，附海外实战案例。
  2. `sources/guojifanbill-chuhai-conference-03-susu.md`（国际范 Bill，219 行，3 图）：二刷哥飞出海大会 03——苏苏选品两条路、产品四层拆解、5 次手术把订单转化翻 4.3 倍、四个坑。
  3. `sources/indie-maker-fox-matt-pocock-skills-map.md`（Fox，1 图）：matt pocock 技能集地图（与已入库 pstack 技能图不同主题）。
  4. `sources/oran-ge-orchestration-growth-a7s.md`（Orange AI）：Orca 全自动做增长 + 刘小排免费开源 A7s Builder / A7s Analytics（许愿式编程）。
  5. `sources/bozhou-ai-no-prose-skill-pstack.md`（泊舟，1 图）：土豆姐 /no-prose 删 AGENTS.md 废话，配套 /in-your-own-words 与 /interrogate。
  6. `sources/xulijian-shift-left-agent-workflow.md`（Kxians，1 图）：Shift Left 左移四层次 + 可写入 AGENTS.md 的提示词。
  7. `sources/chasen-cc-pstask-claude-code.md`（Chasen）：魔改 pstack 为 CC-Pstask，只留 52 个纯工程 Skill、零上下文开销、CC 原生适配、/sync-upstream。
  8. `sources/meow-sqlite-agent-long-term-memory.md`（meow，3 图）：Agent 长期记忆用 SQLite 原始日志检索，DolphinBench 85.7% / 4.73 美元，比 Mem0 高 15 个百分点、成本 1/20。
  9. `sources/yaohui-ai-education-open-source-projects.md`（柿子，1 图）：AI+教育开源清单 9 个可商用项目 + 3 种变现切入。
- 全部 9 篇通过 5 个 pre-commit 钩子（frontmatter / html-tags / image-refs / image-size / vue-interpolation），date 已校正为 2026-12-21。

## [2026-12-22] ingest: behindthe.page 全站采集，新建「behind-the-page」专栏（出海补给站 5 期拆解）

- 新建专栏 `docs/md/columns/behind-the-page/`（index.md + 5 期页 + 14 张实拍图），全站共 7 页全部收录：站点首页、全部拆解列表、5 期拆解正文。
- 采集方式：站点章节全文为 JS 按需加载（`/api/reading/<issue>/<chapter>` + Turnstile），用 playwright + Chrome 无头浏览器 dump 已展开的 article HTML，bs4 抽正文 + html2text 转 markdown，r2 图片全部本地化到 `images/<slug>/`。
- 已知局限（如实标注）：每期第 2–6 章的**展开全文被 Cloudflare Turnstile 人机验证门控**（`POST /api/reading/5/s2` 返回 401 + sitekey），自动采集无法穿透。按用户确认，本批收录**公开层**：站点档案卡 + 第 1 章全文 + 各章「本章要点」摘要 + 本期要点 + 资料与证据口径 + 全部资料链接。栏目页与 index.md 均已标注该口径。
- 去噪音：删站点导航、评论表单、「觉得有用/复制链接/分享到 X」、Turnstile 门控提示、「下一章/上一章」翻页条（行内出现处按截断处理以保住同行实拍图）、放大按钮（解包 `<button class="shot">` 保住 `<img>`，否则 html2text 连图一起丢）。
- 5 个 pre-commit 钩子（frontmatter / html-tags / image-refs / image-size / vue-interpolation）对 6 个文件全部通过；单图最大 197KB，无 >500KB。
- 收录 5 期：第一期 The Face Report（207 万月访、43 免费工具、卖 17.49 美元测脸报告）/ 第二期 Kavel AI（5 个月 DR 63、672 内页、卖单条 4.99 美元视频）/ 第三期 PlayDaily（月访 3,173 万、预估月收 15–25 万美元）/ 第四期 Real Engine Simulator（DR 0、零有效外链、4 个月 18 万月访）/ 第五期 OpenFate（AI 八字算命、月访 34.9 万、预估月收 1.2–3 万美元）。

## [2026-12-23] ingest: 小程序和小游戏怎么搞流量？（吴就业）

- 归档《小程序和小游戏怎么搞流量？》（吴就业，微信公众号）至 `sources/miniprogram-game-traffic.md`，1 张配图本地化至 `images/miniprogram-game-traffic/`。
- 内容摘要：小程序/小游戏流量与网站、APP 同源，三条路——搜索流量（搜一搜 + 抽屉面板搜索入口；命名带关键词 = ASO/SEO；「微信指数」查关键词流量；别叫 xx 工具箱）、自己推广（别用独立开发分享号找同行；正确做法是运营某兴趣领域账号追热点 → 做相关工具/游戏 → 内容里软嵌产品 + 评论区推荐，1+1>2，可走公众号互选广告）、买量（靠流量主赚钱必须流量大 + 高频需求否则亏；激励广告是最赚的流量主变现，靠每日限额/看广告解锁让用户自愿看，别搞满屏横幅）。
- 去广告：作者自有产品名「聊记」中性化为「某笔记工具」；删原文完全重复的一段；无引流关注话术与第三方推广。
- 1 张图片 50KB，5 个 pre-commit 钩子（frontmatter / html-tags / image-refs / image-size / vue-interpolation）通过。

## [2026-12-23] ingest: 出海网站工具清单（珂米）+ 外链开源仓库（王小楼）

- 归档《珂米：做出海网站用到的工具清单》（@kkkemiweb，X/Twitter）至 `sources/kkkemiweb-indie-site-toolchain.md`，1 张配图（164KB）本地化至 `images/kkkemiweb-indie-site-toolchain/`。
- 归档《王小楼：外链开源仓库分享（seo-backlinks）》（@wang_xiaolou，X/Twitter）至 `sources/wang-xiaolou-seo-backlinks-github.md`（无图）。
- 同步新增 AI 编程资源「SEO Backlinks 外链资源库」（github.com/bluescorpio/seo-backlinks，826 条外链资源）至 `guide/ai/ai-programming-resources.md`「开源工具」板块；王小楼推文的外链链接与该项一致，两处互相佐证。
- 短链还原 5 条：4 个 API 供应商（t.co → kie.ai / yir.ai / evolink.ai / runware.ai）+ 王小楼外链仓库（t.co → github.com/bluescorpio/seo-backlinks）。
- 内容摘要：珂米——做订阅站后 token 不够用，整理出海网站 6 大类工具清单（写代码 Orca/Gemini Ultra+ChatGPT Pro/a7s-builder/Ego Browser/Playwright；部署 Cloudflare Workers+D1+R2+KV+Turnstile+Modal；AI 接口 4 家供应商+Waffo/Stripe/Dodo；邮件 CF Email Routing 收+Email Service/Resend 发；SEO 分析 GSC/Bing/IndexNow/Similarweb/Semrush/Clarity/PostHog/自建 PV-UV；运营增长 Bot/外链 Bot/社媒 Bot），结尾思考减少 token 消耗。王小楼——提交过的外链全开源在 bluescorpio/seo-backlinks，随便拿去用。
- 两篇推文 date 均校正为 2026-12-22（snowflake）；5 个 pre-commit 钩子通过。

## [2026-12-23] ingest: X 批次 6 篇（财富导读 / 财富长文 / Orca 视频工作流 / 100x prompt / 自明性 / 3D 科普视频）

- 归档 6 篇 X/Twitter 至 `sources/`：`tanghulu-financial-freedom-charts`（9 图）/ `antibearthesis-master-the-game-of-money`（8 图）/ `tanglele-orca-video-workflow`（9 图）/ `fly3nn-100x-prompt-agents-md`（2 图）/ `nixinhai0-self-evident-prompt`（0 图）/ `momo-peggy-ai-3d-video-workflow`（6 图）。
- 交叉引用：夏木GROW 中文导读版 ↔ Noah 英文原版（互为 related，各带 note 说明对应关系）；Flynn 100x prompt ↔ 溺心海·Aven 自明性 prompt（主题相关）；木渡川 Orca 视频工作流 ↔ 夏林果 3D 科普视频（视频工作流相关）+ 珂米出海工具清单。
- 短链还原 10 条：Noah 长文（t.co → x.com/i/article/2130338032037294080）+ 木渡川 8 条（自引文章/视频）+ 夏林果 1 条（自引文章）。
- 内容摘要：① 夏木GROW——Noah 3500 万浏览财富长文的中文 8 图导读（自由月数 = 可快速动用资金 ÷ 每月开支）。② Noah——英文原创财富长文「How to master the game of money」：8 节原则 + Wealth Day 年度复盘日 9 个 Block + 文献来源。③ 木渡川——Orca 视频工作流：Bot 系统五层 + AIGC 视频创作大师五层 + 6 步实战，6 部短片。④ Flynn——用 poteto「100x 优化 prompt」砍掉 50% agents.md 规则，15 分钟 5 题 A/B 验收发现 bug，优化后 agents.md 不到 1000 字。⑤ 溺心海·Aven——「自明性」Prompt 词：逼 AI 补齐悬空代词/简称/隐含前提，不套抽象大词。⑥ 夏林果——不会 Blender 也能做 3D 科普视频：GPT 6.3 Astra 调代码工具 20 分钟成片，五步流程 + 赛道变现（播放量/品牌赞助/联盟营销/内容授权/团队化）。
- 去广告：全部 6 篇无引流关注话术、无第三方付费推广、无自有产品硬广（Noah 无导流、木渡川历史阅读/关于作者为溯源保留、Flynn 自荐 agents.md 参考为分享保留）；仅中性化/保留原意。
- 日期均校正为真实 snowflake：Noah 2026-12-09，其余 5 篇 2026-12-22；图片最大 349KB（≤500KB）；5 个 pre-commit 钩子全部通过。
- 追加第 7 篇：`chasen-explainer-cards-skill`（Chasen，1 图）——把「图文发帖」做成 skill（explainer-cards），开源在 GitHub Chasen-Skills；短链还原 1 条（GitHub 仓库），图片短链已删。date 2026-12-22。

## [2026-12-23] ingest: Ren·res-downloader（微信视频号内容下载，代理嗅探）

- 归档《Ren：微信视频号内容终于能存下来了——res-downloader（代理嗅探）》（@Ryrenz，X/Twitter）至 `sources/ryrenz-res-downloader-wechat-channels.md`（无图），date 校正为真实 snowflake **2026-08-15**。
- 内容摘要：微信视频号是信息孤岛，res-downloader 不做平台 API 对接，而是本地代理抓网络流量筛出视频/音频/图片/m3u8/直播流，覆盖视频号、小程序、抖音、快手、小红书、酷狗、QQ 音乐；GitHub 19.1K stars，Go + Wails 三平台（含 Win7 旧版分支 + Mini 版）。
- 去广告/边界：保留项目「仅供学习研究、禁商业违法」声明与作者 Issue/PR 响应放缓说明；无引流话术。
- 短链还原 1 条（t.co → github.com/putyy/res-downloader）；5 个 pre-commit 钩子通过。

## [2026-12-23] ingest: Blake·微信视频号的潜力

- 归档《Blake：很多人都低估了微信视频号的潜力》（@he1zkurayz，X/Twitter）至 `sources/blake-wechat-channels-potential.md`（无图），date 校正为真实 snowflake **2026-12-15**。
- 内容摘要：视频号直接长在微信里（好友/群/朋友圈/公众号/支付同一生态），一个视频不仅靠推荐流，还能靠熟人分享、社群转发、公众号导流二次传播；用户结构含大量中老年与消费力可观群体。核心观点：抖音拥有流量、微信拥有关系链，两者结合时视频号想象空间远未被挖掘；很多人还在用抖音思维看视频号。
- 无短链、无图、无广告；5 个 pre-commit 钩子通过。

## [2026-12-23] ingest: Zayn Hao·10 条优化界面 UI 的提示词

- 归档《Zayn Hao：分享 10 条优化界面 UI 的提示词》（@ZaynHao，X/Twitter）至 `sources/zaynhao-10-ui-prompts.md`，2 张配图（60KB/51KB）本地化，date 校正为真实 snowflake **2026-10-23**。
- 内容摘要：10 条可直接发给 Codex / Claude Code 的 UI 优化提示词——①删中点「·」分隔符 ②不加冗余解释性描述 ③review 界面文案（符合人群/不过于口语化/长短合适/不造词）④颜色全换 Radix UI Colors 并按其规范 ⑤光学对齐 + 同心圆圆角 ⑥0.5px 边框 ⑦动画减到最少（ease-out + 250ms）⑧文字 ≤4 种（最好 3 种）、最小 12px ⑨减少需用户判断的交互、重排信息优先级 ⑩不随意用圆角/阴影/卡片左侧色条。部分条目带个人经验。
- 无短链、无广告；图片 ≤500KB；5 个 pre-commit 钩子通过。

## [2026-12-24] ingest: 刘小排·爱上一匹野马，你得先有草原（AI 实用主义）

- 归档《爱上一匹野马，你得先有草原：为什么纯打工人注定用不好 AI？》（刘小排，微信公众号）至 `sources/liuxiaopai-ai-pragmatism-horse-grass.md`，2 张配图（226KB/231KB）本地化至 `images/liuxiaopai-ai-pragmatism-horse-grass/`。
- 采集清洗：删抓取产物中三个重复小标题（「一、戴雨森的时间三分法」「二、有没有 AI，赚钱都只有这三类人」「三、一个暴论」各重复两遍，只留一次）；图片路径本地化；正文保留原始表述与论据。
- 内容摘要：AI 实用主义（AI 只是员工，赚钱是老板的事）+ 戴雨森时间三分法（AI 极客的并行 Agent 挤在「时间是成本」格子空转=会跳舞的熊）+ 三类人（打工/自由职业/企业家，有了 AI 员工变 AI）+ 决策权暴论（无完整决策权注定用不好 AI；Anthropic：算力 100 倍、代码 30 倍、完结工作仅 9 倍；74% 执行活 AI 能挑大梁，拍板活仅 14%）+ 金句「爱上一匹野马，你得先有草原」。证据：Claire Vo 砍 5 项目里 3 个（代码好写≠烂点子变值钱）、Stripe Atlas 48%/2.3 人、YC 2 人团队与 2 销售配 1 工程师。
- 触发 `/wiki-ingest` 提炼概念页：`concepts/ai-pragmatism.md`（AI 实用主义 + 时间三分法 + 决策权暴论），交叉引用 [[concepts/ai-oneperson-company]]、[[concepts/selfmedia-compound-model]]，`index.md` 分类索引已登记。
- 无广告、无引流话术；图片 ≤500KB；5 个 pre-commit 钩子通过。

## [2026-12-23] ingest: X 六篇（联盟站/Media.io Sitemap/选词避坑/自媒体爆款/19 提示词/哥飞 SEO Agent）

- 批量归档 6 篇 X/Twitter 至 `sources/`，date 均为真实 snowflake **2026-12-23**：
  1. `sources/wyong-100-affiliate-sites.md` — Wyong：一个人做 100 个联盟小站，先算每个站占多少时间（14 年 SEO 经验站长，已有 40 站全一人管；合格标准=日均 $10 且不需天天照看；命中率决定试错要多便宜；页面写离购买最近的问题；AI 干活人审批；从零 5 步）。1 张图（125KB）。
  2. `sources/maynor-mediaio-sitemap-analysis.md` — MaynorAI：拆解万兴 Media.io Sitemap，12 语种共挂 59,731 页。三条规律：别把 lastmod 当新增（近 7 天真正新建仅 52 页=1.4%）；最近追新模型词（Kling 4.5 / Seedance 2.6 抢先占搜索词）与热点特效页；普通人三步（每天看 Sitemap 挑新增=白拿大厂选题库）。短链已还原（media.io/sitemap.xml、new.web.cafe/keywords）。
  3. `sources/marvintang-keyword-selection-avoid-pitfalls.md` — Marvin Tang：注册几十个域名后看懂什么样的词真有流量/能打/能赚钱。4 把尺子：砍 4 类必亏词（免费前排收 API 保护费/AI 摘要一眼答完/社媒热词/带商标词）、查真流量（90 天+12 月趋势、工具词=干活任务、展示猛涨没人点=货不对板）、查真竞争（KD 别当圣旨、无痕扫前 2 页找 4 种软柿子）、查真赚钱（变现鄙视链、上线前查 4 件事）。12 张图（97–222KB）。
  4. `sources/stanley-media-content-viral-rules.md` — Stanley：10 个自媒体与内容爆款法则（图文帖，内容在 10 张图里，未做 OCR）。10 张图（117–126KB）。
  5. `sources/oragnes-19-viral-prompts.md` — 比特币橙子：最近超级火的 19 个提示词收藏版（许愿式 10 倍提效/砍半提速重构/顶级执行者附体/多轮迭代打磨/先定标尺/最小风险微改/先问我/四象限排期/砍 80% 废活/红队毒舌挑刺/魔鬼代言人/二选一对比/谈单速备/零废话邮件/结论前置 30%/克隆文风/会议记录变执行表/费曼大白话/防瞎编铁律）。
  6. `sources/ting-gefai-seo-agent-guide.md` — 听：怎么用哥飞 SEO Agent 解决常见问题（拓词/查词看新站好不好打/拆首页低权重小站教程；实测 portraitart.app DR30、月访近 8 万、2023-11 一手干净域名、连续建站 32 个月；哥飞版 KD 50.3 vs 第三方快照 0 的对比）。
- 交叉引用：wyong ↔ marvintang（选词/命中率）；maynor ↔ ting（选题库/查词）；oragnes → nixinhai0-self-evident-prompt（提示词）。
- 无 t.co 残留（marvintang 一处 grep 命中是 `chatgpt.com` 内含 `t.co` 子串的误报，实际无短链残留）；全部图片 ≤500KB；`index.md` 已登记 6 条。

## [2026-12-24] ingest: 冰河·35 岁失业程序员还能做什么（六步路径）

- 归档《35 岁失业程序员还能做什么——一条从企业试验到个人 IP 的六步路径》（冰河 @binghe，X/Twitter）至 `sources/binghe-35-unemployed-programmer-advice.md`，date 为真实 snowflake **2026-12-24**（01:30 北京）。无配图。
- 内容：回应 @0xxair 提问。六步——①身边中小企业 AI 重构/提效需求免费做试验；没有就找本地商家做漫剧带货视频（一条 300–500 元，常用 Muse 复刻热门带货视频）。②走通后按月收费签 5–10 家；研究国内 AI 产品（workbuddy、豆包）出教程服务职场人/老师/学生（别轻视国内模型；别用 Codex/Claude 教国内用户，教他们用就犯法）。③做个人 IP 做 AI 教学，别做测试模型/新闻转述类（没竞争力），针对赚钱/工作/生活「用 AI 还能这样做」切入。④增加反脆弱性（软件/播客/出书等无形资产）。⑤多结交业内大拿了解他们在做什么。⑥别只盯技术，多看看实业，赚钱是硬道理。
- 采集处理：引用推文块（@0xxair 提问）已还原署名与链接；交叉引用 wyong（联盟站）与 marvintang（选词）——同属「赚钱路径怎么选」主题（初版误链「35 岁」数字巧合篇目，已改）。
- 无广告、无引流话术、无配图；5 个 pre-commit 钩子通过。

## [2026-12-22/23] ingest: Deniz 8 种赚钱方式（英文原帖 + 中文拆解图）+ 抖音小站 H5 提示词

- 归档 3 篇 X/Twitter 至 `sources/`，date 均为真实 snowflake：
  1. `sources/densancar-8-ways-claude-money-2027.md`（2026-12-22）— Deniz Sancar（英国 24 岁不会写代码）英文完整指南「2027 用 Claude 赚 F*CK YOU 钱」：自 2026-04-21 用 Claude 以来共赚 $514,453.62，8 种方式每种都赚到钱。每法给收入 + 2027 起步法 + 可复制提示词 + 避坑。收入从低到高：⑧卖源码 $97（重建 Loom/Calendly/ManyChat/Frame/DocuSign 轮子版卖 $39 或 3 个 $97）⑦AI TikTok Shop ⑥一件代发（约四位数，$0 广告时 ChatGPT 推荐送来 6 客户 £300）⑤自由职业（约 $4,000，含 1 小时 $900）④数字营销（超五位数，绩效分成 offer：只付广告费我拿营收 20%）③发内容（约 $40,000，85 条/周，AdSense/联盟/赞助/自有产品四路）②App（自 6 月 $100,000+，95–99% 利润率；38-0-0 游戏 5 天百万用户、单日 43 万人、UK 免费榜第一周末）①软件（$250,000+，Virlo 月 $20K→$60K；2027 三规则：API+MCP、补模型、拥有模型难做的事）。末尾「怎么挑」决策表 + 失败声明。4 张静态证据图本地化（Stripe 图/首单/Virlo 增长，20–89KB）；13 对视频嵌入（`![video]`+mp4）为装饰性、markdown 里播不了，已删；2 处 Skool 付费社群自引（$0 7 天/免费 7 天）已删；9 处 virlo.ai?ref=x 联盟参数已剥（保留 Virlo 工具名，它本身就是 #1 方法主题与社媒连接器）。
  2. `sources/tanghulu-deniz-8-chinese-breakdown.md`（2026-12-23）— 夏木GROW 中文拆解帖：把 Deniz 的 8 种方式整理成 8 张中文拆解图（①SaaS ②海外 App ③AI 自媒体 ④AI 数字营销 ⑤AI 自由职业 ⑥跨境无货源电商 ⑦AI 短视频带货 ⑧卖源码），每张讲怎么赚钱/从哪开始/需什么条件/可借鉴什么；作者认为最值得研究的是第 3、5、8 个。4 张图本地化（103–124KB）；引用推文块（@densancar）已还原署名与链接（t.co→x.com/i/article/2133880567791771648）。正文说 8 张图但抓取只捕获 4 张（X 抓取限制，正文内容在图里未 OCR）。
  3. `sources/xiguoai-douyin-h5-decompression-game-prompt.md`（2026-12-22）— 西果AI：可直接发 Claude Code 的完整提示词，交付「能直接上传抖音小站、App 内打开就能玩」的竖屏 H5 解压小游戏。规格：Doubridge SDK 桥接、单文件内联、统一 Platform 封装（SDK→降级链路）、拖动/挤压/滑动类主题（禁连点）、30 秒自动结束、玩法钩子全套、苹果级视觉（毛玻璃/真实材质/弹簧物理）、实事求是自测（禁谎称已验证）。参考资料：creator.douyin.com/doubridge/sdk + /doubridge/guide；3 处短链已还原（含 platform.storage）。
- 交叉引用：densancar ↔ tanghulu（英文原帖 ↔ 中文拆解图，同一主题）。
- 无广告（densancar 自有产品 Virlo 保留为方法主题、剥 ref 参数；付费社群自引删除）；全部图片 ≤500KB；`index.md` 已登记 3 条。

## [2026-12-20~24] ingest: Agent 学习路线 + 富人穷人习惯 + 角色工坊 Skill + 知识库/Harness

- 归档 4 篇 X/Twitter 至 `sources/`，date 均为真实 snowflake：
  1. `sources/antiAIvo-agent-learning-roadmap-10-modules.md`（2026-12-24）— 纳米AI：AI Agent 底层架构学习路线图（10 板块）。左半 5 个已学完（主循环引擎/多 Agent 编排/沙箱隔离/上下文工程/记忆系统），右半 5 个待学（评测与可观测性/权限审批护栏/规划编排/Skills-MCP/Prompt Caching 与模型路由）。感受：有后端经验学起来顺（进程隔离/日志/ETL/缓存分层像复习），但看透瓶颈还得补 LLM 底层。1 图（115KB）。
  2. `sources/miles-mazy-rich-vs-poor-habits.md`（2026-12-23）— Miles Ma：神图「有钱人的习惯 vs 穷人的习惯」，正文一句话、内容在图里（未 OCR）。1 图（93KB）。
  3. `sources/sleepyzone-character-studio-skill.md`（2026-12-20）— SleepyZone：角色工坊正式支持 Skill。「插件提供界面，Skill 提供方法，操作同一角色库」；Skill 实现插件全部能力但脱离 DSH 与 Codex 限制；默认数据目录 ~/Documents/character-lab；不绑定特定模型/生图服务；GitHub 仓库。3 图（70–140KB）；引用推文块（作者自己早期帖）已保留。
  4. `sources/leaf-sanren-personal-knowledge-base-harness.md`（2026-12-22）— Leaf Yeah!：个人知识库是 2027 用好 AI 的前提。Thread 2 条：①引用 Miles Ma「Multi-Agent 是 2027 AI 主流范式」②自引「Harness 是 2026 学会的最重要 Agent 概念，好坏 Harness 差一个梯队，是能否用好 Agent 的分水岭」。6 图（145–184KB）；两条引用推文块署名+链接已还原。
- 交叉引用：antiAIvo ↔ leaf-sanren（Agent 学习路线 ↔ Harness/Agent 概念）。
- 短链处理：4 个 photo/自指 t.co（photo/1 类）已删；保留 oMnVTJQ1O6→Harness 帖、szEdXhLP2K→article（后者在 pipeline 剥离的 Thread 壳里，实际未保留，记录在案）。全部图片 ≤500KB。

## [2026-12-24] 更新：AI 编程资源 ai-pose-gallery-zh 升级到 v2.0

- `guide/ai/ai-programming-resources.md` 中 `ai-pose-gallery-zh` 条目**原地更新**（不重复添加）：从 v1「1439 张姿势」升级为 v2.0 四合一——7,162 条参考数据 / 14,022 张高清图（角色卡 1,000 + 姿势 1,439+Depth 1,439 + 服装 3,224 + 人像 1,499）；中英泰三语；双模式 AI 角色合成工作台（5 大图像协议直连）；ComfyUI 自定义节点插件（`use_depth`→ControlNet Depth）；零安装 Remote MCP `/mcp`。10.9K Stars；注明图库版权归原作者（ギア、たき AI）、禁止打包倒卖、18+ 内容默认 SFW 隐藏。`build-resource-nav.js --check` + `check-resource-nav.py` 通过。

## [2026-12-24] 更新：25 篇 X 推文/长文采集归档（本批 8+11+6）

**第 1 批（8 篇，已建）**：
1. `sources/tracejie-english-site-10k-month-small-words.md`（2026-12-24）— Trace 姐：英文站月营收 1 万美元——从小词到放大。零收入→第一美元→月入万刀完整拆解（前三个月零收入卡在哪/第一美元怎么来/游戏站→AI 工具站复用/千刀→万刀/精细化放大/2026 还管用吗）。短链 7jGXzi3Doe→article 已还原；引流尾+关注话术已删，作者身份保留。
2. `sources/bozhou-ai-outsea-backlink-agent-accounts.md`（2026-12-24）— 泊舟：把十几个出海站的外链都交给 Agent，账号怎么分（复用上次名单的坑/一个 Agent 配几个浏览器/查外链当路人/AdsPower MCP/社媒矩阵/静态 IP）。AdsPower 黑五促销块 + IPSteady affiliate 已删；方法文案保留。
3. `sources/thedonglogic-10-useful-prompts.md`（2026-12-24）— Dong Logic：10 条好用的提示词（第一性原理/反方立场/历史包袱/认知成本/共因复盘）。
4. `sources/guochen-violent-refactor-prompt.md`（2026-12-24）— 投喂猫：「暴力重构」Prompt（性能压榨/架构重构/UI·UX 升级/极限迭代/最终验收）。
5. `sources/miles-mazy-marketing-engineer-2027.md`（2026-12-24）— Miles Ma：2027 最有潜力职业——营销工程师。12 图，正文论点承载在配图（未 OCR）。
6. `sources/liuxiaopai-a7s-builder-v1-7.md`（2026-12-24）— 刘小排：A7s Builder v1.7.0。UTM 短链改干净域名。
7. `sources/tz-ai-prompt-teaching-cheatsheet.md`（2026-12-24）— Tz：把「调教 AI」提示词技巧整理成一页纸速查表（中英双版，引用余温帖）。2 个 photo 自指短链已删。
8. `sources/xaiwind-domain-email-cloudflare-gmail-tutorial.md`（2026-12-24）— 想风：域名邮箱教程（Cloudflare+Gmail，三种方案/MCP 配置/七坑/2027 Gmail 变化）。9 篇自引文章 + 引流尾已删，作者身份与 AI 辅助声明保留。

**第 2 批（11 篇）**：
9. `sources/xiaozhe-self-media-15-opensource-5-departments.md`（2026-12-24）— 骑兵小哲：15 个自媒体开源项目按一人公司拆成 5 部门。15 个 t.co 已还原（Popost 死链→GitHub 搜索结果 PopostAI/popost）。
10. `sources/innomad-instant-feedback-compound-flywheel.md`（2026-12-24）— Innomad：即时反馈 vs 复利，下班后先转小飞轮。
11. `sources/chendafu0-nvidia-skillevuator.md`（2026-12-24）— 陈大富：英伟达开源 SkillEvaluator（三层验收）。
12. `sources/leolabs-ai-software-factory-recap.md`（2026-12-24）— Leo｜LeoLabs.me：AI 软件工厂五连帖（云端 Mac/ChatGPT 前 1%/x-reader/余量/美区礼品卡）。Bitget/众安 affiliate 链接已删，购买方法叙事保留。
13. `sources/xuliang-2027-ai-mini-game.md`（2026-12-24）— @良子：2027 AI 小游戏赛道（6 步/4 套开源 Skill/10 平台/全流程提示词）。
14. `sources/rolottr-orca-bot-optimizer.md`（2026-12-24）— rolo：BotOptimizer（Orca bot，西语原文）。
15. `sources/ram4-dev-rstack-software-factory.md`（2026-12-24）— Rama Dev：1.3k commits/350 PR software factory 工作流（西语原文）。
16. `sources/pei-ai-programming-21-tips.md`（2026-12-24）— Pei：21 条一线 AI 编程提效清单。
17. `sources/chendahuang-poteto-prompts-4.md`（2026-12-24）— 陈大黄：土豆姐 Prompt 第四弹（把代码库改造成 AI 防呆环境）。4 图。
18. `sources/harries-letter-2026-strategy-laziness.md`（2026-12-24）— Harries：写给 2026 的你——别再用勤奋掩盖战略上的懒惰（匿名版长信）。
19. `sources/abb6160-popost-skill.md`（2026-12-24）— 炸鱼薯条：安利 Popost Skill。

**第 3 批（6 篇）**：
20. `sources/todaykan-xiaohongshu-virtual-goods-guide.md`（2026-12-03）— Today🦘：小红书虚拟商品完全指南（0→2,278 单全链路）。10 图。
21. `sources/todaykan-cny-virtual-goods-selection.md`（2026-12-24）— Today🦘：春节前虚拟资料四赛道选品。
22. `sources/yarry-douyin-mini-site-game-genre-tiers.md`（2026-12-24）— Yarry：抖音小站小游戏品类 S/A/B/C 分级。photo 自指短链已删。
23. `sources/bourneliu66-demo-porn-cyber-sludge.md`（2026-12-24）— 刘小排：瘫坐体短视频/Demo Porn 批判。A7s Builder/A7s.ai 产品推广段已删、Builder 口号中性化；野马草原/Lovart 自引文章链接保留。4 图。
24. `sources/chrysanthemum-ppt-agent-full-workflow.md`（2026-12-24）— chrysanthemum：最强 PPT Agent 完整思路（需求调研→大纲→策划稿→设计稿，Bento Grid/SVG）。17 图；旧文引用 wikilink 已改普通外链；desc 块 `{{ }}` 已转义。
25. `sources/allen-zhan-ai-commerce-main-image-skill.md`（2026-12-24）— AllenZhan：外包 3,000 商拍图 AI 几块钱出全套（开源 Skill 完整流程）。8 个 t.co 已还原；关注/收藏 CTA 已删。10 图（最大 389KB）。

- 短链处理：photo/自指 t.co（O4rHdVoes3、evqyxZuQzV、jmeQUH2OSZ、s3fI3RlUUa、UyXwLDuzkv 等）已删；UTM/affiliate（builder.a7s.ai utm、adspower share、ipsteady ?r=、Bitget/众安 invite）已清理；Popost 死链用 GitHub 搜索结果替代。
- 图片：全部 ≤500KB（最大 allen-zhan 007.jpg 389KB、yarry 001.jpg 205KB）；微信 CDN 无涉（本批全为 X 推文配图）。
- 交叉引用：tracejie↔marvintang/ting-gefai、bozhou↔tracejie、thedonglogic↔oragnes、guochen↔thedonglogic/oragnes、liuxiaopai↔ai-pragmatism、tz↔thedonglogic/oragnes、xaiwind↔bozhou、xiaozhe↔abb6160/songbnc、xuliang↔leolabs/songbnc、leolabs↔xuliang、rolottr↔ram4、pei↔thedonglogic/chendahuang/guochen、chendahuang↔pei/thedonglogic、harries↔innomad/tracejie、innomad↔harries、chrysanthemum↔chendafu0、allen-zhan↔liuxiaopai/xuliang、todaykan 两篇互设、yarry↔xuliang、bourneliu66↔liuxiaopai、abb6160↔xiaozhe。

- `sources/callmewickthty-douyin-mini-site-tools.md`（2026-12-24）— 叫我维ki：抖音小站红利工具全扒齐（OpenGame/OhMyGame/脆皮捏捏乐三件套/防白屏 Skill + itch.io/Poki/CrazyGames 灵感站 + 避坑提醒：没版号别碰内购、别换皮搬运、改关卡数值文案音效真机预览零报错再提审）。引用睿奇 Re7 攻略块已保留。12 个 t.co 已还原；Thread 第 2 条「每个人可以薅几块钱」模糊推广块（文本+配图）已删；photo 自指短链已删。4 图（71–154KB）。

- `sources/laolin-ai-product-selection-140k-us-users.md`（2026-12-25）— 老林：我用AI跑通选品，把产品卖给了14万美国用户（野生运营快闪分享精华）。核心：选品本质=找到客观存在的市场需求；过去5年4.1万件可溯源爆品+45万条客观归因因子（产品在变、产生需求的底层原因变化极慢）；Obsidian AI 商业知识库「跨境项目设计师」技能（资金盘/产品盘/流量盘客观评估）；宠物赛道从领养小猫发现商机→赠送玩具换 153 家领养院推荐卡→私域社区承接→订阅会员制+盲盒→AI 宠物基因参数库交叉比对（命中率 80%，复购 74%）→加湿器案例（气候+户型双归因，AI 预警 2027 气温比 2022 升高 50% 致「气候失效」风险）；流量篇：TikTok 矩阵（自研第四代矩阵管理设备，云手机+多国 IP+自动去重混剪，粉丝量≠变现能力、矩阵价值在数量累加）；内容篇：情绪派 vs 刚需派（95% 刚需靠 AI 调研本土化痛点），加湿器预售 10 账号→2.5 万→100 账号宣发 10 天 300 单→24 万；出海闭环：AI 选品→内容（情绪/刚需）→矩阵分发→转化（可全程外包）。去广告：顶部「回复 888 送手册」引流 + 2 个视频播放器块 + 尾部「音频回放/PPT/逐字稿已上传可来回听」话术已删；4 处伪标题降级；PPT 讲义长图 006 保留（作者自有内容非广告）。6 图（135–472KB，006 从 1022KB 压到 441KB）。

- `sources/shijieminimax-code-bunny-event-driven-harness.md`（2026-12-25）— ShiJie Xie：MiniMax Code Bunny 系统架构图（事件驱动 Always-On Harness 设计五问）。五问：①事件驱动设计 always-on harness？②协调派发任务 Agent 并核对？③一个对话中无端对话实现类似无限上下文？④如何做主动性？⑤复用用户上下文并持续沉淀？。引用块（Bunny 背景帖，已恢复 blockquote + 作者/URL 溯源）：模型可以无限扩展，人的注意力不能；Bunny 核心机制——Inbox/Outbox 事件驱动常驻底座、异步软线压缩+持久状态层解耦、协调模型与两步交付验收、克制的主动性。核心洞见：人机协作瓶颈不是模型能力而是人的注意力，主动性要克制、事件驱动、可验收。t.co 2 个：photo 自指已删；article 链接还原为来源行。1 图（111KB）。

## 2026-12-25 批量采集（X 20 篇，两批 commit）

- `sources/luoan-sun-raw-accumulation-only-goal.md`（2026-12-24）— 孙洛安：原始积累之前只有赚钱和存钱一个目的（观点帖：健身、保持孤独、稳住情绪，所有事情给原始积累让路，不为面子/合群消费，每笔积累是资本、每次克制为下半场开挂）。
- `sources/suzuki-rebuild-from-scratch-prompt.md`（2026-12-24）— 鈴：Don't patch bloated codes（观点帖：AI 喜欢在补丁屎坑继续灌屎，让它从零重建简化，胜过打补丁）。
- `sources/gkxspace-prompt-tuning-examples.md`（2026-12-24）— 余温：调教 AI 是玄学（观点帖，引用 jakevin「保持独立思考」）：同一目的提示词不同结果天差地别——写小说禁状语、优化说提升 100 倍、怕顺着你就保持独立思考、怕理解错先复述、没想清楚一次问一题到 95% 把握、方案不对劲假设它错找证据推翻、真实感用老 DV 手抖对不上焦。
- `sources/lumizqj1-visualize-skill-interactive-demo.md`（2026-12-25）— 牛小来：GitHub 开源 Skill Visualize（工具推荐：一句话生成可交互动态演示，喷气发动机/V6 引擎/锂电池/TCP 握手/算法数据结构，3D 拆解+自由旋转+语音讲解+参数调节+互动练习，输出独立 HTML 断网可用）。
- `sources/star666nb-huashu-art-motion-animation-skill.md`（2026-12-24）— 思达-star：huashu-art-motion 开源 Skill（工具推荐：口播稿交 Codex 做解说动画，GitHub 9000+ Star 支持 Codex/Claude Code/Kimi，36 艺术风格+9 解说动画语法：Kurzgesagt/Vox/3Blue1Brown/Whiteboard/Storytime/Kinetic Type/Keynote/Finance Chart/讲解员式，可精确到帧，支持横竖屏透明背景，适合不露脸自媒体）。
- `sources/victoruwer-seo-buy-answer-google-ads-probe.md`（2026-12-25）— Victor在西雅图：SEO 野路子（方法帖：先花一杯咖啡钱用 Google Ads 买答案——一个词一广告组精确匹配每天 5 美元跑 3-5 天，GA4 设关键事件，看搜索词报告，有点击没注册问题在落地页、有注册没付费在定价/支付页，按国家拆开看，三天知道哪个词值得做内容、哪个国家值得做多语言版本）。
- `sources/yaohongan2025-claude-code-ui-design-two-ai.md`（2026-12-23）— 虹安：用 Claude Code 也能做出好看页面（方法帖：Claude Code 开发→ChatGPT 访问站+竞品用第一性原理拆解给 UI 建议写成提示词→发回 Claude Code 改，挑出 10 问题+一整套设计规范，黑客松验证过，附完整提示词）。
- `sources/bozhou-ai-ui-design-before-code.md`（2026-12-24）— 泊舟：UI 设计方案前置到写业务代码之前（方法帖，引用虹安）：先扒 2-3 家竞品提取共性定落地页结构→claude 总设计师第一性原理定气质避开 AI 蓝紫卡片风、字体卡死有辨识度无衬线（禁系统默认/无脑 Inter）、codex 生成配图→出桌面+手机高保真首屏原型→自家原型和竞品截图脱敏混排丢给独立 AI 匿名盲测挑扣分点→打赢前排对手再全量开发；再吸收虹安方案让另一模型挑具体毛病、把色值字号行高间距写成规范喂 Claude Code。
- `sources/tutumochi-meta-astryx-ui-design-system.md`（2026-12-24）— tutu：Meta 开源 UI 设计系统 Astryx（工具推荐：8 年打磨支撑 13000+ 应用 GitHub 3.7 万 Star，150+ 组件支持自定义主题深色模式，专门适配 Codex/Claude Code 让 AI 写前端遵循统一设计规范，专治千篇一律紫渐变大圆角卡片）。
- `sources/ting-267-ai-frontend-ugly-audit-prompt.md`（2026-12-25）— 听：治 AI 写前端满屏廉价模板味的审查 Prompt（方法帖：把界面难看排版别扭文案啰嗦当 Bug——砍凑字数精简 30%、清视觉噪音禁卡片套卡片/紫蓝渐变/大片阴影、交互别让用户干等每按钮立刻给反馈、全站按钮间距圆角字号统一、Demo 走真实交互，改完自查电脑+手机宽度无遮挡错位溢出，新站塞 CLAUDE md 旧站丢截图，附完整提示词）。
- `sources/digitalli509-bing-webmaster-tools-seo-geo-5.md`（2026-12-25）— Peiheng Li：Bing Webmaster Tools 做 SEO 和 GEO（方法帖：GSC 一键导入→Keyword Research 的 Question Keywords 找 AI 易引用的内容形式→AI Performance 官方免费 GEO 数据看引用次数/Grounding Queries/Citation Share（案例：6 个月 1.77 万次引用、博客约 5000 次、核心产品页 1800 次、部分品牌商业查询 Citation Share>50%）→Backlinks To Any Site 免费看对手外链→Site Scan/Recommendations/Site Explorer/robots.txt 测试工具，覆盖关键词调研+技术审计+外链分析+AI 引用数据）。
- `sources/btc2049-zapflow-outsea-ai-business.md`（2026-12-24）— Stephen：珠三角 AI 生意（创业帖：ZapFlow MIT 开源赚外贸老板睡觉 8 小时的钱——WhatsApp 消息/AI 智能客服/CRM/销售漏斗/订单库存/财务/GPT 模型/官方 API 接入；打法：吃透东莞一条产业带做行业知识库→给老板演示凌晨客户名单场景（AI 接待翻译建档，价格交期合同交真人确认）→报价（部署 3980+知识库 2980+定制 1980+维护 499/月，一客户近 9000，5 家/月四万流水，100 家持续付费维护费 60 万/年）→客户找广告投放/建站/代运营公司给渠道利润；提醒正式商用走 Meta 官方 API）。
- `sources/osakadao-13-ai-game-platforms-2027.md`（2026-12-25）— 上海刀哥：2027 最大红利是 AI 小游戏（盘点帖 13 平台：TapTap Maker/Play、Bilibili Toy、抖音兴趣卡、抖音小站、小红书小工具、腾讯游点灵、网易星匣、Google Playground、Unity Spark、YouTube Playables（500 订阅+365 天 10 万小时有效时长获 55% 净广告收入）、Roblox Build、Meta Horizon；选型指南：有粉丝选 B 站 Toy/抖音小站/YouTube，没粉丝选 TapTap Maker/Play/抖音小站/小红书，靠广告赚钱选 TapTap/YouTube，写故事选星匣，病毒传播选兴趣卡/小红书；平台逻辑：AI 让游戏成本暴跌、玩家注意力值钱，平台发铲子让万人自费挖矿挑十例宣传月入十万，普通人要积累粉丝品牌知识产权独立发行能力）。
- `sources/tanghulu188-sourcing-agent-earn-usd.md`（2026-12-24）— 夏木GROW：给全世界的老板当采购员在中国赚美元（创业帖：美国老板买 200 把椅子不敢直接下单，佛山可信的中国人帮忙跑五家工厂拿真实报价拍现场寄样跟进出货前检查；AI 找客户分析需求处理邮件翻译资料整理报价做采购方案跟单，剩下亲自跑；选最近产业带先花三个月只研究一个细分品类跑几十家工厂，在 TikTok/YouTube/Instagram 发英文内容获客；收费：找供应商/考察/样品/跟单/验货服务费+长期按订单比例或月费；三年积累上百家工厂几十个客户物流质检伙伴，后来人有 AI 也难复制）。
- `sources/xuliang198241-oneclick-multi-platform-poster.md`（2026-12-24）— 良子：Chrome 插件「一键发」（工具推荐：一条内容写一遍发十几个平台，动态图文短视频文章一键同步 X/Threads/知乎/豆瓣/B 站，国内国际全覆盖，有内容搬运和发布记录，AI 可直接调用它发）。

- `sources/allenzhanai-douyin-xiaozhan-6-templates-skill.md`（2026-12-25）— AllenZhan：0 代码做抖音小站（长文）。12 月 15 日开放竖屏投稿有人 AI 20 分钟搓解压捏捏乐一天涨粉 10 万，21 日横屏 23 日 PC，首期最高 5000 元 DOU+ 扶持。普通人卡两堵墙：不懂代码劝退、不知什么玩法能爆+不知推荐流首屏只能放单击/每作品只投一次硬规。作者 7 年抖音操盘翻完官方 CLI 手册发现官方 Skill（douyin-interact-bridge-skill）兜底工程打包，缺的是「上游流量大脑」，于是把 6 套首屏纯单击爆款母版+1.2.2 非技术防返工红线+双路线变现承接法开源成 douyin-xiaozhan-planner-skill（MIT）。要点：0 代码两棒（macOS/Linux 一行 curl 无需 Node/Go/Python）；官方 CLI 两提醒（别加 --lane 退出码 2；40380 说明无体验资格去填问卷）；6 套「前 3 秒手痒」纯单击母版；提审 6 条红线（首屏只放单击/0.5 秒开场即玩/预留原生按钮区+详情页右侧 44pt/单包<50MiB 离线无外链/合规零容忍/4 项断点自测）；20 分钟做出 9:16 真可玩 Demo（衣柜收纳卡点停刻度）；变现两路（独立开发者当免费测需求+零成本起号机器盯三信号；电商卖家死守账号隔离，老带货主号发泛娱乐小游戏会洗废推流模型，一律开新号或垂直子号）。已删「点个收藏防丢点赞关注」CTA。
- `sources/stanleysobest-ai-family-tutor-15min-7-prompts.md`（2026-12-25）— Stanley：每月 20 美金 AI 每天 15 分钟带娃进全班第一（长文，7 组 Prompt）。核心铁律十个字：屏幕归家长纸笔归孩子，99% 家长第一步错（iPad 塞给孩子三天沦为抄作业外挂），正确做法把 AI 装家长后台当首席教研参谋长。基础设施：每月 $20 Claude Code/Codex + 黑白打印机 + 15 分钟倒计时器。为什么补习班治不好：看不见「提示税」（孩子做 63-28 发呆家长递半句梯子写出 35，真实考场上 0 分）。5 步闭环：①学情数字档案冷启动建档+摸底诊断；②拍照批改防幻觉防火墙（先逐题一字不差转写拿不准问确认再批改，错题归粗心笔误/概念未打通/步骤中途卡壳）；③一纸两用 AB 卷（A 卷孩子极简大字号只死磕 1 微技能，B 卷家长防咆哮提词卡 15 分钟切 3+8+4 每题 2 句苏格拉底提问）；④狙击假掌握（报清楚哪题我给了提示，数学阶梯变式、形近字 b/d/p/q 不罚抄 50 遍用规律识别+微语境造句+孩子当质检员）；⑤周末双轨微测+月底成长战绩图贴书桌。三句大实话：AI 时代教育最大阶级分化是谁家家长懂把 AI 封装成私人教学系统；每天 15 分钟不是卷时间是反内卷；未来十年最残酷鸿沟是两类使用 AI 的孩子的彻底分化。已中和「强烈建议先收藏」。
- `sources/tutumochi-douyin-xiaozhan-muse-auto-ops.md`（2026-12-24）— tutu：抖音小站 Muse 全自动运营（长文）。不会编程设计、没有 Codex/Claude？借 Muse 完成游戏小站日常运营，从游戏选择玩法设计到封面制作包装游戏包准备都交 AI。流程：Muse 用云电脑打开 creator.douyin.com/doubridge 到登录页停，登录后检查后台整理游戏包格式大小限制封面尺寸发布前检查；让 Muse 分析适合小站的小游戏类型；让 Muse 每天自己找游戏做游戏改游戏。完整提示词要点：设 Muse 为抖音小站独立游戏开发负责人（兼策划/程序/美术/音效/测试/验收/上线运营）每天独立开发 3-7 款原创；每天主动搜索 Google Play 美区热门/App Store 美区日区免费榜/GitHub 热门/TikTok 短视频爆款/Poki/CrazyGames/itch.io/国内抖音微信热门榜，有潜力必须亲自试玩或克隆读源码禁止只看简介就声称调研；质量要求简单益智耐玩精致有趣上头三秒理解单手操作，每款独立统一美术风格禁廉价渐变/Emoji 拼凑/套同一 UI 模板，稳定 60FPS 物理参数实际试玩调整，每款主题背景音乐+全套操作音效且必须实际检查；强制真实试玩和自主验收（优先级最高，至少 10 局 10 分钟测通关失败重复/快速点击连续滑动长按/重开后状态重置/刷新退出重进/不同手机尺寸/控制台报错/长时间运行卡顿，禁止伪造系统时间分数跳测试）；独立质量审核（安排独立测试代理交叉验收，必须回答这是别人开发的我愿意玩吗/第一眼够精致吗/有无 AI 粗制滥造感/玩五局还有欲望吗/在抖音刷到会点进去吗，禁止刻意给好评）；强制多轮优化（至少三轮功能/体验/最终验收，发现问题→定位→改代码→重新运行→实际试玩→确认修复）；上线评分标准（核心玩法 25/美术界面 20/操作手感 15/重复游玩 15/音效动画 10/稳定性 10/创新性 5，达 90 分且无问题才发布，禁止机械性打 90 分，无法验证标未验证）；禁止敷衍虚假交付（11 条红线含未试玩声称已试玩/虚构测试数据/换皮改色重复生产/为数量降质量/只给计划不执行）；发布与长期运营（每天分析点击率平均游玩时长重复游玩率退出节点反馈）；每日交付报告 10 项；长期执行原则（每天 3-7 款精品，只有两款达标就如实交付两款绝不允许半成品凑数）。第二天先看五样：昨日流量数据总结/游戏表现分析/优化方案/新游戏开发计划/今日工作计划。结尾：不是丢一套提示词就彻底不管，每天都要跟 Muse 沟通，同时多了解抖音生态，让 Muse 找创意做游戏测游戏改游戏你负责看数据定方向做判断。已删「点赞收藏关注」CTA+自我署名。
- `sources/appsail-marketing-engineer-2027-translation.md`（2026-12-25）— Asa（译）：2027 年如何成为营销工程师（长文翻译，原文 Greg Isenberg，Claude Fable 5.2 翻译）。几年前上线想法要文案/设计师/开发/媒介采买/分析师五人花六周，现在一个人几天能做完，前提既懂营销又懂搭建。整份工作：找到客户→中间系统（客户说了什么、发生了什么、基于两者行动的 agent）→留住客户。全文 13 章一家虚构水管工公司贯穿。关键：5 个易混岗位区分；709 份招聘广告要求（AI agent 与工作流 85%/营销 78%/衡量 65%/代码 62%/数据 51%/搜索 AI 可见度 20%），173 人开始叫营销工程师增长 77%，中位数 16 万美元；系统五层（衡量/渠道/Agent/大脑/数据）每小时复制进数据仓库让 agent 从那读；三种 agent（阅读者可独自运行/制作者发出前全读/执行者窄权限限制写代码里）；大脑=六个简短文件+给每个想法一个 ID（PL014 同现 utm_campaign/广告名/落地页/CRM）；调研定位（客户已写好标题，40 角度按多常听到×能否证明×是否新鲜打分，四行定位）；一个想法所有渠道（PL014 晚饭时来电在十个地方各完成任务，花钱广告等免费帖子先跑）；内容社交（录一小时产出 20 短片/10 帖子/2 轮播/1 通讯/3 搜索页，免费帖子当实验室按钩子保存，每天监听 Reddit/X/YouTube 评论起草回复链接自己决定发不发自动回复会被封）；搜索 AI 回答（AI 概览引用 YouTube 22.9%/Reddit 18.5%，50 问题每周一问 ChatGPT/Claude/Gemini/Perplexity 保存答案，被引用网站清单就是合作公关待办，AI 引用页面 75% 过去一年更新过从第二页修）；网站当产品（每个强想法有自己的页面漏接电话计算器展示计算过程）；广告创意引擎（5 想法找到赢家 23%/10 个 40%/20 个 64%/40 个 87%，Motion 研究 578750 条 Meta 广告约 5% 赢家，花前写规则不到成本 3 倍等/3 倍无注册暂停，AI 主持人可讲产品但编造故事的 AI 客户是虚假证言 FTC 禁止，以暂停状态上线由人开启）；主动外联（信号：发布调度员招聘/开第二家门店/没人接电话评价/新聘办公室经理/老客户换工作，一句话测试填不满就等，三种合作伙伴）；邮件新手引导留存（客户路径和卡点，注册一天内没完成设置发步骤附视频/得到第一个结果发下一步/十天没用发真人真实问题/度过很棒一周请求评价转介绍/取消问期待什么，每周五发短信本周接 14 通订 9 单吃上晚饭，把学到送回上游——想法带来客户不断流失说明承诺错了调研 agent 停止推荐角度）。原帖只放出第 1-12 页，第 12 章 13 章不在其中，译文到第 11 章。
- `sources/cheery9998-ai-short-film-tutorial.md`（2026-12-25）— Cheery：从 0 到 1 做出你的第一部 AI 短片（长文）。从动作分镜角色设定到视频生成讲透 AI 打斗短片制作流程。学习目标：把想法拆成可生成分镜、用剧本 Skill 生成动作镜头特效描述、生成风格统一角色图场景图、把设定图和提示词送视频模型。适合想制作 AI 短片/动作场景/分镜的新手；不适合期待一句话自动得到完整成片的人。底层逻辑：AI 视频核心不是写一句酷话，而是把一个镜头拆解成 AI 能执行的信息——你写激烈打斗它可能只理解成两人挥舞武器，你写剑气纵横它生成一堆光效但不知道剑气从哪发出击中什么反应什么。一个完整打斗镜头至少说明 7 要素。教程覆盖剧本 Skill 与画面设定 Skill（可分别上传或合并成完整创作工作流），已上传 GitHub（r9129554-lang/Zack）。结尾：技术是工具创意才是核心，这是一套可学习复制修改持续迭代的操作流程，背后是许多艺术创作者多年经验总结出的专业知识和工作方法，比技术更重要的是创意、是发现生活中的美、表达真实情感，也可将这套流程当模板修改成适合自己故事的 Skill。已删「关注点赞收藏分享」+公众号引流。

- `sources/caomaowang1-10-chinese-hit-games-replica-prompts.md`（2026-12-25）— 草帽小子：抖音小站蹭爆款（资源帖，10 张设定集长图）。想蹭抖音小站但打开 AI 脑子一片空白？别硬憋新玩法，国内真正跑通的爆款小游戏底层机制就那几种，换个皮改改数值就能直接试。把最火的 10 款国产小游戏拆成设定集长图，每张带核心机制、配色色卡和直接丢给 AI 就能跑的中文复刻提示词：《羊了个羊》《抓大鹅》《合成大西瓜》《沉浸式清洁达人》《打螺丝》《捞火锅啊》《文字玩出花》《向僵尸开炮》《咸鱼之王》《跳一跳》。挑一张最顺眼的把配方丢给 AI 先跑个能玩的出来再说。10 图（80-109KB），正文论点全在配图里（未 OCR）。
