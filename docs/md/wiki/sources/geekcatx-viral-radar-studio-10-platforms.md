---
title: "知识猫：给一人爆款工作台装上全自动爆款雷达（10 大平台 + 零主号风控）"
date: "2026-12-30"
source: "X/Twitter"
author: "知识猫 (@GeekCatX)"
url: "https://x.com/GeekCatX/status/2138224586307379673"
coverImage: "../images/geekcatx-viral-radar-studio-10-platforms/001.jpg"
---

# 知识猫：给一人爆款工作台装上全自动爆款雷达（10 大平台 + 零主号风控）

> 知识猫 手把手搭一套零主号风控的全自动跨平台爆款扫描雷达：Antigravity + Glasser 服务端数据层 + FxTwitter 免费复查 + 开源 popost，串进本地零依赖工作台 viral-radar-studio（MIT 开源）。不登个人社媒账号、不读本地 Cookie、按平台半衰期定时巡检；一次实跑扫完 10 大平台抓回 219 条真实数据，自动清掉 125 条老帖水帖、留下 94 条近期起量黑马。附分平台控窗策略、端到端实战案例、2.1 版算法监控升级与可直接复制的 Prompt。

<!-- more -->

先说结论：做内容最值钱的从来不是跟在别人屁股后面卷剪辑手速，而是提前 12 小时自动截胡刚起量的全网爆款。这篇文章手把手带你搭一套零主号风控的「全自动跨平台爆款扫描雷达」——把 Antigravity + [@Glasserai](https://x.com/Glasserai) 服务端数据层 + FxTwitter 免费复查 + 开源 popost 串进本地零依赖工作台 [viral-radar-studio](https://github.com/gnipbao/viral-radar-studio)（MIT 开源），不登个人社媒账号、不读本地 Cookie、按平台半衰期定时自动巡检，从全网抓爆款、0 成本查增速、源码深度排雷到拆解改写成稿一条龙跑通。

先摊开今天实跑的一组真实巡检结果：

- 一口气扫完 X、TikTok、YouTube Shorts、Instagram Reels、Reddit、Threads、GitHub Trending、抖音低粉指数、B 站、小红书 共 10 大平台、抓回 219 条 带播放、点赞、收藏与粉丝数的完整真实数据，全部 10 次请求 100% 成功，按次透明调用、免各平台月度订阅、全程零主号登录；
- 叠加我针对每个平台生命周期写的「时效 + 起量双护栏」，自动清掉 125 条 几个月前的置顶老帖和几赞未起量水帖，精准留下 94 条近期起量黑马；
- 从刚抓出来的黑马里顺手挑了 1 条抖音低粉爆款，10 分钟跑完了「雷达发现 → popost 6 积分解析原片 → 深挖 GitHub 开源源码排雷 → 改写 X 实测帖」全链路；
- 这两天顺手把工作台迭代到了 2.1 版：新增 $0 直连监控 X 开源核心算法仓（xai-org/x-algorithm）反推内容产出配比、爆款对标博主监控与账号双层健康体检，并把拆解模块升级成「popost 逐镜分镜拆解 + 5 大算法二创打法自动匹配」。

之所以专门把这套自动扫描雷达做出来并开源，也是为了补齐上周那篇[《用 Antigravity + Gemini 4 + 开源 popost 从零搭建「一人爆款工作台」》](https://x.com/GeekCatX/status/2133515477662253513)留下的最后一块短板。

引用推文：知识猫 (@GeekCatX)

https://x.com/i/article/2133510474591559680

https://x.com/GeekCatX/status/2133515477662253513

上篇收藏很快冲破一千后，后台和社群里聊得最多的，全卡在最前面这一步：

「猫哥，工作台后半段确实爽——扔一条链接进去，分镜、音效、复刻改写一条龙。可最前面那一步，『刚起量的好对标到底去哪找』，我每天还是得抱着手机挨个刷 X、TikTok、抖音、小红书和 GitHub，刷到的时候全网早抄烂三轮了。」

说白了，之前的工作台只自动化了「生产后半段」，最值钱的上游「自动扫描雷达」还是纯手工作业。这篇不聊虚架构，直接把怎么搭建整套自动雷达、10 平台真实实跑效果、踩坑逼出来的「分平台控窗策略」、端到端实战案例、2.1 算法监控与拆解升级，以及开源代码和可直接复制的 Prompt 全部摊开，你今天就能照抄跑通。

### 一、为什么你的一人工作台总慢半拍？先看 2.0 全链路骨架

复盘过去半年我在 X 和国内平台起号的经历，内容选题真正容易翻车的，其实就三个死穴：

1. 靠人肉刷信息流，永远在吃三手冷饭：你在国内平台刷到一条百万赞爆款时，海外 X、Reddit 或 GitHub 往往早在 48 小时前就爆过了。
2. 只靠普通公开网页搜索，结果太不稳定：以前试过直接让 Agent 联网搜爆款，搜出来的经常杂乱、过时，最要命的是缺精确的播放量、点赞、收藏和作者粉丝数，根本分不清是百万大 V 的惯性流量，还是小号打出来的真正黑马。
3. 拿自己主号挂本地爬虫或 Cookie，风险太高：经历过账号安全惊魂的人都懂，用自己主力号去高频刷抓取，轻则限流、重则封号，为了省点调研时间搭上主号完全划不来。

所以搭这套 2.0 自动爆款监控雷达 时，我给自己定死了三条铁律：全程零主号登录、每一笔花费精确可溯源、发现到复刻不出工作台。整条链路拆成了 4 层：

![](../images/geekcatx-viral-radar-studio-10-platforms/002.jpg)

一人爆款工作台 2.0：从自动爆款监控到测评复刻全链路架构

跑起来的实际本地工作台界面长这样——打开浏览器首屏就是「自动爆款监控雷达」，顶部管监控规则和免费深读，下方直接按黑马爆率分把近期真正在起量的跨平台选题推到你眼前：

![](../images/geekcatx-viral-radar-studio-10-platforms/003.jpg)

自动爆款监控雷达本地工作台全景实拍

### 二、零主号风控怎么落地？Glasser 数据接入层 + FxTwitter 免费补刀

为了同时兼顾「多平台真数据」和「对创作者主号零影响」，我把采集与生产彻底拆给了三个各司其职的工具：

1. 上游全网发现层：[@Glasserai](https://x.com/Glasserai)（给 Agent 用的服务端数据接入层）
   它是专门给 Antigravity、Claude Code、Codex、Cursor 这类 AI Agent 接外部付费数据源的统一接入层——按次付费（pay per call），没有各平台单独的月度订阅费。最关键的是，所有查询都在服务端完成，完全不需要你登录自己的 X / TikTok / Instagram / 抖音 / 小红书账号，也不读取浏览器 Cookie，从根源上杜绝主号风控。
   实测一口气跑完 10 大平台全程丝滑稳定、免去各平台动辄几十上百美元的独立月费订阅；如果你也想拿自己的赛道直接跟着跑一遍，可以先通过我的专属链接注册领取 $1 免费 credits，把 [@Glasserai](https://x.com/Glasserai) 接进你的 Agent 直接上手：
   👉 通过我的专属链接注册领 $1 免费 credits 入口[：https://link.glasser.ai/GeekCat](https://link.glasser.ai/GeekCatX)X （通过此链接注册即可领取 $1 免费 credits，接进 Agent 即可直接开启跨平台实测；跑顺之后按自己赛道的关键词数量和巡检频率灵活按量扩容，后面我会把原封不动的 Prompt 贴出来给你复制）
2. X 免费深读与增速复查层：FxTwitter（api.fxtwitter.com，$0 免费免登录）
   用数据工具最讲究精打细算。FxTwitter 是公开免鉴权接口，缺点是不能做关键词搜索和热榜发现（只能查已知推文链接或单用户主页），但拿来做二次精读堪称神技：
3. Glasser 负责「发现」：全网按关键词和点赞门槛捞出刚冒头的海外 X 爆帖；
4. FxTwitter 负责「免费深读 + 流速复查」：遇到重点推文或 X Articles 长文，点工作台卡片上的「⚡ FxTwitter 复查」，$0 成本直接拉回最新浏览、收藏、X 长文标题摘要，并自动对比上次快照算出实时流速。

今天实测时，我对雷达排第一的一条海外爆帖（[@dummerspast39](https://x.com/dummerspast39)）隔了不到 2 分钟点了下 FxTwitter 免费复查，当场就抓到真实增量 +282 浏览 / +2 赞（折算实时流速 5,640 览/小时），一分钱没多花。

5. 下游解析与复刻层：popost CLI（已内置在工作台）
   Glasser 返回的 X、TikTok、YouTube、Instagram、Reddit、Threads、抖音、小红书、B 站链接，全部在 popost link platforms 原生支持的 14 个平台名单里。在雷达里看到眼馋的黑马，点一下「🎬 popost 拆解」，原片与分镜直接落盘。

### 三、踩出来的真经验：为什么全网统一「抓近 7 天」一定会废掉？

刚开始跑完第一轮 219 条 真实跨平台数据，我本来挺开心，结果打开明细一看，直接踩出了三个特别真实、平时没人讲的坑：

- X 平台：哪怕搜近期热帖，依然混进了发布于 148 天前 的老置顶贴；短帖在 X 上两天就已经过气了，看一周前的短帖根本抢不到首发窗口。
- Instagram Reels & 小红书：相关性或热门排序接口本身不带严格的天数裁剪，20 条 IG Reels 里竟然有 19 条是几个月前（甚至 210 天前）的老视频，小红书 20 条里也有 19 条超过两周。
- B 站 & Threads：第一轮 B 站我顺手选了 most-saved（按最多收藏排序），结果抓回来的 20 条全是 1 年到 4 年前的老合集课；而 Threads 虽有 18 条都在近 3 天，但其中 19 条是只有几赞的未起量水帖。

这轮实测直接逼出了整套工作台最值钱的工程升级：「11 通道分平台生命周期窗口 + 独立巡检频率 + 起量底线」。

简单说，不再让所有平台绑在同一个定时器上傻扫，而是按每个平台的内容半衰期和算法进池规律分层控制：

![](../images/geekcatx-viral-radar-studio-10-platforms/004.jpg)

11 通道分平台生命周期窗口与独立巡检频率速查

具体有几个特别反直觉、但一用就回不去的细节：

- 把 X 拆成双轨：X 短帖 锁死 48 小时、起量线降到 35 赞防漏早期爬坡苗头，每 4 小时 高频巡检一次；X 长文 单独开一条通道专筛含 x.com/i/article 的深度长文，窗口给足 7 天、每天只扫 1 次。
- 慢热平台千万别贪短：TikTok 常在第 2–3 天进大流量池翻红，YouTube Shorts 推流也偏慢热，抖音指数库官方本身就有约 2 天入库延迟——这几个平台如果硬压到 24 小时，反而会漏抓大量还没进池的潜力股，锁 7 天最稳。
- B 站改用 newest 排序 + 14 天护栏，彻底告别几年前的老教程；Instagram / 小红书 保持高互动检索，靠后端 14 天时间戳硬护栏把旧帖挡在门外。

在工作台里点「⚙ 分平台窗口与频率」，11 个通道的「抓几天 / 巡检间隔 / 起量赞线」随时可以按你自己的赛道微调：

![](../images/geekcatx-viral-radar-studio-10-platforms/005.jpg)

分平台生命周期窗口与独立巡检频率配置弹窗实拍

把这套新护栏直接套回刚才实跑的 219 条原始数据 上重算了一遍，降噪效果肉眼可见——自动踢掉 125 条超窗老帖与未起量水帖，精准筛出 94 条高纯度近期黑马。下面这张就是 10 个平台每一路真实的抓取命中与护栏过滤对照表（对应本次 Glasser 官方实跑 Task tsk_4834c277d088cc2b，10/10 全部 COMPLETED，可在控制台一键生成公开分享页逐条核对）：

![](../images/geekcatx-viral-radar-studio-10-platforms/006.jpg)

全 10 平台真实实测命中与时效起量护栏过滤对比

按这套「分平台自适应频率」长期挂机，最大的价值是把每一次数据调用都花在刀刃上：高频紧盯 X 短帖（每 4 小时）和 Reddit（每 6 小时）抢首发窗口，慢热平台按日频稳步巡检。前期通过[我的专属链接](https://link.glasser.ai/GeekCatX)领取的 $1 免费 credits 就能把整套链路跑通验证；跑顺之后，完全可以按自己的业务节奏放开挂上 5–10 个细分赛道关键词、拉大抓取量、叠加高频对标博主追踪与深度检索——全按实际用量透明计费，随用随扩，也不用替任何用不上的数据源交固定月费。

顺手晒 4 条这次实跑里雷达自动浮上来的近期高纯黑马（全是真数据带链接，换作人工刷手机几乎不可能同一天全抓齐）：

- X 超低粉黑马（1.7 天前 · 破圈 650.8×）：[@alexpursue](https://x.com/alexpursue) 不到 500 粉打出 30.3 万浏览、4,181 赞 — 15 open-source repos that turn your AI agent into a motion designer；
- X + Reddit 跨平台共振大瓜（10–34 小时内同时引爆）：X 上 [@dummerspast39](https://x.com/dummerspast39)（4.6 万粉）1.4 天冲到 179.3 万浏览、16,811 赞、8,454 收藏，同一话题在 Reddit r/DeepThoughts 17.5 小时内也冲出 8,421 赞；
- GitHub Trending 单日飙升开源神源（自动捕获）：NVIDIA/NOCA 今日单日暴涨 +2,957 Stars（英伟达开源 Computer-Use Agent CLI），kalil0321/reverse-api-engineer 今日 +851 Stars；
- TikTok & 抖音低粉高赞黑马：TikTok [@promptifexappofficia](https://x.com/promptifexappofficia)l（1 万粉）1.8 天冲出 23.3 万播放、1.17 万收藏（60 AI agents working inside Claude Code）；抖音 @方木讲 workbuddy（仅 6,222 粉）打出 23,168 赞。

### 四、端到端全链路实测：10 分钟把一条抖音低粉爆款打磨成 X 硬核排雷帖

光有监控列表还不够——如果只是把别人爆款搬过来洗稿，不仅没价值，现在在 X 上也很容易撞原创激励红线。

所以我把工作台后半段也彻底打通成了 5 阶段全链路看板：选题池 → 深度测评 → 拆解复刻 → 改写成稿 → 已发布。下面用今天下午我亲手跑通的一条真实案例，演示整条链路怎么在 10 分钟内把一条抖音低粉爆款拉高一个维度：

![](../images/geekcatx-viral-radar-studio-10-platforms/007.jpg)

真实全链路实战：从抖音低粉爆款到 X 硬核排雷帖

整个过程极其丝滑，全在工作台一个页面内完成：

1. 雷达自动捕获：抖音低粉池里冒出一条 [@Eyiyyds](https://x.com/Eyiyyds) 发于 12 月 20 日的视频《Muse 视频额度不够用？这个开源神器帮了我大忙！》，5,270 赞、4,072 收藏、1,756 转发——收藏点赞比高达 77%，典型的极高刚需实用贴。
2. 一键喂给 popost 拆解（6 积分）：在雷达卡片直接点「🎬 popost 拆解」，免登录拉回 66 秒无水印原片和字幕。1 分钟看明白原片讲的是一款叫 「叠号」 的多账号客户端，用来切 Meta Muse 小号和画布生视频。
3. 转入 5 阶段看板做源码深挖与排雷（差异化核心）：把这条内容推到工作台的「选题 → 深度测评 → 拆解复刻」5 阶段看板，直接去扒了它的 GitHub 真实仓库 ldjx7/multi-agent-account-manager（Rust + Tauri 2，上线刚满月就冲到 1,923 Stars，昨天刚发 v0.9.13）。结果一查源码和 README，当场挖出两个原视频完全没讲的大真相：
4. 隐藏极客杀手锏：原视频只夸它切号方便，完全没提它桌面端自带 127.0.0.1 本地 MCP 服务（Bearer 鉴权不暴露 Cookie），能直接把多账号能力接进 Antigravity / Claude Code！
5. 必须帮兄弟排的雷：原视频一口咬定「完全免费开源 + 内置无限画布」，但 README 白纸黑字写着「无限画布标为 (Pro)，官方 Releases 可能含闭源 Pro 模块」，且顶部挂有第三方成品号赞助商——实测务必先拿隔离小号试水，绝不能裸接主力号。
6. 直接在测评工作台出 X 帖成稿：点开看板卡片上的「📝 测评/改写」，把开源链接、真测亮点、排雷红线填进结构化表单，一键生成带人味的 X 实测帖草稿准备抢发：

![](../images/geekcatx-viral-radar-studio-10-platforms/008.jpg)

5 阶段选题到测评到复刻全链路看板实拍

![](../images/geekcatx-viral-radar-studio-10-platforms/009.jpg)

结构化深度测评与 X 帖改写工作台弹窗实拍

另外我也顺手把「账号管理 & 双账本」彻底做实了：每个运营账号支持完整编辑、按账号一键反查名下选题进度，X 主号还能直接点「⚡ FxTwitter 免费同步」$0 成本拉回最新实时粉丝数和推文数（下方截图里 [@GeekCatX](https://x.com/GeekCatX) 实时同步的 41,808 粉就是刚免费拉回来的）；底部左右两张账本把 Glasser 的每一笔精确 USD 花费（带官方 Run 溯源） 和 popost 积分消耗 摊得明明白白：

![](../images/geekcatx-viral-radar-studio-10-platforms/010.jpg)

### 五、工作台 2.1 进阶升级：X 公开算法监控 × 爆款对标博主 × 拆解能力全面进化

把上游自动监控雷达跑顺之后，我在实际日更时又撞上三个更深的问题：抓回来的爆款那么多，到底哪种形态在 X 上最吃推荐？怎么盯住头部爆款对标博主的最新起量动作？拿到一条好爆款，怎么拆解才不会做成平庸搬运？

于是这两天我直接把工作台升级到了 2.1 版（12 项核心单测全部跑绿），把下面这 3 块硬核能力和 1 个轻量辅助台焊进了同一套本地零依赖工程里：

![](../images/geekcatx-viral-radar-studio-10-platforms/011.jpg)

从公开算法源码到爆款产出：工作台 2.1 闭环升级图谱

1. 基于 X 公开核心算法仓，实时监控“受算法影响的内容产出”

做 X 内容与其听各种玄学流量课，不如直接盯死 X 官方开源的 Rust 生产算法仓 xai-org/x-algorithm（35,007★）。我在工作台里加了一套零依赖算法监控模块（lib/x-algo-monitor.mjs + lib/x-growth-engine.mjs），每 6 小时 $0 自动同步 home-mixer/params/param.rs、vm-ranker/params.rs、config.rs 与最新提交 Diff，一旦官方调权重立刻预警。

直接看工作台从 2026-12-24 最新提交（303c941）里实时解析出来的几个硬核生产权重，很多旧经验当场就被打脸：

- 真正决定公域放量的高权动作：原生视频触发 PostVideoWeight = 25.0、站外复制链接分享 ShareViaCopyLinkWeight = 20.0、互关深评 Reply + 互关加成 = 20.0（基础 5.0 + 互关 +15.0）、引用转发 QuoteWeight = 7.0，以及点进详情页停留 ContClickDwellTimeWeight = 0.385/s（是信息流划过停留 0.0075/s 的 51 倍）；
- 已经失效的指标与重罚红线：纯点赞权重 FavoriteWeight 已降到 0.708，单靠爽文骗赞很难冲出大池；而负反馈极其残酷，「不感兴趣」罚 -61.8、「静音」罚 -58.8、「举报」直接重罚 -234.0；
- 中小号最后冷启红利：ColdStartFollowerCap = 50,000、ColdStartMaxPostAgeSecs = 7200s（粉丝低于 5 万的号，发后前 2 小时仍享 Thompson Sampling 冷启扶持），配合 AgeFilter = 48h 决定短帖公域保质期。

工作台会自动把这 33 项实时算法权重 × 你的账号粉丝位势（比如 [@GeekCatX](https://x.com/GeekCatX) 目前 41,890 粉，正好还卡在 5 万粉冷启红线内）× 站内爆款各形态中位表现联立推演，直接把“发什么最能涨流”量化成可执行配比：40% 原生实测短视频（15–45s） + 30% 可抄作业 X Articles 长文 + 20% 强观点讨论短推 + 10% 跨平台排雷卡，并死守「正文 0 裸外链（链接命令放一楼）、主帖间隔 4–6 小时」的防衰减纪律：

![](../images/geekcatx-viral-radar-studio-10-platforms/012.jpg)

X 核心算法源码监控与流量涨粉推演面板实拍

2. 爆款对标博主监控 & 账号双层零风控健康体检

全网关键词雷达负责“广撒网捞黑马”，这一次我顺手补齐了「爆款对标博主监控」这条垂直线：

- 在工作台里可以直接维护重点关注的爆款对标博主清单（watchHandles），并在 X 算法面板底部汇总出 X 专属爆款监控明细 Top 20——每条都直接算出算法适配分、语种信息差、藏赞比和破圈倍率，随时点一下 FxTwitter 免费复查实时增速；
- 同时给自己的 X 主号焊上了双层零风控健康体检（lib/account-health.mjs）：Layer 1 用 FxTwitter/VxTwitter 自动容灾巡检粉丝波动、粉关比与富媒体占比；需要深度排查时，Layer 2 可按需调用 Glasser from:[@handle](https://x.com/handle) 实查 Search Ban、近期中位达粉比与藏赞比缺口，第一时间确认账号没被暗限流。

![](../images/geekcatx-viral-radar-studio-10-platforms/013.jpg)

X 专属爆款对标博主监控 Top 20 明细实拍

3. 拆解模块大升级：逐镜深拆 + 5 大算法二创打法自动匹配

这次改动最大的还有拆解环节——从原来只拉原片元数据，升级成了「底层视频深拆 + 算法规律二创拆解」双层驱动：

- 底层素材深拆（popost 深度联动）：在「爆款对标与一键拆解」页里，6 积分解析完 14 平台无水印原片后，可以直接触发 popost video describe 逐镜深度拆解分镜与音轨结构、一键拉起本地编辑器对照预览，并无缝推入 5 阶段看板；
- 算法驱动的「爆款规律库 × 5 大二创打法」自动拆解（lib/x-viral-playbook.mjs）：把高收藏账号沉淀下来的母题规律，连同 5 大可复制二创打法（侧面切入 / 结果先行引用 / 二次曝光 / 一鱼三吃 / 臣服实验）直接写进了引擎。雷达每捞出一条高潜爆款，系统不再只丢给你一条冷冰冰的链接，而是自动拆出推荐打法、命中的算法杠杆、建议内容形态、开头 3 秒钩子公式、评论区互动诱因和一楼交付物，点一下就能切换不同打法一键转进流水线开写。

![](../images/geekcatx-viral-radar-studio-10-platforms/014.jpg)

爆款规律库 5 大二创打法与算法匹配拆解卡实拍

![](../images/geekcatx-viral-radar-studio-10-platforms/015.jpg)

爆款对标与 popost 逐镜深度拆解工作台实拍

另外，为了日常测试顺手，我也在工作台里顺带搭了一个极简的本地 Playground 联调页，方便把刚拆解出来的对标直接塞给模型快速测几句 Prompt 和脚本，省得来回切窗口，这里就不展开细说了。

### 六、3 分钟开源部署 + 可直接复制的爆款监控 Prompt

整套纯净代码（已彻底剥离本地私有数据与凭证，MIT 开源，零第三方 npm 依赖，Node.js 22+ 原生直跑）我已经推到了 GitHub，直接拉下来就能开用：

```
git clone https://github.com/gnipbao/viral-radar-studio.git

cd viral-radar-studio

npm start
浏览器打开 http://127.0.0.1:4330
```

如果你希望配合本机定时任务（macOS launchd / cron）每天全自动巡检，只需要安装一次 Glasser CLI 并登录（与反重力 MCP 共用同一笔余额），跑下面这行命令就能只扫到达各自周期的到期平台，不重复花钱：

```
npm install -g @glasser-ai/cli@latest && glasser login

# 只扫描到达各自独立巡检间隔的平台（X 短帖 4h / Reddit 6h / 慢热平台 24h）

npm run radar:once -- --due-only
```

懒人直用：不装工作台也能立刻跑的爆款扫描 Prompt

如果你手头正在用 Antigravity、Claude Code、Codex 或 Cursor，想直接在自己的赛道亲自跑通一遍全网爆款巡检：

1. 先通过我的专属链接 [https://link.glasser.ai/GeekCatX](https://link.glasser.ai/GeekCatX) 注册账号（通过此链接即可领取 $1 免费 credits），把 [@Glasserai](https://x.com/Glasserai) 接进你的 Agent（支持 [https://api.glasser.ai/mcp](https://api.glasser.ai/mcp) 或官方 SKILL.md）；
2. 把下面这段 Prompt 里的 [AI Agent] 换成你自己的赛道关键词，直接发给 Agent 跑一次：

用 Glasser 帮我做一轮无主号风控的跨平台爆款选题监控（覆盖我的核心赛道关键词，可按需多拆 2–3 个细分词全量检索）：

1. 按各平台生命周期窗口抓取关于 [AI Agent] 的近期真实高互动内容：

   - X 短帖（近 48 小时）：anyapi /twitter.search（query 包含 min_faves:35 -filter:replies since:2 天前）

   - X 长文（近 7 天）：anyapi /twitter.search（query 包含 "x.com/i/article" min_faves:30 -filter:replies since:7 天前）

   - TikTok（近 7 天）：anyapi /tiktok.search_keyword（datePosted: 7, sortBy: most-liked）

   - Reddit（近 48 小时）：anyapi /reddit.search（sort: top, timeframe: day）

   - GitHub 日榜：anyapi /github.trending_repositories（since: daily）

   - 抖音低粉爆款（近 7 天）：tikhub /api/v1/douyin/index/fetch_item_query（date_type: 7, label_type: 1）

2. 剔除超窗老帖和未起量水帖；对 X 命中的 Top 3 帖子，用公开免登录接口 [https://api.fxtwitter.com/](https://api.fxtwitter.com/)`<user>/status/<id>` 补全实时浏览、收藏与 X Articles 摘要；

3. 按「浏览/点赞流速 + 破圈倍率（浏览/粉丝）+ 发布新鲜度」挑出 Top 5 最值得立刻抢先测评或二创的选题，输出：原帖链接、作者粉丝、核心数据、开头 3 秒钩子拆解、以及本次官方 Run 溯源链接。

### 七、最后说 4 句实测边界大实话

老规矩，工具再顺手也要把真实边界摆在明面上，不吹神仙工具：

1. 抖音指数库自带约 2 天入库延迟：抖音低粉指数接口非常好用，适合抓 2–7 天稳定爬坡的赛道黑马，但它不是分钟级实时流；如果要抓几小时内刚发的新热点，可以直接切到抖音实时搜索接口来补齐时效。
2. 小红书直链有时效：接口返回带完整 xsecToken 的直链可以直接喂 popost，但小红书对未登录访客会在链接放久后弹登录墙，抓到好选题建议当天就解析落盘。
3. B 站与 IG/Threads 必须配护栏：前面已经拿真实数据验过了，不加 14 天时间护栏和起量底线，接口默认排序很容易混进半年老帖或几赞水帖，千万别裸跑直接照单全收。
4. 雷达替你抢的是「12 小时信息差」，不是替你做判断：就像上面「叠号」那个案例，雷达 1 分钟把爆款推到嘴边，但真正让你在 X 上拿到高收藏和铁粉信任的，永远是你花那 10 分钟去翻源码、做实测、替读者踩坑排雷的那一口「活人判断」。

开源项目地址再放一遍，觉得实用欢迎去点个 Star 支持，有想加的新平台或新评分指标也可以直接提 Issue：

- GitHub 开源仓库：[https://github.com/gnipbao/viral-radar-studio](https://github.com/gnipbao/viral-radar-studio)
- Glasser 专属链接（注册领取 $1 免费 credits）：[https://link.glasser.ai/GeekCatX](https://link.glasser.ai/GeekCatX)

## 相关页面

- [[sources/ayi-ainotes-omniviral-radar-skill]]
- [[sources/abb6160-popost-skill]]
- [[sources/leaf-sanren-2026-49-long-posts-collection]]
