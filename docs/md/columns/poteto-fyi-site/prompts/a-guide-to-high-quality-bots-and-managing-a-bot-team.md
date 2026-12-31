---
title: "Grok Bot 高质量 bot 与团队管理指南"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/prompts/a-guide-to-high-quality-bots-and-managing-a-bot-team/"
---

# Grok Bot 高质量 bot 与团队管理指南

> 她建高质量 bot、管理 bot 团队的指南：加 Dr Eggbot 做你的 bot 设计师；bot 不必多，几个好的比一大堆更好用也更好管；在教它做事时让它为自己写 skill（可让它建私有 GitHub 仓库独立保存）；接连接器、用 vault、把工作要用的工具都给到，甚至可以让它自建邮箱和账号做隔离；想想你手工做的工作、需要把信息复制粘贴回 bot 的环节，问它能不能代做；像带实习生一样先介绍你自己和你的工作，再问它怎么帮你自动化。最爱的一条：用语音/转写大脑倾倒，最后让它“用自己的话复述”以确认理解。续帖补充：用 routines 让它更主动（定时或订阅式，最频繁建议每小时，订阅式要先过滤事件）；让它写脚本而不是每次都自己动手以省 token；团队计划下在 Slack 共享 bot；像管理者一样思考。

## 中文提示词（对照翻译）

```text
• 把 dr eggbot 加进你的团队！他是我的 bot 设计师，我用他来做各种 bot
• 你不需要很多 bot。少数几个好 bot 可能比一大队 bot 更有用，也更好管理
• 一边给 bot 布置任务、一边让它把做法沉淀成技能（让它给自己创建 skills）。这样即使在很长的对话里，它也能更稳定地把活干对。你甚至可以让它给你建一个私有 GitHub 仓库，把所有技能单独存下来
• 添上连接器、用起 vault、并把你干活用到的所有工具都授权给它。你也可以让 bot 自己配邮箱、注册它自己的账号，隔离得更干净
• 想想你手上那些全靠手动完成的工作，或者工作流里那些需要你把信息复制粘贴回 bot 的步骤。直接问 bot 它能怎么替你干这些！
• 想象你招了个实习生：你会怎么带他入职、怎么让他把活干对、并且干得又快又好？先向 bot 自我介绍、描述你日常做的事，然后问它能怎么帮你把这部分自动化

而我最喜欢的一条技巧：用语音模式或者听写选项！这是一个把大量信息直接「脑内倾倒」出来的好办法。说完之后，让 bot「用自己的话复述一遍（restate this in your own words）」，这样你就能确认它真的听懂了

• routines（例行任务）能让 bot 更主动。你可以设定一个定时任务，比如「每天早上检查我们的 issue tracker 有没有新 bug」；也可以订阅某个事件来触发，比如「每当收到客户 X 的邮件，就自动总结并把他们的反馈和建议加进我的 Notion 文档」
• 触发太频繁的 routines 很烧钱。定时任务我建议最快也就每小时一次；订阅型的必须先把事件过滤一遍
• 让 bot 给你写代码来自动化任务！代码效率高得多，因为不像 bot 亲自去做那样要烧掉那么多 token。你只要问 bot：你工作流里的哪些部分可以改写成脚本和技能？再让它把脚本存进一个私有 GitHub 仓库
• 如果你用的是团队版方案，把 bot 分享到 Slack！这是和同事共享工作流的好办法，也能复用团队已经维护好的高质量 bot
• 像管理者一样思考：怎么才能让 bot 以不低于你、甚至比你更好的质量完成任务？如果你能把 bot 这样搭起来，就能腾出手做更有野心的事
```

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

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖；中文版为对照翻译，非原帖原文 https://x.com/poteto/status/2116576229319233596。
