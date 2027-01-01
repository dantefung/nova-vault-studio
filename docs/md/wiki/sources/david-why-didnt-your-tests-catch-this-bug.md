---
title: "用 AI 写代码发现 Bug 后，别只让它修——多追问一句「为什么是我发现的」"
date: "2027-01-01"
source: "X/Twitter"
author: "大卫｜AI抄作业 (@AI_DVD6)"
url: "https://x.com/AI_DVD6/status/2138812023861297432"
---

# 用 AI 写代码发现 Bug 后，别只让它修——多追问一句「为什么是我发现的」

> 大卫 转述 Addy Osmani 的 AI 编程习惯：每次发现 AI 写的代码有 Bug，修完之后多追问一句「为什么这个 Bug 是我发现的，而你自己的测试没发现？」——这个问题可能比修复本身更有价值。然后让它把踩过的坑变成永久生效的检查规则：漏掉的边界条件补进自动化测试、反复出现的低级错误写进代码检查规则、容易遗漏的验证环节写进 Agent 的 Skills。附一段可直接丢给 AI 的提示词。

<!-- more -->

🚨 用 AI 写代码，发现 Bug 后，千万别只让它修。

大神 Addy Osmani 分享了一个很值得借鉴的 AI 编程习惯。

每次发现 AI 写的代码有 Bug，修完之后，多追问它一句：

「为什么这个 Bug 是我发现的，而你自己的测试没发现？」

这个问题，可能比修复 Bug 本身更有价值。

你会发现，有时候 AI 压根没运行过应用，有时候它写的测试用例，和它写的代码犯了同样的错误。

接下来，让它把这次踩过的坑，变成一条永久生效的检查规则。

✓ 漏掉的边界条件，补进自动化测试。

✓ 反复出现的低级错误，写进代码检查规则。

✓ 容易遗漏的验证环节，写进 Agent 的 Skills。

当然，这些检查机制本身也需要人工定期审查。

以后每次发现 Bug，都可以直接把这段提示词丢给 AI：

”修复这个 Bug，并分析为什么现有的验证流程没有发现它。补充能够复现该问题的自动化测试，确认测试在修复前失败、修复后通过。必要时更新你的验证流程，防止同类问题再次发生。“

这才是 AI 编程里容易被忽略的复利。

普通人用 AI，每修一个 Bug，就少一个 Bug。

高手用 AI，每修一个 Bug，就让整个项目多一种发现错误的能力。

哪怕以后换了模型、换了 Agent，这些积累下来的验证机制，依然能继续发挥作用。

It's time to fix your coding agent's verification loop.

Here's how to make your tests:

- Lean: Cover just the essentials
- Fast: Speed up your linters and test runners
- Robust: fill coverage gaps with QA agents, property tests, and formal verification https://x.com/i/article/2138005409021763584

## 相关页面

- [[sources/poteto-3-elemental-agent-skills-2027]]
- [[sources/bholmesdev-fix-your-agents-verification-loop]]
