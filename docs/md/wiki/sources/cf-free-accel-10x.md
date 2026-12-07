---
title: "压榨 Cloudflare 免费版能力，网站加速 10 倍（附提示词）"
date: "2026-12-07"
source: "微信公众号"
author: "Ben（AI工具进化论）"
url: "https://mp.weixin.qq.com/s/mqV4donfYZ141G66TffdiA"
---

# 压榨 Cloudflare 免费版能力，网站加速 10 倍（附提示词）

> 作者用 AI 把几十个站的 Cloudflare 配置从头过了一遍：发现网页（HTML）默认不被缓存、全是 `cf-cache-status: DYNAMIC`；通过「加缓存标记 + Cloudflare 缓存规则 + 开满免费开关 + 防扫描 WAF」把首页从 476ms 降到 76ms（再测 457ms→51ms），并让另一个 AI 独立验收。核心结论：**网页缓存最怕两件事——把登录用户页面缓存给别人、自动跳语言导致同网址内容不一致**；以及「一个 AI 干活，另一个 AI 验收，这一步别省」。

<!-- more -->

## 起因：挂了 Cloudflare 不等于网页被缓存

- 域名交给 Cloudflare 开小黄云后，访客先连最近节点，图片/JS/CSS 默认缓存，但**网页 HTML 默认不缓存**——每个访客都回源拿一次。
- 作者站 `howtolivebetter.net` 服务器在美国东部，亚洲访客每次跨太平洋；响应头 `cf-cache-status: DYNAMIC` 表示没走缓存。几十个站几乎全是这个状态。
- 群里那篇「国内加速」方案不适合：要求主域名带 www（作者用裸域名，改要迁域名 SEO 抖）、加速线路社区维护无保障。AI 顺手查响应头发现了更直接的问题：网页压根没缓存。

## 第一个站：howtolivebetter.net

两步改造：① 网站代码里给公开阅读页加「允许 CDN 缓存」标记；② Cloudflare 加缓存规则，只缓存匿名访客的公开页面。

效果（curl 测 5 次取中位数）：不缓存 476ms → 命中缓存 76ms；再测回源 457ms → 缓存 51ms。

踩坑：AI 第一次把 Mac 本地构建产物直接传 Vercel，线上 500；几秒内回滚改成 Vercel 云端重新构建才成功。**本地构建产物别直接上线，系统环境不一样。**

## 缓存最怕的两件事

1. **把登录用户页面缓存给别人**：张三登录后页面右上角显示「张三」，若被缓存，李四看到的也是「张三」，严重会泄露账户信息。规则必须设例外：请求带登录 cookie 就不缓存、直接回源。
2. **自动跳语言**：多语言站开着「按浏览器语言自动跳转」，中文浏览器跳 `/zh`，同一网址不同用户看到不同内容没法缓存。作者的决定：**关掉自动跳语言，语言完全由网址决定**（`/zh` 中文、`/` 英文），用户自己点切换按钮。另有站首页写 cookie 或明确 `private/no-store`，AI 自动跳过没硬上。

## 免费开关一次开满

| 开关 | 作用 |
|---|---|
| Smart Tiered Cache | 各地节点先找上级节点要内容，少回源 |
| Early Hints | 网页还没生成好就先让浏览器下 CSS/字体 |
| 0-RTT | 老访客重连少一轮握手 |
| Cloudflare Fonts | Google 字体放到自己域名下，国内访问不卡 |
| Always Use HTTPS | http 直接跳 https，不打扰服务器 |
| 最低 TLS 1.2 | 关掉老旧加密协议 |
| Speed Brain | 用户按下链接那一刻就预取下一页 |
| 防扫描规则 | 直接拦 `/wp-login.php`、`.env` 这类扫描请求 |

作者站没一个是 WordPress，但每天大量机器人扫 `/wp-login.php`、`.env`，以前全打到 Vercel 白耗额度，现在 Cloudflare 节点直接返回 403。AI 先在 benx.ai 一个站开全套验证，再批量下发；已有自定义规则的站全部保留、只追加。配置用 Cloudflare 官方 `cf` 命令行工具改，不用后台一个个点。

加速收益：服务端动态渲染站（howtolivebetter.net）收益最大；流量小的长尾站以前首个访客等冷启动现在直接节点拿，改善明显；本来静态的站提升小。

## 新站自动化 + 另一个 AI 验收

- AI 写了脚本挂电脑 30 分钟定时任务：账号里出现新站且已上线，自动开免费开关+防扫描规则；检测首页无自动跳语言、无写 cookie 才加网页缓存；没部署好就记下来下轮再查。建站模板里「自动跳语言」也改成默认关闭。
- Antigravity 干完活后，作者让 Claude Code 独立检查全部改动——翻 Cloudflare 操作日志、挨个访问所有站，确认没站挂掉。但找出一个隐患：缓存规则的「登录 cookie 名单」写的是常见框架 cookie 名，作者有个站自起登录 cookie 名字不在名单（该站纯前端渲染没用户信息所以暂未出事）。修法：**cookie 名字含 session/token/auth 一律不走缓存**；带 Google Analytics 等统计 cookie 照样缓存，命中率基本不受影响。
- 代价：网页缓存 10 分钟意味着发新版后最多等 10 分钟才可见；需立即生效可在发布流程最后加「清除 Cloudflare 缓存」。

## 可复制的提示词（原文核心）

发给 AI 编程工具（需能用 Cloudflare API Token 或 `cf` CLI）：

1. **先只读盘点**：列出每站缓存状态 `cf-cache-status`、已有缓存和 WAF 规则、各项设置现状，不做修改。
2. **开免费设置**：Smart Tiered Cache、Early Hints、0-RTT、Cloudflare Fonts、Always Use HTTPS、最低 TLS 1.2；**不开 Rocket Loader、不开 Bot Fight Mode**。
3. **加防扫描 WAF 规则**：拦 `/wp-login.php`、`/xmlrpc.php`、`/wp-admin`、`.env`、`/.git/` 等；已有规则必须保留，只追加。
4. **HTML 缓存只给安全站加**：先测首页——中英文浏览器都 200、无语言跳转、无 Set-Cookie、非 private/no-store 才算安全。缓存规则排除：带查询参数、带 Authorization 头、cookie 含 session/token/auth、`/api/` 和后台登录路径、非 200 响应；边缘缓存 10 分钟。
5. **先一个站验证再批量**：首页第二次访问 HIT；带登录 cookie/查询参数访问 DYNAMIC；`/.env` 返回 403。
6. **出表**：每站改了什么、优化前后响应时间、跳过哪些站及原因。

作者结语：几十个站一上午，大部分时间只是在回复「去做」，但最后让另一个 AI 验收是最值的一步。

## 相关页面

- [[sources/agent-launch-personal-site]] — 个人站搭建
- [[patterns/production-deployment]] — 生产部署
- [[sources/gosailglobal-ai-tools-seo-checklist-15-pitfalls]] — 出海站性能与 SEO 检查
