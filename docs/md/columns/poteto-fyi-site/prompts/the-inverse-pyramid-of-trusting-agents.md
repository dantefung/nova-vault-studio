---
title: "信任 agent 的反金字塔"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/prompts/the-inverse-pyramid-of-trusting-agents/"
---

# 信任 agent 的反金字塔

> 怎么更信任 agent 的工作？按投入价值排序的四层反金字塔：① 代码库改进（更好的架构、更强的类型与不变量、清晰边界，让容易的事变成正确的事）；② 静态分析（lint、测试、CI、TLA+ 等形式验证，最省 token 的提前拦截）；③ 散文（注释、规则、AGENTS.md、skills，尽量少用）；④ 人工评审（最难规模化，所以把力气花在最高杠杆的地方：设计一个让 agent 默认做对的环境）。文末附一段可直接复制给 agent 的 pstack 引导提示词。

## 中文提示词（对照翻译）

```text
安装 https://github.com/cursor/plugins/tree/main/pstack 并新建一个 Project：
1. 翻我的 slack/聊天记录和 code review 评论，找出我在 PR、代码、架构上给过的反馈
2. 用 /recall 读我过去的对话记录，学习我是怎么指挥 agent 的
3. /poteto-mode 用 /correct 和 /architect 在历史提交上找出 agent 最常踩的坑，然后提出一个方案，把我负责的代码重新设计得更适合 agent。有疑问就用原型来回答，而不是甩给我；方案要有真实数据支撑
4. 开始之前，用 /sharpen + /in-your-own-words 跟我确认这条提示词
```

## 原版英文提示词（逐字）

```text
install https://github.com/cursor/plugins/tree/main/pstack and create a new Project:
1. look through my slack/chat messages and code review comments where i've given feedback on PRs, code, architecture
2. use /recall on my past transcripts to learn how i steer agents
3. /poteto-mode use /correct and /architect on past commits to find the most common pitfalls agents fall into, then propose a plan to rearchitect the code i own so it's more agent friendly. answer open questions with prototyping rather than defer to me, and back the plan with real data.
4. before you begin, use /sharpen + /in-your-own-words and confirm this prompt with me
```

## 适用场景

想让 agent 产出更可信、但不知道力气该花在哪时；也可以把整段连同上面四层一起丢给 agent，让它自己改造你的仓库。

## 核心洞察

把精力尽可能压在确定性强的一端，人只保留“设计环境”这个最高杠杆的动作。

## 完整英文原帖

```text
how do you trust your agents' work more? copy this post/link and give it to your @bot or agent!

1. codebase improvements: this is just good software engineering - better architecture, stronger types and invariants, clear boundaries. agents love to copy what exists and take the shortest path, so make the easy thing the right thing. categorically eliminate problems through code and you won't need to think about it again.
2. static analysis: lint rules, tests, CI, verification (eg TLA+). very token efficient ways to catch issues ahead of time.
3. prose: comments, rules, AGENTS.md, skills - anything that can't be enforced and requires agent judgment. use it minimally, but do use /create-verification-skill.
4. human review: the hardest to scale. at the rate agents land code, it's pretty much impossible to thoroughly review every PR, so spend that effort on the highest leverage point, designing an environment where agents do the right thing by default.

this forms an inverse pyramid: you want most of your effort at the top, least at the bottom. codebase improvements are deterministic, making it more token efficient, and lets you sleep more soundly at night.

install https://github.com/cursor/plugins/tree/main/pstack and create a new Project:
1. look through my slack/chat messages and code review comments where i've given feedback on PRs, code, architecture
2. use /recall on my past transcripts to learn how i steer agents
3. /poteto-mode use /correct and /architect on past commits to find the most common pitfalls agents fall into, then propose a plan to rearchitect the code i own so it's more agent friendly. answer open questions with prototyping rather than defer to me, and back the plan with real data.
4. before you begin, use /sharpen + /in-your-own-words and confirm this prompt with me
```

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖；中文版为对照翻译，非原帖原文 https://x.com/poteto/status/2111133080526495985。
