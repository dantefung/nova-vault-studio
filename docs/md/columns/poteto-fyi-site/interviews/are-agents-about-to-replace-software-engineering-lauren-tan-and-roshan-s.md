---
title: "Agent 会取代软件工程吗？｜Lauren Tan 与 Roshan Sadanani"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/interviews/are-agents-about-to-replace-software-engineering-lauren-tan-and-roshan-s/"
---

# Agent 会取代软件工程吗？｜Lauren Tan 与 Roshan Sadanani

> 在 Grok Bot 与 Grok 4.6 发布的同一天，Cursor 的 Lauren Tan 与 Roshan Sadanani 用实时演示说明：把 bot 当成有身份、有自己电脑、有 routines 的同事，并把工程规则写进 CI 硬约束，人才能从写码退到审码。

## 一句话总结

在 Grok Bot 与 Grok 4.6 发布的同一天，Cursor 的 Lauren Tan 与 Roshan Sadanani 用实时演示说明：把 bot 当成有身份、有自己电脑、有 routines 的同事，并把工程规则写进 CI 硬约束，人才能从写码退到审码。

- 频道: MTS · 28:41
- 主持与嘉宾: 主持：MTS 主播（转写中未出现姓名）；嘉宾：Lauren Tan（Cursor 工程师，X: @poteto）、Roshan Sadanani（Cursor）

## 核心洞见

### 先给 bot 三件套：身份、自己的电脑、routines · 11:43

Grok Bot 的产品形态直接来自 Lauren 自己的 bot「Benny」：她想让 agent 在自己睡觉时自动修 bug，于是给 bot 设定身份、配一台属于它的电脑（可以登录你所有工具）、再挂上例行任务。演示里营销 bot 直接在自己屏幕上的 Chrome 里登录 LinkedIn 并发出帖子，说明「持久 agent + 独立环境」比在聊天框里等回答更接近可用形态。

### 把「反馈 → 修复」做成一整条闭环，人只保留审码 · 12:37

她说现在每当有人在 Grokbot 上给反馈，她的 bot 就自动去修，她本人只审 agent 交出来的代码。关键不是让 agent 更强，而是把「信号进来的地方」接到「会动手的 agent」上，去掉人肉搬运这一段。

### 用 chief of staff 分发，按 feature 分工的 agent 团队执行 · 14:15

她的 coordinator agent 兼任 chief of staff：知道日历、能直接给其他 agent 发消息、检查它们进度；发现 bug 后把任务派给各自负责一个 feature 的 bot 团队。产出不是一句话，而是可直接 review 的 PR、录屏和截图。

### 让 bot 能点燃 cloud agent，把「一个人」放大成一条产线 · 15:13

一个不显眼但关键的能力：在 Cursor 里配好 cloud agents 之后，Grokbot 的 bot 可以自己 kick off 这些云端 agent。于是 bot 负责发现与分诊，云端 agent 负责长时间跑任务，人第二天只需要面对一堆待审 PR。

### 工程师的新工作是维护环境：重构、重写、把规则变成硬约束 · 18:21

她强调要持续投资 refactoring 甚至 rewrite，让「不那么聪明」的 agent 也能在库里好好干活；并把规则和风格指南编码成 lint 规则或直接让 CI 失败的硬约束。这样质量不依赖 agent 每次是否记得，而依赖它绕不过去。

### 把自己当主厨：设计厨房、训练团队、保留品控 · 20:47

她把自己比作米其林厨房的 head chef：不再亲自炒每一道菜，而是「雇」并训练一支 bot 团队（通过 skills、通过重构让它们按你的方式写代码），自己负责摆盘与质量关。这样的结构下，团队里每个工程师都能拥有一支自己的 agent 队伍。

### 成本效率就是产能：同样预算能跑更多任务 · 25:58

她的判断很直接：如果每月只有 20 美元的 AI 预算，而单任务成本下降，你能做的事就变多——更多 bot、更多代码。所以她看好「同等 token 成本下更聪明」的模型路线，这也是 Grok 4.6 相对 4.5 的卖点。

## 话题

- grok-bot
- multi-agent
- agent-teams
- verification
- ci-hard-constraints
- refactoring
- model-cost-efficiency
- cursor

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖 https://www.youtube.com/watch?v=A63sedG-p5Q。
