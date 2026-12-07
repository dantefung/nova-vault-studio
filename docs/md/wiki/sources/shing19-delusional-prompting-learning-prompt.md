---
title: "shing19：让 Grok 系统学习土豆姐「许愿式编程」的完整提示词"
date: "2026-12-06"
source: "X/Twitter"
author: "@shing19_eth"
url: "https://x.com/shing19_eth/status/2129572615887159623"
---

# shing19：让 Grok 系统学习土豆姐「许愿式编程」的完整提示词

> 分享一条让 Agent 系统学习并内化土豆姐 delusional prompting 的提示词。步骤：① 用浏览器读核心原帖（4 条妄想级 Prompt：make this 100x faster / delete half the codebase without breaking anything / turn every bug into a property test / find all implicit invariants formally prove or find counterexamples）、「empirical」作弊码帖、完整文档审计消融实验 Prompt；② 关注 /reframe、/sharpen、/in-your-own-words 与句式「i lack the vocabulary to describe what I want」；③ 输出：用自己的话总结核心理念（为什么有点妄想更有效）、整理所有关键 Prompt 模板清单（保留英文原句+中文解释）、3-5 个最值得优先使用的场景与写法、思考还有哪些更有野心的目标可推动代码质量/性能/架构。要求理解上下文与机制、内化为默认思维模式。引用 plidezus 许愿式编程实测（动态音乐/着色器优化/抓产品设计缺陷/补 3 个付费点/几百 K 文档优化到 630b）。

<!-- more -->

非常受用，我让 grok 去找了原帖，让它交给 Agent 学习

--- prompt ---

你现在的任务是系统学习并内化 @poteto（Lauren）关于“delusional prompting / 许愿式编程”的一系列思路和方法，并形成可复用的能力。

请按以下步骤执行：

1. 用浏览器依次打开并仔细阅读以下原始帖子（包括评论区有价值的讨论）：
   - 核心原帖（4 条妄想级 Prompt）： https://x.com/poteto/status/2126754224843473374 标题：your prompts should feel a little delusional 内容要点： • make this 100x faster • delete half the codebase without breaking anything • turn every bug we've ever fixed into a property test • find all implicit invariants, formally prove them or find counterexamples
   - “empirical” 作弊码帖子： https://x.com/poteto/status/2127183911050690606 核心观点：在 prompt 中加入 “be empirical” 或 “prove empirically” 能显著提升效果。
   - 完整的文档/规则审计与消融实验 Prompt： https://x.com/poteto/status/2128595523787431957 这是一条很长的、可直接使用的 prompt，目标是把 AGENTS.md、skills、rules 等非结构化文本尽可能转成可执行的代码、类型、lint 和测试，并用实验证明哪些文本真正值得占用上下文窗口。
2. 额外关注她提到的几个实用技巧和 skill（如果当前环境支持可尝试了解）：- 当你知道想要什么但说不清楚时，使用 /reframe- 配合 /sharpen 锐化模糊需求- 使用 /in-your-own-words 让模型复述确认理解- 实用句式：“i lack the vocabulary to describe what I want”
3. 学习完成后，请完成以下输出：
   - 用你自己的话总结这套方法的核心理念（为什么“有点妄想”的目标反而更有效）。- 把上面提到的所有关键 Prompt 整理成可直接复用的模板清单（保留英文原句，并附上中文解释）。- 给出 3-5 个你认为在日常开发中最值得优先使用的场景和对应 prompt 写法。- 思考并列出：除了已有的这些，还有哪些类似风格的“更有野心的目标”可以用来推动代码质量、性能或架构改进。
   要求：- 阅读原文时尽量理解上下文和她的实际工作方式（她在 SpaceXSI / Grok 相关项目中高强度使用 agent）。- 不要只停留在表面复制，要思考这些 prompt 背后的机制（为什么能逼出更好的结果）。- 学习结束后，把这套方法内化为你以后协助我写代码、优化项目时的默认思维模式之一。
   开始执行。先打开第一个链接。

试了试@poteto 的许愿式编程

- 做出来了完全动态不重样的音乐
- 一大堆不懂的着色器改进优化画面
- 各种浮点计算啥的加速启动
- 抓到了一些产品设计的大缺陷
- 补上了 3 个疏漏但重要的付费点
- 几百 K 的文档被优化到 630b

PRD 和 Figma 不存在了🤦‍♂️ https://x.com/plidezus/status/2129220340752797821

## 相关页面

- [[sources/rchen-ambition-wish-programming-10-prompts]]
