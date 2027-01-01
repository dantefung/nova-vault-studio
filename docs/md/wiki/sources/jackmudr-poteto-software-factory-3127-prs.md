---
title: "Jack：土豆姐「通宵软件工厂」——一个月合并 3127 个 PR 的 4 个设计"
date: "2027-01-01"
source: "X/Twitter"
author: "Jack (@Jackmudr)"
url: "https://x.com/Jackmudr/status/2138796345519652905"
---

# Jack：土豆姐「通宵软件工厂」——一个月合并 3127 个 PR 的 4 个设计

> Jack 拆解土豆姐 Lauren Tan 的「通宵软件工厂」（去年 10 月个人合并 3127 个 PR、团队 10926 个、回滚率约 0.5%）的 4 个设计：专门安排一个不写代码的 AI 当主管、谁写的代码谁负责证明能用、让整个团队记住犯过的错（Lint 从 7 条涨到 167 条）、睡觉前给团队安排夜班。附 7 个核心 GitHub 仓库与一段提示词。

<!-- more -->

🤯 一个月合并 3127 个 PR 是什么概念？就算每天工作 8 小时、整个月不休息，平均不到 5 分钟就要合并一个 PR！

作为一个写了 10 年代码的程序员，我看完土豆姐 Lauren Tan 公开的这套「通宵软件工厂」，真的有点坐不住了。

我有时候光给 AI 解释清楚一个 Bug，都不止 5 分钟。

人家已经开始让 AI 当技术主管，管理其他 AI 写代码、跑测试、修 Bug、审查代码，甚至自己睡觉的时候，整个研发团队还在继续工作。

去年 10 月份，她个人合并了 3127 个 PR，整个团队合并了 10926 个 PR，回滚率却只有约 0.5%。

这套研发体系里，有几个设计特别值得我们抄作业。

❶ 专门安排一个不写代码的 AI

这个 Agent 只负责拆解需求、分配任务、协调开发进度。

其他 Agent 在独立的 Git Worktree 中并行开发，避免多个 AI 同时修改代码造成冲突。

人只需要管理这个主管，而不是挨个盯着十几个 AI 干活。

❷ 谁写的代码，谁负责证明它能用

AI 最擅长的一件事，就是代码还没跑起来，先告诉你任务已经完成了。

她的做法是让 Agent 使用 Playwright 实际操作软件，录制完整的功能演示视频，再安排另一个 Agent 进行破坏性测试。

第二天睡醒，直接看录屏验收，而不是翻几千行代码。

❸ 让整个 AI 团队永远记住犯过的错误

她曾经遇到一个非常离谱的案例。

AI 为了解决一次界面闪烁问题，引入了一个定时器。后来其他 Agent 不断模仿这个写法，短短几周，项目里竟然出现了 183 个定时器。

所以她不仅要求 AI 修复错误，还要清理错误示例，将经验写入持久记忆，能通过代码检查拦截的，直接写进 Lint 规则。

团队的 Lint 规则从 7 条增加到了 167 条。

❹ 睡觉之前，给整个研发团队安排好夜班

提前设置任务队列、验收条件、失败重试机制和人工审批边界。

普通任务继续执行，涉及登录、支付等敏感操作则等待人工确认。

即使某个 Agent 遇到问题，也不应该让整个研发团队停下来等你睡醒。

更重要的是，她这套玩法涉及的 7 个核心工具，都能在 GitHub 上找到。

▪️ Noodle：多 Agent 任务调度与并行开发

▪️ pstack：包含 60 个 Skills 和 22 套开发工作流

▪️ How：自动梳理陌生项目的代码架构

▪️ Verification Skill：建立标准化功能验收流程

▪️ Playwright：浏览器自动化测试与录屏

▪️ Bombadil：探索性测试，主动寻找软件漏洞

▪️ Brainmaxxing：Agent 持久记忆与经验积累

想用 Codex、Claude Code 或 Cursor 搭建自己的软件工厂，可以把这 7 个仓库连同下面的提示词一起交给 AI：

「逐一研究上述 7 个 GitHub 项目，结合我的现有代码仓库、硬件环境和 AI 模型订阅情况，为我设计一套能够 24 小时持续运行的个人软件工厂。

建立主管、开发、测试、代码审查和维护等 Agent 岗位，实现任务自动调度、Git Worktree 并行开发、自动化测试、录屏验收、失败重试、断点恢复和持久记忆。

建立可视化管理后台，实时展示任务进度、运行日志、Token 消耗和剩余额度。

支持夜间无人值守运行，每天早上生成开发日报、代码变更清单和功能演示视频。

设置预算上限及人工审批机制，禁止绕过测试、擅自部署生产环境或执行敏感操作。

优先复用现有开源项目，先输出完整架构、实施步骤和成本预估，待我确认后再开始搭建。」

我现在越来越觉得，程序员最值得学习的技能，可能已经不是怎么让一个 AI 写出更好的代码了。

而是怎么让 10 个 AI 同时干活，还不用自己给它们擦屁股。

7 个 GitHub 仓库的链接👇

❶ Noodle｜多 Agent 任务编排

负责任务拆解、自动调度和并行开发，让多个 AI 协同工作。

https://github.com/poteto/noodle

❷ pstack｜完整的 AI 工程技能包

包含 60 个 Skills 和 22 套开发工作流，覆盖开发、重构、性能优化和测试验收。

https://github.com/cursor/plugins/tree/main/pstack

❸ How｜代码架构分析

让 AI 在修改代码之前，先搞清楚整个项目的架构、依赖关系和运行逻辑。

https://github.com/poteto/how

❹ Verification Skill｜自动化验收规范

为软件功能建立明确的验收标准，避免 AI 在没有实际验证的情况下宣布任务完成。

https://github.com/poteto/verification-skill-example

❺ Playwright｜浏览器自动化与录屏

让 AI 模拟真实用户操作，自动测试功能并录制验收视频。

https://github.com/microsoft/playwright

❻ Bombadil｜探索性与破坏性测试

通过随机交互和异常操作，主动寻找常规测试难以发现的 Bug。

https://github.com/antithesishq/bombadil

❼ Brainmaxxing｜持久记忆与经验积累

让 AI 将开发过程中积累的经验、错误教训和改进方法保存下来，减少重复踩坑。

https://github.com/poteto/brainmaxxing

## 相关页面

- [[sources/emberbuilds8-poteto-software-factory-7-repos]]
- [[sources/poteto-software-factory-dead-7-layers]]
- [[sources/leolabs-ai-software-factory-recap]]
