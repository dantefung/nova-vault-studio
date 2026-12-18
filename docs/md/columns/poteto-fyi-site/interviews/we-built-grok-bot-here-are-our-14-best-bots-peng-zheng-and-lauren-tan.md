---
title: "我们造了 Grok Bot：14 个最好用的 Bot 实录｜Peng Zheng & Lauren Tan"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/interviews/we-built-grok-bot-here-are-our-14-best-bots-peng-zheng-and-lauren-tan/"
---

# 我们造了 Grok Bot：14 个最好用的 Bot 实录｜Peng Zheng & Lauren Tan

> Grok Bot 的设计与工程负责人现场拆解 14 个自用 bot：从 chief of staff 代买耗材、bot 拉群互相辩论，到只负责拆任务的 eng lead bot 与自动 merge 的工程流水线——核心是「先观察、再纠偏、最后写成 skill 才能放手」。

## 一句话总结

Grok Bot 的设计与工程负责人现场拆解 14 个自用 bot：从 chief of staff 代买耗材、bot 拉群互相辩论，到只负责拆任务的 eng lead bot 与自动 merge 的工程流水线——核心是「先观察、再纠偏、最后写成 skill 才能放手」。

- 频道: Peter Yang · 45:04
- 主持与嘉宾: 主持：Peter Yang（Creatoreconomy，X: @PeterYangYT）；嘉宾：Peng Zheng（Grok Bot 设计负责人，X: @pengzheng_）、Lauren Tan（Grok Bot 工程，X: @poteto）

## 核心洞见

### 按 work / life 分类 bot，chief of staff 当默认路由器 · 1:23

Peng 把自己的 bot 分成工作与生活两类，最常用的是 chief of staff：不知道派给谁就丢给它。它能跨工具连续动作——买 3D 打印耗材时不仅下单，还顺手把颜色与数量写进 Notion 库存表，形成「买完即入库」的闭环。

### 一个 prompt 串起多步业务链，缺的那步让 bot 自己去问别的 bot · 2:26

卖二手 DJI 麦克风这个例子很典型：查官网最新价、比对本地区最低报价与竞争者、按你过去的文案风格写描述、发布、若无人问津每周自动降价 5 美元。当它需要「我过去怎么写文案」时，会自己去问 writer bot，而不是让人再贴一遍上下文——这比单点自动化更接近「把整条流程交出去」。

### 把多个 bot 拉进一个群聊，让它们互相辩论 · 6:41

遇到需要多视角的大任务，Peng 会让 PM 生成三个不同角色的 bot、放进同一个群聊，再丢一个想法让它们讨论。@ 某个 bot 就只有它回；不 @ 则各自判断要不要接话。他特别指出这比其他 AI 产品难做的地方：要同时保持每个 bot 上下文的干净，又让它们共享同一个对话。

### bot 是持久角色，chat 是一次性消耗品——把可复用的抽象成 role · 8:01

他的框架：多数 agent 产品里对话是短暂、可丢弃的，真正在意的只有当下三五个；而 bot 是有名字、有身份、有记忆与工具的角色。把可复用的能力（记忆、偏好、工具）沉淀到 role 上，再为每个项目开独立会话，二者兼顾。他还澄清：同一个 bot 在群聊与私聊里是同一个实体，状态会同步。

### 让 bot 来设计 bot：Dr. Eggbot 与它的例行审计 · 18:09

Lauren 的 Dr. Eggbot 是「造 bot 的 bot」，按她要求的工程严谨度生成新 bot，并定期巡检：翻你所有 bot 与聊天记录，指出某个 bot 反复做错的地方，建议加 skill、换 bot 或改 routine。它还会审已有 routine 是否过密——「每 10 分钟唤醒一次」这种频次会非常烧额度。

### eng lead bot 只拆解、委派、监督，绝不自己动手 · 25:39

她在 bot 描述里写死：eng lead 的工作是把任务拆小、分派并监督其他 bot，「never do work on your own」。每个工程 bot 也不亲自干重活，而是 spawn 一个 cloud agent（可选模型与推理档位），于是整个结构像一个可伸缩的 agent swarm：chief of staff → eng lead → 工程 bot → cloud agent。

### 信任是一级一级换来的：观察 → 纠偏 → 写成 skill → 再上 routine · 39:55

她的路径很具体：花时间看 bot 怎么干活并当场纠正；一轮跑顺后把它固化成 skill；当你能只打一句 /expense-report 就一次成功时，才敢把它变成 routine（比如收到含收据的邮件就自动报销）。所以「能不能放手」不是胆量问题，而是你有没有先看它做过、并且能重复。

## 话题

- grok-bot
- personal-agents
- multi-bot-group-chat
- bot-as-role
- delegation
- routines
- trust
- design-workflow

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖 https://www.youtube.com/watch?v=xZ5TEaleUdg。
