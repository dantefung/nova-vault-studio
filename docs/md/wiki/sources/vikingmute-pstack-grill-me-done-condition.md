---
title: "Viking：用 /grill-me 把 done 条件写清楚，再配 pstack 傻瓜式执行"
date: "2026-12-03"
source: "X/Twitter"
author: "Viking (@vikingmute)"
url: "https://x.com/vikingmute/status/2128468839608541411"
---

# Viking：用 /grill-me 把 done 条件写清楚，再配 pstack 傻瓜式执行

> Viking 浅用 pstack 后的体会：它是完全傻瓜式的——给 Agent 一个明确目标和可判定的验收标准，让它自己验证工作。入口只有 `/poteto-mode`，内部流程不用管、不用记那么多 Playbook。关键在于**设定任务的 done 条件，写得越详细效果越好**；因此他用 matt 的 `/grill-me`，在任务开始前通过反复提问把模糊想法变成清晰计划，再配合 pstack 达到最佳效果。

<!-- more -->

最近才简单用了 pstack ，觉得挺不错的，不知道有人深度使用吗？

我认为它是完全傻瓜式的，就是为了给 Agent 一个明确目标和可判定的验收标准，让它自己验证工作。

入口就一个 /poteto-mode，其他就不用管了，内部怎么跑的流程我也没认真看过，不用记那么多 playbook。

我觉得现在最重要就是设定要做任务的 done 条件 写的越详细，效果也好，所以我现在用 matt 的 /grill-me，在任务开始前，通过反复提问，把模糊想法变成清晰计划。这样配合 pstack 达到最佳的效果。

## 相关页面

- [[concepts/pstack-engineering]]
- [[concepts/guard-the-context-window]]
- [[sources/cu30rry-pstack-two-design-principles-poteto-router]]
