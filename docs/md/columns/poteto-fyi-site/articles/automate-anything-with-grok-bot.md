---
title: "用 Grok Bot 自动化任何事"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/articles/automate-anything-with-grok-bot/"
---

# 用 Grok Bot 自动化任何事

> 自动化的本质是一种人人都能学会的思维方式：先想清「目标」（终局要做成什么），再设计「流程」（怎么一步步达成），然后交给机器或代码去跑。Grok Bot 把这件事对不会写代码的人开放了——bot 有自己的电脑，能做你在这台电脑上能做的几乎所有事。

## 核心论点

自动化的本质是一种人人都能学会的思维方式：先想清「目标」（终局要做成什么），再设计「流程」（怎么一步步达成），然后交给机器或代码去跑。Grok Bot 把这件事对不会写代码的人开放了——bot 有自己的电脑，能做你在这台电脑上能做的几乎所有事。

## 核心干货

- 先定义目标，再谈流程：目标不是「填表」或「发邮件」这种步骤，而是它背后的业务终局——是增收（成交、造功能）还是降本（订对库存）；搞不清就去问经理、同事，甚至让 bot 一起想。
- 用语音口述做「脑内倾倒」：把你平时走的步骤、盯的点、用的应用与工具、怎么检查做对了、信息从哪来、反馈从哪来，全部说出来，不用先组织语言。
- 第一轮不要追求一次到位：让 bot 先用简单英文复述它理解的目标和流程，你确认并纠正几轮之后再让它开始执行、连接应用。
- 把「隐性判断」显式教给它：哪些服务更耗时、谁能做哪单、什么时候要留缓冲、邮件与预约系统时间不一致时该信哪个、发了确认邮件不等于预约真的落库。
- 让 bot 自己拿反馈来自我改进：给它接上邮件、社媒、Google/Yelp 评论；它还能替你造工具（例如记录客户到店、接待、取钥匙、服务起止时间来定位等待问题）。
- 用唯一 ID（客户 ID、邮箱、订单号、零件号、条码、员工号）跨系统串数据；再用 routines 决定何时自动跑（事件触发，或每周/隔天定时），你才不会成为瓶颈。

## 提示词与技法

### Goal 开场提示

```text
Hi Potato, this is the goal I want you to be responsible for: `<goal>`. Pick out a name and picture for yourself based on it.
```

把「你要负责的目标」直接交给 bot，并让它基于目标自取名字与形象——用身份感锚定职责。

### 让 bot 访谈你以定清目标

```text
Hi Potato, I'd like you to be responsible for a goal, but I'm not sure how to best describe it. Can you ask me some questions and interview me until we have a goal that I'm happy with?
```

当你说不清目标时反转角色：让 bot 一次一个地问你，直到逼出一个你认可的目标表述。

### 流程移交提示

```text
Potato, this is how I usually do this goal myself: `<process>`

I want you to think about how you can take this over completely from me. Before you begin, restate what you think my goal and process is in simple English so I can give you feedback and confirm it. I don't want you to start executing on this yet, let's focus on getting the process planned first.
```

把流程交给它，但先「复述—确认—再执行」：明确禁止它立刻动手，把这一轮限制在计划与对齐上。

### 让 bot 反审流程

```text
Review our process against my original goal, and if you see a way to make it better or more efficient, let me know.
```

允许 bot 质疑你既有流程：流程只是手段、目标是终局，bot 常能找到更省事的路径。

### 让它问你漏讲了什么

```text
Potato, help me figure out what I haven't told you about this process yet. Ask me questions about how I make decisions, where I get my information, how I check the work, and when you should ask me for help. Ask one question at a time, then walk me through a few examples so I can give you feedback before we automate this.
```

用「一次一个问题 + 走几个真实例子」把你自己都没意识到的决策规则挖出来，再开始自动化。

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖 https://x.com/poteto/status/2123159537016533493。
