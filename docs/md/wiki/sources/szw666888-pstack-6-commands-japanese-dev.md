---
title: "日本开发者 kaito 推荐的 6 个 pstack 命令：别只天天敲 /poteto-mode"
date: "2026-12-16"
source: "X/Twitter"
author: "shane wei (@szw666888)"
url: "https://x.com/szw666888/status/2133007712766300194"
---

# 日本开发者 kaito 推荐的 6 个 pstack 命令：别只天天敲 /poteto-mode

> 装了土豆姐的 pstack 却只天天敲 /poteto-mode，等于只发挥了一半本事。日本开发者 kaito 挑出最该记的 6 个命令：/in-your-own-words（开工前让 Agent 用自己的话复述需求定方向）、/create-verification-skill（带 Feature Map 实际跑起来的运行时验证技能）、/create-formal-verification-skill（形式化验证技能，模型由 Agent 自动挑）、/no-prose（把自然语言约束转成代码检查）、/correct（把 Agent 卡壳处改成确定性检查）、/poteto-help（不知道用哪个就问它）；另建议 /no-prose 与 /correct 每个 PR 跑一遍，以及用 /maintain-verification-skill、/maintain-formal-verification-skill 让验证技能跟上代码改动。核心思路是：pstack 重点不在写更好的提示词，而是把自然语言规则往代码检查、运行时验证、形式化验证上推——Agent 每次卡壳，就把卡住的地方改成确定性机制。附 kaito 日文原帖全文。

<!-- more -->

装了土豆姐的 pstack 却只天天敲 /poteto-mode？日本技术圈老哥 kaito 直接提醒：那样连一半本事都没用出来！

起因是有日本开发者吐槽，折腾 pstack 和一堆 /skill 命令太麻烦了。kaito（@cu30rry_）顺手回了一条 500 多赞的速查清单，把除了默认执行之外最值得记的 6 个命令直接挑了出来（pstack 是土豆姐 @poteto 做的编程 Agent 技能插件）。

扫完这 6 个命令就能看明白，pstack 的重点压根没停在“写更好的提示词”。它一路把自然语言规则往代码检查、运行时验证和形式化验证上推，每次 Agent 卡壳，就把卡住的地方改成确定性机制。

替懒得翻原帖的朋友，把 kaito 推荐记住的 6 个命令省个流：

1. /in-your-own-words：开工前先让 Agent 用自己的话把需求复述一遍，把方向定准。
2. /create-verification-skill：用来生成“运行时验证技能”的技能，会带着功能地图（Feature Map）实际跑起来验应用。
3. /create-formal-verification-skill：用来生成“形式化验证技能”的技能，Agent 会自动挑合适的形式化验证模型。
4. /no-prose：往确定性推进，比如把自然语言写的运行约束直接转成代码检查。
5. /correct：专门针对 Agent 卡壳的地方，把容易出错的环节改成确定性检查。
6. /poteto-help：实在不知道该用哪个命令时直接喊它，它还能顺手帮你写好提示词。

kaito 还补了两条实操建议：/no-prose 和 /correct 值得每个 PR 都跑一遍；另外还有 /maintain-verification-skill 和 /maintain-formal-verification-skill，专门让验证技能跟上代码改动，防止验证技能和代码脱节。

我的看法：

这清单里最值得多看两眼的，是 /no-prose 和 /correct。文字规则写再长，上下文一多模型照样漏。反复在聊天框里纠正同一个错太费神，每个 PR 跑一遍这两个命令，把踩过的坑和文字规矩直接转成代码检查，省事得多。

我自己用 pstack 的感受也跟 kaito 最后说的差不多。插件和命令名早晚会变，花点时间摸透它背后“先对齐方向、再建验证技能、把卡壳的地方改成确定性检查”的思路，以后不管换 Claude Code、Codex 还是别的工具，这套习惯都能直接带走。

pstack は確かに /poteto-mode を基本的に使えばいいが、それだと pstack の良さを半分くらいしか引き出せないので、これも覚えてくれ！

1. /in-your-own-words：作業の前に、依頼を自分の言葉で言い直させ、エージェントを方向づける
2. /create-verification-skill：アプリを実際にランタイム検証するための Skill を作る Skill（Feature Map 付き）
3. /create-formal-verification-skill：アプリに対し、形式検証をする Skill を作る（形式検証のモデルはエージェントが自動選択）
4. /no-prose：文章のハーネスをコード化するなど決定論に押し上げる
5. /correct：エージェントがつまづいた箇所を決定論に押し上げる
6. /poteto-help：何を使えばいいか分からないとき、プロンプトごと作ってもらう

/no-prose・/correct あたりは毎 PRでやる価値があるし、/maintain-verification-skill・/maintain-formal-verification-skill という検証 Skill をコードと整合性取れるようにメンテする Skill もある

あと、理想は pstack とその考え方を理解し、ポータブルに持ち運べるようにすることなので、面倒くさがらず投資と思って取り組んでみてくれ！

## 相关页面

- [[sources/cu30rry-pstack-10-essential-commands]]
- [[sources/fiapp-pstack-reframe-sharpen-experience]]
- [[sources/qihui-pstack-24-principles-correct]]
