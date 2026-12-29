---
title: "逸尘：Yichen Content Archive 开源内容归档系统（16 平台单链接解析 + 三件套完全体）"
date: "2026-12-27"
source: "X/Twitter"
author: "逸尘 (@gengdaJ)"
url: "https://x.com/gengdaJ/status/2137035275918594250"
coverImage: "../images/gengdaj-yichen-content-archive-open-source/001.jpg"
---

# 逸尘：Yichen Content Archive 开源内容归档系统（16 平台单链接解析 + 三件套完全体）

> 工具帖（Thread，Yichen Content Archive 开源系统）。把三方面能力补齐：①X 书签/抖音收藏/小红书收藏一次性免费导出到本地，全部能让 Agent 调用；②TikTok/YouTube/小红书/视频号/公众号等 16 个国内外社媒平台单链接解析归档，丢一条链接给装好 skill 的 Agent 就能读出标题/作者/正文；③和 yichen-research-skill（调研，擅长查找社媒真实信息源）+ SocialBatchAPI MCP（免费层拿不到的数据，如小红书评论区/大规模视频号转文字，按次低价调用）组成完全体，与所有主流社媒渠道打通。

<!-- more -->

我真是快把家底都掏出来开源了...再来个超级内容归档系统 Yichen Content Archive（有配套 Skill）！！！

把三方面的能力彻底补齐：

1. X 书签、抖音收藏、小红书收藏，一次性全部免费导出到本地，不用再担心好文在收藏夹吃灰，全部能让 Agent 调用。

2. TikTok、YouTube、小红书、视频号、公众号等 16 个国内外社媒平台的单链接解析归档。
   也就是说你随便丢一条链接给装好 yichen-content-archive-skill 的 Agent，基本就能把这条链接对应的视频/文章的标题、作者和正文全部读取出来，方便 Agent 解析某篇文章/某个视频。

3. 和 yichen-research-skill 以及 SocialBatchAPI MCP 组成完全体，你的 Agent 从此与别人不同！
1. yichen-research-skill 主要负责调研，擅长查找各种社媒真实信息源，加强 Agent 回复结果的真实性和可商用性。
2. yichen-content-archive 主要负责把单条链接进行解析，方便自我学习研究。
3. SocialBatchAPI 是把免费层拿不到的数据，比如小红书评论区的评论和大规模的视频号转文字，都能以极低的按次调用的价格让 Agent 调用，适合大规模高难度数据获取场景。
   上述三者结合起来，基本能让 Agent 和所有主流社媒渠道完全打通，非常猛。

Yichen Content Archive 传送门：https://github.com/mcncarl/yichen-content-archive

SocialBatchAPI MCP 传送门：https://socialbatchapi.com/zh/mcp

yichen-research-skill 传送门：https://github.com/mcncarl/yichen-research-skill

> 🪎超级重磅开源！我的压箱底大招——Yichen Research Skill，帮你的 Agent 博学十倍！免费增强调研全网 16 个社媒信息源，获得更详尽更有数据支撑的调研报告/舆情报告。
>
> 海外平台覆盖 8 个：TikTok、Instagram、YouTube、Threads、Facebook、X、Reddit、LinkedIn。
>
> 国内平台覆盖 8 个：抖音、小红书、B 站、视频号、公众号、微博、知乎、快手。
>
> 怎么获得社媒数据？免费渠道优先。
>
> 比如，TikTok 的数据，就用 TikWM 免费搜索 TikTok 话题和评论；B 站的数据，就用 UAPI 搜索 B 站的视频和账号。
>
> 也同时接入 Anysearch（每天的免费额度上千次）来覆盖多个平台的链接直搜，Wikidata 来提供某一个账号的身份线索（适合对某一个人、某一家公司做深度调研）。
>
> Reddit 这么难搞的社媒，我也找到了 Redlib 来查社区帖子，然后用 Arctic Shift 和 PullPush 查归档评论。
>
> ......还有很多信息源，大家可以在 GitHub 中自行查看。
>
> 以上所有数据源和工具，都是我精心挑选，基本把免费渠道做到了极限！要么是完全免费，要么是每天的免费额度足够多，个人使用基本没啥大问题。
>
> 所以不管你是要查找账号、作品、热点，还是查找某一个账号的具体的作品和详情，或者想要搜索某个评论区的用户评价，都能一把梭。
>
> 如果想要并发批量查询，或者想要更深度的调研报告（商业机会、投资或者产品背景）或者社媒舆情报告（针对大公司和明星），我也专门开发了一个数据源后端 SocialBatchAPI 给大家使用。
>
> 类似公众号批量爬取、小红书用户评价批量查询、长视频转逐字稿、多平台舆情监控，全部都可以实现，无需订阅，按调用量付费。
>
> 后续还会往 Yichen Research Skill 加入电商数据、SEO、GEO 等更多数据源，也会集成更多的专业调研 Skill（如果有具体需求，欢迎评论区许愿），帮大家的 Agent 提效百倍！
>
> Yichen Research Skill 开源地址：https://github.com/mcncarl/yichen-research-skill
>
> SocialBatchAPI 传送门：https://socialbatchapi.com/
>
> — 逸尘 (@gengdaJ)，[原帖](https://x.com/gengdaJ/status/2133803220481061167)

![](../images/gengdaj-yichen-content-archive-open-source/001.jpg)


## 相关页面

- [[sources/yan5xu-agent-runtime-environment-practice]]
- [[sources/khazix-agent-autoloop-open-source-architecture]]
