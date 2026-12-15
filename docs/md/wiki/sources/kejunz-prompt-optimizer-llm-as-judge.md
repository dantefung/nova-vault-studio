---
title: "让 coding agent 教你写提示词，再用 LLM-as-a-Judge 对比优化器"
date: "2026-12-14"
source: "X/Twitter"
author: "kejun (@kejunz)"
url: "https://x.com/kejunz/status/2132391083959111799"
---

# 让 coding agent 教你写提示词，再用 LLM-as-a-Judge 对比优化器

> 问 agent「尽可能多教我一些能让我把提示词写得更好的词汇」，把它的词汇库接成提示词优化器；再与土豆姐的 reframe / sharpen 两个 skill 优化结果做 LLM-as-a-Judge 判测：词汇版在可判定性、可验收性、决策权分配上更强，skill 版在方案编号完整性、前提可推翻性、反例构造上更对。

<!-- more -->

又学了一招，问你的 coding agent:
```
尽可能多教我一些能让我把提示词写得更好的词汇吧
```
codex 的回复是：https://gist.github.com/kejun/d62e4b0ee9aa9d6edbe0b3d5a6b7a3ad#file-gistfile1-txt

然后我用它创建了一个提示词优化器：
```
先阅读并运用这里推荐的词汇、句式重写我的提示词：https://gist.githubusercontent.com/kejun/d62e4b0ee9aa9d6edbe0b3d5a6b7a3ad/raw/c0e56f557f207c76b8c1466a59dc58b0aadc1547/gistfile1.txt
<prompt>
原始提示词
</prompt>
不要偏离原始提示词的意图。直接输出优化后的提示词
```

对比用土豆姐的 skills 进行优化：
```
用
https://github.com/cursor/plugins/blob/main/pstack/skills/reframe/SKILL.md
https://github.com/cursor/plugins/blob/main/pstack/skills/sharpen/SKILL.md
重写我的提示词：
<prompt>
原始提示词
</prompt>
不要偏离原始提示词的意图。直接输出优化后的提示词
```

并用 LLM-as-a-Judge 判测一下，结论：

整体 prompt_2 更好，但不是压倒性的：它在「可判定性、可验收性、决策权分配」三个对 LLM 执行质量影响最大的维度上明显更强；prompt_1 在「方案编号完整性、前提可推翻性、反例构造」三点上反而做得更对，而这三点恰好是 prompt_2 的真实漏洞。最优解是 prompt_2 的骨架 + prompt_1 的三处补丁

@meladdoil13 /reframe and /sharpen are good for improving your prompts

https://github.com/cursor/plugins/tree/main/pstack/skills

## 相关页面

- [[sources/fiapp-pstack-reframe-sharpen-experience]]
- [[sources/kejun-skills-audit-verification-maturity]]
- [[concepts/prompt-engineering]]
