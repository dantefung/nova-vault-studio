---
title: "真正的 AI 应用开发：从 Prompt Engineering 进入 Harness Engineering"
date: "2026-12-09"
source: "X/Twitter"
author: "Stanley / AI 出海 & Web3 实战派 (@Stanleysobest)"
url: "https://x.com/Stanleysobest/status/2130517847881506963"
---

# 真正的 AI 应用开发：从 Prompt Engineering 进入 Harness Engineering

> Stanley：把 Agent Harness 拆成七部分——Agent Loop、工具调用、上下文管理、状态维护、安全控制、结果验证等；模型是发动机，Harness 是整辆车的传动/制动/转向/仪表。

<!-- more -->

为什么说真正的 AI 应用开发，已经从 Prompt Engineering 进入了 Harness Engineering？

很多人第一次接触 AI Agent，理解可能还停留在：

LLM → Function Calling → Tool Use → 返回结果。

给大模型接几个 API，写一段 System Prompt，再加一个循环调用，就能做出一个看起来挺牛逼的 Agent。

但真正进入企业场景，你会发现，让 Agent 干活不难，让 Agent 持续、稳定、可靠地干活，才是最难的。

这就涉及一个越来越重要的概念：Agent Harness。

简单理解，大模型是发动机，Harness 是整辆汽车的传动、制动、转向、仪表和控制系统。

发动机再强，没有这些东西，你也开不上高速公路。

Agent Harness 本质上是围绕大模型构建的一整套任务执行、工具调用、上下文管理、状态维护、安全控制和结果验证机制。

如果把整个 Agent Harness 拆开，我认为至少要理解以下七个部分。

一、Agent Loop：Agent 到底是怎么干活的？

普通 Chatbot 的工作方式非常简单：

用户提问 → 模型回答 → 结束。

但 Agent 不一样。

它需要不断观察环境、做出决策、执行操作、获取反馈，再决定下一步干什么。

一个典型的 Agent Loop 包括：

• Planning：理解目标，制定执行计划。

• Action：选择并调用合适的工具。

• Observation：获取工具执行结果。

• Reflection：判断当前结果是否符合预期。

• Iteration：根据反馈调整下一步行动。

• Termination：判断任务是否完成，或者是否应该停止。

例如，你让一个 Coding Agent 修复项目里的 Bug。

它不是直接给你一段代码，而是先读取项目结构，定位相关文件，分析错误日志，修改代码，运行测试。

测试失败，再修改，再测试。

直到满足验收条件，或者达到执行上限。

但这里有一个非常现实的问题：

如果模型一直认为任务没有完成怎么办？

如果它反复调用同一个工具怎么办？

如果修复一个 Bug，又制造了三个新 Bug 怎么办？

所以生产级 Agent Loop 必须有最大执行步数、Token Budget、超时机制、异常处理和明确的退出条件。

否则，一个原本几块钱就能解决的问题，Agent 可能烧掉你几百块钱的 Token，最后什么都没干成。

二、Context Engineering：到底应该让模型看到什么？

很多人认为，上下文窗口越大，Agent 就越聪明。

实际上，上下文管理远比上下文长度重要。

一个 Agent 执行复杂任务时，会产生大量信息：

• 用户的原始需求

• 企业内部业务规则

• 历史对话记录

• 文件内容

• 工具调用结果

• 错误日志

• 已完成的任务

• 尚未解决的问题

如果把所有东西一股脑塞进 Context Window，不仅成本会越来越高，还可能让模型忽略真正重要的信息。

所以 Harness 需要处理几个关键环节：

Context Selection：选择当前任务需要的信息。

Context Compression：压缩历史上下文，保留关键内容。

Context Retrieval：按需检索外部知识和历史记录。

Context Isolation：隔离不同任务之间的上下文。

Context Compaction：当上下文接近上限时，进行整理和压缩。

这也是为什么同一个模型，放在不同的 Agent Harness 里面，实际表现可能完全不同。

模型没变，变的是它在每一个决策节点能够获得的信息。

Prompt Engineering 研究的是怎么跟模型说话。

Context Engineering 研究的是模型在什么时候，应该知道什么。

两者根本不是一个层面的工程问题。

三、Tool Engineering：给 Agent 装上真正能干活的手脚

大模型本身擅长理解和生成信息，但真正修改文件、查询数据库、发送邮件、操作业务系统，都需要通过工具完成。

常见的工具包括：

• Terminal：执行命令。

• File System：读取和修改文件。

• Browser：访问网页和操作界面。

• Database：查询业务数据。

• API：连接第三方系统。

• MCP：通过标准化协议接入外部工具和资源。

但工具不是越多越好。

你给 Agent 塞进去 100 个工具，工具描述还写得乱七八糟，它反而可能不知道该调用哪个。

真正的 Tool Engineering，需要解决：

Tool Discovery：如何发现当前可用的工具。

Tool Selection：如何选择正确的工具。

Schema Design：如何定义输入输出参数。

Permission Control：如何限制工具的操作权限。

Error Handling：工具执行失败之后如何处理。

Idempotency：重复调用是否会产生重复业务操作。

最后这一点，在企业场景里尤其重要。

Agent 查询两次库存，无非多消耗一点资源。

但如果 Agent 重复退款两次、重复付款两次、重复发送两百封邮件，那就不是模型聪不聪明的问题了。

那叫生产事故。

四、Memory Engineering：如何让 Agent 记住真正有用的东西？

很多人以为 Agent 的记忆，就是把所有聊天记录存进向量数据库。

实际上，记忆系统需要根据用途进行设计。

Short-term Memory：当前任务的临时上下文。

Episodic Memory：过去执行任务的经历和结果。

Semantic Memory：相对稳定的事实、知识和用户偏好。

Procedural Memory：已经掌握的操作方法和工作流程。

Working State：当前任务进度、中间产物和待完成事项。

例如，一个 Coding Agent 连续工作了六个小时，上下文窗口已经用完。

下一次启动时，它必须知道：

之前修改了哪些文件？

哪些测试已经通过？

哪些功能还没有完成？

为什么之前放弃了某个技术方案？

接下来应该从哪里继续？

如果每次重新启动都要把整个项目重新研究一遍，那这个 Agent 根本不具备可靠的长任务执行能力。

所以，一个成熟的 Harness，往往会通过任务清单、进度文件、结构化状态、外部存储和 Checkpoint 来保存工作成果。

记忆的核心不是记住所有东西，而是让下一次决策变得更准确。

五、Agent Orchestration：到底需要一个 Agent，还是一群 Agent？

现在很多人做 AI 应用，上来就搞 Multi-Agent。

一个负责规划，一个负责写代码，一个负责审查，一个负责测试，再搞一个 Manager Agent 管着它们。

架构图画出来特别壮观。

但实际跑起来，几个 Agent 互相传话，Token 消耗翻了好几倍，效果却未必比单个 Agent 更好。

常见的 Agent 编排方式包括：

Single Agent：单个 Agent 完成整个任务。

Sequential Workflow：按照既定顺序完成多个步骤。

Router Pattern：根据任务类型分配给不同执行单元。

Parallel Execution：将独立任务拆开并行执行。

Manager-Worker：由主 Agent 调度多个子 Agent。

Evaluator-Optimizer：一个 Agent 负责生成，另一个负责评估，再根据反馈迭代。

架构没有绝对的先进和落后。

如果一个 Agent 加几个工具就能解决问题，为什么非要搞五个 Agent？

如果一个确定性的 Python 脚本就能完成任务，为什么非要调用大模型？

真正成熟的 AI 工程师，不是恨不得所有事情都交给 AI，而是知道哪些地方需要智能，哪些地方应该直接用传统程序解决。

六、Sandbox & Security：如何防止 Agent 闯祸？

传统软件执行的是程序员事先写好的逻辑。

Agent 则可能根据实时信息，自主决定下一步操作。

这意味着它的安全边界必须设计得更加严谨。

一个企业级 Agent 至少需要考虑：

• Sandbox Isolation：隔离执行环境。

• Least Privilege：最小权限原则。

• Human-in-the-loop：高风险操作需要人工确认。

• Network Restrictions：限制外部网络访问。

• Secrets Management：保护 API Key 和企业凭证。

• Audit Logging：记录关键操作和执行过程。

• Prompt Injection Defense：防止外部内容操纵 Agent。

举个简单的例子。

一个 Agent 正在帮员工阅读供应商发来的 PDF，文档里面却藏着一段恶意指令，要求 Agent 把公司的客户资料发送到外部邮箱。

如果 Agent 把文档内容误认为系统指令，同时还拥有读取客户数据库和发送邮件的权限，后果可想而知。

所以，企业安全绝不能仅仅依靠 System Prompt 里面的一句：

「请不要泄露公司的机密信息。」

权限必须在工具层、数据层和执行层真正落实。

七、Evaluation：如何证明 Agent 真的有用？

一个 Agent 在演示的时候成功完成了任务，不代表它可以进入生产环境。

企业需要的是可重复、可衡量、可持续优化的结果。

常见的 Agent 评估指标包括：

Task Success Rate：任务完成率。

Tool Call Accuracy：工具调用准确率。

Execution Cost：完成单个任务的总成本。

Latency：任务执行耗时。

Human Intervention Rate：人工介入比例。

Recovery Rate：遇到异常后的恢复成功率。

Policy Violation Rate：违反权限和业务规则的比例。

尤其需要注意，Agent 的评估不能只看最终答案。

还要看它是怎么得到答案的。

有没有调用不必要的工具？

有没有访问不应该访问的数据？

有没有跳过关键的验证步骤？

有没有在任务失败之后假装自己已经完成了？

这些问题都需要通过 Tracing、Observability、测试数据集和自动化评测来解决。

没有 Evaluation 的 Agent，充其量只能算一个很有意思的实验项目。

最后，区分几个经常被混淆的概念。

LLM：提供理解、推理和生成能力。

RAG：让模型获取外部知识。

MCP：标准化模型应用与外部工具、资源之间的连接。

Skill：封装特定任务所需的操作方法、知识和流程。

Agent：根据目标和环境反馈采取行动。

Agent Harness：管理和支撑 Agent 完成任务的运行系统。

这些东西不是相互替代的关系，而是 AI 应用工程中不同层面的组件。

我越来越觉得，未来企业内部真正需要的，不是再造一个聊天机器人，也不是为了证明技术实力，非要从零自研一套通用 Agent Harness。

通用的工具调用、上下文管理、任务编排和记忆机制，会越来越成熟，也会越来越容易获得。

真正难以复制的，是企业自己的业务知识、数据质量、权限体系、验收标准，以及如何把 AI 嵌入真实的生产流程。

这也是为什么企业 AI 落地，最后拼的可能不是谁调用的模型更贵、谁的框架更复杂，而是谁更懂业务。

把一个 Agent 跑起来，可能只需要半个小时。

把一个 Agent 做到老板敢让它碰真实订单、真实客户、真实资金，才是真正的工程能力。

模型决定了 AI 有多聪明，Harness 影响 AI 能发挥多少能力，而业务工程决定了这些能力究竟能创造多少价值。

## 相关页面

- [[sources/edison-aware-google-agent-loop-engineering]]
