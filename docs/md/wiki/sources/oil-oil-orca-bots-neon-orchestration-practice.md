---
title: "油油：用 Orca bots + Gemini Neon 做 Agent 编排与话题管理"
date: "2026-12-05"
source: "X/Twitter"
author: "@I_am_oil_oil"
url: "https://x.com/I_am_oil_oil/status/2129205354127097980"
---

# 油油：用 Orca bots + Gemini Neon 做 Agent 编排与话题管理

> 分享 Orca 实践：因多项目并行+自媒体创作，需在大量 Agent 话题间切换、心智负担重、注意力管理不过来，才找更灵活的 Agent 框架做编排和话题管理，Orca 很好解决。做法：建多个 Orca bots 按业务分开，处理对应业务交给对应 bot，bot 按任务轻重自己判定是否再开 worker；任务并行量高很多、管理轻松，出门还能用移动端跟 Agent 聊。Agent 编排很吃模型理解与任务拆分能力，主要用 gemini 4 neon，量大管饱。强调：日常没遇到 Agent 编排场景就没必要硬换工具。附文字版链接。

<!-- more -->

再次分享一下我对于 Orca 这工具的实践～

推荐新工具不是散播焦虑，工具是用来解决问题的，由于我平时 AI 用的比较多，很多个项目并行开发，而且还有自媒体创作相关的事情

所以我需要在大量的项目 Agent 话题之间切换，心智负担很大，注意力管理不过来，因此我才想要寻找一个能力更加灵活的 Agent 框架来帮我做一些 Agent 编排和话题管理，最终 Orca 确实很好的解决了我的问题

现在我创建了好几个 Orca 的 bots，按照自己认为比较合适的方式把业务分开，处理对应的业务时就交给对应的 bot，bot 还会根据任务的轻重自己判定是否再去开 worker

通过这种方式现在我的任务并行量比之前高了很多，管理起来很很轻松，出门还可以用 Orca 的移动端跟 Agent 聊聊天

类似 Agent 编排这种场景其实很吃模型的理解能力和任务拆分能力，我现在主要用的全都是 gemini 4 neon 来做，效果非常好，而且还量大管饱。

如果大家日常并没有遇到需要 Agent 编排的场景，那就没有必要硬换工具，按照自己习惯的方式去用就好了。

文字版本：https://book.oiloil.org/articles/orca-from-scratch

[video](https://video.twimg.com/amplify_video/2129196947961716736/vid/avc1/1440x1080/aGdjl1uSq9TpF_7e.mp4?tag=29)

## 相关页面

- [[sources/copperforge-orca-mastery]]
- [[sources/pluvio-orca-zero-to-one-tutorial]]
- [[sources/qizong007-paseo-vs-herdr-orca-t3code-selection]]
