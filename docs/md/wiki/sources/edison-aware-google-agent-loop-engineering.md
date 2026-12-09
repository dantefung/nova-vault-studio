---
title: "【译】Google 工程师如何构建生产级 AI Agent Loop（Loop Engineering）"
date: "2026-12-08"
source: "X/Twitter"
author: "Edison (@Edison_aware)"
url: "https://x.com/Edison_aware/status/2130200690446446657"
coverImage: "../images/edison-aware-google-agent-loop-engineering/001.jpg"
---

# 【译】Google 工程师如何构建生产级 AI Agent Loop（Loop Engineering）

> Edison 翻译 Google 工程师文章：从 Prompt Engineering 到 Loop Engineering，生产级 Agent Loop 的状态/工具/停止条件/护栏等工程实践（5 图）。

<!-- more -->

一个普通模型配上好的 Harness，长期下来，可能比一个强模型配上糟糕的 Harness 更能打。

AI 已经从过去只能帮你补全一行代码，发展到今天更像一个能自己动手干活的软件工程师。背后一个很重要的变化，就是从 Prompt Engineering 走向了 Loop Engineering（循环工程）。

回想两三年前，我们是怎么用 AI 写代码的？

你在聊天窗口里输入 Prompt，让模型生成代码，然后自己复制到编辑器里。运行报错了，就把错误信息贴回聊天窗口，让模型接着改。如此反复，直到代码终于能跑起来。

那时候，你自己就是那个 Loop。

你夹在模型和终端之间，充当一个人肉中间件（condom，笑），负责复制粘贴、传递状态、运行工具、检查输出，还得自己判断什么时候该停。

毕竟单独来看，大语言模型（LLM）只是一个预测引擎。你给它输入 Prompt，它生成 Token，本身并不会自动记住上一轮发生了什么。

从 Prompt Engineering 走向 Loop Engineering，其实就是把原来需要人手动完成的这一整套流程，逐渐交给系统自己执行。

这篇文章会按照四层结构，拆解一套能够真正用于生产环境的 Agent 系统。

作者： Logan Hennessy、Smitha Kolan（[@smithakolan](https://x.com/smithakolan)），Google Cloud Senior Developer Relations Engineer

## 什么是 Agent Loop？

Agent Loop 运行在 Agent Harness 里面。

Harness 可以理解为夹在底层模型（比如 Gemini、Gemma）和上层应用之间的一套软件系统。它不需要改变模型本身，而是在模型外围搭建一套运行机制，让模型能够稳定地使用工具、执行任务。

如果往 Harness 里面看，会发现最核心的部分其实很简单。

拿一个 Gemini 这样的模型，给它接上命令行、文件系统，或者通过 MCP Server 提供的各种工具，再在外面套一个 while loop，就有了最基本的 Agent Loop。

但只有一个 while loop 还远远不够。

模型可能忘记上下文，可能写错代码，也可能明明任务没完成，却自己判断已经完成了。

要让这样的系统真正进入生产环境，还需要围绕这些问题补上四层工程设计：

- Layer 1（Learn）： 管理上下文和记忆，避免模型遗忘信息或被冗余内容干扰。
- Layer 2（Guard）： 加入确定性的约束和测试，避免模型写出错误代码还以为自己完成了任务。
- Layer 3（Review）： 进一步检查代码质量，以及测试不容易覆盖的 UI 和交互问题。
- Layer 4（Score）： 持续评估 Harness，避免改动某个配置后，让原本正常的任务悄悄退步。

## Layer 1：管住上下文窗口

![](../images/edison-aware-google-agent-loop-engineering/002.jpg)

最基础的 Agent Loop，首先会遇到两个问题：模型没有持久记忆，以及上下文逐渐退化

Agent 每执行一轮，都需要重新组织要交给模型的上下文

如果给的信息太少，模型可能不知道之前做过什么，也不知道接下来该干什么。

但信息也不是越多越好。如果把上千页 PDF、整个代码仓库，或者大量历史对话一股脑塞进 Prompt，模型很容易被无关信息干扰。上下文窗口不够时，还可能直接丢掉重要内容。

所以第一层要做的，就是在 Agent 开始执行任务之前，先把上下文管理好。

通常有三种做法。

1. 精简的上下文地图（Concise Context Maps）：

没必要给 Agent 塞一份又长又容易过期的项目手册。

可以准备一份简短的说明文件，比如 AGENTS.md，告诉它项目的目录结构、各个模块负责什么，以及遇到不同问题应该先去哪里找。

Agent 需要什么信息，再自己去读取。

2. 持久记忆（Persistent Memory）：

模型本身不会自动记住上一次运行的内容。

对于比较长的任务，可以让 Agent 把计划、任务清单和执行进度保存到磁盘。

比如已经完成了哪些步骤、哪里执行失败了、还有哪些问题没解决、下一步准备做什么。

这样即使中途需要重新启动，Agent 也能通过这些记录接着往下做，不用每次都从头梳理。

3. 模块化的 Agent Skills 和插件（Plugins）：

Agent 也没必要每一轮都带着所有工具说明。

比如你正在写一个普通的前端页面，就没必要把 Cloud Run、IAM 等一大堆云服务文档全部塞进上下文。

更合适的方式，是把特定领域的操作流程封装成 Skills，需要的时候再加载。

Google Cloud 的工程师也采用了类似思路，把常用的云开发能力打包成 Google Cloud Developer Plugin。

安装到 Claude Code、Antigravity、Codex 等 Coding Agent 之后，就能获得 Google Cloud CLI 的相关操作约束、认证方式，以及通过 Developer Knowledge MCP Server 查询最新技术文档的能力。

只有当 Agent 真正需要这些能力时，Harness 才会把对应的 Skill 和文档加载进来。

这样 Agent 可以在执行过程中随时补充需要的领域知识，也不至于一开始就把 Context Window 塞满。

## Layer 2：确定性护栏与测试驱动开发

![](../images/edison-aware-google-agent-loop-engineering/003.jpg)

Layer 1 解决了上下文、记忆和工具知识的问题。接下来，Agent 就可以开始写代码、执行命令、运行构建工具了。

假设代码写完了，编译通过，没有任何语法错误。

Agent 觉得任务已经完成，准备退出 Loop。

但问题来了：代码能编译，不代表它真的实现了你想要的功能。

更麻烦的是，如果写代码的是这个模型，判断代码有没有写好的也是同一个模型，它很容易受到自己之前判断的影响。

可能明明还有问题，却觉得自己的实现已经足够好了。

所以 Layer 2 要在 Agent 外面加入一些确定性的约束，让它不能只凭自己的判断就宣布任务完成。

比如：

- 在沙箱里执行代码，避免错误命令直接影响生产环境。
- 使用静态分析工具，检查代码有没有违反已有的架构约束。
- 运行自动化测试，确认功能确实按照预期工作。

这些机制还可以结合规格驱动开发（SDD）和测试驱动开发（TDD）。

Agent 写完代码后，必须运行真正的测试套件。如果测试失败，就把错误结果交回 Loop，让 Agent 继续修改，再重新测试。

如果发现 Agent 总是在某类问题上犯错，也没必要只靠修改 Prompt 来解决。

可以直接更新相关的 Skill，补充处理规则，再增加对应的回归测试。

下次碰到同类问题，系统就有了明确的检查依据，不用指望模型自己突然想起来。

## Layer 3：语义审查与多模态审查

![](../images/edison-aware-google-agent-loop-engineering/004.jpg)

现在代码能编译，模块之间的约束也没问题，Layer 2 的单元测试全部通过

是不是可以直接 Merge 了？

还不行。

即使单元测试全部通过，代码也可能存在问题。

比如某个边缘场景没有覆盖到，静态分析工具也没发现。

或者前端页面的 DOM 结构完全正确，测试都通过了，但真正打开浏览器才发现，一个按钮被渲染到了屏幕外面，用户根本点不到。

毕竟自动化测试能检查的，主要还是那些提前写好了断言的情况。

所以 Layer 3 还需要做语义审查和多模态审查。

这里有一个很重要的设计：把负责生成代码和负责审查代码的过程分开。

独立的 Reviewer Agent：

尽量不要让写代码的 Agent 完全负责评价自己的工作。

可以在 Harness 里单独启动一个代码审查 Agent，比如用一个全新的 Gemini 上下文来检查生成的代码。

这样 Reviewer 不需要沿用前面写代码时的整套推理过程，也能减少被原有实现思路带偏的可能。

多模态 UI 检查：

对于前端项目，还可以利用 Gemini 的多模态能力来检查实际界面。

比如让 Agent 在无头浏览器里运行应用，截取页面截图，或者录制一段 UI 操作视频。

然后让模型根据真实画面判断：布局有没有问题、按钮是否正常显示、交互效果是否符合预期。

这些检查可以在交给人最终验收之前，先帮忙找出一部分明显的问题。

一旦 Reviewer 发现问题，就把具体的审查结果交回 Agent Loop，让它继续修改，再重新检查。

## Layer 4：评估并给 Harness 自己打分

![](../images/edison-aware-google-agent-loop-engineering/005.jpg)

有了前面三层，基本就能搭出一套可以完成任务、运行测试、审查结果的 Agent 系统。

但还有一个问题。

假设你修改了 AGENTS.md，增加了一个 MCP 工具，或者把底层模型升级到了新版本。

拿一个任务试了一下，发现效果明显变好了。

可是你怎么知道，这次改动有没有让另外十个任务变得更差？

这就是 Layer 4 要解决的问题：除了评估 Agent 写出来的东西，还要持续评估 Harness 本身。

一般可以从两个层面入手。

宏观端到端基准（Macro End-to-End Benchmarks）：

可以使用 Terminal-Bench、DeepSWE 这类基准测试，让 Agent 在实际的容器化任务环境中完成工作。

最后根据任务完成情况进行评分，判断这套 Harness 的整体表现有没有提升。

这类测试能帮助你了解系统到底解决了多少实际问题。

快速行为评估（Fast Behavioral Evaluations）：

但只有一个总分还不够。

比如这次 Benchmark 成绩下降了，你仍然不知道问题出在哪里。

所以还需要检查 Agent 的执行轨迹，也就是 Session Trace。

可以针对这些工具调用记录，写一些类似 pytest 的自动化检查。

例如，用户需求不明确时，Agent 有没有先补充必要的信息？任务结束之前，它有没有真正调用测试工具？需要检查文件时，它有没有实际读取文件？

通过这些检查，就能更快判断一次 Harness 改动究竟影响了哪些行为。

否则每次修改 Prompt、Skills 或工具配置，都只能挑几个任务试试，再凭感觉判断是不是变好了。

有了这一层评估机制，Harness 的每次改动就有了可以追踪和比较的结果。

## 整台发动机：自己搭 Agent Loop

回到开头那句话：

一个普通模型配上好的 Harness，长期下来，可能比一个强模型配上糟糕的 Harness 更能打。

前面这四层，基本串起了一套 Agent 系统从执行到持续改进的过程。

Layer 1 负责给 Agent 提供必要的上下文、记忆和 Skills。

Layer 2 通过确定性的约束和测试，避免 Agent 写完代码就自己宣布成功。

Layer 3 加入独立审查，让代码质量、实际界面和交互效果得到进一步检查。

Layer 4 则负责持续评估整套 Harness，看看每次改动到底有没有带来提升。

把这些能力组合起来之后，Agent 就可以自己运行工具、检查结果、处理错误，再继续下一轮执行。

我们也就不用再像两三年前那样，守在聊天窗口前面，一遍遍复制代码和报错信息了。

这就是从 Prompt Engineering 走向 Loop Engineering 的过程。

你们团队现在有没有把 Agent 用到生产环境？这四层里面，哪一层最难做好？

原作者：Logan Hennessy、Smitha Kolan

翻译整理：Edison / [@Edison_aware](https://x.com/Edison_aware)

原文： [https://x.com/GoogleCloudTech/status/2129999268446400616](https://x.com/GoogleCloudTech/status/2129999268446400616)

## 相关页面

