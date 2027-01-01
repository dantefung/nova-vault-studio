---
title: "30 个独立站被爬虫打穿：Pinterestbot 无头浏览器 + Cloudflare WAF 大小写坑"
date: "2027-01-01"
source: "X/Twitter"
author: "Marvin Tang (@MarvinTangAI)"
url: "https://x.com/MarvinTangAI/status/2138801890406314085"
coverImage: "../images/marvintang-pinterestbot-crawler-cloudflare-520/001.jpg"
---

# 30 个独立站被爬虫打穿：Pinterestbot 无头浏览器 + Cloudflare WAF 大小写坑

> Marvin Tang 名下 30 个独立站的 Cloudflare Workers 每天 10 万次免费额度 6 小时被打爆、PHP 源站狂报 520。扒日志发现 80% 以上请求不是真人：Pinterestbot 开一堆 HeadlessChrome 抓页面，连 HTML、图片、JS、Service Worker 和统计脚本都完整跑一遍，抓 1 个网页放大成 4~10 次请求；而 GA 里 Pinterest 真实流量几乎为 0。另一个坑是 Cloudflare WAF 的 contains 区分大小写，写 Meta-ExternalAgent 拦不住全小写的 meta-externalagent/1.1。

<!-- more -->

今天差点被爬虫干穿。

名下 30 个独立站，Cloudflare Workers 每天 10 万次免费额度，6 小时直接打爆；好几个 PHP 源站狂报 520，单站一天报错 9000 多次。

最离谱的是，我一直以为是网站流量起飞了，结果扒完完整日志血压直接拉满：

80% 以上的请求根本不是真人。

其中一个平时没多少真人的小站，一天跑出 45 万次请求。罪魁祸首竟然是 Pinterestbot——它开着一堆 HeadlessChrome 无头浏览器来抓页面，连 HTML、图片、JS、Service Worker、甚至我的统计脚本都完整跑一遍。抓 1 个网页放大成 4～10 次请求，顺着分类和分页链接把源站直接打成 520。

打开 GA 一看：Pinterest 带来的真实流量几乎为 0。

更蠢的一个坑在我自己：

我之前在 Cloudflare WAF 里配了拦截 Meta 爬虫，写的是：

http.user_agent contains "Meta-ExternalAgent"

结果 Cloudflare WAF 的 contains 是区分大小写的！人家实际发过来的是全小写的 meta-externalagent/1.1。这条规则形同虚设，白白放进来几万次请求，光 Meta 一家就吃掉单个站近一半流量。

花了一下午把 30 个站的日志全翻了一遍，整理一份给独立站/出海站长抄作业的「爬虫黑白名单」——谁能带来真流量，谁纯属吸服务器的血：

【必须放行：真金白银带流量的】

1. 传统搜索引擎
   Googlebot、Bingbot、Applebot、DuckDuckBot
   自然搜索基本盘，别误伤。

2. AI 搜索与实时访问爬虫
   OAI-SearchBot、ChatGPT-User（OpenAI）
   Claude-SearchBot、Claude-User（Anthropic）
   PerplexityBot、Perplexity-User（Perplexity）

很多人不敢拦 AI 爬虫是怕丢 AI 推荐流量，其实主流厂商早就把「训练」和「搜索」拆开了。我今天在日志里亲眼验证过：我一直拦着 ClaudeBot（训练），但 Claude-SearchBot（搜索）照样正常来抓，互不影响。

【直接拉黑：几乎不带流量，专打服务器的】

1. 暴力型 AI 训练与杂牌爬虫
   meta-externalagent、meta-webindexer、Bytespider、Amazonbot、CCBot、GPTBot、ClaudeBot，以及一堆冒出来的新兴小爬虫（RiverBot、KeenableBot、MirendilBot、ShapBot、tphotobot）。
   几乎不给你带一个点击，抓起来比谁都狠。

2. 无头浏览器爬虫
   HeadlessChrome、以及没给你带流量的 Pinterestbot。
   不光耗服务器，还会执行前端统计代码，把你后台的 PV 数据污染得面目全非。

3. 第三方 SEO 工具爬虫
   AhrefsBot、SemrushBot、MJ12bot、DotBot、BLEXBot、DataForSeoBot。
   白嫖你的服务器资源，帮你的竞争对手做竞品分析，一个真人用户都不会带来。

【按需取舍】

Baiduspider、YandexBot、Sogou：纯英文出海站基本没用，可以直接拦。

facebookexternalhit：如果你希望别人转发你链接时有预览图，可以留。

顺手分享 3 个今天实测立竿见影的止血动作（做完 1 小时后，单站回源量暴跌 73%，520 报错降了 85%）：

1. WAF 表达式一律用 lower(http.user_agent)，千万别直接用 contains 碰运气。
   下面这条可以直接粘进 Cloudflare Custom Rules（Action 选 Block，在进源站和 Workers 之前直接挡掉，不扣 Workers 额度）：

(lower(http.user_agent) contains "meta-externalagent") or (lower(http.user_agent) contains "meta-webindexer") or (lower(http.user_agent) contains "bytespider") or (lower(http.user_agent) contains "amazonbot") or (lower(http.user_agent) contains "ccbot") or (lower(http.user_agent) contains "gptbot") or (lower(http.user_agent) contains "claudebot") or (lower(http.user_agent) contains "ahrefsbot") or (lower(http.user_agent) contains "semrushbot") or (lower(http.user_agent) contains "mj12bot") or (lower(http.user_agent) contains "dotbot") or (lower(http.user_agent) contains "blexbot") or (lower(http.user_agent) contains "dataforseobot") or (lower(http.user_agent) contains "petalbot") or (lower(http.user_agent) contains "riverbot") or (lower(http.user_agent) contains "keenablebot") or (lower(http.user_agent) contains "mirendilbot") or (lower(http.user_agent) contains "shapbot") or (lower(http.user_agent) contains "tphotobot") or (lower(http.user_agent) contains "headlesschrome") or (lower(http.user_agent) contains "pinterestbot")

（如果 Pinterest 确实给你带流量，把最后那段 pinterestbot 删掉就行。）

2. Cloudflare 后台开启 Bot Fight Mode + 仅拦截 AI Training（保持 AI Search 和 AI User 放行）。

3. 静态站别为了 SEO 写全局 _middleware 给旧链接返回 410 Gone。
   我之前三个静态站因为挂了 410 中间件，每天被扫旧链接白烧 3.6 万次 Pages Function 额度。Google 对 410 只比静态 404 快几天退索引，删掉中间件让 Pages 静态层直接回 404，成本直接归零。

如果你最近也觉得源站莫名其妙 520、或者 Cloudflare 免费额度莫名其妙见底，先别急着加配置，去翻一下 User-Agent 日志，大概率能省下一大笔钱。

![](../images/marvintang-pinterestbot-crawler-cloudflare-520/001.jpg)

## 相关页面

- [[sources/kristoff-new-term-site-followup]]
- [[sources/chainepic-tool-site-competitor-keyword-seo-formula]]
- [[sources/gefei55-buyi-tool-site-3000usd-pitfalls]]
