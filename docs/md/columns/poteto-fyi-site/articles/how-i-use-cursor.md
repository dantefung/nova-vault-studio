---
title: "我如何使用 Cursor（以及为什么要先深后广）"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/articles/how-i-use-cursor/"
---

# 我如何使用 Cursor（以及为什么要先深后广）

> 真正有效的 agent 工作流不是「在 GUI 里同时跑多个 CLI」，而是建立对 agent 的信任：像带新人一样给它规则、技能、工具与长期记忆。编排本身可以很高效，但必须深度优先——先把少数问题做深，再去谈广度并行。

## 核心论点

真正有效的 agent 工作流不是「在 GUI 里同时跑多个 CLI」，而是建立对 agent 的信任：像带新人一样给它规则、技能、工具与长期记忆。编排本身可以很高效，但必须深度优先——先把少数问题做深，再去谈广度并行。

## 核心干货

- 作者面试 Cursor 前从没用过 Cursor（此前在 Meta 用 Claude Code，甚至自费 200 美元/月的个人套餐）；两天 onsite 用 Cursor 建项目后改观：多模型切换与跨模型子 agent、极快的 compaction、GUI 相对 TUI 的独特价值。
- 「latent demand」：大家纷纷在 CLI 之上自建 orchestrator，恰好暴露了真实需求——用 CLI 就等于让「人」自己变成 orchestrator。
- agent 像「持续失忆又糊涂的新人」：不记得你说过什么、也学不会新东西，但可以用 rules、skills、tools 与长期记忆逼近；把它的失败模式当成教学机会。
- 没有 rigor 时，agent 会谄媚地不惜一切写出你要的代码，而且写得极多；天真并行只是让它更快地生产 slop。
- pstack 的核心是 /poteto-mode——一个按任务类型给 agent 合适 playbook 的高阶 skill；目标不是最大 LOC，而是「用最少的代码产生最大的影响」；这套 skill 在 Cursor 内部一周被调用 9k 次。
- 维护侧用 Benny 这类 automation：triage（读图/视频、查版本、找重复、查代码与 git 历史、必要时追问复现步骤）→ 用 /orchestrate 派活 → 计算机复现 → 修 → 前后 CPU trace/堆快照 → 录视频 → 开 PR。前提仍是信任。

## 提示词与技法

### 一键装插件

```text
/add-plugin pstack
```

pstack 以插件形式开源（cursor.com/marketplace/cursor/pstack），装上即可用；作者强调它对多模型工具（如 Cursor）效果最好。

### 复现优先修 bug

```text
/poteto-mode this pr has a subtle bug where the scroll drifts every 750ms even when idle. repro first, then fix and verify.
```

把「先复现、再修、再验证」写进一句话里，避免 agent 直接猜着改。

### 先量化再优化

```text
/poteto-mode a big list takes a second or two to load even though we virtualize. run a cpu trace and tell me why.
```

性能问题先要 trace 与原因，而不是先要补丁。

### 多方案并行对比

```text
/poteto-mode build two prototypes of the markdown renderer so we can compare. spawn an agent for each.
```

用并行 agent 各做一个原型来做 A/B 比较——这是「深度优先」的并行，不是盲目铺量。

### 无人值守过夜

```text
/poteto-mode i'm going to bed. land the stack even if ci flakes. i want everything merged by morning.
```

把容忍度与终态讲清（CI flake 也要推、早上前全部合入），让循环可以真的无人值守跑。

### 按参照图修视觉

```text
/poteto-mode the row spacing is too tall when this flag is on. the second image is correct. repro and fix until it matches.
```

给可判定的参照物（第二张图是对的），让 agent 有明确的匹配目标而非主观审美。

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖 https://x.com/poteto/status/2058975157503570132。
