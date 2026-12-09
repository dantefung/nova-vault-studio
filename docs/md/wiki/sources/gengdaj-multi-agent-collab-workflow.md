---
title: "逸尘：我用的最丝滑多 Agent 协作流程（Gemini/Claude/GPT 分工）"
date: "2026-12-08"
source: "X/Twitter"
author: "逸尘 (@gengdaJ)"
url: "https://x.com/gengdaJ/status/2130301533929472359"
---

# 逸尘：我用的最丝滑多 Agent 协作流程（Gemini/Claude/GPT 分工）

> 逸尘分享多 Agent 协作分工：Gemini Neon 开拓/Carbon 严谨执行，GPT Astra 审核边界情况、Terra 控制 Computer Use，Claude Fable/Opus 作中控与执行；给出 Claude Code 与 AGY 桌面端两套搭配方案。

<!-- more -->

最近实践了好久，分享一下我用的最丝滑的多 Agent 协作流程。

先说说几个模型的优缺点。

Gemini 4 Neon Extra high+土豆姐 10000×提示词在任何领域“开疆拓土”都非常丝滑，而不像 Claude 和 GPT 被做了太多约束，束手束脚不敢发挥。

Gemini 4 Carbon 开创性比 Neon 略差一些，但是完成任何的精准度会高一些，整体感觉和 Opus5.5 差不多，严谨性强一些的任务只有 AGY 订阅的朋友，就用 Carbon。

GPT Astra6.2 依旧说不出来人话，所以绝对不能让它主控，要不然作为控制者的普通人类就完蛋了，但是 Astra 非常适合当审核代码的角色，可以吹毛求疵挑出一大堆极限情况的毛病，在支付环节非常有用。

GPT Terra6.1 /fast 控制原生 Computer Use 特别爽，操作 iPhone 镜像速度很快，感兴趣的朋友可以试试，大部分任务就能胜任。

Claude Fable5.2 依旧是最均衡、最有智慧的大脑。能够同时驾驭脱缰野马般的 Neon 和死板但智商高的 Astra，非常适合当中控大脑。

Claude Opus5.5 相对性价比更方面更加均衡。有 Claude 订阅，最推荐用这个处理各种综合任务，我的开发主力是 Opus5.5。

所以我一般的开发方案是：

在 Claude Code 桌面端（调用另外两家 CLI）：Fable5.2 和 Neon 探讨方案，Opus5.5 执行+Astra 审核。

在 AGY 桌面端：Neon 制作方案，Carbon 执行+Astra 审核。这个是在用完 Claude 订阅的情况下的备用方案。。。

正常的话，我还是用 Antigravity 桌面端多一些（我两个 Ultra 订阅），加上今天刚更新分支功能和/btw，用好这些，体验也不比 Claude Code 差。

## 相关页面

- [[sources/jinchenma-ai-orca-bots-ade-handoff]]
