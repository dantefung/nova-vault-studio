---
title: "AYi：0 成本全网自媒体爆款雷达 Skill 开源（OmniViral Radar，YouTube/TikTok/Reddit/X/小红书/抖音）"
date: "2026-12-29"
source: "X/Twitter"
author: "AYi (@AYi_AInotes)"
url: "https://x.com/AYi_AInotes/status/2137728486328713219"
coverImage: "../images/ayi-ainotes-omniviral-radar-skill/001.jpg"
---

# AYi：0 成本全网自媒体爆款雷达 Skill 开源（OmniViral Radar，YouTube/TikTok/Reddit/X/小红书/抖音）

> 工具帖（OmniViral Radar Skill 开源，0 成本全网自媒体爆款雷达）。覆盖 YouTube/TikTok/Reddit/X/小红书/抖音，实测连跑 10 次跨平台接口实扣 $0.0000。不用写爬虫/不折腾 Cookie 封号/不花几百上千包月买监控软件，跟 Claude Code 或 Codex 说句话就能免费扒穿 YouTube/TikTok 逐字稿和 Reddit 痛点，直出 X/小红书/抖音三端改写看板。实测：8.4 秒拉回一条 65 万播放 3 小时 18 分的 YouTube 全英文大课完整逐字稿；扒出 TikTok 一条 223.5 万播放爆款带时间轴前 8 秒原声开头；Reddit 抓回老哥扒了 8 周日志的吐槽热帖（97.6% Token 全耗在重复重读旧聊天，真正写代码只占 0.36%）；不到一分钟浏览器弹出排好版的本地 HTML 看板。底层接 Monid 刚开放的 Free Social API（Reddit/TikTok/YouTube 搜索、评论和视频语音转写全 $0.00 一次，没有月租）。防扣费规矩焊进 Skill：代码级 $0 白名单硬锁（默认只放行 Reddit/TikTok/YouTube 17 个免费接口，碰付费接口直接物理拦截）、三种模式一句切换（拆百万播前 3 秒钩子/吞英文长课加 Reddit 交叉打假/挖评论区真实买单痛点，全自动出看板）、同一个 Key 按次破国内爬虫关（抓抖音低粉爆款榜/小红书高赞笔记/X 搜索，Monid 里 5200 多个按次接口几厘钱，必须先报价确认才放行）。免费档每个工作区每天限 200 次每小时 50 次，只包 Reddit/TikTok/YouTube 公开内容，个人每天拆爆款筛选题完全够用。安装：npx skills add ayi-ai/omniviral-radar。踩坑提醒：免费额度仅限 Reddit/TikTok/YouTube（50 次/小时、200 次/天），要调 5200 多个按次付费接口抓抖音低粉爆款/小红书/X 记得加 --pro 先看几厘钱报价再跑；网页版大模型丢 YouTube/TikTok 链接经常瞎编，因为默认拿不到视频内嵌音轨转写，这套 Skill 走原生 transcript 转写流连毫秒时间轴都能拉回，撞到删帖 404 报错平台同样记 $0.0000，CLI 里顺手加了链接清洗容错。

<!-- more -->

全体起立！！0 成本全网自媒体爆款雷达 skill 开源了！！

覆盖 YouTube、TikTok 和 Reddit ，以及 X、小红书、抖音！

铁汁们，这套 0 成本全网爆款雷达终于跑通了，

封装成 Skill 直接给大家开源，

实测连跑 10 次跨平台接口实扣 $0.0000。

不用写一行爬虫，不用折腾 Cookie 封号，

也不用花几百上千块包月买监控软件，

跟 Claude Code 或者 Codex 说句话就能免费扒穿

YouTube、TikTok 逐字稿和 Reddit 痛点，

直出 X、小红书、抖音三端改写看板。

这套 OmniViral Radar 我拿 Claude Code 实测跑了一轮，

以前人工翻外网视频加听写整理，随手就是两三个小时。

这次 8.4 秒拉回一条 65 万播放、3 小时 18 分的 YouTube 全英文大课完整逐字稿。

顺手扒出 TikTok 一条 223.5 万播放爆款带时间轴的前 8 秒原声开头，

一上来就拿上条视频 6 播放对比这条 260 万播放抓人眼球。

再去 Reddit 抓回老哥扒了 8 周日志的吐槽热帖，

97. 6% 的 Token 全耗在重复重读旧聊天，真正写代码只占 0.36%，

不到一分钟浏览器直接弹出排好版的本地 HTML 看板。

底层接的是 Monid 刚开放的 Free Social API，

把 Reddit、TikTok、YouTube 的搜索、评论和视频语音转写全做成了 $0.00 一次，没有月租。

以前真正拦住人用通用接口网关的不是不会装，

主要是怕 Agent 抽风误调付费接口偷跑余额，

所以我直接把防扣费规矩焊进了 Skill 里：

→ 代码级 $0 白名单硬锁：

默认只放行 Reddit、TikTok、YouTube 17 个免费接口，碰付费接口直接物理拦截

→ 三种模式一句切换：

拆百万播前 3 秒钩子、吞英文长课加 Reddit 交叉打假、挖评论区真实买单痛点，全自动出看板

→ 同一个 Key 按次破国内爬虫关：

真要抓抖音低粉爆款榜、小红书高赞笔记或 X 搜索，

Monid 里 5200 多个按次接口也就几厘钱，必须先报价确认才放行

最后跟大家说点实在的，

免费档每个工作区每天限 200 次、每小时 50 次，

免费范围只包 Reddit、TikTok、YouTube 的公开内容，

批量矩阵号的高并发我还没拿它跑过，

但个人每天拆爆款筛选题完全够用。

做内容最亏的活是拿自己的时间去替 AI 搬运字幕，

终端一行命令就能装进 Claude Code 或 Codex、 Cursor 以及豆包工作、workbudy 等 agent 都可以：

npx skills add ayi-ai/omniviral-radar

[video](https://video.twimg.com/amplify_video/2137592248846143488/vid/avc1/1920x1080/HDnWksWDf3uCCjjm.mp4?tag=29)

→ 这套 skill 适合谁：用 Claude Code、Cursor 或 Codex 找爆款钩子的创作者，以及需要秒吞英文长课和挖 Reddit 痛点的独立开发者

→ 第 1 步领免费底座（免月租订阅）：试用入口 https://monid.ai/

｜ 免费接口总表（含三大社媒 17 个 $0.00 接口）https://monid.ai/tools/sft

｜ 在 Agent 里发一句 set up https://monid.ai/SKILL.md

→ 第 2 步装开源雷达：GitHub 仓库 https://github.com/ayi-ai/omniviral-radar

｜ 安装命令 npx skills add ayi-ai/omniviral-radar

｜ 直出本地看板 python3 scripts/omniviral_cli.py sweep --topic "Claude Code" --mode viral --open

→ 踩坑提醒：免费 $0.00 额度仅限 Reddit、TikTok、YouTube（50 次/小时、200 次/天）

要调 https://monid.ai/ 里 5200 多个按次付费接口抓抖音低粉爆款、小红书或 X，

记得加 --pro 先看几厘钱报价再跑。

再给铁汁们补一个容易忽略的细节，网页版大模型丢 YouTube 或 TikTok 链接进去经常瞎编，是因为它默认拿不到视频内嵌音轨转写。

这套 Skill 走的是原生 transcript 转写流，

连毫秒时间轴都能拉回来，

而且我实测撞到删帖 404 报错时平台同样记 $0.0000，

CLI 里也顺手加了链接清洗容错。 

![](../images/ayi-ainotes-omniviral-radar-skill/001.jpg)

## 相关页面

- [[sources/xuliang198241-viral-topic-distill-tool]]
- [[sources/lanstra-me-skills-dying-bot-knows-you]]
