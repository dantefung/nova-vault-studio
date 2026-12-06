---
title: "Viking：模型越强，Skill 越要精简——定期清理、学思路而非堆上下文"
date: "2026-12-05"
source: "X/Twitter"
author: "Viking (@vikingmute)"
url: "https://x.com/vikingmute/status/2129203960145989742"
---

# Viking：模型越强，Skill 越要精简——定期清理、学思路而非堆上下文

> Viking 在一场访谈中聊 pstack，观点与自己吻合：skill 会越来越精简，pstack 这类 plugin 长期看会不断收缩，模型够强后说不定把 skills 删掉，大多数 skill 都将淘汰。做法：写了个定时任务不断清理自己的 skill；对 matt、pstack 这类经典 skill，学的是它们的思路和流程，而不是硬性全部加进项目上下文——根据自己的项目提炼只适合该项目的工作流。呼应其此前「pstack 傻瓜式、done 条件写详细 + /grill-me 澄清需求」的观点。

<!-- more -->

访谈中她谈了 pstack，和我对于 skill 都认知差不多，skill 会越来越精简，她说虽然自己在 X 上常提 pstack，但长期看这套 plugin 会不断收缩，模型更强之后，说不定会把 skills 删掉。

当模型够强以后，大多数 skill 都需要淘汰掉了，大家要注意经常清理自己的 skill，我写了一个定时任务不断清理，对于一些非常经典的 skill，比如 matt 的和 pstack，我都是从里面学他们的思路和流程，而不是硬性的统统的加到项目的上下文中，根据自己的项目，提炼只适合项目的工作流。

最近才简单用了 pstack ，觉得挺不错的，不知道有人深度使用吗？

我认为它是完全傻瓜式的，就是为了给 Agent 一个明确目标和可判定的验收标准，让它自己验证工作。

入口就一个 /poteto-mode，其他就不用管了，内部怎么跑的流程我也没认真看过，不用记那么多 playbook。

我觉得现在最重要就是设定要做任务的 done 条件 写的越详细，效果也好，所以我现在用 matt 的 /grill-me，在任务开始前，通过反复提问，把模糊想法变成清晰计划。这样配合 pstack 达到最佳的效果。

## 相关页面

- [[sources/vikingmute-pstack-grill-me-done-condition]]
- [[sources/yiqiangchen-poteto-audit-unstructured-agent-text]]
- [[concepts/guard-the-context-window]]
- [[sources/poteto-audit-unstructured-text-prompt]]
