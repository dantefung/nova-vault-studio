---
title: "直播：pstack 作者 Poteto 谈如何在 SpaceX 每月 ship 上千个 PR"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/interviews/live-poteto-creator-of-pstack-on-shipping-1-000s-of-prs-a-month-at-space/"
---

# 直播：pstack 作者 Poteto 谈如何在 SpaceX 每月 ship 上千个 PR

> Matt Pocock 围绕那场「一个月 2,500 个 PR」的爆款演讲做 Q&A：Lauren 讲清信任梯子、verification 与确定性 CLI、把环境当工作，以及内外双循环如何把 bug 报告变成自动 merge 的 PR。

## 一句话总结

Matt Pocock 围绕那场「一个月 2,500 个 PR」的爆款演讲做 Q&A：Lauren 讲清信任梯子、verification 与确定性 CLI、把环境当工作，以及内外双循环如何把 bug 报告变成自动 merge 的 PR。

- 频道: Matt Pocock · 1:05:36
- 主持与嘉宾: 主持：Matt Pocock（Total TypeScript，X: @mattpocockuk）；嘉宾：Lauren Tan / poteto（Cursor，现 SpaceX AI）

## 核心洞见

### 信任梯子从「不想再 micromanage 一个 agent」开始 · 1:58

起点不是宏大规划：她离开 Meta 后 burnout 休息一个月，做 side project 时发现自己每天花大量时间盯一个 agent，于是开始把「我会怎么做」写成 skill（早期开源项目 poteto/noodle，里面有 skills 和 brain 目录），这后来成了 pstack 的底子。她也承认当时无法衡量 skill 到底有没有用，属于「飞着盲改」。

### verification 才让 loop 成为 loop；否则你只是人肉代理 · 5:03

她形容在 Cursor 做 agents window 性能时，自己是 agent 与 Chrome DevTools 之间的 meat proxy：agent 看不到自己工作的结果，就无法真正迭代。能自己跑、自己抓 trace 之后才有 loop，也才谈得上 hill climbing——给一个评分 rubric，让它不断朝分数改进。这也是她认为 pstack 里最重要的一项能力。

### 把确定性的部分抽成 CLI / 脚本，只把判断留给模型 · 19:39

她的原则：工作是一条从「纯判断」到「纯机械」的渐变，机械部分（比如按 AST 做 codemod、跑 Playwright 与 CDP 取数据）应固化成 CLI 放进 skill，让判断力只花在真正需要判断的地方。这样做还解决了一个具体浪费：早期每个 agent 都会自己重造一套验证脚本，跑完就丢，下一个 agent 再来一遍。

### 领域专长更值钱了：瓶颈从模型变成「把意图说清楚」 · 6:47

模型越强，瓶颈越不是 agent，而是你能不能清晰表达目标。她的推论是：一个有深厚领域经验（医生、律师）又稍微懂点技术的人，只要能讲清愿景，就能造出很好的产品；反之，说不清意图的人拿到再强的模型也做不出对的东西。

### 环境就是工程师的新工作：让坏代码写不出来 · 26:14

她直言「工程师的新工作就是花时间在环境上」。Dune 像内部版 Next.js：极度严格的 lint、每个 feature 一个目录、通过 registry 自动发现，只有一种正确写法，于是 agent 不需要思考该放哪。反例是最初几版 Grokbot 由 8 个上万行的 god file 组成。她的信条是把每次观察到的错误变成 lint 规则，或让代码库「不可能这么写」。

### 内外双循环：Grokbot 收外部信号，Cursor Projects 分派子 agent · 34:52

内循环是 agent 工程团队朝「你意图的快照」写代码；问题是快照会过期，而新信息在 Slack、X、Linear、邮件里。她的做法是让 Grokbot 的 bot 挂 routine 订阅这些渠道，发现 bug 就转给 Cursor Projects 的 coordinator agent（云端、有自己电脑、只做管理与分派）。这样一批 30 个 issue 可以一起看、找到共同根因，而不是各自重复修一遍。她把这个原则追到 Netflix 的 context, not control。

### 采样而非全审，改环境而非改单个 agent · 49:34

「你不能尝遍厨房端出的每一道菜。」她的做法像工厂质检：每天抽样细读 agent 写的 PR，找低效与坏模式；若只是偶发就不管，若多个 agent 反复犯同一个错，就去改 skill、约束、lint、类型系统，而不是骂那一个 agent。pstack 的 full autopilot 会为每个 PR spawn 一群 verifier agent，像真人一样点开应用做模糊测试、找回归、自己修，直到能落地——她用「早上看 commit history」代替逐条 review。

## 话题

- pstack
- trust-ladder
- verification
- deterministic-cli
- dune-framework
- inner-outer-loop
- cursor-projects
- sampling-review
- hill-climbing
- skills

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖 https://www.youtube.com/watch?v=MN9dGgmLyso。
