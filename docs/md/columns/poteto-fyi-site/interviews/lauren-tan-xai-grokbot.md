---
title: "Lauren Tan 讲 xAI Grok Bot（带 slides 与现场演示的完整演讲）"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/interviews/lauren-tan-xai-grokbot/"
---

# Lauren Tan 讲 xAI Grok Bot（带 slides 与现场演示的完整演讲）

> Lauren Tan 用一份 slides 加现场演示，完整讲清她如何在 5 个月内从「盯着一个 agent」爬到「agent 自己 merge PR」的信任曲线：verification skill、feature map、用 eval 维护 skill，以及用 Dune 架构把坏代码变成写不出来。

## 一句话总结

Lauren Tan 用一份 slides 加现场演示，完整讲清她如何在 5 个月内从「盯着一个 agent」爬到「agent 自己 merge PR」的信任曲线：verification skill、feature map、用 eval 维护 skill，以及用 Dune 架构把坏代码变成写不出来。

- 频道: YouTube (@user-ci7fm6qv5b) · 59:41
- 主持与嘉宾: 主持：Colin（转写 4:20 处 Lauren 说 feel free to jump in if you have questions, Colin，据此推断为主持人；info.json 无主持信息）；嘉宾：Lauren Tan（Cursor，X: @poteto）

## 核心洞见

### 先承认信任曲线：不信一个 agent，就别想并行一百个 · 00:05:20

她把使用 agent 的历程画成一条曲线：早期完全 in the loop，看每个输出、坐在那里 prompt，因为不信任所以无法并行——你连一个 agent 的输出都不信，怎么敢 spawn 一百个。她现在的状态是 agent 自动 merge PR，早上起来一次审 20 个已经落地的 PR。没有捷径，因为这条曲线本质是你个人对 agent 的信任度。

### verification 是第一技能：让它真的跑起来，而不是看截图猜 · 00:07:44

她认为和 agent 协作时工具箱里最重要的是 verification：agent 能跑代码、抓 CPU trace、抓 heap snapshot、开 iOS 模拟器，凡用户能碰到的方式它都能自己跑一遍。它不保证 agent 写出好代码，但至少能让它写出正确的代码。没有这项技能时，你就是那个 verifier、那个瓶颈。

### 给 agent 一张 feature map：教它怎么走到每个功能 · 00:13:20

光有控制能力不够——agent 会打开 dev build 却不知道左边栏在哪、PR tab 怎么点，于是到处乱撞。她的解法是在 verification skill 里附一份 feature map：每个功能从用户视角怎么进、有哪些快捷键、连 CDP 选择器用的 DOM 属性都写上。这样连「一张截图 + 三个问号」这种低质量 bug report 也能被定位。pstack 里同时提供 create 与 maintain 两个 verification skill 来维护它。

### 用 eval 维护 skill：把 skill 当代码，给它写单元测试 · 00:21:25

她的心智模型是「eval 就是 agent 的单元测试」，不需要专门框架。做法是让 coordinator 先出评分 rubric，再 spawn 一批子 agent，为它们建单独目录、且目录名要伪装，因为 agent 能察觉自己在被评测、一旦察觉就会改变行为。每次改 skill 都跑一遍；还能跨模型评测，并用 Cursor 的 /loop 让它一直迭代到 10/10。

### skill 不是想出来的，是从失败里长出来的 · 00:23:17

她强调要去读 tool calls、读代码、读 agent 的 thinking blocks，看它到底在哪一步偷懒或跑偏——她就是发现 agent 根本没读该读的文件，才确信它在幻觉。每看到一种失败模式就补一条 skill（别猜、去搜代码、多用子 agent）。维护 skill 很难，需要「坐在副驾」的品味，而不能当被动观察者。

### 把 verification 搬到云端，收益从个人变成全公司 · 00:26:08

她建议先在本地搭、因为可观察；但真正的杠杆在 cloud agents：花点时间配好环境后，这些 verification skill 不只让你一个人变强，而是让整个团队、整个公司变强。例子是 bot「Benny」在云上自己的桌面里跑 Cursor，用同一套 skill 复现用户报的 bug，并直接告诉你「这个 bug 在 main 上已经修了，只需要再发一个 build」。

### 用架构和 CI 让坏代码写不出来，而不是靠 review 抓 · 00:46:48

Dune 是她为 Grokbot 建的内部框架（她形容为「给 Electron 应用用的内部 Next.js」）：一个 feature 一个目录、禁用 useEffect、连代码注释都禁（因为 99% 的注释在讲无关历史）、electron main / renderer 之间做 import 依赖图检查。原则是「最短路径就是最佳路径」——agent 爱抄近路，那就把近路修成正路。她还点明层级：CI、lint、编译器是硬约束，rules、skills、bugbot 是软约束，只有软约束，代码库迟早变成垃圾。

## 话题

- grok-bot
- trust-ladder
- verification-skill
- feature-map
- evals
- hill-climbing
- cloud-agents
- dune-framework
- ci-lint
- skills

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖 https://www.youtube.com/watch?v=Cmoh-yR-usA。
