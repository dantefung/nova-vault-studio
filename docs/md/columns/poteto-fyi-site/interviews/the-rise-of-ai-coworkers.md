---
title: "AI 同事的崛起"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/interviews/the-rise-of-ai-coworkers/"
---

# AI 同事的崛起

> Grok Bot 从第一行代码到发布只用七周；Roman 与 Lauren 讲清「AI 同事」的三条设计原则（以 bot 为组织单位、bot 要有自己的电脑和工具、永远在线且主动），以及把 agent 变成可信任同事的信任阶梯、multiplayer 的身份与权限难题，和用 pstack 把人工 review 编码进代码库后「不读 PR 只看产物」的工程闭环。

## 一句话总结

Grok Bot 从第一行代码到发布只用七周；Roman 与 Lauren 讲清「AI 同事」的三条设计原则（以 bot 为组织单位、bot 要有自己的电脑和工具、永远在线且主动），以及把 agent 变成可信任同事的信任阶梯、multiplayer 的身份与权限难题，和用 pstack 把人工 review 编码进代码库后「不读 PR 只看产物」的工程闭环。

- 频道: Y Combinator（The Lightcone） · 1:00:06
- 主持与嘉宾: 主持：Garry Tan、Jared Friedman、Craig Cannon；嘉宾：Lauren Tan、Roman Ugarte（Grok Bot 核心团队）

## 核心洞见

###  · 0:28

Grok Bot 是内部孵化项目，从第一行代码到发布只用了七周。

### 三条设计原则 · 1:09

工作是围绕 bot 组织，而不是围绕 chat 或 file；bot 必须能用和人类一样的工具（所以要给它们自己的电脑，而不是只给 MCP）；bot 永远在线、主动来找你，而不是等你戳它。

### 信任是逐级给的 · 3:44

先做个人小事 → 给一个 outcome/objective 而不是任务 → 最后给一整个岗位。市场团队已把 Google Ads / Facebook Ads 登录和预算交给 bot，并让它与设计团队的 bot 协作做素材 A/B 测试。

###  · 5:08

Lauren 把 Grok Bot 定位成自己的 outer loop：过去要先去 Slack 和同事聊、再手动把上下文复制给 agent；现在 bot 就在工作发生的地方（Slack thread、X），「最后一段路」被自动化。

### bot 怎么切分取决于你的大脑 · 6:49

可以横向（每个客户一个 bot）也可以纵向（每个职能一个 bot）；她自己 bot 不多，但有几个专家 bot。

### Roman 的类比 · 9:00

招人时你会招一个早上醒来就惦记某个问题的人，而不是一个同时关心 100 件事的超级个体；所以是一小队各自关心一件事的 bot，由最懂该问题的领域专家像带学徒一样管理。

### multiplayer 是未解难题 · 14:46

bot 在 Slack thread 里不知道该听谁的，不知道谁是领域专家、谁有决策权，「像 onboard 一个没有 EQ、对房间毫无社交感知的员工」。

### 身份与权限的做法是回到「你会怎么对一个人类做」 · 16:21

给人一台电脑、给凭证、按角色和资历 scope，信任增加再扩大权限，不必重新发明一套。

### 三步信任阶梯 · 21:20

只读、不能行动 → 能端到端完成任务 → 拥有整个工作职责并持续盯着一个 outcome。DataBot（只读数据库、在 Slack 里答疑）与采购 bot 是最成功的 step one。

### Lauren 的真实 loop · 22:56

在 Slack 里丢一个 X 上的视频链接，问「要支持这个功能得做什么」；bot 起一个 Cursor cloud agent（有自己的 VM 和电脑），在它自己的机器上跑起 Grok Bot app 做原型，带回视频与截图。

###  · 25:09

整个功能在一个 200 条消息的 Slack thread 里完成，她全程没打开 Cursor，也没读 PR，只看产出物。

### 能做到这一步靠前期投入 · 26:00

技能要对、代码库要有 guardrail 与约束，把原本花在人工 code review 上的时间编码进代码库、静态分析与工具（如 pstack）。

###  · 27:05

内部仓库装了 pstack，内部版把 poteto mode 改名叫 lauren mode；bot 起的 cloud agent 也能用同一套技能。

###  · 27:38

pstack 受 Garry Tan 的 gstack 启发，比喻是厨师自带的一套刀：每个厨师换厨房都带自己的刀；她鼓励大家 fork 成自己的。

### Roman · 30:49

过去工程工作是完全单人、私密的，公司其他人学不到；现在发生在 Slack 里公开进行，旁边看到的人第二天就会照做，top 1% 的用法因此能外溢到全公司。

### Grok Bot 桌面端仍是 Electron · 49:18

显式禁止 main 与 renderer 之间互相 import，因为 renderer 对 long task 极敏感，重活放 renderer 会掉帧。

###  · 49:46

这条规则做进 lint 与依赖图检查后就不再需要想它；结果是多数由 AI 大量编写的应用常见的「先快后烂」没有发生，性能一直稳定。

### Roman · 52:20

Lauren 一个月 4,000 个 PR；瓶颈已经从工程实现转到团队对齐——roadmap、愿景、什么算好、什么算伟大。

###  · 53:46

Sandy 这条流水线每天吞下数千条客户反馈（产品内、支持渠道、X），小 bug 直接复现、修复、合并，凌晨三点自动发出，没人需要过问。

### 但改用户每天看到的核心像素不走自动 · 54:24

靠内部 dogfooding，把改动放得比舒服的时间更久；没有内部 PMF 就不发，只有一半内部 PMF 也不发。

###  · 55:05

她的工厂只朝软件维护方向（性能、bug、体验痛点），不朝 feature 开发；人类判断与 taste 不会过时，因为软件是为人做的。

## 话题

- AI 同事 / AI teammates
- Grok Bot 起源与七周上线
- bot 的身份与权限
- multiplayer agent 协作
- 信任阶梯
- Slack 作为 agent 工作场所
- pstack / lauren mode
- Electron 性能约束
- 软件工厂与自动化维护
- taste 与人类判断

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖 https://www.youtube.com/watch?v=y1-9yeYLJUo。
