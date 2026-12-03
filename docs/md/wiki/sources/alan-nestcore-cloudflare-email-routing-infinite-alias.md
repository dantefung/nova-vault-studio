---
title: "Alan：用自有域名 + Cloudflare Email Routing 搭一套长期可用的无限邮箱别名"
date: "2026-12-02"
source: "X/Twitter"
author: "@Alan_NestCore"
url: "https://x.com/Alan_NestCore/status/2128253584798347763"
coverImage: "../images/alan-nestcore-cloudflare-email-routing-infinite-alias/001.jpg"
---

# Alan：用自有域名 + Cloudflare Email Routing 搭一套长期可用的无限邮箱别名

> 一套注册 AI 账号用的长期临时邮箱方案：花几块钱买自己的域名，接到 Cloudflare 免费的 Email Routing 上，任意 `xxx@你的域名` 都能自动转发到真实邮箱，别名无限。优势：① 免费（Email Routing 免费，只花域名钱）；② 无限别名（配合 Catch-all，一个服务一个别名）；③ 最稳（自己的域名不在一次性邮箱黑名单，注册收验证码更稳）；④ 可溯源（哪个服务泄露邮箱看别名就知道，可单独拉黑）。缺点：要买域名并续费、只收不发。实操 5 步：买域名（.com 常见，.xyz 首年便宜注意续费）→ 域名接入 Cloudflare 改 DNS → 开启 Email Routing → 验证真实邮箱（Gmail/QQ）→ 打开 Catch-all。发信用 Gmail 添加别名 + SMTP。注意域名续费、Catch-all 垃圾邮件、重要账号用固定别名。对比：一次性邮箱免费但常被拉黑，Gmail 加号易被识破，Cloudflare + 自有域名最稳。

<!-- more -->

摊牌了！注册大批量 AI 账号用的临时邮箱是这么搞的，而且可以长期使用，因为是自己的。

花几块钱买一个自己的域名，接到 Cloudflare 免费的 Email Routing 上。以后任何 xxx@你的域名，都能自动转到你的真实邮箱。别名无限个，不用一个个建。

为什么是这套方案：

1. 免费：Email Routing 本身免费，只花域名的钱
2. 无限别名：配合 Catch-all，多少个别名都行，一个服务用一个
3. 最稳：域名是自己的，不在一次性邮箱黑名单里，注册、收验证码更稳
4. 可溯源：哪个服务泄露了邮箱，一看收件别名就知道，还能单独拉黑

缺点先说清楚：要买域名并续费；它只负责收信，发信要另外配置。

收信流程很简单：注册时直接填别名就行，事先不用建，之后也不用补建。taobao@你的域名、bilibili@你的域名，写上就能收。

关键一步是打开 Catch-all：所有没单独建规则的地址，都会自动转发到你的真实邮箱。想停用某一个别名，单独给它建一条规则指向丢弃，其他别名不受影响。

![](../images/alan-nestcore-cloudflare-email-routing-infinite-alias/001.jpg)

![](../images/alan-nestcore-cloudflare-email-routing-infinite-alias/002.jpg)

![](../images/alan-nestcore-cloudflare-email-routing-infinite-alias/003.jpg)

![](../images/alan-nestcore-cloudflare-email-routing-infinite-alias/004.jpg)

操作就 5 步：

1. 买一个域名：.com 常见；.xyz 首年便宜，后续注意续费
2. 域名接入 Cloudflare：在 Cloudflare 添加站点，把 DNS 服务器改成 Cloudflare 给你的两个地址，等几分钟生效
3. 开启 Email Routing：后台 → Email → Email Routing → Enable
4. 验证真实邮箱：添加目标邮箱（Gmail / QQ 邮箱），点验证邮件里的链接完成确认。验证通过后，Catch-all 才能把邮件转过去
5. 打开 Catch-all：选你的真实邮箱保存，任意别名自动转发。以后注册任何服务，直接填一个新别名就行

发信怎么办：Email Routing 只管收，不管发。想用别名回信，在 Gmail 里添加别名，配合 SMTP 发信服务。

注意事项：记得域名续费；Catch-all 可能会收到垃圾邮件；重要账号建议用固定别名；别直接用真实邮箱回信。

结论：一次性邮箱免费但常被拉黑；Gmail 加号免费但容易被识破；Cloudflare + 自有域名最稳，成本低。

我的判断：临时邮箱最大的问题不是免费，是不可控。这套方案唯一的成本就是一个域名，换来的是一套能长期用的、完全属于自己的邮箱系统，注册多少 AI 账号都不怕。

![](../images/alan-nestcore-cloudflare-email-routing-infinite-alias/005.jpg)

![](../images/alan-nestcore-cloudflare-email-routing-infinite-alias/006.jpg)

![](../images/alan-nestcore-cloudflare-email-routing-infinite-alias/007.jpg)

![](../images/alan-nestcore-cloudflare-email-routing-infinite-alias/008.jpg)

## 相关页面

- [[sources/agent-launch-personal-site]]
- [[sources/miles-mazy-zero-to-one-overseas-guide]]
