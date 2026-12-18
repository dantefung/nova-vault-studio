---
title: "为什么 AI Agent 正在变成 Bot：Grok Bot 1.0 深潜"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/interviews/why-ai-agents-are-turning-into-bots-lauren-tan-and-matt-palmer/"
---

# 为什么 AI Agent 正在变成 Bot：Grok Bot 1.0 深潜

> 11,000 个 PR 不等于 11,000 个功能——不到 20% 用于新功能；Lauren 说 pstack 会越缩越小、甚至消失，因为真正的瓶颈已经从写代码变成 intent；她最爱的技能是一句话的 in-your-own-words，让 agent 先用自己的话把需求复述回来。

## 一句话总结

11,000 个 PR 不等于 11,000 个功能——不到 20% 用于新功能；Lauren 说 pstack 会越缩越小、甚至消失，因为真正的瓶颈已经从写代码变成 intent；她最爱的技能是一句话的 in-your-own-words，让 agent 先用自己的话把需求复述回来。

- 频道: Latent Space · 1:02:38
- 主持与嘉宾: 主持：Latent Space（转录中称 Sean / Max）；嘉宾：Lauren Tan、Matt Palmer（SpaceX SI，Grok Bot）

## 核心洞见

### 采用分级别 · 00:10:20

一级是接上连接器后直接问问题；二级是审视自己每天的工作，问「如果我要招人做这件事，能不能招个 bot」；三级是一队 bot 互相交接；四级才轮到「工厂」——从想法到写码、部署、监控、修 bug 全自动。

### 1.0 最让他兴奋的是主动性 · 00:12:07

bot 接上了足够多的东西，就不再因为缺信息而残缺，能替不在场的人抓信息（例如它替你开会时听到与性能相关的想法）。

### 会议功能的价值不是录音，而是它同时在会议聊天里 · 00:13:59

你可以让它去查某人上周在 X 说了什么，相当于随时有一个 Jamie。

###  · 00:15:30

11,000 个 PR 不等于 11,000 个功能，绝大多数是打磨、修 bug、可靠性与性能；团队对产品开发有纪律。

###  · 00:16:43

Lauren 预期 pstack 会越缩越小，甚至删掉技能，因为模型越来越强；长期会「消散」成只剩原则类技能。

### 她现在最爱的技能是 in-your-own-words · 00:17:24

只有一句话，让 agent 用自己的话复述你的需求；因为 agent 默认就能写出不错的代码，瓶颈变成了 intent——它到底有没有听懂、在不在做对的东西。

###  · 00:18:16

Matt 认为这是给 coding agent 最被低估的建议之一：模型会自己跑上几小时几天，所以开工前先确认它理解了你要什么；最好的情况是它反过来帮你把想法说清楚，包括你没想到的问题。

### 技能不是越多越好 · 00:22:06

所有技能的名字与描述都进上下文，技能多到一定程度会互相挤占，连描述都会被截断。

###  · 00:22:44

Matt 给出的实用上限是约 100 个技能，再多就会溢出上下文窗口；技能之间还存在「幽灵作用」，别的技能的存在会影响你这个技能。

### pstack 的对策 · 00:22:57

技能都带 disable-model-invocation，让描述不自动注入、改成按需 opt-in；正文尽量短，把细节放进 references 与 assets。（仓库 0.15.51 里 60 个技能目录有 59 个带此字段，setup-pstack 是唯一例外，因为它要按用户话语自动加载。）

###  · 00:25:07

很多技能本质是保存好的 prompt；早期技能更偏「怎么做」（先跑这个命令、再跑那个），模型变强之后技能可以大幅缩小。

###  · 00:25:44

对人类易读的技能不等于对 agent 表现更好；真正当技能是基础设施用时，就该做 eval 与 ablation。

###  · 00:27:02

pstack 的 eval playbook 会和你一起建 rubric，用 LLM 当裁判跑评测，并引入不同模型家族的裁判交叉比较，因为模型偏向自家输出。

###  · 00:28:41

把「我遇到过的 bug」列成清单写成技能是过拟合；应该从具体事故里提炼成更高层的原则（如 attack the premise），而不是记流水账。

###  · 00:30:23

AI engineer / harness engineer 的工作，就是做那些还没被训练进模型的东西；被训练进去之后这层就该变薄甚至删掉——system prompt 与 skill 本质上都是 bug fix。

###  · 00:31:44

现在 harness 在替模型扛一部分；半年到一年后 harness 会继续缩小，但新的产品体验仍可能需要自定义 harness。

### 模型目前不擅长 identity · 00:33:15

在 multiplayer 场景里分不清谁在说话，也读不出社交线索（谁是 head of product、谁只是路过的实习生），这部分要靠 harness 补。

###  · 00:48:47

用 feature flag + 内部 dogfooding 解决设计分歧：先藏在 flag 后让人试用，没有内部 PMF 就不发；11,000 个 PR 的同时也在不断 unshipping。

###  · 00:53:11

Lauren 年初处于 burnout，现在被重新充电；她的担忧是 AI engineering 圈跑得太前面，需要带着同理心把其他人一起带上，而不是只讲魔法。

### 「生产力剧场」 · 00:55:55

搭了一整套工厂，问它这周产出了什么却没有答案；判断标准永远是「你 ship 了什么」。

### 关于重写 Grok Bot · 00:59:23

诚实的答案是它一直在被重写——必须持续重新发明，否则就是在为六个月前造工具，而不是为六个月后造。

## 话题

- agents 到 bots 的演化
- Grok Bot 1.0
- 采用的四级阶梯
- 11,000 PR 的构成
- 技能的规模上限与上下文污染
- disable-model-invocation
- 技能 eval 与跨家族裁判
- harness 会缩小
- identity 与 multiplayer 难点
- feature flag 与 unshipping
- 生产力剧场

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖 https://www.youtube.com/watch?v=wyM8cSv85hk。
