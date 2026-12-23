---
title: "珂米：做出海网站用到的工具清单"
date: "2026-12-22"
source: "X/Twitter"
author: "珂米 (@kkkemiweb)"
url: "https://x.com/kkkemiweb/status/2135268765059391505"
coverImage: "../images/kkkemiweb-indie-site-toolchain/001.jpg"
---

# 珂米：做出海网站用到的工具清单

> 做订阅站后 token 突然不够用，升级 GPT 套餐，顺手整理出海网站 6 大类工具清单：写代码（Orca / Gemini Ultra+ChatGPT Pro / a7s-builder / GitHub / Ego Browser / Playwright）、部署存储（Cloudflare Workers+D1+R2+KV+Turnstile / Modal 跑 GPU）、AI 接口和收款（4 家 API 供应商 / Waffo Pancake+Stripe+Dodo Payments）、收发邮件（Cloudflare Email Routing 收 / Email Service+Resend 发）、SEO 和用户行为分析（GSC / Bing 站长 / IndexNow / Similarweb / Semrush / 自建 PV-UV / Microsoft Clarity / PostHog）、上线后日常运营（增长 Bot / 外链 Bot / 海外社媒 Bot）。结尾留一个问题：怎么减少 token 消耗。

<!-- more -->

以前我用 token 真不多

现在做订阅站之后，开发网站、外链、社媒、SEO/GEO，突然就不够用了

刚升级了一下 gpt 套餐

顺手把我目前做出海网站用到的工具也整理了一下：

1. 写代码

编程工具：Orca

AI 订阅：100 刀 Gemini Ultra + 200 刀 ChatGPT Pro

开发模板：刘小排的 a7s-builder

代码托管：GitHub

浏览器自动化：Ego Browser、Playwright

2. 部署和存储

Cloudflare 基建无敌

网站部署用 Workers，数据库用 D1，图片、视频这些文件放 R2，缓存用 KV，人机验证用 Turnstile

有些功能需要自己跑 GPU，就用 Modal

3. AI 接口和收款

API 供应商：https://kie.ai/、https://yir.ai/、https://evolink.ai/、https://runware.ai/

支付渠道：Waffo Pancake、Stripe、Dodo Payments

4. 收发邮件

收信用 Cloudflare Email Routing，把域名邮箱收到的邮件转发到平时用的邮箱

发信用 Cloudflare Email Service、Resend（新站不用了）

5. SEO 和用户行为分析

看搜索词、曝光和点击：Google Search Console、Bing 站长工具

提交新增和更新的网址：IndexNow

看竞品：Similarweb、Semrush

看访问量和访客数：自己搭的 PV/UV 统计系统

看用户操作回放：Microsoft Clarity

看付费转化漏斗：PostHog

比如网站今天来了 1000 个人，一个单都没出，我就想知道这 1000 个人里有多少人点了生成，多少人拿到了结果，又有多少人点进了付款页面

用 PostHog 看人都在哪一步走了，再去 Clarity 里翻几条回放，看看用户当时到底在点什么

6. 网站上线后的日常运营

网站增长 Bot 看排名变化、挖新内页机会、分析转化

外链 Bot 扒竞品反链、找免费渠道、回头检查发出去的链接还在不在

海外社媒 Bot 准备素材和内容、跟踪引流效果

-----

现在要做的就是思考一下怎么减少 token 消耗，感觉有很多不必要的用量啊，不然这用得也太快了，非常不合理

![](../images/kkkemiweb-indie-site-toolchain/001.jpg)

## 相关页面

- [[sources/wang-xiaolou-seo-backlinks-github]]
