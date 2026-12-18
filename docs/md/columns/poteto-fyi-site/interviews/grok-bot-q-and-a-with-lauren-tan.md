---
title: "Grok Bot 问答：Lauren Tan 与 Matt Palmer 直播"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/interviews/grok-bot-q-and-a-with-lauren-tan/"
---

# Grok Bot 问答：Lauren Tan 与 Matt Palmer 直播

> Grok Bot 1.0 发布周的开放问答：会议参与、电话与 iMessage、Slack 与团队 bot、模板、Tailscale 接入本地 MCP、用量诊断，以及最有价值的一条工程建议——把长期稳定的行为写成技能并存进 Git（Origin/GitHub），把它从 context window 移到「自己的真相」里以避免长期上下文漂移。

## 一句话总结

Grok Bot 1.0 发布周的开放问答：会议参与、电话与 iMessage、Slack 与团队 bot、模板、Tailscale 接入本地 MCP、用量诊断，以及最有价值的一条工程建议——把长期稳定的行为写成技能并存进 Git（Origin/GitHub），把它从 context window 移到「自己的真相」里以避免长期上下文漂移。

- 频道: Matt Palmer · 1:26:32
- 主持与嘉宾: Matt Palmer（主持）；Lauren Tan（嘉宾，Grok Bot 团队）

## 核心洞见

### 1.0 的功能里 Lauren 最喜欢购物与会议 · 0:39

bot 能加入 Google Meet / Zoom，记笔记，还能在会议聊天里被 @ 后直接去执行（查 Notion、翻 Slack）并回复。

###  · 3:54

用量可以在 settings → usage and billing → Grok Bot usage 里按 bot 拆分查看；她给的第一条省钱建议是合并或减少 routines。

### 被低估的是 webhook · 4:36

routine 按时间醒（不管有没有变化都烧 token），webhook 由外部事件触发，只在真有事时唤醒 bot。

###  · 5:21

期待 MCP events 规范，让 bot 只在真实事件发生时醒来，而不是每小时轮询日历。

### 跨账号分享用模板 · 6:10

把 bot 转成 template，生成一份不含隐私的公开副本，对方一键安装。

###  · 7:38

bot 可以拿到自己的邮箱（mail.grokbot.com），一两周前上线了打电话能力，可以代你打给牙医、保险公司，能应对电话按键菜单，也能把通话转交给你的手机号；你可以实时看转写并随时接管。

###  · 9:31

Lauren 自己有约 12 个 bot，但她的判断是「不需要那么多」，一个主力 bot 就能做很多事。

###  · 10:31

Tailscale 集成让家里/局域网里的机器（如 Mac mini）跑 MCP server 并被 bot 直接调用；有用户每晚用它配合 Plex 给孩子排睡前歌单，也有人用它做家庭网络诊断。

### harness 优化当周上线 · 13:24

同样套餐多用 7%，routine 运行最多省 15%；用量失控的两大来源是 routine 太多和单次 routine 干的活太重，第三是把巨大文档/CSV 塞进上下文。

### 长期上下文漂移的应对 · 17:49

让 bot 为稳定重复的事写一个 skill，并把 skill 存到 Origin 或 GitHub 做版本管理；行为因此稳定，因为你把这段规则移出了上下文窗口。

### bot 数量走过一条「中二曲线」 · 19:47

先是 0 个，然后多到管不过来，最后回到「把 bot 当工具」——反复要解决的问题才配一个常驻 bot，一次性的任务用完就丢。

###  · 22:19

可以指定一个 primary bot（带星标），定位是 chief of staff。

### Cursor Cloud Agent 与 bot 的分工 · 23:13

cloud agent 有自己的机器，是 bot 的「小帮手」，干完一个任务就消失，也是 bot 做多任务并行、分离上下文的方式。

### coding harness 其实非常擅长复杂工作 · 24:12

Matt 的视频剪辑流程就是 Grok Bot → Cursor cloud agents → 自建后端。

### 最大的反模式是不够有野心 · 31:23

只把 Grok Bot 当聊天机器人用，就把它「有自己的电脑、能主动行动、能用工具和浏览器」的能力全浪费了。

###  · 33:20

另一个反模式是每五分钟跑一次 routine——应该先想清楚你到底在跑什么。

### Matt 的底线 · 33:45

不要把沟通外包给 AI。写作是思考，把 bot 的输出直接发出去就是 slop in, slop out。

### Lauren 同样不用 bot 写作 · 34:14

语音模式会变成「一串快问快答」，而打字会强迫大脑想清楚自己要说什么；写作是专注与深度工作。

### Grok Bot 不是 chatbot · 36:01

chatbot 是 LLM 的第一版形态，而队友是接了连接器、routines、Slack、会议之后替你做事的东西。

### 什么能给 bot · 1:04:20

能放进密码管理器的信息可以放进 bot 的 vault（bot 本身看不到密码）；但永远不要把敏感信息粘进聊天，也不要粘进终端。

## 话题

- Grok Bot 1.0 功能
- 会议参与
- 电话与 iMessage
- Slack 与团队 bot
- bot 模板与分享
- Tailscale / 本地 MCP
- 用量与 routine 成本
- 上下文漂移与技能
- bot 数量的取舍
- 反模式与写作

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖 https://www.youtube.com/watch?v=doLKqG8TefU。
