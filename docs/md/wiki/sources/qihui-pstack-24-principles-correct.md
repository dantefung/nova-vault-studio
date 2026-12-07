---
title: "奇惠：pstack 的 24 条原则与 /correct——把一次纠偏变成永久防线"
date: "2026-12-07"
source: "X/Twitter"
author: "奇惠 (@qiwihuix)"
url: "https://x.com/qiwihuix/status/2127749569153061081"
coverImage: "../images/qihui-pstack-24-principles-correct/001.webp"
---

# 奇惠：pstack 的 24 条原则与 /correct——把一次纠偏变成永久防线

> pstack 仓库 24 条 principle-* 不是背诵用教条，而是代理跑偏时的纠偏词表。分五组（Core 10 / Architecture 6 / Verification 5 / Delegation 2 / Meta 1），主文件只放索引，触发时才读叶节点全文；引用某条原则必须紧接着说明它改变了哪个决策，否则视同没执行。5 条体感最强原则：Subtract Before You Add、Redesign from First Principles、Attack the Premise、Separate Before Serializing Shared State、Encode Lessons in Structure。/correct 是后者的落地工具：按四级阶梯消灭反复出现的错误——架构消除 > 类型/Lint/CI 约束 > 行为测试兜底 > 文档规则（最后手段）。

<!-- more -->

`pstack` 仓库里躺着 24 条独立封装的工程原则（`principle-*`）。但它们不是写给人类背诵的教条，而是用来在代理跑偏时，用一句话把它拉回正轨的纠偏词表。

更进一步，当你发现同一句纠偏的话需要对代理说第二遍时，问题通常不在提示词，而在仓库结构本身。这时候就该用 `/correct` 改仓库，而不是继续改提示词。

## 24 条原则的加载与生效机制

这 24 条原则分为五组：Core（10 条）、Architecture（6 条）、Verification（5 条）、Delegation（2 条）和 Meta（1 条）。

`/poteto-mode` 在启动时只读取它们的精简索引，不一次把 24 份完整规则全塞进上下文。只有当任务触发某条原则，或者你在对话里点名某条原则时，代理才去打开对应的叶节点 `SKILL.md` 全文。

为了防止代理“只喊口号不干活”，`pstack` 规定：代理在回复中引用某条原则时，必须紧接着写明这条原则具体改变了哪一个决策。如果只列名字不说明决策变化，就视同没有执行。

## 五条体感最强的原则与纠偏对比

在日常开发中，下面这 5 条原则的纠偏效果最直接。

## 1. `Subtract Before You Add`（先做减法，再做加法）

- 纠偏前：需要支持第四种数据格式时，代理直接在现有三个旧适配器旁边复制粘贴出第四个，顺手保留了一堆没人用的兼容校验和存根文件。
- 一句纠偏：`Apply Subtract Before You Add.`
- 纠偏后：代理先清理死代码、冗余校验和废弃分支，把基础结构压到最简，再在这个更干净的结构上做新增。

## 2. `Redesign from First Principles`（从第一性原理重新设计）

- 纠偏前：新需求要支持异步取消，代理在原本同步设计的函数上打满补丁，到处透传 `signal` 参数和布尔标记。
- 一句纠偏：`Apply Redesign from First Principles.`
- 纠偏后：代理退一步问“如果第一天就要求支持取消，这个模块会怎么设计”，重新理顺核心类型和接口，并同步更新所有调用方、文档与示例。

## 3. `Attack the Premise`（推翻前提）

- 纠偏前：某个测试一直过不去，代理基于“是并发竞态导致”的假设连续改了两次，依然在同一个门禁失败，接着准备写第三次修复。
- 一句纠偏：`Apply Attack the Premise.`
- 纠偏后：代理被强制停手，先把前两次修复共同依赖的隐含前提写成一句话，设计一个能直接证伪该前提的观察实验并运行。一旦证实前提有误，立刻停止在错误方向上打补丁。

## 4. `Separate Before Serializing Shared State`（先隔离，再考虑串行化共享状态）

- 纠偏前：两个并发子代理要修改同一个配置文件或同一个 git 分支，代理试图设计文件锁或排队机制来协调写入。
- 一句纠偏：`Apply Separate Before Serializing Shared State.`
- 纠偏后：直接消除共享，给每个子代理分配独立的 git worktree 或独立输出路径，只有在存在真实业务不变量时才考虑串行化。

## 5. `Encode Lessons in Structure`（把教训编码进结构）

- 纠偏前：你在 `AGENTS.md` 里反复加粗提醒“不要直接导入内部模块 `internal/`”，但新来的代理依然经常违规。
- 一句纠偏：`Apply Encode Lessons in Structure.`
- 纠偏后：停止写自然语言提醒，直接用架构边界、类型约束或 lint 规则把这条禁令变成机器检查。

## `/correct`：四级修复阶梯，让错误无法再犯

`Encode Lessons in Structure` 的完整落地工具就是 `/correct` 技能。

`/correct` 基于一个非常现实的假设：每个新启动的 AI 代理，视野里只有它当前打开的那几个文件，它会直接模仿最近的代码范例，并走最短能编译通过的路径。因此，仓库必须被改造成“只要在局部看起来写法正确，对全局就是正确的”。

运行 `/correct` 后，它会扫描最近的提交记录、回滚历史、评审意见和临时注释，把发生两次以上的问题归为“错误类”，然后严格按照从高到低的四级阶梯消灭它们：

1. 第一级：用架构消除：这是最彻底的手段。让每份状态只有一个唯一拥有者，每个任务只有一种受支持的做法；隐藏内部模块让错误导入直接报错；用单一数据源替代手工同步的列表；直接删掉代理可能会照抄的旧写法。
2. 第二级：用类型与 Lint/CI 强约束：让非法状态在类型系统里根本写不出来。如果坏代码依然能通过编译，就加一条 lint 或 CI 检查，且报错信息必须直接指明“应该改用哪个文件、类型或函数”。如果存量历史问题太多，就只拦截新增增量。
3. 第三级：用行为测试兜底：修复或删除那些“核心行为坏了还能绿灯”或者“只改内部实现就报错”的脆弱测试，确保测试断言的是用户可观察到的真实行为。
4. 第四级：写文档或代理规则：这是最后手段，只留给真正需要人工判断的场景，因为没有任何机器会在代理跳过文档时报错。

为了让防线长期有效，`/correct` 还要求两项校验动作：每一条新加的检查，必须在真实的历史错误提交上证明它确实能失败拦截；同时在代理指令文件里维护一张“规则与强制手段对照表”。如果某条规则已经写进表里但没有任何强制手段，导致错误再次发生，就当场把它升级到更高一级；如果某个错误已经被架构彻底消灭，就从表里删掉这条规则，保持指令文件精简。

下一篇，我们看这套体系如何支撑无人值守的长程运行、安全合入 PR 栈，以及如何零侵入迁移到其他 AI 编程平台。

## 相关页面

- [[summaries/chencheng-sorrycc-pstack-deep-analysis]] — pstack 深度分析：四级修复阶梯与 /correct 的来源脉络
- [[sources/qihui-pstack-autonomous-shipping-crossplatform]]
- [[sources/qihui-pstack-feature-bugfix-playbook]]
- [[sources/cu30rry-pstack-principles-playbook]]
- [[patterns/engineering-taste]]
