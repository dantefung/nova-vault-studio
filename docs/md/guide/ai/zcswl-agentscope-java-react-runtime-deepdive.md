---
title: "扒透 AgentScope Java 核心源码：工业级 ReAct 运行时究竟是怎么搭出来的？"
author: "老Z · 后端与AI工程 (@zcswl7961)"
date: "2026-12-17"
source: "X (Twitter)"
url: "https://x.com/zcswl7961/status/2133464713791226184"
tags: [java, agent, agentscope, react, agent-harness, source-code]
---

# 扒透 AgentScope Java 核心源码：工业级 ReAct 运行时究竟是怎么搭出来的？

> **作者**：老Z · 后端与AI工程 (@zcswl7961)  
> **原文链接**：https://x.com/zcswl7961/status/2133464713791226184  
> **文章链接**：https://x.com/i/article/2132695551296806913  
> **发布日期**：2026-12-17  
> **摘要**：作为Java 技术栈的 Agent 底座框架，完整扒了一遍阿里开源的 AgentScope Java 核心源码（重点是 agentscope-core 的 ReActAgent 与 agentscope-harness 的环境装配层）。
很多团队用 Java 写 Agent，习惯起手写一个

---

作为Java 技术栈的 Agent 底座框架，完整扒了一遍阿里开源的 AgentScope Java 核心源码（重点是 agentscope-core 的 ReActAgent 与 agentscope-harness 的环境装配层）。

很多团队用 Java 写 Agent，习惯起手写一个 Service 类，里面塞个 while 循环调大模型 HTTP 接口、解析 JSON 调本地方法就完事了。Demo 阶段跑得飞快，一上生产环境立刻原形毕露：多用户并发访问把上下文改串了、人工审批挂起后内存状态丢了、Skill 和工具塞满 System Prompt 导致首字延迟飙升。

读完 AgentScope 的源码，最大的感受是：它完全是按照企业级后端中间件的规范来设计 Agent 运行时的——把响应式事件流、会话级并发门禁、责任链拦截器和按需懒加载全揉进了标准的 ReAct 循环里。

沿着一次完整的 ReActAgent.call(...) 调用链路，我们把它的核心架构拆成五个关键切面。

# 一、 架构分层：从接入网关到内核的四层职责隔离

在 agentscope-builder 的完整工程结构里，ReActAgent 并不是一个包打天下的“上帝类”，它和外围组件有着极其清晰的职责边界：

![image](https://pbs.twimg.com/media/HZjdNC8aoAEom0R.jpg)

这种分层让核心推理循环彻底与外部运行环境解耦：ReActAgent 甚至不直接扫描本地的 skills/ 目录，也不关心外层走的是 HTTP 还是长连接，它只认标准的 Msg、RuntimeContext 和注册进来的 Toolkit 与 Middleware。

# 二、 并发与状态隔离：Java 后端最关心的“两把保护锁”

生产环境下，同一个 ReActAgent 实例往往需要同时服务成千上万个在线会话。如果多个请求同时打进同一个用户的同一个 Session，上下文消息列表极易发生并发覆盖。AgentScope 在 AgentBase.runLifecycle 中做了两层非常漂亮的隔离：

1. 同 Session 串行化门禁（callSerializationKey） ReActAgent 重写了 callSerializationKey(rc)，以 (userId, sessionId) 作为隔离键，通过 serializeOnKey(gateKey, lifecycle) 强制同一个会话的多次请求排队串行执行，直接从入口掐断了并发修改同一份会话状态的隐患。

1. 单次调用作用域（CallExecution） 在 beforeAgentExecution 阶段，系统会从 AgentStateStore 加载（或初始化）当前会话的 AgentState，并封装进一个本次调用独占的 CallExecution 对象中。CallExecution 持有本次调用的状态、权限引擎、工具结果和事件接收器（Sink），确保同一个 ReActAgent 单例在并发处理不同用户的请求时，可变状态零共享。

# 三、 响应式事件流与五层 Middleware 拦截器链

很多框架把“同步返回结果”和“流式推送过程事件”写成两套代码，维护起来极其痛苦。AgentScope 的做法非常统一：普通 call(...) 底层直接复用 buildAgentStream(...)，只是在事件流末尾过滤出最后一个 AgentResultEvent 返回。

![image](https://pbs.twimg.com/media/HZjdn4yaAAAZ0Yy.jpg)

这里有两个对响应式编程（Project Reactor）运用得很地道的细节：

- 隐式事件总线透传：buildAgentStream 会把事件发射器 sink 放进 Reactor Context（EVENT_SINK_KEY）。这样无论调用栈深处走到哪一步（模型流式吐字、工具开始执行、工具报错），都不需要层层透传回调接口，直接从上下文拿到 sink 就能往外发射细粒度事件（如 TextBlockDeltaEvent、ToolCallStartEvent、ToolResultEndEvent）。

- 五层 AOP 扩展点（MiddlewareBase）：系统在核心生命周期上暴露了 onAgent、onSystemPrompt、onReasoning、onModelCall 和 onActing 五个拦截器切面。像“往 System Prompt 追加记忆与技能目录”、“把工具调用实时转成前端 SSE 卡片”这类横切逻辑，全部通过挂载 Middleware 实现，主循环代码无需任何侵入式修改。

# 四、 状态机闭环：reasoning 与 acting 的生产级容错

进入 CallExecution.coreAgent() 后，主循环从 reasoning(0) 启动，在 推理（reasoning） 和 行动（acting） 两个状态之间流转：

![image](https://pbs.twimg.com/media/HZjd_nzakAApHUI.jpg)

在生产环境高频踩坑的两个环节上，它的处理相当克制且严谨：

1. 权限四态判定与 HITL（人工介入）挂起恢复 在 actingStream 执行工具前，evaluatePermissions 会对每个工具调用输出 ALLOW、ASK、DENY 或 PASSTHROUGH。一旦命中 ASK，系统会发射 RequireUserConfirmEvent 和 RequestStopEvent(PERMISSION_ASKING)，主动挂起当前循环并将现场状态持久化到 AgentStateStore；等前端用户点击确认后，下一次请求进入 doCallInner 时会自动识别挂起的 ASKING 工具，应用确认结果并调用 resumeAgent() 从断点无缝续跑。

1. 工具执行异常不崩主流程，转为结构化观察喂回模型 在 executeToolCalls 中，如果某个工具抛出异常，框架不会直接把异常抛到最外层终止对话，而是封装成带错误信息的 ToolResultBlock 写回上下文。这样在下一轮 reasoning(iter + 1) 时，模型能清楚看到工具报错原因，从而自主修正参数或切换备选工具。

# 五、 进阶设计：Skill 是如何做到“渐进式按需加载”的？

如果把所有业务 Skill 的完整说明文档和脚本在启动时一股脑塞进 System Prompt，不仅 Token 成本爆炸，还会严重稀释模型对当前指令的注意力。AgentScope 在 HarnessAgent 层给出了一套标准的懒加载解法：

![image](https://pbs.twimg.com/media/HZjeGrgb0AAkzlb.jpg)

1. 接管与四层仓库覆盖：HarnessAgent 构建时会关闭内核默认的动态 Skill 开关（dynamicSkillsEnabled(false)），统一交由 HarnessSkillMiddleware 接管。Skill 仓库按“项目全局 → 外部/市场仓库 → 工作区共享目录 → 工作区命名空间目录”四层顺序加载，后加载的同名 Skill 自动覆盖前者。

1. 元数据进 Prompt，正文走 Tool 懒加载：在发现阶段（WorkspaceSkillRepository.getAllSkills），系统只扫描并解析 SKILL.md，绝不提前读取 references/ 或 scripts/ 下的附属文件。每次构造 System Prompt 时，SkillPromptBuilder 只向模型注入轻量级的 <available_skills> 目录清单（包含名称、简述、skill-id 和 files-root），同时向 Toolkit 注册一个统一的 load_skill_through_path 工具。

1. 无锁快照更新（AtomicReference<SkillCatalog>）：load_skill_through_path 工具实例在生命周期内只注册一次，内部通过 AtomicReference 持有最新的 SkillCatalog 快照，并在生成参数 Schema 时动态把可见的 skillId 列表渲染进枚举（enum）里。模型先在第一轮推理中看到目录，按需调用 load_skill_through_path(skillId, path="SKILL.md") 把操作手册拉进工具结果上下文，后续需要参考脚本时再二次按路径按需读取。

# 六、 总结：从“Demo 脚本”到“生产底座”的工程分水岭

把 AgentScope Java 的源码结构与日常项目里常见的“单文件脚本”放在一起对比，企业级 Agent 底座该补齐哪些基础设施一目了然：

| 工程维度 | 常见草台班子写法 | AgentScope Java 运行时设计 |
| 并发与状态 | 全局可变 List 存历史，并发请求互相覆盖 | (userId, sessionId) 串行门禁 + 单次调用独占 CallExecution |
| 同步与流式 | 写两套代码分别处理阻塞返回与 SSE 推送 | 统一走响应式事件流，通过 Reactor Context 隐式发射细粒度事件 |
| 扩展性 | 业务日志、权限校验、SSE 推送全写死在主循环 | 五层 MiddlewareBase 责任链外挂，循环体零侵入 |
| 人工审批断点 | 内存阻塞等待或直接报错退出 | 状态快照落盘 AgentStateStore，确认后通过 resumeAgent 断点续跑 |
| 技能与上下文 | 启动时全量拼接所有文档，Prompt 臃肿 | System Prompt 仅放轻量目录，通过 load_skill_through_path 懒加载正文 |

写 Java 的同学看这套源码会觉得非常亲切——它没有堆砌玄学的 Prompt 技巧，而是老老实实用状态机、责任链、响应式流、并发隔离和懒加载这些经典后端工程原语，把不确定的大模型推理关进了确定性的软件工程笼子里

