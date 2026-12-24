---
title: "陈大黄：土豆姐 @poteto 常用 Prompt 第四弹——把代码库改造成 AI 的防呆环境（4 条）"
date: "2026-12-24"
source: "X/Twitter"
author: "陈大黄 (@realchendahuang)"
url: "https://x.com/realchendahuang/status/2135990835464270249"
coverImage: "../images/chendahuang-poteto-prompts-4/001.jpg"
---

# 陈大黄：土豆姐 @poteto 常用 Prompt 第四弹——把代码库改造成 AI 的防呆环境（4 条）

> 土豆姐 @poteto 常用 Prompt 第四弹，这组讲怎么把代码库改造成 AI 的防呆环境，文字版直接丢给 AI 就能用。**①** 检查刚才加的这条规则。能用架构、类型、Lint 或测试拦住的直接写进代码，最后才写说明文档。**②** 先给这项目写个验证脚本和功能地图，让你能像用户一样点开软件自测，每次改完截图证明。**③** 检查本次改动里的所有代码注释。删掉解释凑合写法的注释，该重构就重构，真要说明就写测试。**④** 把这类高风险模块按固定后缀或目录隔开，再配一条 Lint 规则拦住违规用法，以后不用靠提醒。

<!-- more -->

土豆姐 @poteto 常用 Prompt 第四弹，这组讲怎么把代码库改造成 AI 的防呆环境，文字版直接丢给 AI 就能用，Prompt 如下：

①检查刚才加的这条规则。能用架构、类型、Lint 或测试拦住的直接写进代码，最后才写说明文档。

②先给这项目写个验证脚本和功能地图，让你能像用户一样点开软件自测，每次改完截图证明。

③检查本次改动里的所有代码注释。删掉解释凑合写法的注释，该重构就重构，真要说明就写测试。

④把这类高风险模块按固定后缀或目录隔开，再配一条 Lint 规则拦住违规用法，以后不用靠提醒。

土豆姐 @poteto 常用 Prompt 第三弹，这一组偏进阶，文字版直接复制丢给 AI 就能用，Prompt 如下：

①别只写文字方案，直接做出 2 到 3 个简单原型，把实跑效果和利弊摆出来，我看完直接选。

②AI 在这里老犯同一个错。别往文档加废话了，直接改成类型检查、Lint 或测试让它写不出来。

③清点项目里所有 AI 规则文档，重复的直接删，能转测试或 Lint 的先转掉，只留核心判断。

④我去睡了，你在独立分支干到全部验收通过，关键决定记日志明早看，真卡死就停下写原因。

![](../images/chendahuang-poteto-prompts-4/001.jpg)

![](../images/chendahuang-poteto-prompts-4/002.jpg)

![](../images/chendahuang-poteto-prompts-4/003.jpg)

![](../images/chendahuang-poteto-prompts-4/004.jpg)

## 相关页面

- [[sources/pei-ai-programming-21-tips]]
- [[sources/thedonglogic-10-useful-prompts]]
