---
title: "yminsky 的代码库改造建议"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/prompts/yminskys-codebase-advice-for-agents/"
---

# yminsky 的代码库改造建议

> 整理自 yminsky 的演讲：agent 靠反馈成长，类型是最好的反馈之一；用类型让非法状态不可表示，从而在全库执行全局规则；用属性测试、fuzzing、乃至全系统确定性模拟测试；expect tests——把东西打印出来并捕获进测试，让行为可读，类似编译器的 fixture 测试，能缩小评审面；形式方法过去极贵（seL4 约 8700 行 C、约 25 人年、每行 C 配 23 行证明），但 agent 改变了 ROI。

## 中文提示词（对照翻译）

```text
• agent 靠反馈茁壮成长，而类型是最好的一种反馈
• 用类型让非法状态无法表示，这样规则就能在整个代码库里强制生效
• 基于属性的测试、模糊测试，甚至整套系统的确定性仿真测试
• 期待测试的存在：就是把东西打印出来，然后把它捕捉进测试里。这让行为变得可读，很像编译器有 fixture 测试那样，它缩小了需要审查的范围
• 形式化方法过去极其昂贵：seL4 大约是 8,700 行 C，花了大约 25 个人年，每行 C 代码对应 23 行证明；但 agent 改变了投入产出比
```

## 原版英文提示词（逐字）

```text
• agents thrive on feedback, and types are one of the best kinds
• make illegal states unrepresentable with types, and it enforces global rules across your codebase
• property based tests, fuzzing, and even full-system deterministic simulation testing
• expect tests: just print stuff out and capture it in the test. makes behavior legible. it's very similar to how compilers have fixture tests, it reduces the review surface area
• formal methods used to be very expensive: seL4 is about 8,700 lines of C and took around 25 person-years, with 23 lines of proof for every line of C code, but agents change the roi
```

## 适用场景

设计“给 agent 的反馈通道”时；或评估测试与验证投入的优先级时。

## 核心洞察

反馈的质量决定 agent 的上限，类型是最便宜的高质量反馈。

## 完整英文原帖

```text
so many gems and great tips in this talk from @yminsky about how to improve your codebase for agents

• agents thrive on feedback, and types are one of the best kinds
• make illegal states unrepresentable with types, and it enforces global rules across your codebase
• property based tests, fuzzing, and even full-system deterministic simulation testing
• expect tests: just print stuff out and capture it in the test. makes behavior legible. it's very similar to how compilers have fixture tests, it reduces the review surface area
• formal methods used to be very expensive: seL4 is about 8,700 lines of C and took around 25 person-years, with 23 lines of proof for every line of C code, but agents change the roi

https://www.youtube.com/watch?v=rUYP4C29yCw
```

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖；中文版为对照翻译，非原帖原文 https://x.com/poteto/status/2114626630429913383。
