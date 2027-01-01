---
title: "薛猫：土豆姐开源的 Noodle——用 Skills 编排一支 AI 开发团队"
date: "2027-01-01"
source: "X/Twitter"
author: "薛猫 (@EeAkkzdtv)"
url: "https://x.com/EeAkkzdtv/status/2138795064122126673"
---

# 薛猫：土豆姐开源的 Noodle——用 Skills 编排一支 AI 开发团队

> 薛猫推荐土豆姐开源的 Noodle（MIT，支持商用）：一个 Agent 拆解需求安排任务，其余 Agent 并行开发、测试和审查，用 Skills 定义职责与执行条件，Noodle 负责调度。附可直接丢给 Claude Code / Codex 的提示词。

<!-- more -->

如果你是一个人做软件外包、独立开发或者 AI 出海的，强烈建议研究一下土豆姐自己开源的这个项目。

叫 Noodle，完全免费开源，MIT 协议，支持商用。

举个例子。

你在给客户开发一个微信小程序，以前需要自己写功能、修 Bug、跑测试，还得在几个 AI 编程窗口之间来回切换。

现在你可以用 Noodle 搭建一支自己的 AI 开发团队。

一个 Agent 负责拆解需求、安排任务，另外几个 Agent 并行开发、测试和审查代码。

你只需要通过 Skills 定义它们的工作职责和执行条件，剩下的由 Noodle 负责调度。

如果你本身在做软件外包，可以先拿一个小型项目跑通这套流程，降低重复开发和维护的时间成本。

如果你是独立开发者，也可以尝试用它同时维护多个小型 SaaS 产品，把更多时间留给寻找客户和验证市场需求。

我觉得这个项目值得研究的地方，是它把管理多个 AI 员工这件事，变成了一套可以复用的工程流程。

不会配置的，直接把下面这段话连同仓库链接丢给 Claude Code 或 Codex：

「根据 Noodle 的官方安装文档，为我的项目搭建一套多 Agent 开发工作流，包含需求拆解、功能开发、测试验收和代码审查，默认启用人工审批，并设置模型使用预算。」

框架本身免费，但调用 AI 模型仍然需要消耗额度。

GitHub：https://github.com/poteto/noodle

## 相关页面

- [[sources/copperforge-orca-multi-agent-orchestration-guide]]
- [[sources/agent-relay-multi-agent-hands-on]]
- [[sources/dahaozi130-agent-orchestrator-multi-agent]]
