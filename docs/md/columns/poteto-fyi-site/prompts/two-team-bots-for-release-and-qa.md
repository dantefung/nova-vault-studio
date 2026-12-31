---
title: "用两个 Team Bot 自动化发布与 QA"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/prompts/two-team-bots-for-release-and-qa/"
---

# 用两个 Team Bot 自动化发布与 QA

> 她用 Grok Bot 做了两个 Team Bot：sandcastle（发布经理）和 poteto（工程师 bot），加进 Slack 并新建发布频道。说一声要 cut，sandcastle 就 DM 所有贡献者附上各自 PR 链接，收集阻塞和异议；然后启动构建、自动盯构建、拉起 fuzz swarm——通常 10+ 个跑在 Grok 4.7 xhigh 上的 agent，用验证 skill 和 feature map 像真实用户一样点击，部分是定向的，少数是 chaos monkey 随机乱点看什么会坏。发现问题就让它 @ poteto，起 Cursor Project 负责分级并修复所有高优问题；按严重程度决定 cherry-pick 到发布分支发 patch，还是作为既有问题并入下个版本。

## 中文提示词（对照翻译）

```text
我先告诉 sandcastle 我要做一次 cut（发版）。它会私信所有贡献者，附上他们 PR 的链接，让他们知道下个版本会包含什么；有阻塞或异议的话，也可以私信 bot 回来。

每当它发现一个问题，我就让它 @ 我那个负责工程事务的 bot poteto，拉起一个 Cursor Project 专门负责分流和修复所有高优问题。看严重程度，我有时会让它把修复 cherry-pick 进我们的 release 分支并发一个补丁版本；如果这是一个早就存在的问题，我照样修，但把它放进下一个版本。
```

## 原版英文提示词（逐字）

```text
first i tell sandcastle that i want to do a cut. it'll DM all the contributors with links to their PRs so they know what goes in the next release and can DM the bot back if they have any blockers or objections.

whenever it finds an issue, i tell it to @ mention my engineer bot poteto, to spin up a Cursor Project to own triaging and fixing all the high pri issues. depending on the severity i may ask it to cherry pick the fix into our release branch and cut a patch release, or if it's a pre-existing issue i still fix it but include in the next release instead
```

## 适用场景

想把发布与回归变成一条可托管的流水线时；也适合照搬“角色分工 + 明确 owner”的结构。

## 核心洞察

把“人肉点击验收”编成 swarm，并让修复有明确 owner，闭环才真正成立。

## 完整英文原帖

```text
i just automated our release and QA process!
using Grok Bot i made two Team Bots: sandcastle, my release manager, and poteto, my engineer bot. i added them to Slack and made a new channel for managing releases.

first i tell sandcastle that i want to do a cut. it'll DM all the contributors with links to their PRs so they know what goes in the next release and can DM the bot back if they have any blockers or objections.

sandcastle then kicks off the build, watches it automatically, and starts up an automated fuzz swarm. usually this is 10+ agents running on Grok 4.7 xhigh to run the build, click around and use it like a real user (using our verification skills and feature map), some are directed while a few are "chaos monkey" clicking things randomly to see what breaks.

whenever it finds an issue, i tell it to @ mention my engineer bot poteto, to spin up a Cursor Project to own triaging and fixing all the high pri issues. depending on the severity i may ask it to cherry pick the fix into our release branch and cut a patch release, or if it's a pre-existing issue i still fix it but include in the next release instead

that's one more tedious task that Grok Bot now handles for our team
```

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖；中文版为对照翻译，非原帖原文 https://x.com/poteto/status/2107527180263829827。
