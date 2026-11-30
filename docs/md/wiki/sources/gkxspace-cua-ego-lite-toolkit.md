---
title: "gkxspace：无论 T3 Code / Orca / Conductor，都建议配上 Cua 和 ego lite"
date: "2026-11-30"
source: "X/Twitter"
author: "@gkxspace"
url: "https://x.com/2127375467552587921/status/2127375467552587921"
coverImage: "../images/gkxspace-cua-ego-lite-toolkit/001.jpg"
---

# gkxspace：无论 T3 Code / Orca / Conductor，都建议配上 Cua 和 ego lite

> 强烈建议把 **Cua**（后台操控桌面软件：读系统原生控件结构，锁定单个窗口点按钮敲字改设置，一连串操作打包跑完）和 **ego lite**（专给 Agent 用的浏览器：同步 Chrome 等现有登录态，每个 Agent 任务在独立后台 Space 跑互不干扰）配上，桌面与浏览器操控体验直接起飞。此条转述并浓缩了 Pluvio 的实测原文。推文串后半段还转了 OKX 的 onchainos-skills：把 HTTP 402 接进来，按次付几分钱不用注册绑卡、主钱包与 Agent 子钱包隔离、私钥放 TEE 里 AI 读不到、花钱弹确认卡、X Layer 免 Gas，连 a2a-pay 都做好了。附 2 张配图。

<!-- more -->

别管你用的是 T3 Code、Orca 还是 Conductor，都强烈建议把 Cua 和 ego lite 配上，体验直接起飞！！！

这俩绝对是目前桌面、浏览器操控效果最好的：

1. Cua：后台操控桌面软件
   Cua 读系统的原生控件结构，在后台锁定单个软件窗口去点按钮、敲字、改设置，一连串操作还能打包一次跑完

2. ego lite：专给 Agent 用的浏览器
   同步你 Chrome 等现有的登录态，而且每个 Agent 任务都在独立的后台 Space 里跑，相互之间也不干扰

Cua：https://cua.ai/docs/cua-driver

ego lite：https://github.com/citrolabs/ego-lite

深度用了一周 Orca，实测必须搭配的两个工具

Orca 负责调度 Agent 干活，但 Agent 想真正碰到你电脑上的东西，还需要补上电脑与浏览器操控功能，用下来，这两块用第三方工具补上效果最好。

1. Cua：让 Agent 在后台操作桌面 App

Cua 是一个开源的 Computer Use 工具，装一个 CUA Driver 就能用。它让 Agent 像人一样操作任何桌面软件，比如点按钮、填表单、切菜单、截图确认。

它比 Orca 自带的 Computer Use 好用，主要好在三点：

在后台操作，不抢鼠标。 Agent 在后台点它的，我在前台照常干活，互不打扰。

按控件操作，不靠猜坐标。 它先读窗口里的控件结构，再对“发送”这类具体按钮下手，点错的情况少很多。

一次能执行一串动作。 填三个框再点提交，一次调用就做完，还会把界面上变了什么返回给 Agent，速度和稳定性都明显好。

2. ego lite：给 Agent 一个带登录状态的浏览器

ego lite 是一个为“人 + AI Agent”共用设计的 Chromium 浏览器。它最大的价值是 Agent 能直接用你已经登录好的网站，比如 X、Typefully、各种后台，不用每次重新扫码登录，也不用把密码交给 Agent。

人和 Agent 用同一个浏览器：我能看着它操作，随时接手，它卡住时我点一下就能继续。

可以按任务开单独的工作区，也可以选浏览器账户：工作号、个人号分开，不会串号。

不会把登录状态弄没。我之前用自动化脚本直接打开真实的 Chrome 账户，结果 cookie 全被清掉，所有平台都得重新扫码登录。换成 ego lite 以后再没出过这种事。

![](../images/gkxspace-cua-ego-lite-toolkit/001.jpg)

![](../images/gkxspace-cua-ego-lite-toolkit/002.jpg)

https://x.com/gkxspace/status/2127364618523971884

最近明显感觉，出海收付款这块的口子越收越紧了😅

先是 Lemon Squeezy 关停，接盘的 Stripe 又不认大陆等一大片地区，老号还动不动触发风控冻余额，连之前拿来应急的一堆第三方小 U 卡也接连停服。。。

才发现，只要业务场景走得通，直接用 U 收付款，是真的香啊：

1. 省掉五六个点的过路费 走代收平台或者 Stripe，表面写三五个点，叠上跨国卡、换汇和订阅费，一笔 1000 刀的项目款先被刮走五六十刀；走电汇中转行还得再扣一层。直接收 U 基本没损耗

2. 海外花钱不用过两遍汇率差 以前收了美元先结汇回国扣一道点差，转头买海外服务器、算力、充接口或者给远程搭档分账，刷外币卡又得再扣两三个点的转换费。但是用 U 可直接付出去，省得来回折腾

3. 不压账期，也没有恶意退单扯皮 不用等平台半个月结一次账，不怕交付完碰上信用卡恶意拒付，像平时走 OKX Pay 点对点转 U 直接 0 手续费秒到，开个自动赚币还能吃点浮动利息。

https://x.com/gkxspace/status/2127361467381129488

前阵子花两天把电脑里上百个 API Key 全迁进了 1Password，结果这两天跑 Agent 又碰上另一个麻烦😅

让 Claude、Codex 自己干活的时候，一旦要调外部的付费数据或接口，还是得我先去注册账号、绑卡订阅，再把新 Key 塞给它。。。

刚翻 GitHub 看到，OKX 几天前更新的 onchainos-skills 把这事打通了！

它把闲置几十年的 HTTP 402 给接进来了：

1. 按次付几分钱，不用注册绑卡 接口直接返回单次价格，调一次几美分，付完拿数据就走

2. 和自己的主资产彻底隔开 主钱包不动，单独给 Agent 开个子钱包，放几十刀当零花钱就行

3. 花钱必弹窗，Agent 碰不到私钥 私钥放在 TEE 里，AI 自己读不到。每次触发付款会先弹确认卡，在 X Layer 上还免 Gas，连 Agent 之间派活结账（a2a-pay）也做好了

以后给 AI 调的接口，估计真没必要挨个去注册绑卡了😋

🔗：https://github.com/okx/onchainos-skills

## 相关页面

- [[sources/pluvio-orca-with-cua-ego-lite]]
- [[sources/vikingmute-lcu-cua-driver]]
