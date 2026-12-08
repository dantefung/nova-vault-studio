---
title: "aChow：Grok Bot 核心工程师的 3 招反直觉 Prompt 提效法"
date: "2026-12-07"
source: "X/Twitter"
author: "@aChow_hz"
url: "https://x.com/aChow_hz/status/2129868000648135111"
---

# aChow：Grok Bot 核心工程师的 3 招反直觉 Prompt 提效法

> 翻 @poteto 三周 6 万+收藏爆帖，普通人用 Coding Agent 踩的坑大多不是模型笨而是 Prompt 太老实。三招：① 目标带「妄想感」——直接丢极端目标（提速 100 倍、不破坏功能删一半代码、历史 Bug 转属性测试、找隐式不变量做形式化证明），极端约束逼出的重构比温和指令高两个量级；② 你只能向 AI 提出你能想象的词——「手感顺滑点」只会得平庸均值，抛 coyote time/hitstop/optimistic UI/information scent/linearizability 等精准术语，AI 直接按专家级实现写；③ 开源 /reframe 技能（自动读代码教你专家词并重写需求）。附 vacuously true 空真陷阱。3 个链接（1 X Article 登录墙 + GitHub reframe skill）。

<!-- more -->

翻完 Grok Bot 核心工程师 @poteto 最近三周总计 6 万多次收藏的几条爆帖，发现普通人用 Coding Agent 踩的坑，大多不是模型太笨，而是 Prompt 写得太“老实”。

她压箱底的提效习惯就三招，全是反直觉：

第一，目标要带点“妄想感”。

别客客气气让它“稍微优化下性能”，直接丢极端目标：把这段提速 100 倍、不破坏任何功能前提下删掉一半代码、把历史修过的所有 Bug 转成属性测试、找出所有隐式不变量并做形式化证明或找反例。模型在极端约束下逼出的重构，往往比温和指令高出两个量级。

第二，你只能向 AI 提出你能想象出来的词。

同样改交互或并发，你说“手感顺滑点”，AI 只会给平庸均值；但如果你抛得出 coyote time（土狼时间）、hitstop（顿帧）、optimistic UI、information scent（信息气味）、linearizability（线性一致性）这些精准术语，它直接按专家级实现写。她甚至开源了个 /reframe 技能，先读你的代码，再反过来教你 8–12 个跨学科专业词帮你重写需求。

第三，在 Prompt 里顺手撒个作弊码：empirical（实证）。

只要补一句 “be empirical” 或 “prove empirically”，模型就不敢靠嘴糊弄，会乖乖跑基准、写探针、拿数据说话。

把这三招叠加起来，AI 才算从“代码补全工具”变成真能替你干活的工程搭档。

她列的 12 个跨学科神词中文速查和 /reframe 开源技能链接，我都整理了：

@poteto 推荐的 12 个高频跨学科神词（丢进 Prompt 立竿见影）：

交互与动画手感：

1. coyote time（土狼时间）：操作宽容窗口，略微晚按依然算有效
2. hitstop（顿帧）：关键交互瞬间的极短停顿，制造扎实反馈感
3. impact frame（冲击帧）：状态切换瞬间的高对比视觉提示帧
4. perceived latency（感知延迟）：用骨架屏/预加载让用户觉得更快，而不只卷绝对耗时
5. optimistic UI（乐观更新）：不等接口返回先切 UI 状态，失败再静默回滚
6. graceful degradation（优雅降级）：局部挂掉时保住核心链路，不整页白屏
7. progressive disclosure（渐进式披露）：按需展开复杂度，默认界面保持克制
8. information scent（信息气味）：让用户一眼预判点进去能找到什么，不迷路

系统与正确性：

9. liveness（活性）：系统不会永远卡死，好事情最终一定会发生
10. deadlock freedom（无死锁）：并发任务不会互相锁死等对方释放资源
11. linearizability（线性一致性）：并发操作看起来像按单一全局顺序瞬间生效
12. vacuously true（空真）：边界条件为空时测试“假绿灯通过”的常见陷阱

她开源的 /reframe 技能（自动读代码教你专家词并重写需求）：

https://github.com/cursor/plugins/blob/main/pstack/skills/reframe/SKILL.md

## 相关页面

- [[sources/shing19-delusional-prompting-learning-prompt]]
- [[sources/tanglele-delusional-prompt-learning-task]]
