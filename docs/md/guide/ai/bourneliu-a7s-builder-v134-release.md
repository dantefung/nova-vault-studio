---
title: "A7s Builder v1.3.0 → v1.4.1：人机双读文档站与海外 SaaS 收款防线"
author: "刘小排 (@bourneliu66)"
date: "2026-12-20"
source: "X (Twitter)"
url: "https://x.com/bourneliu66/status/2134530354677739689"
tags: ["开源","建站","cloudflare","saas","支付","拒付","文档站"]
---

# A7s Builder v1.3.0 → v1.4.1：人机双读文档站与海外 SaaS 收款防线

> **作者**：刘小排 (@bourneliu66)  
> **原文链接**：https://x.com/bourneliu66/status/2134530354677739689  
> **发布日期**：2026-12-20  
> **摘要**：MIT 开源的 A7s Builder 一口气连发 v1.3.0 → v1.4.1（Cloudflare 原生 + 官方 cf CLI）🚀

先上 4 张 0% 紫色的高清大图：一张全新总览图 + 三张真实 2880px 截图（暖宣纸出版风文档、炭黑暗夜文档、中文拒付三态后台）。

这两波重磅更新专门打透两件事：

1️⃣ v1.4.0 – v1.4.1：一页双生、全 8 语 10 模块「人机双读」文档站
• 同一份源文档同时输出暖白宣纸出版风 HTML 和纯净 .md 孪生页（恒返 200 text/markdown，永不因 Cookie/语言头跳转）
• 页头内置「阅读 | .md」切换和「复制给 Agent」，支持严格 Accept: text/markdown 协商
• 104 个 HTML 页面 + 80 份 .md 孪生 + 10 张零紫 SVG 架构图 + 分层 llms*.txt + 按语言哈希懒加载 ⌘K 搜索
• 零重依赖，docs.js 仅 3.7 KB gzip，桌面与移动 WCAG 无障碍 0 违规，对用户生成项目体积 +0 KB

2️⃣ v1.3.0：海外 SaaS 上线收款后最怕踩的四个深水区，一次补齐生产级防线
• 三渠道拒付三态可逆冻结：覆盖 Waffo Pancake（对 AIGC 产品友好，仅处理正式 chargeback.*）→ Dodo Payments（低费率出海 SaaS 收款）→ Stripe。open 琥珀暂冻（拦主动退款防双损）、won 翡翠瞬解、lost 绯红原子回收并核算缺口转人工复核（永不自动封号误伤正常买家）；统一 409 守卫防并发双订阅
• 零依赖邮箱归一化 + 默认关闭的单次验邮欢迎积分（删号留匿名哈希防重领，严格排除在付费营收外）
• 仅限真人的 15 分钟只读 View-As 排障视角（不用要客户密码，4 层硬拦写操作、禁用 Agent/MCP）
• 强制脱敏单分片原子替换 db:pull-local（30 张敏感表强制 0 行，永禁 --no-redact）

建完站后还可以接上 http://A7s.ai，用 http://A7s.ai 分析用户行为，知道该改什么。

评论区继续连发 8 张漂亮实拍图（脱敏拉库、中文琥珀只读顶栏、邮箱防薅、双层支付 E2E 诚实矩阵、⌘K 搜索与 0px 刀锋直角控制面）和全部开源链接 👇

---

MIT 开源的 A7s Builder 一口气连发 v1.3.0 → v1.4.1（Cloudflare 原生 + 官方 cf CLI）🚀

先上 4 张 0% 紫色的高清大图：一张全新总览图 + 三张真实 2880px 截图（暖宣纸出版风文档、炭黑暗夜文档、中文拒付三态后台）。

这两波重磅更新专门打透两件事：

1️⃣ v1.4.0 – v1.4.1：一页双生、全 8 语 10 模块「人机双读」文档站
• 同一份源文档同时输出暖白宣纸出版风 HTML 和纯净 .md 孪生页（恒返 200 text/markdown，永不因 Cookie/语言头跳转）
• 页头内置「阅读 | .md」切换和「复制给 Agent」，支持严格 Accept: text/markdown 协商
• 104 个 HTML 页面 + 80 份 .md 孪生 + 10 张零紫 SVG 架构图 + 分层 llms*.txt + 按语言哈希懒加载 ⌘K 搜索
• 零重依赖，docs.js 仅 3.7 KB gzip，桌面与移动 WCAG 无障碍 0 违规，对用户生成项目体积 +0 KB

2️⃣ v1.3.0：海外 SaaS 上线收款后最怕踩的四个深水区，一次补齐生产级防线
• 三渠道拒付三态可逆冻结：覆盖 Waffo Pancake（对 AIGC 产品友好，仅处理正式 chargeback.*）→ Dodo Payments（低费率出海 SaaS 收款）→ Stripe。open 琥珀暂冻（拦主动退款防双损）、won 翡翠瞬解、lost 绯红原子回收并核算缺口转人工复核（永不自动封号误伤正常买家）；统一 409 守卫防并发双订阅
• 零依赖邮箱归一化 + 默认关闭的单次验邮欢迎积分（删号留匿名哈希防重领，严格排除在付费营收外）
• 仅限真人的 15 分钟只读 View-As 排障视角（不用要客户密码，4 层硬拦写操作、禁用 Agent/MCP）
• 强制脱敏单分片原子替换 db:pull-local（30 张敏感表强制 0 行，永禁 --no-redact）

建完站后还可以接上 http://A7s.ai，用 http://A7s.ai 分析用户行为，知道该改什么。

评论区继续连发 8 张漂亮实拍图（脱敏拉库、中文琥珀只读顶栏、邮箱防薅、双层支付 E2E 诚实矩阵、⌘K 搜索与 0px 刀锋直角控制面）和全部开源链接 👇

![image](https://pbs.twimg.com/media/HZ9fqRab0AA56uq.jpg?name=orig)

![image](https://pbs.twimg.com/media/HZ9fwrDaUAAGt_V.png?name=orig)

![image](https://pbs.twimg.com/media/HZ9f2C5bcAAs8PE.png?name=orig)

![image](https://pbs.twimg.com/media/HZ9f80FbQAEd8XI.jpg?name=orig)
