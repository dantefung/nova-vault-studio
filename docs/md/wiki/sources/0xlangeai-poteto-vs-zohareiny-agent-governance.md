---
title: "Poteto vs ZoharEiny：Coding Agent 团队落地的地基与治理之争"
date: "2026-12-07"
source: "X/Twitter"
author: "蓝哥AI (@0xlangeai)"
url: "https://x.com/0xlangeai/status/2129798915251966198"
coverImage: "../images/0xlangeai-poteto-vs-zohareiny-agent-governance/001.jpg"
---

# Poteto vs ZoharEiny：Coding Agent 团队落地的地基与治理之争

> 蓝哥 AI 梳理 Poteto 与 ZoharEiny 关于 coding agent 团队落地的分歧：Poteto 主张信任金字塔（代码库/静态约束/验证优先，少量 rules/skills），ZoharEiny 担忧缺共享层导致重复建设与 token 成本失控；核心是确定性代码地基与组织级共享治理的先后。

<!-- more -->

关于 coding Agent 怎么在团队落地，@poteto 和 @ZoharEiny 这场争论把最核心的分歧摊开了：

很多人以为用好 Agent 靠的是写更长的 AGENTS.md 或建一个大一统平台，但 @poteto 在 AI Engineer CODE 2026 给出的「信任金字塔」完全反过来：

1. 先改 codebase 与接口设计
2. 再补 lint、类型、测试等静态约束
3. 叠加运行时与形式化 verification
4. 最后才少量用 rules / Skills / AGENTS.md

核心原则就一句：Agent 重复犯错时，优先把纠正写进可执行检查，而不是再堆一句提示词。

但 @ZoharEiny 的担忧也没错——不是每家公司都有 Grok Bot 这样的人才密度。规模一大，缺乏共享层就会演变成重复建设和失控的 token 成本。

所以这场争论其实没有绝对对错，本质是「确定性代码地基」和「组织级共享治理」谁先谁后。

两派观点、关键数据和折中方案整理在一张图里了 👇

that’s why in my talk i say to invest in your codebase, static analysis, verification to let your code and workflows govern themselves

thinking of engineers as a cost center is precisely the problem. I would rather have a small team of cracked engineers than a large one forced to use some centralized workflow defined by management

engineers don’t want a centralized factory, CTOs do

![](../images/0xlangeai-poteto-vs-zohareiny-agent-governance/001.jpg)

## 相关页面

- [[sources/poteto-software-factory-dead-7-layers]]
- [[sources/qiwihuix-poteto-software-factory-seven-techniques]]
