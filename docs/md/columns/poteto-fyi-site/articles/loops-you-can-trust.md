---
title: "值得信任的循环：把 agent 队列当早餐工厂来管"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/articles/loops-you-can-trust/"
---

# 值得信任的循环：把 agent 队列当早餐工厂来管

> 管一堆 agent 就像 Andy Grove 在《High Output Management》里的早餐工厂：限速步骤决定整条线的产出，而在软件里这个「煎蛋」就是复现与验证。只有让每一段都产出可检验的证据、并且随时能停线，循环才值得你放手。

## 核心论点

管一堆 agent 就像 Andy Grove 在《High Output Management》里的早餐工厂：限速步骤决定整条线的产出，而在软件里这个「煎蛋」就是复现与验证。只有让每一段都产出可检验的证据、并且随时能停线，循环才值得你放手。

## 核心干货

- 早餐工厂的核心概念（limiting step、throughput、quality control、managerial leverage）意外地适用于 agent 编排：先问瓶颈在哪、哪些工作能并行、验证该发生在哪里、哪些 bug 会流到用户手里。
- 从 /control-glass 起步：让它以开启 CDP 的方式启动 dev build，agent 于是能点击输入、读无障碍树、截图录屏、限 CPU/网络、采 CPU profile 与堆快照——给它你用的同一套信号与工具。
- worktree 隔离能提高吞吐，但「并行只是让我有更多东西要 review 和丢弃」；pstack 的做法是把每个反复出现的失败模式变成 skill：先复现、列多个假设并逐一排除、先写失败测试、检查 diff 之外的爆炸半径、比方案、留前后对比。
- managerial leverage：人做一次（写可复用的 skill 与工具），就能放大整个 agent 团队的产出；「给我一根足够长的杠杆，我能撬动世界」。
- 把循环串成自动流水线：Cursor Automations 负责 triage → repro（在云端真实 Cursor 里两次命中同一坏状态并录证据）→ fix（写测试、最小修复、跑前后对比、开 draft PR）；Slack 变成能看到整条线状态的控制室。
- 「trust, but verify」：不接受「我修好了」，要失败/通过的测试、前后视频、trace、堆快照；能确定性脚本化的就用脚本，agent 只做模糊判断。StyleX 迁移的教训是「在最便宜的阶段抓缺陷」——大 PR（近 400K 行）里每发现一个问题都很贵，于是改成一个 leaf component/天、每 PR 小而带大量截图。

## 提示词与技法

### 让 agent 交证据（/show-me-your-work）

```text
/show-me-your-work
```

长任务用只追加的决策日志：每行写它决定了什么、为什么、用了什么证据、结果如何；结束时把日志与 transcript 对账，并派另一个模型家族的 agent 复查自己的工作流。

### 停线原则（Every stage can stop the line）

每一段都有权否决：triage 可判「不是 bug、是预期行为」，repro 可判「复现不出来」，fixer 可判「这个改动风险太大」；这些都是有价值的结果，因为它们在还便宜的时候挡住了坏工作。

### Build the Lever（造杠杆）

迁移类工作别用几百个 agent 硬怼：先手工做第一个单元学会配方，再让 agent 写 codemod 处理机械部分、并写一个 checker 证明输出正确；reviewer 只需读并重跑这两个工具。

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖 https://x.com/poteto/status/2069824386283319343。
