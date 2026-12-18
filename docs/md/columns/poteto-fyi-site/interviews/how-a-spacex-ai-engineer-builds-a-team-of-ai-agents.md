---
title: "一位 SpaceX AI 工程师如何搭起一支 Agent 团队"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/interviews/how-a-spacex-ai-engineer-builds-a-team-of-ai-agents/"
---

# 一位 SpaceX AI 工程师如何搭起一支 Agent 团队

> 同一场演讲的另一版剪辑，开头多了一段更尖锐的立场：AI 该当结对程序员，而不是替你写码、更不是替你思考；随后按「验证 → skill → eval → 上云 → 重构」的顺序讲怎么把一个人变成一支 agent 团队。

## 一句话总结

同一场演讲的另一版剪辑，开头多了一段更尖锐的立场：AI 该当结对程序员，而不是替你写码、更不是替你思考；随后按「验证 → skill → eval → 上云 → 重构」的顺序讲怎么把一个人变成一支 agent 团队。

- 频道: Perfology · 55:04
- 主持与嘉宾: 主持：Colin（转写 4:20 处 Lauren 以该名称邀请提问，据此推断为主持人；info.json 无主持信息）；嘉宾：Lauren Tan（Cursor / SpaceX AI，X: @poteto）

## 核心洞见

### 定位：AI 是结对者，不是外包思考的工具 · 0:00

开场她就明确反对两种用法：把 AI 当成替代写码的工具，或者更糟——把思考外包出去。她点出行业里的表演性压力：「我得这周 ship 100 个 PR」，却几乎不理解自己在做什么。这为后面所有方法论定下基调：速度必须建立在理解与验证上。

### 先算清账：省下的写码时间会被 review 吃掉 · 0:48

她的实测感受是：用 AI 写码确实省时间，但她花在「审 AI 写了什么并纠正」上的时间更多。所以单纯追求生成速度没有意义；要么把验证做扎实，要么别谈提速。她还提到自己试过「先让 AI 写 spec、人审 spec 再实现」的流程。

### verification 是唯一能把「猜」变成「跑真东西」的技能 · 5:56

她给 verification 的定义很具体：agent 能跑代码、抓 CPU trace 与 heap snapshot、开 iOS 模拟器——凡是用户接触应用的方式它都能照做。并提出判据：没有 verification 时，你就是 verifier、就是瓶颈，流程根本没法并行。

### feature map 补上「agent 不知道这 app 长什么样」的空白 · 10:25

她讲了自己在 Cursor agent window 的真实窘境：给了 trace 截图，agent 会自信地说「大概是这个」，然后修错地方。加装控制能力后仍然没用——它不知道 sidebar 在哪。feature map 把每个功能的入口、快捷键、DOM 选择器都写清楚，于是连截图配三个问号的 bug report 都能被处理。pstack 提供 create 与 maintain 两个 skill 自动生成并维护它。

### eval 就是 skill 的单元测试，而且可以「爬坡」 · 17:47

流程：coordinator 先定 rubric，再 spawn 一批子 agent 在各自目录里跑，目录名要伪装以免 agent 察觉被评测；可以跨模型跑，也可以用 /loop 一直循环到 10/10。她说每次改 skill 都会跑一遍，并且自己就是用同样办法把 verification skill 练出来的。

### 先在本地看清，再搬到云端放大 · 23:57

搭 verification 应从本地开始，因为你能亲眼看到 agent 怎么和应用交互、怎么调那些接口；但真正的回报在 cloud agents——她自己的做法是几乎全押云端，因为一次性投入的环境与 skill 会让整个团队、整个公司受益（Benny 复现 bug 的例子）。她也警告：别在还不信任一个 agent 时就去 spawn 成百上千个云 agent，那只会烧 token。

### 绿地项目风险最大也机会最大：一开始就上强约束 · 29:34

她的判断：brownfield 项目如果本来就有框架、约定、护栏（大厂基础设施本来就是按「最不熟练的工程师」设计的），agent 反而能做得不错；完全 vibe code 出来的绿地项目没有任何护栏，agent 会挑最省事的路，最后长成没人看得懂的代码库。所以要从第一天就用强约束起步——约束越硬，后面越敢放手。

## 话题

- grok-bot
- agent-teams
- verification
- feature-map
- evals
- refactoring
- greenfield-vs-brownfield
- skills

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖 https://www.youtube.com/watch?v=7jeWwLvx0F0。
