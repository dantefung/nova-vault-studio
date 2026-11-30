---
title: "铜匠（@CopperForgeAI）：Orca 的 10 个进阶玩法——从多开终端到一人 AI 作战室"
date: "2026-11-17"
source: "X/Twitter"
author: "铜匠 (@CopperForgeAI)"
url: "https://x.com/CopperForgeAI/status/2126275292016910454"
coverImage: "../images/copperforge-orca-10-advanced-plays/001.webp"
---

# 铜匠（@CopperForgeAI）：Orca 的 10 个进阶玩法——从多开终端到一人 AI 作战室

> 《Orca 从入门到精通》续篇。Orca 七周涨到 14 万 star，从多开壳子长成个人 AI 作战室：①远程 Orca 服务器（Tailscale 私有内网、浏览器隧道、合盖不停机）②原生直连 Google Antigravity（ACP 协议，不靠第三方代理）③编排 Skill Orchestrator V3（Run/Task/Dispatch/会话四层状态机 + 事件驱动唤醒 + 三态防撞车 + 三连败熔断）④Orca Bots（复用本机已有订阅养常驻员工）⑤移动端批权限。

<!-- more -->

上一篇《公开焚诀｜Orca 从入门到精通》后，Orca 已经涨到 14 万个 star。七周时间，它从“帮你把几个终端和代码副本排整齐”的多开壳子，长成了一整套个人 AI 作战室：能跨机器调度、直连 Google Antigravity、复用本地订阅常驻 Bot、手机随时批权限，还能在后台不抢鼠标键盘地操控电脑软件和手机模拟器。

        这篇接着上一篇往下讲，跳过安装、建仓、基础 worktree 和逐行批注，直接拆 10 个真正拉开效率差距的进阶玩法。

## 一、远程 Orca 服务器：一台主控调动所有机器，合盖不停机

        多 Agent 跑久了最先撞上的是硬件墙：笔记本风扇起飞，一合盖任务全断。Orca 设置里的“远程主机”下面有两项，SSH 主机和远程 Orca 服务器，真正能 7×24 常驻和多机联动的，是远程 Orca 服务器。项目、工作区、终端和 Agent 进程全归常开的远端主机管，不管是家里的 Mac mini 还是 Linux VPS，你的笔记本和手机只当遥控界面连过去。合盖任务照跑，重连还是原样；你还可以在同一个 Orca 里挂多台机器，直接把活派给另一台机器的 Agent 去干。

         最稳的组网是官方主推的 Tailscale 私有内网，不暴露公网端口。远端有桌面时，两端登同一 Tailscale 账号，服务端进“设置 → 远程主机 → 远程 Orca 服务器”，开启共享此电脑并选中 100 开头的内网地址生成访问链接，客户端点添加服务器粘进去即可。 orca serve 现在默认拒绝公网直连，配对链接等同整套环境的钥匙，只留给自己，服务端随时可单独吊销。

        更顺手的是浏览器隧道（Browser Tunnel）。在“设置 → 浏览器 → 远程服务器工作区”里，默认是“此设备”渲染：远端工作区打开的网页在你本机原生渲染，打字、弹窗、甚至 v1.4.272 打通的 1Password 等 Chrome 扩展全都是本地手感，但页面所有的 HTTP、WebSocket、DNS 和 localhost 流量全走远端主机出去。需要合盖让 Agent 在云端继续跑浏览器自动化时，再切到“服务器（串流）”。

![](../images/copperforge-orca-10-advanced-plays/002.webp)

         社区已有现成样板。欧洲开发者 [@DmytroBavykin](https://x.com/DmytroBavykin) 在 11 月 25 日到 26 日晒了法国区 OVHcloud 最小档 VPS 实战（2 vCPU、4 GB 内存、40 GB 硬盘，年付 48 欧元），连上后让远端 Agent 自己装齐数据库、Docker 和 Claude/Codex CLI，还特意补了 SWAP 分区防 4 GB 内存爆掉。创业者 [@imcodywest](https://x.com/imcodywest) 在 11 月 19 日的长文里把项目搬去 Google Cloud VPS，白天拆 15 到 25 张工单交给远端 Agent，散步和睡觉时手机震动就点一下审批。

## 二、原生直连 Google Antigravity（反重力），告别第三方代理

          过去想把 Gemini 体系塞进多 Agent 工作台，不少人得折腾反代中转。现在在 Orca 里，Google Antigravity（命令行 agy）已经是一等公民，Chat 模式、终端 TUI、Bots 和手机端全线打通。底层走 Google 官方的 ACP 协议，直接拉起本机装好的 agy，没装时 Orca 也能自动拉取托管副本；认证和推理直连 Google 官方端点，不需要任何第三方代理。

         11 月下旬 X 上围绕 Orca 配 Antigravity 刷屏，核心是 Gemini 4 Neon 在长任务里的韧性。Orca 创始人 [@JinjingLiang](https://x.com/JinjingLiang) 在 11 月 23 日到 24 日连发实测：Neon 啃复杂难题（hill climbing）非常稳，别的模型跑久了常要人催一句“继续别停”，Neon 会自己往下推；他还爆料字节跳动内部编程工具就是 fork 的 Orca，看中的正是它对 Antigravity Neon 和多模型的 Chat UI 体验。

三条真实边界必须说透，不替平台打包票“绝对零封号”：

        第一，认证有四条官方路径：Google 个人账号 OAuth、Gemini Enterprise 商业账户、Gemini API Key 和 Google Cloud ADC（v1.4.266 起支持）。

       第二，消费级个人订阅在多 Agent 自动编排里有条款风险。虽然 [@orca_build](https://x.com/orca_build) 在 11 月 25 日表态只走官方客户端和 ACP、绝不伪造请求，但 11 月 16 日 Google AI 官方回复提示：个人消费级 Google AI Pro/Ultra 订阅面向薄客户端人工交互，套进外层自动编排框架仍可能触发风控。稳妥分法是：日常人工开窗口正常对话没问题；一旦挂进无人值守 Bots 或高频编排，直接切到支持的 Gemini API Key 或 Google Cloud ADC，绕开消费级条款争议。

![Orca 原生运行 Antigravity（Gemini 4 Neon High）Chat UI 与消息队列](../images/copperforge-orca-10-advanced-plays/003.webp)

## 三、吃透 Orca 编排 Skill（Orchestrator V3）：把多开变成项目组

          如果只挑一个对我帮助最大的功能，还是 Orca 的编排 Skill。拆开 Orca 内置的 orchestration 技能和 7 份底层文档，它专治普通多开最容易翻车的五件事。

第一，四层状态机代替人脑记进度。Orca 把协作拆成 Run（战情室总目标和收件箱）、Task（带前置依赖 DAG 的工单）、Dispatch（单次派工合同）和底层会话。同一个工单重试两次会产生两个独立 Dispatch ID，交卷同时核对工单号和派工号，迟到的旧消息绝不会串单。

第二，事件驱动唤醒，派完活主控直接休眠省额度。V3 严禁轮询脚本死等：主协调者把任务书发出去就结束回合停下来，等子窗口交卷、提问或异常退出，Orca 再主动叫醒主控。Chat UI 里还能直接看每个子 Worker 的状态卡片。

第三，双轨投递防误按回车。普通脚本直接往别的终端敲字，万一对方正好弹出高危权限菜单，一回车就把危险命令批了。Orca 发给 Chat 的消息直接投递；发给终端 Agent 时，绝不把正文灌进输入框，而是等对方空闲时只发一句“请运行 check 收信”，遇权限菜单自动拦截暂存。

第四，三态防撞车与三连败熔断。Orca 把结局分成 Settled（逻辑结算）、Ended（休眠关闭但发信可唤醒）和 Destroyed（进程确认退出）。子窗口失联或存活不可证时，Orca 禁止当成已退出，不许盲目再起第二个 Agent 改同一份代码撞车；同一重试链连崩 3 次自动熔断止损。

第五，自动清场与跨机联邦。子 Worker 默认支持 4 层嵌套，停父级连带清理子级；临时标签完工 2 分钟自动关闭防窗格爆炸；配对远程服务器后，主协调者会自动找仓库就绪的机器跨机派工，成果自动寄回本机收件箱。

![](../images/copperforge-orca-10-advanced-plays/004.webp)

       外网已经跑出一批硬核案例：开发者 [@jgilbertson47](https://x.com/jgilbertson47) 在 11 月 13 日对比前后两个 21 天周期，用基于 Orca 的编排技能把日均合并 PR 从 6.6 个拉到 25.7 个（作者原文统计增幅 288%，3.9 倍）；工程师 [@ilseccoz](https://x.com/ilseccoz) 在 11 月 21 日分享三层治理，面对 30 多个并发 Agent，他只和 1 个总编排器 HAL 对话，HAL 管 11 个项目 Bot，Bot 派生用完即毁的 Worker，人只拍板花钱、法务、公开发布和审美；

     日常用不用背命令，开启编排后直接在主窗口用中文交代谁干什么、能不能改代码、验收写进哪个文件，Agent 会自己调内置技能派工。照 [@orca_build](https://x.com/orca_build) 总结的混搭来配最顺手：Codex 写后端、Antigravity 改前端、Claude 做架构和审查。这个几乎就是完美的和前两天卡兹克的方法一致了，Orca 可以完美复现。

## 四、Orca Bots 与跨机 Bot 群聊：用已有订阅养常驻员工，先锁安全门

        2026 年 11 月 19 日上线的 Orca Bots，老牌 Hermes 用户 [@otsoa_d](https://x.com/otsoa_d) 点破了本质差异：Hermes 是“Agent 优先”，你去找 Agent 聊；Orca 是“工作优先”，工作区、分支、Diff 和终端都在手边，Bot 是住在你电脑里干活的常驻员工。

        它的架构非常透明。每个 Bot 对应本机一个独立目录，核心是几个可直接编辑的纯文本：SOUL.md 写人设边界，MEMORY.md 记跨会话长期记忆，skills 存通用技能。创建时选好运行主机和引擎，直接复用你本机已登录的 Claude Code、Codex、Antigravity 等 13 款以上订阅及 MCP，还记得 Grok bot 自从不再用 opus5.5 来工作以后大家都觉得不好用了，Orca 的这个就可以避免这类问题。

      本地项目联动也很顺手。Bot 首次启动会自动扫描你在 Orca 里注册的项目和未关 PR；任意运行中的工作区右键还能点“交给 bot…”，写一句目标，把整个工作区连同里面正在跑的 Agent 一起交给指定 Bot 接管。最近上线了跨电脑多 Bot 群聊：点“新建群组”把本机和远程主机上的 Bot 拉进同一房间，在群里 @名字 就能让它们接力讨论、互相提问。

       生态与迁移也已齐备：内置 24 个模板（PR 评审、Bug 调查、安全检查、工作区清理等）；Slack、GitHub、Linear 和 Webhook 走 Orca Cloud 中转，电脑休眠暂存消息最多 1 天，不用开公网端口；Google 套件（Gmail、日历、Drive、Docs、Sheets）则是完全本机直连你自己的 Google Cloud OAuth 应用，不经 Orca 服务器；v1.4.278 新增 ClickUp、Airtable、Todoist、Zapier、Granola、Intercom 6 款一键直连应用；从 OpenClaw、Hermes 或 OpenBot 迁过来有内置导入器，自动屏蔽密钥文件并暂停导入的定时任务防双跑。

         玩法早已跳出纯写代码。日本经营者 [@masa_okamura108](https://x.com/masa_okamura108) 在一台 Mac Studio 上跑 1 个司令塔 Bot、N 个项目 Bot 和 2 个跨项目 PR/安全 Bot，平时只在 Slack 私信找司令塔，每晚 23:00 全体 Bot 自动上夜勤推任务表，上线和外发卡死必须人工批；[@kaonash_](https://x.com/kaonash_) 用 Fable 5.2 当 PM Bot、Opus 5.5 当司令塔、Codex 当审查 Bot 跑铁三角流水线；[@showheyohtaki](https://x.com/showheyohtaki) 直接拿它自动接官网客户询盘出提案书和 Demo，以及推进 YouTube 频道制作。

![Orca Bots 任务清单与 Asked you about 决策协作界面](../images/copperforge-orca-10-advanced-plays/005.webp)

## 五、Orca 移动端：把电脑和服务器装进口袋，专治“等审批空转”

      Orca 也有自己的移动端，官方文档对手机端（iOS 和 Android）的定位很清醒：它不是让你在小屏敲代码的编辑器，而是桌面端和远程服务器的遥控器。

       两个底层设计很省心：一是 OTA 热更新，桌面端一升级，手机页面自动通过配对连接同步最新版，不用等商店审核；二是双通道连接，默认走 Orca Relay 出站加密中转免配置端口，也能直连 Tailscale 或局域网，局域网重连卡死自动切回 Relay。

        现在手机端已经能跨多台电脑统一管工作区，直接建新工作区、逐行看 Git Diff 写 PR 评论、切 Claude/Codex 账号；最近补上了离线消息排队和端侧离线语音听写（iOS 26+ 和 Android）；11 月 24 日 [@JinjingLiang](https://x.com/JinjingLiang) 还演示了手机直接切换 Chat UI 和原生终端；Bots 的 Needs you 队列也进了首页，出门吃饭、散步、坐车时手机震一下，语音回一句或点个批准，家里的电脑和云机就接着跑。但用 Orca Bots 之前，必须第一时间锁死安全边界。

![](../images/copperforge-orca-10-advanced-plays/006.webp)

## 六、自动化探针 + 智能体仪表盘：开三四十个窗口也不瞎

        现在大家都是同时做好几个项目，开三五个窗口挨个切还行，开到三四十个窗口，根本分不清哪两三个在等你审批、哪十几个已经做完、哪几个报错卡死。

         先说状态总控，这里有新老版本差异。“智能体仪表盘”（设置里叫“代理仪表盘”，在“设置 → 实验性”里开）现在收拢成了主界面默认四件套：侧边栏统一状态图元（琥珀色问号代表需要你、旋转代表工作中、绿点代表完成）、Agents Feed 与 Bot Home 的 Needs you 队列、新用户默认开启的极窄图标栏 App Rail 配 工作区卡片和 Cmd+J 秒切，再加上内置 Resources Manager（盯 CPU 内存）、Space Manager（盯磁盘）和 工作区自动清理。

        偏爱 F1 维修墙风格总览的，可以装社区爆款插件 Pitwall（GitHub 上的 sonthh/orca-pitwall）。右侧只读侧栏自动把等授权的卡片顶到最前，用 75% 琥珀、90% 红条预警上下文。注意两个口径：上下文和费用估算目前只支持 Claude Code，且上下文分母按自动压缩窗口算，和自带状态栏百分比不一致，不是 Bug。

         再把重复盯屏交给自动化，四个省钱机关最实用：前置探针（--precheck）到点先跑轻量 Shell 检查，没新改动或没失败 CI 就跳过，零消耗大模型额度；可给单个任务指定便宜小模型跑晨检；内置 watch-pr 一句话挂起盯单个 PR 的 CI、冲突和 Review；在 Chat 里用大白话直接建自动化并出配置卡，厂商宕机还能一句话让 Agent 把全部自动化批量切去另一家模型。

工程师 [@santiago_jsx](https://x.com/santiago_jsx) 11 月 9 日晒的节奏很值得抄作业：工作日早 8:15 自动化扫完 Jira、GitHub、Gmail 和日历排好待办，8:51 到工位直接开工；每张工单开独立工作区，Agent 推进时顺手更新备注行（诊断中 → 修复已提交 → 本地已验证 → 等 Review），需人工确认就标未读，侧边栏自然变实时看板，周五自动结单清场。

![社区热门 F1 维修墙风格监控插件 Pitwall](../images/copperforge-orca-10-advanced-plays/007.webp)

## 七、右键效率全家桶：一键交接智能体、派生会话、/btw 与消息队列

      用顺手以后，每天点得最多的其实是窗格右键菜单里那一排不起眼的按钮。

      交接给智能体（Hand Off）是最救命的一键动作。比如刚用 Gemini 写了一轮架构觉得差点意思，想换 Claude 重构，或者 Claude 撞上 5 小时限流要切 Codex 顶上，右键一点“交接给智能体”，Orca 自动打包当前进度和上下文甩给新引擎接着干；v1.4.258 起连额度耗尽弹窗里也直接带了一键完整历史交接。

      派生代理会话（Fork）专门拿来试错。主线改到一半想试激进方案 B，右键派生会拉出独立顶级工作区分支，把当前对话要点做成可编辑草稿交过去，试砸了直接删，主线不动分毫；Chat 模式下还能从任意一条历史回复直接分叉。

      复制上下文与添加到聊天省掉大片粘贴。在编辑器、Markdown 预览或终端报错里划选一段，右键“添加到聊天”精准塞给工作区任意一个 Agent；“复制上下文”自带路径边界，配上右键的“快捷命令”一键跑常用指令，以及“复制终端 ID / 窗格 ID”让另一个 Agent 自己去读开发服务器报错，几乎不用手敲重复信息。

         Chat 模式里还有三个用过回不去的节奏功能：消息队列，Agent 还在干活时一口气排队塞进 3 到 5 个后续想法，随时拖拽改序或点 Steer 插队转向；/btw 或 /side 旁路提问，主任务跑着大改动时在旁边裂出支线问个小问题，不打断也不污染主上下文；Rewind 时光倒流，发现两轮前聊偏了直接退回那一轮重来。

## 八、Chat 模式与 CLI 模式无缝互切：一套订阅通吃两种习惯

         AI 编程工具一直吵该做图形聊天还是留黑框终端，Orca 两套全做了一等公民，共用你手里的订阅，随时互切。

         2026 年 11 月 2 日的 v1.4.246 里，Orca 原生 Chat UI 正式转正。终端 CLI 模式支持 45 个内置 Agent 目录，原生 Chat 模式通过 3 个专属协议（Claude、Codex、Pi）加 20 个 ACP 协议覆盖了 23 个引擎。进“设置 → AI 能力 → 代理”可以一键全设聊天或全设终端，也能按单个引擎分开配。

        两套模式各有拿手戏。Chat 模式适合看方案和拍板：文件改动折叠成彩色补丁、方案脑暴直接在聊天框渲染可交互 HTML 原型和图表、工具调用变成直观审批卡片、支持排队和回溯；切回 CLI 模式，原生 TUI 快捷键和终端老手习惯原汁原味保留。

           配对好用的内置底座是 AI Vault（代理会话历史）：自动扫描十多款 Agent 的本地原始会话目录，哪怕在 Orca 外面普通终端聊过的记录也会收进来。开启索引后关键词全文搜，拖进窗格直接续聊，Antigravity 还支持从 IDE、2.0 客户端或聊天跨形态续接到 CLI。

## 九、浮动工作区 + Plugins 插件生态：把 Orca 改装成专属驾驶舱

        设置侧边栏里有两个容易划过去、但外网极客已经玩疯的入口：顶部“工作流”里的“浮动工作区”，和底部的“插件（ALPHA 版）”。

        浮动工作区（Floating Workspace）是不绑任何 Git 仓库的全局悬浮面板，macOS 按 Cmd+Option+A（Windows/Linux 按 Ctrl+Alt+A）随手唤出收起，里面常驻终端、浏览器和 Markdown 笔记。最妙的用法是把它当跨仓库“总参谋部”：[@davidfano](https://x.com/davidfano) 11 月 1 日晒图后，[@orca_build](https://x.com/orca_build) 转发定调，把主协调者养在浮动工作区里，不管眼前盯着哪个项目，快捷键呼出就能跨本机和远程派活，完工直接以 HTML 页面或内联图表交报告。中推博主 [@ZJM330](https://x.com/ZJM330) 评价得很准：人只管派活和验收，盯过程交给悬浮窗里的主 Agent。

         Plugins 插件生态一周就涌入上百款社区插件。纯主题、图标、语法包免审批直装；面板插件写零构建 TypeScript/TSX 不用打包，还自带 orca plugin shot 让写插件的 Agent 自己操作界面截图自测；涉及执行代码的插件必须弹出权限清单并核对指纹批准，版本锁死在具体 Git Commit 上。

        五个高热野生插件最能看出想象力：orca-colab 把 Antigravity 订阅里闲置的 Colab Pro GPU 接给编码 Agent，自动起算力跑完关机；Ensemble 把 Claude、Codex、Gemini、OpenCode、Pi 混编进同一个带文件锁防冲突的任务板；Pitwall 做多窗口 F1 监控侧栏；orca-fleet-monitor 把所有远程配对机的 CPU 和内存汇总报警；orca-walkthrough 给 AI 提的大量 PR 打 1 到 10 复杂度分、做成导览卡帮你审。

         更极客的玩法是写十几行插件 Hook 挂在 terminal.send、agent.prompt.before 或 agent.tool.before 上，给所有窗口里的 Agent 装一道统一防火墙：全局拦截危险删除和强制推送，或在每次发 Prompt 前自动注入团队硬规矩，脚本出错还能直接拒绝放行。

## 十、后台无感 Computer Use + 内置手机模拟器 + Chrome 扩展

          最后一个玩法把 Agent 的手伸出终端，去点桌面软件、测手机 App 和配网页后台，而且尽量不打断你自己干活。

        第一块是 macOS 后台无感 Computer Use。普通电脑操控 Agent 一开工鼠标就开始乱飞。Orca 在 macOS 上走后台无障碍通道（本机实测确认支持后台输入与增量树差分），Agent 可以在后台点 Chrome、Blender 等应用，目标窗口不被拉到前台，鼠标指针不动、键盘焦点也不被抢走；它自动拦截 Cmd+Q 和 Alt+F4 这类致命退出快捷键，每次动作只回传无障碍树里变更的几行，省下大量 Token。

        第二块是内置手机模拟器（设置 → 工作流 → 手机模拟器）。直接把 iOS Simulator（macOS 走 serve-sim）和 Android 模拟器/真机（跨平台走 adb 与 scrcpy，支持无头 Linux 服务器）串流进工作区旁边的分屏，Agent 用统一的 0 到 1 归一化坐标点击、滑动、装 APK、抓 logcat、读无障碍树。

         第三块是转正的内置浏览器 Chrome 扩展与本地加密密码库。可以直接从 Chrome 商店装 1Password、Bitwarden，也能把 Chrome 密码导入系统密钥链加密保存。配好测试后台登录后，就像 [@davidfano](https://x.com/davidfano) 示范的那样，交代一句“用你的 Orca 浏览器帮我配好 Sentry”，让 Agent 自己在分屏里把网页配置点完。

        跑高危实验需要比 Git worktree 更彻底的机器级隔离时，实验功能里还有每工作区一次性沙箱（Per-Workspace Environment Recipes）。推友 [@ravidsrk](https://x.com/ravidsrk) 点出原因：worktree 只隔分支，挡不住 Agent 碰本机文件；在主分支 orca.yaml 写好创建、挂起、恢复和销毁脚本，就能对接 Vercel Sandbox、Fly、Modal 或零云成本的本地 Docker over SSH，每个新工作区秒起干净环境、删掉自动销毁停费。记一个官方防坑点：云沙箱要做两层快照，打基础快照前绝不能先跑 orca serve，不然会把同一套配对密钥固化进镜像，后面克隆出的每台虚拟机都会撞车。

## 我的一些落地使用建议

1. 首先配置好 Orca 的远程服务器，跑通 Tailscale 加远程 Orca 服务器和浏览器隧道，实现多 mac 的统一调度，直接在一个电脑可以看到所有的工作情况；

2. 安装好移动端，随时随地可以查看所有 Orca 终端的工作情况，而且操作很方便；

3. 把把 Orchestrator V3 编排设为常规打法，配好 Pitwall 或状态图元加 Needs you 队列，把高频巡检做成带 --precheck 探针的自动化，手机端扫个码消灭卡审批空转

我们的精力是有限的，不可能去测试和使用所有的软件，Orca 基本上就是代表了 AI Native 的工作范式，再次强烈建议高强度使用。

## 相关页面

- [[sources/copperforge-orca-multi-agent-orchestration-guide]]
- [[sources/copperforge-orca-mastery]]
- [[patterns/orchestrator-pattern]]
- [[sources/liuxiaopai-orca-worktree-first]]
