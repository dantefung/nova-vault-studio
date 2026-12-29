---
title: "泊舟：用 AI 做 UI 直接抄 4 套大厂设计规范（Apple/Google/Microsoft/IBM）"
date: "2026-12-27"
source: "X/Twitter"
author: "泊舟 (@bozhou_ai)"
url: "https://x.com/bozhou_ai/status/2137130529535238498"
coverImage: "../images/bozhou-ai-4-big-company-design-specs/001.jpg"
---

# 泊舟：用 AI 做 UI 直接抄 4 套大厂设计规范（Apple/Google/Microsoft/IBM）

> 方法帖（4 套大厂设计规范，单帖，自引上篇 UI 流程）。用 AI 做 UI 建议直接抄大厂作业——搜索框放哪、新建按钮怎么摆、表格里一次选中几十行后怎么操作，人家都写进设计规范了：Apple HIG（iPhone 底部搜索栏）、Google Material 3（Android 右下角悬浮新建按钮）、Microsoft Fluent 2（上传/共享/同步进工具栏）、IBM Carbon（后台表格排序/批量操作）。把大厂设计风格直接做成成品自己挑，喜欢哪家把链接丢给 AI 就行。附上篇 UI 流程（竞品共性→claude 总设计师→高保真首屏→匿名盲测→打赢再全量开发）。

<!-- more -->

用 AI 做 UI，建议大家直接抄大厂的作业。

搜索框放哪，新建按钮怎么摆，连表格里一次选中几十行以后怎么操作，人家都写进设计规范了。

之前分享了我怎么找竞品、做首屏盲测。再给大家补 4 套大厂的设计规范。

我把他们的设计风格直接做出成品，自己来挑一下

喜欢哪家的设计，直接把对应的链接丢给 AI 就行。

Apple HIG → iPhone 底部搜索栏

https://developer.apple.com/design/human-interface-guidelines/search-fields

Google Material 3 → Android 右下角的悬浮新建按钮

https://m3.material.io/components/floating-action-button/overview

Microsoft Fluent 2 → 上传、共享、同步怎么排进工具栏

https://fluent2.microsoft.design/components/web/react/core/toolbar/usage

IBM Carbon → 后台表格怎么排序、批量操作

https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines

> 我的 UI 设计方案和虹安老师差不多，我是把这一步前置到了写业务代码之前。
>
> 平时做新站，我会按这个顺序走：
>
> 1. 先找 2-3 家竞品，扒一扒他们的页面，然后提取共性，以此来设计自己的落地页结构
>
> 2. 用 claude 作为总设计师参照竞品设计风格，用第一性原理定页面气质，避开常见的 AI 蓝紫卡片风，字体卡死必须用有辨识度的无衬线（禁系统默认和无脑 Inter），并且可以使用 codex 进行生成配图。最后先出桌面 + 手机的高保真首屏原型；
>
> 把自家原型和竞品截图脱敏混排，丢给另一个独立 AI 做匿名盲测，让它站在真实用户角度选更愿意用哪个、挑扣分点，打赢前排对手再全量开发。
>
> 这波吸收一下虹安老师的方案：让另一个模型直接挑出具体毛病，再把精确色值、字号、行高、间距写成一整套规范喂给 Claude Code。
>
> 感觉我的上站流程更强了
>
> — 泊舟 (@bozhou_ai)，[原帖](https://x.com/bozhou_ai/status/2135990459604652519)

![](../images/bozhou-ai-4-big-company-design-specs/001.jpg)

![](../images/bozhou-ai-4-big-company-design-specs/002.jpg)

![](../images/bozhou-ai-4-big-company-design-specs/003.jpg)

![](../images/bozhou-ai-4-big-company-design-specs/004.jpg)

## 相关页面

- [[sources/bozhou-ai-ui-design-before-code]]
- [[sources/yaohongan2025-claude-code-ui-design-two-ai]]
- [[sources/ting-267-ai-frontend-ugly-audit-prompt]]
