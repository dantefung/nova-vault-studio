---
title: "小墨同学：Pi 联创年终长文——靠工程化约束 AI，和土豆姐不谋而合"
date: "2027-01-01"
source: "X/Twitter"
author: "小墨同学 (@xiaomovps)"
url: "https://x.com/xiaomovps/status/2138805154237346226"
coverImage: "../images/xiaomovps-pi-armin-engineering-constraints-ai/001.jpg"
---

# 小墨同学：Pi 联创年终长文——靠工程化约束 AI，和土豆姐不谋而合

> 小墨同学 读 Pi 联创 Armin 的年终长文《Endings and Beginnings》，发现判断与土豆姐不谋而合：后面要靠工程化约束 AI，尽可能减少提示词；真正让效率变低的是低效的构建和验证系统，瓶颈已从人变成验证速度。文中三个点：Blood 语言两个月写出 150 万行代码且真能跑、语言和文档不再主要给人看、开源社区的割裂（Rust 社区卡在两难）。

<!-- more -->

Pi 联创年终长文：靠工程化约束 AI，和土豆姐不谋而合🔥

看完 Pi 联创 Armin 发的年终长文 Endings and Beginnings，发现里面的判断和土豆姐不谋而合

土豆姐也说了，后面就是要靠工程化去约束 AI，尽可能减少提示词，很多时候靠提示词、Skill 或者 AGENTS.md，都没有办法很好地控制它

真正让效率变低的其实是低效的构建和验证系统，有一套高效的标准和执行逻辑才是真的，Armin 同样指出瓶颈已从人变成验证速度，大家都在往云端沙盒搬，想把验证从分钟压到毫秒

文里还有 3 个点特别有意思：

1. Blood 语言两个月写出 150 万行代码

它只用了两个月就写出 150 万行，最主要的是它还真的可以运行，不是简单的 AI slop

2. 语言和文档不再主要给人看

他发现自己正在跳过越来越多传统工程步骤，连人读编程语言这件事都慢慢变得稀有，毕竟 AI 生成代码数量越来越多，已经远远超过人类注意力了，新工具干脆按 Agent 效率优化

3. 开源社区的割裂

业内不再争论 AI 行不行，像 Rust 这种靠人工 Review 和 RFC 共识运转的社区卡在两难里，不少老派开发者宁愿退场也不用，Armin 也提醒现在门槛还偏向掏得起 200 刀月费的少数人，往后还得靠开源模型打下来

原文地址：https://lucumr.pocoo.org/2026/12/27/endings-and-beginnings/

> Pi 联创刚发了一篇挺狠的文章：编程语言，已经开始不写给人看了
>
> 昨天刚聊过 Armin Ronacher 拿 Pi 调路由器，他 12 月 13 号又发了篇《A Language For Nobody》，把最近 AI 写代码圈子里最暗流涌动的 4 个变化摊开了
>
> 1. Anthropic 没人懂 Rust，靠 Agent 把核心 API 迁完了
>
> Anthropic 工程师 Kately Lesse 透露，他们几乎全自动把 Python 写的 API 服务和 Messages API 改成了 Rust，跳过了以前偏爱的 Go，理由很简单，Rust 的类型系统和借用检查器能帮 Agent 在运行前拦住大部分低级错误
>
> 2. Rust 编译太慢，Agent 自己把编译器卷快了 2 倍
>
> 高并发 Agent 天天狂编 Rust，编译速度和硬盘占用立刻成了瓶颈，社区冒出一堆魔改分支，Astral 做的实验分支 Ohm 让 Agent 对着指标猛优化，编译提速超过 2 倍，硬盘少占一半，上游人工维护根本追不上
>
> 3. 12 小时造一门新语言，已经开始替换日常工具
>
> Anomaly 的 Kit Langton 上个月放出新语言 Blood，代码存 SQLite、去掉 unsafe，初版不到 12 小时搭出来，现在滚到 3.5 万次提交，已经用来重写 fd、du、jq 和 awk，只要有老工具和完整测试集当参照，Agent 就能照着把性能一路拉高，Astral 也让 Codex 用 Rust 复刻了 CPython 字节码编译器，前 10,000 个 PyPI 包输出完全一致
>
> 4. GPT-6.3 代码让人类反胃，却拿了榜单第一
>
> Armin 直接吐槽 GPT-6.3 Astra 的代码对人类读者极不友好，不过它在 SlopCodeBench 排第一，这算不上训练翻车，模型本来就在按 Token 效率和 Agent 消费习惯吐代码，人类好不好读已经排在后面了
>
> 顺带看一眼社区的站队，Zig 禁止 LLM 提交 PR，大客户 Bun 转头迁去了 Rust，以后选技术栈和写项目，单靠代码写得漂不漂亮撑不住，把强类型约束和自动化测试集搭严实才是真正值钱的资产
>
> 原文链接：
> https://lucumr.pocoo.org/2026/12/13/a-language-for-nobody/
>
> — 小墨同学 (@xiaomovps)，[原帖](https://x.com/xiaomovps/status/2132776428542546197)

![](../images/xiaomovps-pi-armin-engineering-constraints-ai/001.jpg)

![](../images/xiaomovps-pi-armin-engineering-constraints-ai/002.jpg)

## 相关页面

- [[sources/poteto-3-elemental-agent-skills-2027]]
- [[sources/poteto-software-factory-dead-7-layers]]
- [[sources/tsaiggo-workflow-to-harness-software-engineering-evolution]]
