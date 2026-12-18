---
title: "Grok Bot 高质量 bot 与团队管理指南"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/prompts/a-guide-to-high-quality-bots-and-managing-a-bot-team/"
---

# Grok Bot 高质量 bot 与团队管理指南

> 她建高质量 bot、管理 bot 团队的指南：加 Dr Eggbot 做你的 bot 设计师；bot 不必多，几个好的比一大堆更好用也更好管；在教它做事时让它为自己写 skill（可让它建私有 GitHub 仓库独立保存）；接连接器、用 vault、把工作要用的工具都给到，甚至可以让它自建邮箱和账号做隔离；想想你手工做的工作、需要把信息复制粘贴回 bot 的环节，问它能不能代做；像带实习生一样先介绍你自己和你的工作，再问它怎么帮你自动化。最爱的一条：用语音/转写大脑倾倒，最后让它“用自己的话复述”以确认理解。续帖补充：用 routines 让它更主动（定时或订阅式，最频繁建议每小时，订阅式要先过滤事件）；让它写脚本而不是每次都自己动手以省 token；团队计划下在 Slack 共享 bot；像管理者一样思考。

## 原版英文提示词（逐字）

```text
• add dr eggbot to your team! he’s my bot designer that i use to create bots
• you don’t need a lot of bots. a few good bots can be more useful and easier to manage than a large team
• tell your bots to create skills for itself as you give it instructions on how to do tasks. this lets them do them more consistently even over long conversations. you can even ask it to create a private github repo for you to store all your skills if you want them preserved independently
• add connectors, use the vault, and give access to all the tools you use to do your work. you can also ask your bot to setup its own email and it can sign up for its own accounts for better separation
• thinking about all the work you do by hand, or steps in your workflows where you have to copy and paste information back to your bot. ask your bot how it can do that for you instead!
• imagine you hired an intern, how would you onboard them and help them do the work correctly and efficiently? introduce yourself to your bot and describe the work you do, then ask it how it can help you automate it

and my favorite tip: use voice mode or the transcription option! it’s a good way to just brain dump a lot of information. then, at the end, tell your bot to “restate this in your own words” so you can confirm it understood you

• routines help your bot be more proactive. you can setup a scheduled one, like “check our issue tracker every morning for new bugs”, or a subscription routine that responds to something happening, like “whenever i get an email from client X, automatically summarize and add their feedback and suggestions to my notion doc”
• routines can be expensive if they fire too often. hourly is the most frequent interval i would recommend for scheduled ones, and for a subscription you should filter the events first
• ask your bot to write code for you to automate tasks! code is much more efficient as it doesn’t require as many tokens as the bot doing the task itself. just ask your bot which parts of your workflows could be turned into scripts and skills instead. and tell it to store the scripts in a private github repo
• if you work on a team plan, share your bot in slack! it’s a great way to share workflows with your colleagues, and to reuse high quality bots your team already maintains
• think like a manager: how do you get bots to do your tasks with the same or even better quality than you can? if you can setup your bots this way, this frees you up to do much more ambitious things
```

## 适用场景

刚开始搭 bot 团队；或 bot 在长对话里越来越不听话、每次都要重新解释时。

## 核心洞察

bot 的能力来自“被教会并固化”，而不是一次性的长指令。

## 完整英文原帖

```text
here’s a short grok bot guide on how i create high quality bots and manage my team. ask @bot to read this post and help you improve your team!

• add dr eggbot to your team! he’s my bot designer that i use to create bots
• you don’t need a lot of bots. a few good bots can be more useful and easier to manage than a large team
• tell your bots to create skills for itself as you give it instructions on how to do tasks. this lets them do them more consistently even over long conversations. you can even ask it to create a private github repo for you to store all your skills if you want them preserved independently
• add connectors, use the vault, and give access to all the tools you use to do your work. you can also ask your bot to setup its own email and it can sign up for its own accounts for better separation
• thinking about all the work you do by hand, or steps in your workflows where you have to copy and paste information back to your bot. ask your bot how it can do that for you instead!
• imagine you hired an intern, how would you onboard them and help them do the work correctly and efficiently? introduce yourself to your bot and describe the work you do, then ask it how it can help you automate it

and my favorite tip: use voice mode or the transcription option! it’s a good way to just brain dump a lot of information. then, at the end, tell your bot to “restate this in your own words” so you can confirm it understood you

https://x.ai/bot/_jOdbfkB16zxu7MRcmReE
```

### 续帖
- 2026-10-31 · https://x.com/poteto/status/2116580481236115933
```text
more tips:

• routines help your bot be more proactive. you can setup a scheduled one, like “check our issue tracker every morning for new bugs”, or a subscription routine that responds to something happening, like “whenever i get an email from client X, automatically summarize and add their feedback and suggestions to my notion doc”
• routines can be expensive if they fire too often. hourly is the most frequent interval i would recommend for scheduled ones, and for a subscription you should filter the events first
• ask your bot to write code for you to automate tasks! code is much more efficient as it doesn’t require as many tokens as the bot doing the task itself. just ask your bot which parts of your workflows could be turned into scripts and skills instead. and tell it to store the scripts in a private github repo
• if you work on a team plan, share your bot in slack! it’s a great way to share workflows with your colleagues, and to reuse high quality bots your team already maintains
• think like a manager: how do you get bots to do your tasks with the same or even better quality than you can? if you can setup your bots this way, this frees you up to do much more ambitious things
```

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖 https://x.com/poteto/status/2116576229319233596。
