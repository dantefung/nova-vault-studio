---
title: "深度编码（deepcoding）：把上下文前置"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/articles/deepcoding/"
---

# 深度编码（deepcoding）：把上下文前置

> vibecoding 只给一个终态草图、几乎不说明实现与中间细节，做原型很好，但推到生产就会掉进「Agony Pyramid™」。deepcoding 把流程倒过来：在 agent 开始写代码之前，先把高信号的上下文与指导灌进去——就像在文件顶部 import 知识，然后让它去用。

## 核心论点

vibecoding 只给一个终态草图、几乎不说明实现与中间细节，做原型很好，但推到生产就会掉进「Agony Pyramid™」。deepcoding 把流程倒过来：在 agent 开始写代码之前，先把高信号的上下文与指导灌进去——就像在文件顶部 import 知识，然后让它去用。

## 核心干货

- vibecoding 的特征：对终态有粗略想法，对实现与所有中间环节几乎不说明，细节之后再补；唯一前提是终态草图。
- 许多（包括资深）工程师抱怨 AI 代码质量差，正是用这种方式 prompt 出来的——开头愉快地一个 prompt，结束时对 agent 恼火、开始怀疑 AI coding 是炒作。
- deepcoding 反转流程：上下文与指导先行，再让它写码；本质是把执行任务所需的知识前置，而不是事后再纠正。
- 原因在 token 生成机制：LLM 基于上下文窗口里已有的内容续写；前置对的上下文能保持高信噪比，也减少 agent 到处 grep——否则它会把技术债与坏模式（例如一堆滥用 useEffect 的组件）一起吸进窗口，然后复制出更多同类垃圾。
- Planning mode 之所以有效，正是因为它前置了上下文并让你在写码前审阅；「给多少、给到哪里」这种上下文管理，是最被低估、也最需要长期打磨的技能之一。
- 作者写了一个 Claude Code 插件把该流程做成交互式建 spec（或直接优化 prompt）：大量使用自定义 subagent 隔离搜索上下文（内部文档、帖子、diff 等），并重度使用 AskUserQuestion 与 TodoWrite，手感接近内置 skill。

## 提示词与技法

### Spec 构建插件（上下文前置）

文章没有贴出插件里的具体 prompt；它的做法是用自定义 subagent 把「找相关文件与目录」的搜索隔离在子上下文里，再用 AskUserQuestion 与 TodoWrite 交互式地把高信号上下文堆进 spec，最后才让 agent 写码。

### 先用 Plan mode 前置上下文

作者给出的低成本替代：不装插件也可以先用 Plan mode——它的价值就在于把上下文前置，并给你一次在写码前审阅的机会。

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖 https://x.com/poteto/status/2014257661035094246。
