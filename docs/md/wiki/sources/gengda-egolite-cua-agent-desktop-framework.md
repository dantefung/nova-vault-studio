---
title: "逸尘：Ego-Lite + CUA 构建 Agent 桌面底层操作系统"
date: "2026-12-06"
source: "X/Twitter"
author: "逸尘 (@gengdaJ)"
url: "https://x.com/gengdaJ/status/2129404586700230959"
coverImage: "../images/gengda-egolite-cua-agent-desktop-framework/001.jpg"
---

# 逸尘：Ego-Lite + CUA 构建 Agent 桌面底层操作系统

> 把 Codex LCU、Vercel Agent-Desktop 打入冷宫，改用 Ego-Lite + CUA。Ego-Lite 是给 Agent 操作的浏览器，Space 功能可无限开（5 个 Chrome 账号 × 每账号 5 窗口=25 个 Space），能后台并行操控多个 Space（实测自动完成 8 个谷歌账号的 Cloudflare 注册），一个 Space 最多 8 窗口。CUA 兜底桌面端自动化，后台并发多个虚拟光标操作原生 App/iPhone 镜像；用土豆姐「加快 100 倍」提示词后 Carbon 快约 10 倍。底层框架：优先原生接口/CLI → ego-Lite 后台并发 → CUA 操作桌面 → LCU 兜底，加应用互斥锁和防抢鼠标。另附 agent-desktop-router（三层自动化+浏览器按 Cookie 分流+防误触守卫）、yichen-worldforge-3d（3D 世界 Skill）、Seedance 2.5 实操。14 条短链还原，2 张配图。

<!-- more -->

如果你在使用任何 Agent，请无脑安装 Ego-Lite 浏览器+CUA！

这两个东西组合起来，提升的效率十倍不止！！！我已经把 Codex 的 LCU 和 Vercel 的 Agent-Desktop 打入冷宫了。

这两玩意儿到底变态在哪？😱

一、Ego-Lite

Ego-Lite 是一个给 Agent 操作的浏览器。后台工作不抢鼠标，人也能随时介入。最恐怖在于它的“Space”功能。理论上来说内存够大就可以无限开 Space，可以是一个 Profile，也可以是一个 Profile 并行开的多个窗口。

举个例子。假设你有五个 Chrome 账号，你既可以选择每一个 Chrome 账号开一个 Space（总共 5 个），也可以选择一个 Chrome 账号的五个窗口同时开五个 Space（总共 25 个）。

Ego-Lite 更炸裂的是——能在后台并行操控多个 spaces！我让它去帮我把 8 个谷歌账号的 cloudflare 同时完成注册，实测自动完成！没有任何人工介入，也不影响我在前台做别的工作！

唯一需要注意的一点⚠️一个 Space 一次性最多开 8 个窗口，让 Agent 在同一个 Space 进行复杂工作的时候，记得让它合理规划窗口使用。

二、CUA

然后 CUA 专门来兜底和补足桌面端应用的自动化操作，他能在后台并发多个虚拟光标操作整台电脑——Ego-Lite 兜底、剪映 AE 等原生 App、iPhone 镜像等。

特别是操作 iPhone 镜像这块，本来的 CUA 可能还没有 Codex 开 Computer Use 的 terra6.1fast 快，但是用了土豆姐的提示词“加快 100 倍”之后，Carbon 真的给我快了有 10 倍（用上 terra6.1fast 估计真能到 100，模型思考占了很长时间）。。。

然后你就能用 iPhone 镜像非常丝滑得切换 Apple ID 了，以后别再傻乎乎自己切换多个 Apple 账号，取消 Claude 订阅了，别问我是怎么猜到的😅。。。

三、我的 Agent 底层操作框架

加入了 Ego-Lite 浏览器和 CUA 之后，我的整个操作系统的底层框架也就构建完成了，现在效率真的是起飞——

优先原生接口和 CLI，然后 ego-Lite 后台并发，CUA 操作桌面端软件，LCU 进行兜底。同时加入应用互斥锁和抢鼠标等强制操作。

这一套系统让你提效十倍，我真没开玩笑，你甚至能把银行卡密码和所有账号密码告诉你的 Agent，那你提升百倍效率我也不意外了🤣

然后，老规矩吧，直接开源给大家。

GitHub 仓库地址：https://github.com/mcncarl/agent-desktop-router

Ego-Lite 浏览器：https://lite.ego.app/

CUA 开源仓库：https://github.com/trycua/cua

把我自用的桌面 App 和浏览器分工方案开源了——agent-desktop-router。

一套配置同时接入 Codex、Claude Code 和 Antigravity，后台干活不抢鼠标、省掉大半截图 Token、自动给不同 Agent 分配最佳自动化操作路径。

⓵ Agent 自动操作本地 App 时，分三层处理

第一层原生接口：AE 跑 ExtendScript、剪映改草稿文件、Obsidian 改本地 Markdown、飞书和企微走官方 CLI

第二层结构化后台：Obsidian、企业微信、访达和各软件菜单栏用 agent-desktop 读无障碍树静默点，不抢鼠标焦点

第三层视觉兜底：只有剪映自绘导出面板、AE 弹窗、FocuSee、iPhone 镜像这类读不到树的地方，才切 LCU（Codex 的 Computer Use）截图点击

⓶ 浏览器按 Cookie 状态自动分流

1. Codex / Claude Code（已同步 Chrome 登录态）：无论是否登录，网页一律优先走各自内置浏览器
2. Antigravity（内置浏览器为独立沙盒）：免登录走内置浏览器；需登录态时用 agent-desktop 单开专用 Chrome 窗口并锁死 window-id，和自己正在看的窗口互不打扰

⓷ 执行前防误触安全守卫，主要防止误触微信类 App

直接在 Hook、CLI 入口和 Swift 窗口探针设卡，实时反查元素 PID、窗口归属与点击坐标叠放层：

默认拦死微信、iMessage、WhatsApp、Telegram、1Password、钥匙串和系统通知中心。

支持白名单剥离：要从拦截目标里面隔离的要单独加白名单。比如网站的微信公众号文章、微信读书 App 等和微信有关的网站/App。

⓸ 多端共用视觉引擎 + 一句话接入

电脑只装一个官方 ChatGPT 桌面端，靠 LCU 把同一套 Computer Use 引擎引给三端共用，带 Touch ID 逐应用授权

开源地址和底层组件放评论区👇

![](../images/gengda-egolite-cua-agent-desktop-framework/001.jpg)

![](../images/gengda-egolite-cua-agent-desktop-framework/002.jpg)

Orca 和 T3 也可以用这套操作系统，但是我个人不建议小白使用这俩多 Agent 协作工具，可以静待花开https://x.com/gengdaJ/status/2129211472639324609

如果你最近想尝试 T3 或者 Orca，但是下载下来还一脸懵逼，推荐看看黄叔这个视频，我从头看完了，这是我见过思路最清晰、小白最容易理解的版本。

说说我最近试用 Orca 的一些感受，先说坏处：

1. 这玩意儿目前绝对是不适合普通人的❗️普通选手折腾好任意一个 Agent（Codex、Claude Code 或者 Antigravity）足矣，没必要跟风。这个需要配置的东西相对来说太繁杂了，只有需要多 Agent 协同的进阶玩家可以试试。

2. Orca 整个还在一个发展阶段，并不是特别成熟。交互 UI 方面相对御三家的桌面端来说，还差的太远，看 Orca 写的文档我真的很难受，比 Codex 还难受，明明是用 Carbon 写的。。。

3. 需要有多家订阅，成本较高。正常来说，普通选手订阅一个 Agent 每月支出成本就比较高了，同时能拥有御三家且能跑 Teamwork 的，我觉得使用 Orca 可能有一定价值。但是正常来说三家都是有 CLI 的，也可以相互调用，比如我就喜欢让 Claude 主控，然后接入 antigravity cli 和 codex cli，同时进行工作。

但是，优点确实也有不少。

1. 如果你没有 Claude 官方订阅，Orca 支持导入 API，且能够显示成桌面端的 UI 样式。

2. 支持同时导入多个 Agent 的多个账号订阅，氪金玩家狂喜。

3. 集成了 Antigravity 所有好用的/指令，比如/swarm、/teamwork。然后自己的/orchestration 也能调度多个 Agent 工作。

4. 多 Agent 统一管理，不用切换窗口，而且自带移动端。

5. 项目式工作，比较方便管理很多对话。其余三家 Agent 的对话管理就比较杂乱。但我觉得这也许对小白来说不算是什么优点。。。

https://x.com/gengdaJ/status/2129156073143849104

把我自用的 3D 造世界 Skill yichen-worldforge-3d 正式开源了！直接丢给 Claude Code / Antigravity / Codex 就能做出炫酷的 3D 世界🥳

下面这支 2K《重庆赛博微缩世界》，就是接上 Skill 后让 Step 5（之前匿名的 HungerG）从零跑出来的——

36 枚咬合齿轮、7 色景泰蓝珐琅配赛博霓虹和 6 件地标精模，然后用加纯代码控 Blender 自动组装，连配乐和音效都一键配好！

GitHub 开源地址：https://github.com/mcncarl/yichen-skills/tree/main/yichen-worldforge-3d

不用懂代码和 Blender，做几道选择题就能造出自己的 3D 世界。

Skill 里已经内置好了开工选型、7 层场景隔离底座（写实城市和微缩机械沙盘都能搭）、多平台资产对接、AgX 防泛白配色、物理运镜质检和防崩续渲。

而且实测过程中造 3D 真没必要非用 Opus 5.5，Step 5 跑长程任务相当给力，我全程只定好风格和几个 /goal 就跑完了。

而且 3D 世界造的好不好，关键就在视觉预检！

Step 5 连轻轨转偏了 90 度、强光把霓虹冲白，都能自己看图发现问题，然后改好脚本，720 帧原生 2K 渲染 58 分钟就跑完了，总共才花费 1.34$。

另外，用 Agent 写代码做 3D 最麻烦的 4 件事，我都用 Skill 帮你解决好啦，放心去肝就完事：

1. 怕盲目渲染烧钱，你只需要选精细度档位：以前没经验渲大场景经常一渲染就十个小时起步、狂烧积分。。。所以 Skill 先算屏幕像素预算——远景走免费程序化、近景主角才调精模（这支片子只用了 6 个精模），先看几张 2K 定妆图确认光影配色，再用纯 GPU 提速跑全片。

2. 怕违反物理逻辑，你只需要选择风格：不管是写实山城还是这种 36 枚齿轮咬合的赛博机械沙盘，都内置了模型自动接地、导入轴向核验和全场景物理质检，拦死穿模、悬空、模型侧翻和遮挡。（写实城市、赛博机芯、立体折纸等）

3. 怕运镜不够丝滑，你只需要选择运镜风格：内置平滑轨迹、零翻滚舒适限制、多机位防动态模糊拉丝和全场景防撞检测。

4. 怕 3D 平台额度乱，你按预算勾就行：自动查余额列出价格，而且免费档也给你安排好啦～Poly Haven 的 4K 材质光影全免费，有 Tripo、Meshy、Scenario 或混元 3D 额度按需接入，失败自动降级，混元是有免费额度的！

现在不管是城市类 3D 大片，还是这种微缩 3D 世界都能直接做，后续也会拓展到网页 3D 和游戏板块，作为我的 3D 资产大本营，欢迎大家来给我点个 Star🌟

https://x.com/gengdaJ/status/2128684150706393404

离谱😳颠覆影视行业的 Seedance 2.5 现在就和不要钱一样，原本的一倍积分直接生成 6 倍视频！

这条战斗风格动漫影片就是用 Higgsfield 上面白菜价的 Seedance 2.5 （年付 Ultra 三折，百分百返还积分）跑出来的，提示词非常简单：

一镜到底航拍，13 秒，一条橙色鬃毛的绿龙俯冲掠过樱花环绕的日本城堡。镜头贴着龙背一路跟拍，它朝一名骑白鹤、披紫斗篷的武士喷火，白鹤的羽毛随之起火。最后一帧：一根燃烧的羽毛在河谷上空飘落。

为什么说 Seedance2.5 牛逼，全是细节👇

1. 一镜到底连贯感：整整 13 秒不切镜、不拼接，镜头全程死死贴着绿龙，不会给人画面跳出感。
2. 宏大场面运镜丝滑：城堡、山谷和整片樱花林同框，高速运镜下画面一点没有崩。
3. 火焰的燃烧规律：火苗引燃羽毛后，羽毛是一根一根烧起来的，没有糊成一团。
4. 人物穿着的一致性：穿过浓烟和动态模糊，武士的铠甲和斗篷依然保住原来的形状。
5. 收尾的艺术：一根燃烧的羽毛在河面上方飘落，安静尾帧，堪称留白的艺术。

Higgsfield 现在的 Seedance 活动简直壕无人性😂年付 Ultra 套餐最高直降 70%，比我当时黑五买的还便宜。。。

而且 Seedance 2.5 生成最高还能 100% 返积分。一条 13 秒 1080p 的镜头，从差不多 9 美元直接压到 2.7 美元左右，这些积分还能返回来接着用。同样的预算，直接跑出 6 倍的视频量。

## 相关页面

- [[sources/pluvio-orca-with-cua-ego-lite]]
- [[sources/vikingmute-lcu-cua-driver]]
- [[concepts/multi-agent-remote-control-layers]]
