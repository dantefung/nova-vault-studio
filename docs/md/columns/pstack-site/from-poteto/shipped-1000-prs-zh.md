---
title: "上个月我送出了 1000 个 PR"
date: "2026-10-04"
source: "pstack.ganhai.cloud"
url: "https://pstack.ganhai.cloud/from-poteto/shipped-1000-prs-zh/"
sourceUrl: "https://x.com/poteto/status/2090141955695198633"
---

# 上个月我送出了 1000 个 PR

译文说明

中文译文（一次性）。作者 [@poteto](https://x.com/poteto) · 原文发表于 2026-08-19

[本站英文页](https://pstack.ganhai.cloud/en/from-poteto/shipped-1000-prs-zh) · [X 原文](https://x.com/poteto/status/2090141955695198633)

这次发布太重磅了！上个月我送出了 1000 个 PR，这个月照这个势头还能翻一倍，全靠 cloud agent。对了，用 Grok @Bot 也能启动 cloud agent！

说说我为什么这么高产：

  * 我做了 [pstack](https://github.com/cursor/plugins/tree/main/pstack)，这是我个人的一套 skill，用来做严谨的工程和验证。在我们自己的代码库里，我管它叫 `/lauren-mode`，在 pstack 里它叫 `/poteto-mode`。
  * 我用 Grok @Bot 跑例行任务，替我搜罗上下文：Slack 上的 bug 报告，X 上的用户抱怨，还有生成新功能的点子。Grok Bot 给我的「外层循环」供料。我在这一层琢磨，下一步把我的工厂对准什么。
  * 我大量使用 pstack 里的 `/goal`、`/loop` 和 `/swarm`，用它们跑我的 Full Autopilot playbook。它让你的 agent 或机器人从头到尾全权负责一项任务，自己验证，自己送出。
  * 所有东西都跑在 cloud agent 上。所以就算我睡着了，或者笔记本离线了，我的机器人照样 7×24 小时干活。
