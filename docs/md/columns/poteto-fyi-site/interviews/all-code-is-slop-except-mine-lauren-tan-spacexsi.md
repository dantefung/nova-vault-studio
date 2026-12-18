---
title: "所有代码都是屎山（除了我写的）——Lauren Tan @ SpaceX SI"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/interviews/all-code-is-slop-except-mine-lauren-tan-spacexsi/"
---

# 所有代码都是屎山（除了我写的）——Lauren Tan @ SpaceX SI

> Lauren Tan 用 Grok Bot 团队一个月 11,000 个 PR、revert 率稳定在约 0.5% 的实战数据，论证应把时间投在「倒金字塔」的顶层（最宽处）——代码库、架构、lint、类型、测试这些确定性约束——再叠加运行时与形式化验证，最后才写少量规则/技能文本。

## 一句话总结

Lauren Tan 用 Grok Bot 团队一个月 11,000 个 PR、revert 率稳定在约 0.5% 的实战数据，论证应把时间投在「倒金字塔」的顶层（最宽处）——代码库、架构、lint、类型、测试这些确定性约束——再叠加运行时与形式化验证，最后才写少量规则/技能文本。

- 频道: AI Engineer · 17:31
- 主持与嘉宾: Lauren Tan（poteto），Grok Bot 团队 / SpaceX SI；单人主题演讲

## 核心洞见

###  · 0:42

她上个月自己往生产推了 3,000 个 PR。在 agents 之前，团队并不关心代码量，只关心离群值。

### 核心论点 · 1:11

软件工程师的元技能，是在大幅提高生产力的同时维持甚至提高代码质量。

### 倒金字塔 · 2:03

前两层是确定性的（API 设计、架构、重构、lint、类型系统、编译器、测试），第三层是运行时与形式化验证，最上层只放需要判断的少量 prose（rules、skills、agents.md）。时间应按此比例分配。

###  · 3:15

每次纠正 agent 时，先想能不能把它变成确定性检查，而不是往 rules 或 agents.md 再加一行；写在代码里可复现得多。

### 代码库像花园 · 3:34

2024 年一天看同事写的 3 个 PR，现在一天约 300 个；任何 workaround、反模式、废弃代码都会被下一个 agent 当成既有范式复制扩散。

###  · 5:00

Grok Bot 自研的客户端框架 Dune（可理解为 Electron 版 Next.js），技术本身不新，价值在于把做桌面应用的教训编码成约束与 lint。

###  · 5:26

凡是「需要细腻判断才能用好」的 API 都会产生 slop，典型是 React 的 useEffect；Dune 的做法是在产品代码里直接禁用它，只允许出现在 Dune API 内部，问题被分类消灭，不再进 code review。

### 用目录结构传递上下文 · 6:10

electron/renderer 与 electron/main 两个顶层目录，互相 import 被依赖图分析器和 lint 规则禁止。这是从 Cursor 学到的教训——main 线程代码被 import 进 renderer 会造成 long task 和卡顿。

###  · 6:56

agent 会把 markdown 当成写「不照做的理由」的地方，也会对你的一次小更正过度外推，把它当成永不破裂的硬规则。

###  · 7:25

Cursor 时期 agent 爱用 setTimeout / requestAnimationFrame / requestIdleCallback 打补丁，实质是在弥补 VS Code 命令式风格与 React 声明式风格的架构冲突；结果大量定时器反复创建销毁，触发 major GC 与卡顿，还留下代码注释为这些补丁辩护。

### Grok Bot 决定禁掉 99% 的注释 · 8:20

注释容易过期、没人读、给 agent 留了「因为难所以不做对的事」的逃生口，而且不可强制。

###  · 9:01

lint 规则的错误信息要直接告诉 agent 去修根因、修真正的问题，而不是绕过它。

###  · 9:27

把纠正变成检查做到足够多次之后，code review 要盯的东西越来越少，最后 agent 可以自己合并大部分 PR。

### code review 已经收缩成看验证产物 · 9:40

视频、截图、图、形式化验证结果。

###  · 10:02

运行时验证 = 给 agent 自己跑代码并使用人类开发者的调试工具（如 Chrome DevTools Protocol）的能力。

###  · 10:10

运行时验证技能里的 feature map 是「用户视角的功能地图」，提供共享词汇，agent 不必再猜「左边栏那个东西」；配合自定义 CLI 复用 driver，省 token 且可测试。

###  · 10:50

开始用 TLA+ 对多设备多平台通知这类主要用户流做 model checking，用 Lean 验证自研虚拟化库不出闪烁/抖动；已发现若干 bug，但不是银弹，只是又一层工具。

###  · 11:35

也在试 UI 的 property-based testing，用 Bombadil 库，已经抓到几个 UI bug。

### Cindy 的例子 · 12:05

6 个月前她无法信任 agent，因为总有 subtle bug 被合入；现在她每天 70% 的 token 花在验证上——这与 Lauren 自己的体感一致。

###  · 12:30

这些手段都不是新技术，只是过去太贵、太难写难维护；agents 把成本大幅压低，所以进入了测试与验证的黄金时代。

###  · 13:39

团队上月推了 11,000 个 PR 到生产，约每天切一个 stable 版本，10 月有 227 人至少贡献一个 PR。

###  · 14:21

velocity 加速的同时，revert 的相对比例反而更低，稳定在约 0.5%。

###  · 14:30

性能没有随代码量退化，启动、开新对话、切换对话都比发布时更快，尽管它仍是 Electron 应用。

###  · 16:21

每次发新版本，Grok Bot 会自动起一个 Cursor Project 对整个应用和构建做 fuzz，像真实用户一样使用并找 bug，为每个 bug 开修复 PR 并自动合并。

###  · 16:44

大部分落地的产品代码不再需要深度人工 review，因为代码库本身足够好，PR 默认就是好的。

### 警示 · 15:40

如果内层编码循环本身产出 slop，自动化这个循环只会生产更多 slop，并需要往里砸更多 token。

## 话题

- agent 时代的代码质量
- 倒金字塔投入模型
- lint 作为 agent 约束
- Dune / Electron 架构
- 运行时验证与 feature map
- TLA+ 与 Lean 形式化验证
- property-based testing
- 软件工厂与自动化 fuzz
- PR 吞吐与 revert 率

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖 https://www.youtube.com/watch?v=O_zcc6Xl12g。
