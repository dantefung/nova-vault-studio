---
title: "DSH 架构设计拆解：DeepSeek Harness 一切皆插件的运行时解剖"
author: "贾斯泊Jasper (@JasperDai999)"
date: "2026-12-18"
source: "X (Twitter)"
url: "https://x.com/JasperDai999/status/2133853155582464288"
tags: ["ai","agent","deepseek","harness","architecture","cordis"]
---

# DSH 架构设计拆解：DeepSeek Harness 一切皆插件的运行时解剖

> **作者**：贾斯泊Jasper (@JasperDai999)  
> **原文链接**：https://x.com/JasperDai999/status/2133853155582464288  
> **文章链接**：https://x.com/i/article/2133782888210649088  
> **发布日期**：2026-12-18  
> **摘要**：DeepSeek Harness是 DeepSeek AI 开源的 agent harness。官方把它的架构概括为 Everything is a Plugin（一切皆插件）：模型适配器、工具注册表、会话日志，乃至 agent loop

---

DeepSeek Harness是 DeepSeek AI 开源的 agent harness。官方把它的架构概括为 Everything is a Plugin（一切皆插件）：模型适配器、工具注册表、会话日志，乃至 agent loop 本身，都是插件，都可以从配置里换掉。支撑这套结构的是 Cordis 插件框架；设计理念写在论文《A Programming Paradigm for Spatiotemporal Composability》（arXiv:2608.25512）里。项目 2026 年 8 月建仓，GitHub 约 29.68 万 stars（296,817），npm 包名 @deepseek-ai/dsh。

这篇拆解按官方文档的概念页、Cordis API 和子系统页逐层往下走：先看 Cordis 的上下文与事件，再看 Fiber 状态机、能力接缝、session log、agent loop 与 agent 的分工、系统提示词组装、工具执行管线、LLM 流式层、上下文压缩，以及 profile 与 bundle 的叠层和插件的写法。

## 一、一切皆插件：没有特权内核

![image](https://pbs.twimg.com/media/HZy4wUQa4AArqFD.png)

![image](https://pbs.twimg.com/media/HZy7diSboAAjxkg.png)

DSH 的架构文档开宗明义：Cordis 是 dsh 底层的框架，插件向共享上下文贡献服务、类型化事件和可逆副作用。

产品里的每一部分都是插件——模型适配器、工具注册表、会话日志，以及 agent loop 本身。它们之间没有高低之分，每一个都可以从配置里替换。文档把这叫作没有特权内核：扩展 dsh 的方式是把插件挂载到其他插件旁边，而不是去改某个核心包；一切注册都是副作用，随它所在的插件卸载而撤销。

所谓核心包（packages/core）也只是「每个组合都会启动的一批插件」。每个包的职责边界，就是它在 ctx 上负责的那个键：

| 包 | ctx 上的键 | 负责 |
| --- | --- | --- |
| core/session、core/session-store、core/session-data | ctx.sessions、ctx.sessionData | SessionEvent 定义、只追加日志与内存存储、session data seam |
| core/system-prompt | ctx.systemPrompt | 提示词段落与工具 schema 的组装 |
| core/tools | ctx.tools | 带作用域的工具注册表与带闸门的执行管线 |
| core/agent | ctx.agents | Agent 接口、活跃 agent 注册表、agent/* 事件 |
| core/agent-loop | ctx.agentLoop | 实现 Agent 接口的默认驱动循环 |
| core/scope | 无（纯库） | 按 agent 的作用域注册原语 |
| llm/llm | ctx.llm | 消息与流式输出的词汇表、适配器 seam |

事件分成三个域：session 事件追加进日志，再经 session/event 广播，是持久的事实；agent 事件（agent/）覆盖 inbox、step、status、request、validation、resume，是活着的时候的协调坐标；能力事件（fs/、tools/、telemetry/）是各子系统自己的信号。

官方文档还列了一张「新行为的归属位置」表，常见的扩展需求都有指定入口：

| 要做的事 | 挂载点 |
| --- | --- |
| 添加模型提供方 | 在 ctx.llm 上注册适配器 |
| 添加面向模型的能力 | 在 ctx.tools 上注册（schema 进提示词组装） |
| 添加 shell 执行 | 注册 ctx.shell 后端；本地后端经 ctx.subprocess 起进程 |
| 添加用户命令 | 在 ctx.commands 上注册 |
| 添加模型可见上下文 | 调用 agent.inject() |
| 添加持久会话状态 | 扩展 SessionEventMap，从日志渲染并回放 |
| 给一个会话换一套能力集 | 写一个 agent preset，用隔离的 realm |
| 添加持久终端 | 注册 ctx.terminals 后端和 dsh-tool-terminal |

一个例子：ctx.llm 这个接缝下面挂着 llm-deepseek、llm-pi-ai、llm-replay 三个适配器。换掉它，不需要动 agent loop 一行代码。

## 二、Cordis：插件、上下文、依赖与事件

![image](https://pbs.twimg.com/media/HZy6krKacAAdJCT.png)

![image](https://pbs.twimg.com/media/HZy7kFcbcAATBcN.png)

Cordis 是 dsh 底层的插件框架。它的核心词汇有五样：插件（plugin）、上下文（context）、依赖（inject）、类型化事件（typed events）、可逆副作用（reversible side effect）。

插件

插件是一个对象：可以是带可选 inject 和 apply(ctx) 的函数，也可以是实现 Service 的类。最小的函数形态是：

```
import type { Context } from '@deepseek-ai/cordis'

export const name = 'hello-plugin'

export function apply(ctx: Context) {
  console.log('[hello-plugin] plugin loaded!')
}
```

框架在加载时调用 apply，把 ctx 传进来。插件通过 ctx 注册自己的能力。对象形态是默认导出 { name, inject, apply }；需要向别的插件提供服务时用类形态——继承 Service，在 constructor 里 super(ctx, 'myService')，并写 static inject = ['tools']。

上下文是服务容器

ctx 是一个服务容器。每个服务在 ctx 上占一个稳定的 key：ctx.tools、ctx.llm、ctx.sessions、ctx.systemPrompt、ctx.agents、ctx.agentLoop。插件按 key 找服务，不 import 具体实现。换掉一个实现却不影响调用方的机制就在这儿。

上下文可以嵌套：ctx.plugin() 创建一个子 Fiber，继承父的上下文，有自己的生命周期。

inject 声明依赖

export const inject = ['tools'] 的意思是：等 tools 服务就绪再启动。Cordis 让服务依赖决定加载顺序，不靠手工排列。依赖的服务消失，插件会被自动卸载；服务回来，插件重新加载。

类型化事件

事件是另一种通信方式。事件名用 TypeScript 的 declaration merging 注册。分发有五种：

| 模式 | await | 顺序 | 返回 |
| --- | --- | --- | --- |
| emit | 否 | 按注册顺序，只观察 | 无 |
| waterfall | 否 | 按注册顺序 | 有，环绕中间件 |
| parallel | 是 | 所有监听器并行 | 无 |
| serial | 是 | 按注册顺序 | 有 |
| bail | 否 | 直到某个监听器给出 bail 值 | 有 |

waterfall 的语义是一层环绕中间件：监听器收到 (...args, next)。调用 next() 才会执行下游监听器；不调 next() 就是短路。下游的返回值经 next() 递回来，当前监听器还能把它再包一层。协作式监听器通常先改同一个共享的请求对象，再交给 next()。prepend: true 只用于排到常规注册之前。

DSH 在 Cordis 之上还有 scope：带作用域的监听器只会收到自己那个 scope 的组装或事件（@deepseek-ai/dsh-scope）。

注册即可逆副作用

通过 ctx.on、ctx.effect 注册的监听器、工具、适配器、定时器，在插件卸载时会自动清理。自己的清理动作用 ctx.effect(() => cleanup) 接上。实践上的分工：拦截和策略用事件，直接的能力调用走服务方法；每个注册都要带 disposer。

## 三、Fiber：一个插件的生命周期

![image](https://pbs.twimg.com/media/HZy6t9ZaYAARPeB.png)

Cordis 把每个插件的生命周期叫 Fiber（纤维）。一共六个状态：

| 状态 | 含义 |
| --- | --- |
| PENDING | 已声明，依赖还没就绪 |
| LOADING | 依赖就绪，正在执行 apply |
| ACTIVE | 正在运行 |
| FAILED | apply 抛出异常 |
| UNLOADING | 正在卸载，释放资源 |
| DISPOSED | 完全卸载 |

状态流向：PENDING → LOADING → ACTIVE；LOADING 抛错进 FAILED；ACTIVE → UNLOADING → DISPOSED。

依赖驱动的加载和卸载是这套状态机的核心：inject 里的必需服务没齐时停在 PENDING，齐了进 LOADING、跑完 apply 进 ACTIVE；服务一旦消失，ACTIVE 的插件直接进 DISPOSED，服务恢复后再重新加载。

卸载时所有通过 ctx 注册的东西被自动清理：ctx.on 的监听器、ctx.tools.register 的工具、ctx.llm.registerAdapter 的适配器、ctx.effect 的清理函数。处置器按注册逆序调用，但多个异步处置器并发执行，不保证逐个完成。清理之间有先后依赖，就放进同一个 ctx.effect 的 disposer 里，只有它才串行。

嵌套上下文由 ctx.plugin() 创建：子 Fiber 继承父的上下文，有自己的生命周期，父卸载会递归卸载子插件。await fiber.dispose() 会撤掉该插件的全部注册、递归卸载子插件，并等所有异步清理结束。

热更新同样走这条生命周期：在 cordis.yml 里加载 @deepseek-ai/dsh-hmr 后，改源代码 → 旧插件卸载（它全部注册被撤销）→ 用新代码重新加载 → 新的 apply 再跑一遍。

## 四、能力接缝：Service Definition、Service Provider、Consumer

![image](https://pbs.twimg.com/media/HZy6xj4aQAAtJYd.png)

能力接缝（capability seam）是 DSH 术语表里最基本的一条。一条接缝由三层构成：

![image](https://pbs.twimg.com/media/HZy60eobcAAYIF9.png)

- Service Definition：声明接口。

- Service Provider：实现接口。

- Consumer：使用接口，通常是一个面向模型的工具。

一个包可以同时承担多个角色，但任何单一角色本身都不是接缝——三者合在一起才构成一条可替换的能力。只有一层时有接口没有可替换的提供方，或者有实现却没有消费者，都只是一边。

官方文档用 Bash 举例：dsh-shell 是 Service Definition，定义 Cordis 服务和 Bash 请求、结果的类型；dsh-bash-local 是 Service Provider，在本地执行命令；dsh-tool-bash 是 Consumer，把 Bash 暴露成模型能调用的工具，它 inject: ['shell']。

在这个例子里，三个角色各占一个包：provider 和 consumer 互不依赖，都只依赖 definition。换 provider 只动 cordis.yml 里的绑定，consumer 的代码和给模型的工具描述一字不改。文档说，这正是接缝存在的理由：替换一个提供方就能改变整个产品。文件系统与进程提供方共用同一个执行世界，把它们指到远程沙箱，Bash、PTY 和 LSP 也一起搬过去，不必为提供方 fork 一份产品。

文档的接缝目录按 ctx 服务逐条列出 Definition、Provider 和 Consumer。除了 shell，还能看到：

- ctx.llm：定义在 llm/llm，提供方是 llm-deepseek、llm-pi-ai、llm-replay，消费方是 agent-loop、compaction-basic。

- ctx.subprocess：提供方有 subprocess-local、subprocess-ssh。

- ctx.compaction：定义是 dsh-compaction，提供方是 dsh-compaction-basic，消费方是 dsh-command-compact。

- ctx.shell 的提供方还有 bash-sandbox、pwsh-local；消费方还有 tool-pwsh、hooks-claude-code、hooks-codex。

官方教程的骨架是：写一个 Service Definition 抽象类，用 declare module '@deepseek-ai/cordis' 给 Context 加上自己的字段；Provider 继承这个 Service，在 apply(ctx) 里 ctx.plugin(MyCapLocal)；Consumer 用 @deepseek-ai/dsh-tools 的 defineTool 写工具，再 ctx.tools.register。定义里放 Request/Result 类型， provider 只认这个类型，不认具体实现。设计原则只有两条：不要提前拆分；Definition 拥有 Request/Result 类型，显式优于隐式。

## 五、作用域：同一条注册的两种可见性

core/scope 是一个零依赖的库原语，不提供 Cordis 服务；它给出身份、载体与作用域层词汇，让同一个注册上下文同时表达「每个 agent 看得到什么」和「共享生命周期归谁所有」。

- ScopeKey 是不透明的对象身份标识。已交付的 agent loop 拿活跃的 Agent 对象当 key，原语本身不检视这个对象。

- Scoped<T> 是编译期品牌标记，标在 scopeTarget(base, key) 返回的不透明路由接收器上。作用域过滤的事件用这个载体当 this 类型，真正的主体会作为显式参数传入。

- Scope 把带标签的注册上下文与两个拆卸接口配对：rawDispose 保留 Cordis disposer 的精确身份（供有序复合 effect 用），dispose() 是公开的完全停稳边界，并发调用等同一份完成。

- ScopeLayer 是一个注册表在全局或确切作用域层的完整贡献；ScopedLayers<L> 拥有立即创建的全局 layer 和惰性创建的作用域 layer。读取不创建 layer：peek(undefined) 表示没有作用域覆盖；merge() 按插入顺序把全局具名条目与作用域覆盖物化出来。注册用同一个 ctx 同时表达可见性和 Cordis effect 所有权，撤销函数精确对应条目，空 layer 会被回收。

- NamedEntries<V> 按插入顺序查找和动态迭代，重复项交调用方处理；AnonymousEntries<V> 给每次 append 一个唯一标识，值相等也彼此独立。

DSH 的不少注册表都把作用域叠在这一层上：工具注册表的 allow/deny 限制、system-prompt 同名 section 的就近覆盖、事件按 scope 的过滤分发，都靠它。一个注册的可见性和它生命周期的所有权，在同一份上下文里被记录。

## 六、Session log：唯一事实来源



Agent 完整交互历史的唯一事实来源，是一份仅追加的 SessionEvent 日志。给 LLM 的消息历史不另行保存：deriveMessages() 从日志投影出消息列表。

一条事件长什么样

每条 SessionEvent 有单调递增的 seq、time（epoch 毫秒）和按 type 判别的 data。SessionEvent 是按 type 的判别联合，switch (event.type) 直接收窄类型。只有 surface 事件才带 surfaceOp 和 sourceEventSeqs；另有一个 ignorable 标记——没标的都是必读事件，读日志的一方遇到不认识的必读事件必须拒绝重建。

事件词表可以扩展：SessionEventMap 是声明合并的接口，compaction 加 compaction/start、compaction/summary、compaction/end，hook 协议加 hook/invoked、hook/result。这是「一切皆插件」在数据层的写法。全仓的枚举词表都采用同一套 Map→derived union 模式：先 interface XxxMap，再 type Xxx = XxxMap[keyof XxxMap]，各包在 declare module 里往 map 上添。六个规范 map 是 ContentBlockMap、MessageSourceMap、LlmRequestPurposeMap、FinishReasonMap、TurnEndReasonMap、SessionEventMap。核心 ID 是品牌字符串：ToolCallId、SessionId。

日志的核心事件有 13 种：turn/start、turn/end、step/start、step/end、user/message、system/message、assistant/message、assistant/attempt、tool/call、tool/result、request/header、request/context、session/end-seed。几个关键字段：

| 事件 | 它记什么 |
| --- | --- |
| turn/start、turn/end | 一个 turn 的起止；turn/end 带 TurnEndReason |
| step/start、step/end | 一个 step 的起止（一次模型调用加它请求的工具执行） |
| user/message | 用户输入，来源分用户、agent.inject() 的上下文、goal continuation 等 |
| system/message | 系统提示词节点；node 0 在首次组装时保留，之后是 section 的新增或变更 |
| assistant/message | 一次成功的 assistant 响应，含 usage 和产生它的紧凑带时间 stream |
| assistant/attempt | 失败、重试、取消、stream error 的尝试，不进模型历史 |
| tool/call | 工具名和原始未解析的 JSON 字符串 arguments |
| tool/result | 工具结果，可带 error 与 meta |
| request/header | EpochHeader 快照：LlmCallConfig、adapterDefaults?、tools? |
| request/context | provider、model、contextWindow?、systemPromptUpdate? |
| session/end-seed | 会话边界；inherited 标记它是继承来的 |

surface 与 surfaceOp

一类特殊事件是模型可见的 surface 事件：system/message、developer/message、user/message、assistant/message、tool/result。它们必须带 surfaceOp：'append' 把节点接到表面末尾；{ op: 'replace', startSeq, endSeq } 用新节点替换闭区间内的旧 surface 节点，sourceEventSeqs 必须覆盖被遮蔽的节点。startSeq 和 endSeq 指的是 surface 上的位置，不是数值区间——一个高 seq 的新节点可以落在老位置。同一对端点相等时就是单条替换。压缩（compaction）就是用一个 replace 节点罩住被摘要的旧消息。

surface 本身有一颗节点树：nodes、systemNodes、replaceGeneration、contentGeneration。foldSurface(events, projections) 返回 nodes、replacements 和 projectedMessages，整套折叠是纯函数。developer/message 还负责按顺序记录增量的 session 变更（带 headerSeq），system/message 的 source.reset 表示重建，会把 node 0 之后的旧系统节点清掉，再换上一份完整提示词。

从日志到消息

deriveMessages() 按 surfaceOp 从日志折出 Message[]：replace 让被遮的节点消失，返回全新的数组，每条 Message 都被深度冻结；另有 deriveEventMessage(event) 取单条。插件要改既有消息的内容，只能注册纯的 message projection：@messageProjection 加 ctx.sessions.registerMessageProjection()，投影拿到 nodes、events、baseSeq、messages，返回 seq 到 Message 的只读映射。

两条约束贯穿整个设计：

- 模型可见即已记录。每个模型请求都必须能从日志重建；要让模型看见新东西，就得写一条会话事件。

- 请求本身也能重建。request/header 记录 EpochHeader：LlmCallConfig 的 provider、model、reasoningEffort?、temperature?、maxTokens?、stop?，加上 adapterDefaults 和当次 tools。它禁止带 system 字段——系统提示词是派生历史：首条 system/message 加后续的 section 更新节点。request/context 记 provider、model、contextWindow 和 systemPromptUpdate。日志加代码就能重放整个请求。

assistant/message 记录每一次成功的模型调用（包括空内容、max-tokens 结束的那次），并嵌入产生它的精确紧凑带时间 stream。失败、重试、取消、stream error 的尝试记 assistant/attempt，不加入模型历史。fork、恢复、transcript、遥测、持久化都从这些落定的事件派生；实时 UI 的增量来自 agent/assistant-stream 的瞬态帧。进程若在落定前硬中断，不会留下持久的 attempt stream。

会话还有投影 seam：ctx.sessionProjections 里注册的单元对已提交事件做 fold，载体通过 getProjections() 读某一视图；AgentRegistry 的 turnBoundaryOf(session) 给出轮次和步骤的位置；AgentLoop 自己持有 modelSelection 和 inbox 状态。Session 的公开面还有 surface、header、inheritedEventCount、firstLiveSeq、firstLifecycleSeq、seq、readEvents()、append()、requestHeader()、requestContext()、toolHistory()。

## 七、agent loop、agent、harness：三个词的分工

![image](https://pbs.twimg.com/media/HZy64jHbAAAKUnr.png)

harness 是产品这一整棵装配好的插件树。DSH 的 README 把自己叫 open-source agent harness（智能体框架）——它不是某一个类：模型适配器、工具、会话日志、系统提示词组装、agent loop 全在里面。

agent 是一个活着的执行体，也是每个插件（UI、hook、编排器）的编程接口。Agent 的字段有 id、options、session、model、inbox、status、ctx。方法各管一件事：followup(message) 给这个 agent 开自己的新 turn；steer(message) 在最近一步的边界被消费（idle 时起动新 turn，running 时等本步结束）；inject(message) 把上下文塞进下一个 pre-step，不唤醒 driver；send(message, target, wakeup) 是通用入口；cancel(cause, options) 取消当前工作（清空 queued 和 steering，保留 inbox 要显式传 keepInbox）；whenIdle() 等整个 agent 空闲；runMaintenance(task) 从不忙的 idle agent 上跑一次不属于 turn 的维护任务。status 只有 idle 和 running 两个值——disposed 不是 status，卸下时会另发 agent/disposed。

ctx.agents 是活跃 agent 的注册表，create() 与 resume() 返回 AgentHandle { agent, dispose() }——dispose() 是 capability，只有持有者能拆。AgentFactory 由循环通过 ctx.agents.setFactory() 注册，一份 agent 的所有权跟着创建它的 context 走。扩展插件依赖 dsh-agent（接口与注册表），不依赖 dsh-agent-loop，所以循环可以整个替换。

agent loop 是驱动 agent 的那个循环本身。agent-loop 这个包给出 Agent 接口的唯一具体实现，也是 harness 的默认产品循环：认领队列里的 prompt → 在 ctx.sessions 的日志上开一个 turn → 用 ctx.systemPrompt 组装请求前缀、从日志 derive 历史 → 经 ctx.llm 流式取响应 → 用 ctx.tools 分发 tool call → 把模型可见的每个事实追加回日志。

三者的关系是：harness 是整棵树，agent 是树上可编程的节点，agent loop 是让它转起来的那个循环。

## 八、一个 turn 里发生了什么

一次 step 等于一次模型请求加上它调用的工具调用；一个 turn 包含零个或多个 step：在认领第一条输入之前打开，在不欠任何工作时关闭。官方事件图给出的顺序是：

1. turn/start 在认领排队输入前打开。

1. 认领 next-step 输入和一条排队消息（agent/inbox/claimed），快照 model selection，捕获这一 step 的 ToolStep。

1. system-prompt/assemble waterfall 组装提示词；agent/pre-step waterfall 做出本步唯一可改的准入决定：{ kind: 'reject' } 或 { kind: 'enter', messages, startsRequestSeries? }。首次提案在任何 step 之前；工具 continuation 也可以提交空批次。

1. step/start → agent/request waterfall → prepareCall → 依次写 system/message、user/message、request/header、request/context → 从日志 derive 并冻结请求。

1. llm/stream waterfall → agent/assistant-stream 的 start/chunk → 成功记 assistant/message；失败记 assistant/attempt，agent/request-error 可返回 { kind: 'retry' }。

1. 工具调用按执行方式分类（loop barrier 串行，其余进有界滚动池）：tool/call → 有序 tools/pre-execute → 注册的 guard → 并发执行 → tools/post-execute → tool/result → step/end。

1. 还欠请求或 next-step inbox 非空，就进下一个 step；否则 agent/turn-stopping（serial，无 next()）→ turn/end → agent/status 回 idle。

agent/pre-step、agent/request、llm/stream 和三个 tools/* 是 waterfall，监听器必须调用 next()。agent/turn-stopping 是 serial 终检，没有 next()。

工具流水线的细节更多。ctx.tools.execute() 负责原始批次的解析、调度、取消与 session 的调用和结果日志。顺序是：tool/call 先记录 → UI 的 presentCall → tools/pre-execute waterfall（hooks、permission、sandbox）→ 注册的单调 guard（只能 deny 或 abstain，identity protected）→ ctx.approval 的一次性询问 → tools/execute waterfall（timeout、retry、metrics 环绕 dispatch）→ 工具 execute 体 → fs/write-intent 或 fs/edit-intent → 工具自己的 session 事件 → ToolDefinition.projectContent → tools/post-execute waterfall（accept、block、replace、add context）→ 规范化 → ToolDefinition.finalizeContent → tools/result → 批内 additionalContexts 按 FIFO 在 tool/result 记录之后作为 user/message 注入 → tool/result 事件 → 全批落定 → UI 的 presentResult。被拒或中止的调用也走同一条流水线；PTC 模式的 run_code 同样过这条流水线，带父级 token、记 tool/ptc-dispatch。

几处容易读漏的细节：assistant/message 连空内容或 max-tokens 的残缺回复也记，凭的是 stream 这个紧凑带时间记录，空内容不进派生历史；assistant/attempt 只是没有 surface message 的 settlement。dsh-compaction-basic 在派生请求之前用 agent/pre-step 处理压力，agent/request-error 只用于规范的上下文溢出；触发之后先跑可选的工具结果剪枝，再选摘要。恢复仍留在原来未关闭的 step 里，只有剪枝或摘要推进了 surface replacement generation 才允许重试，否则保持原请求错误。每次重试前会重新准备调用、协调保留的已渲染组装结果，不会重跑组装的 pre-step 与用户消息准入。steering 和注入的上下文在后续认领取得它们的 next-step 批次后，同样经过这一个 agent/pre-step waterfall。SDK 要拿可回放的 transcript 数据应当读 session/event；agent/* 是队列、状态、提示词拦截、请求构造、steering、续跑和错误处理的实时协调接口。

工具执行页还有两条容易漏的约束。文件系统的先读后编辑检查不在工具自己的定义里，它挂在 tool-fs 下，用 fs/* 事件实现；通用的前后 waterfall 承接钩子和审批策略，ctx.approval 的询问在单调守卫之前，不许重新排序的拥有者策略也要先注册为 guard。注册表会对候选结果做一份无损快照；快照失败会先规范成失败，之后由快照固定住的 finalizeContent 强制执行「同步、只改内容」的不变式。此后 tools/result 看到的是不可变、可 JSON 无损表示的结果。PTC 的保留传输 run_code 和它序列化的子调用都要进同一条流水线：子调用带父级 token、记 tool/ptc-dispatch，拒绝是有约束力的驳回，还要省掉 additionalContexts，保持调用与结果相邻。

## 九、系统提示词：一段组装出来的文本

ctx.systemPrompt 是一个注册表服务，管的是提示词贡献者和一次组装之间交换的数据。

PromptSection 是基本的贡献单元：name、order、text（字符串或 (context) => string 的函数）、interpolate、complete、replacement、retirement。排序按 order 升序，同 order 用 name 的 code-unit 顺序；同名贡献里，最近的作用域赢，同一作用域里最后一次注册赢。取消注册时，如果此前有人见过这个 section，会收到一条 retirement 通知；text 变空等于撤回。complete: true 表示这段是完整系统提示词，组装跑完 waterfall 之后会把它恢复成唯一的一段；同时存在多个完整的 section 则组装直接失败。PromptContext 则是动态上下文：它作为一条持久的 user 角色快照出现在历史里，只在快照变化或被 compaction 移除时重新写一次；required: true 的条目在可选运行时上下文被抑制时仍然保留，interpolate: false 让看起来像变量的目录名原样留着。

这个服务的 API 有：section(section)、context(context)、tools(provider)（注册工具 schema 的提供方）、variable(name, provider)、suppressRuntimeContext()、refreshContext(assembly, context)、assemble(context)。assemble 先把全局和带作用域的贡献收齐、解掉工具参数、按顺序排好，再跑最后一个 waterfall：system-prompt/assemble。这个 waterfall 收到可变的 PromptPresentation，返回的文本是权威的；但它改不了工具声明，也绕不过 complete 的恢复。所有变更最后变成 SystemUpdate：一条 system/message 加它的 surface 意图，普通增量是追加，重建则先清空后续系统节点，再以一份完整提示词替换头节点。比较的基准是捕获时的来源状态和该 Session 已提交的文本。压缩之后的下一次模型尝试会以重置后的快照为基线。

AssembleContext 装这一次组装的 session?、scope?、signal?，可合并扩展——dsh-agent 给它加上 agent 与 modelSelection 两个可选字段，assembleContextFor(agent, signal) 负责填好。tools(provider) 的 ToolProviderResult 带着本次组装的 schemas 和 knownNames：后者是限制前的名字全集，用来区分「配置名拼错」和「已知工具在这个作用域被故意隐藏」。只有完整当前快照变了或被 compaction 移除，agent loop 才把动态内容作为 system/message 写进保留的模型历史后面。PromptSection 的 replacement 是变更前的 trimmed 通知，retirement 在没有任何可见注册时给曾经接纳过这个名字的 Session 发一次。

## 十、工具：注册表、ToolStep 与执行管线

工具是面向模型的能力入口。一份 ToolDefinition 不只有 schema：output 带 schema 和 render(args, value)（把返回值转成 ContentBlock[]）；execute(args, exec) 是实体（必须把 exec.signal 传下去）；projectContent 在 post-execute 策略之前产出 prepared content；finalizeContent 在流水线最后（包括策略失败的那条路）恰好调一次且不能抛；timeoutMs、guidance、host、origin、resolveHost、isConcurrencySafe、presentCall、presentResult 都是可选的钩子。

写工具用 defineTool：parameters 用简化的 ParameterSchemaSpec（每个字段写 type、required: true、description），定义里直接写出 InferArgs 的 args 类型；validateArgs 会校验，错误是 ToolArgsError 的 INVALID_ARGS，返回值不符是 ToolOutputError 的 INVALID_TOOL_OUTPUT。ValueSchemaSpec 支持 string、number、integer、boolean、null、array、object、json、oneOf。

工具注册表是分层级的：ctx.tools.register(tool) 把定义放进调用方所在的 scope，ctx.tools.include(registry) 引入别的注册表，get(name, scope?) 和 getAll(scope?) 取用。ctx.tools.setRoot() 选出这个 scope 的根注册表，composite 冲突报 INVALID_TOOL_COMPOSITION。ToolRestriction 的 allow/deny 只过滤继承来的工具，不影响自己注册进来的；最靠近的 scope 拥有同名工具。PTC 根里只挂着 run_code 一个条目。每个模型 step 之前，AgentLoop 把 ctx.tools.getAll(agent) 的结果捕获成 ToolStep；这一 step 的提示词里声明的就是 entries，batch 和嵌套调用也只能执行这些条目，叫一个新名字就是 UNKNOWN_TOOL。

完整执行管线至少经过这些闸门：参数按快照解析成 JSON；写 tool/call 事件并给 UI 调 presentCall；tools/pre-execute 之后是 ToolGuard——一个单调的否决器，只能返回 deny 的理由（字符串或 { reason, info? }），不能授予允许；问过 ctx.approval 后进 tools/execute，然后才进入 execute 体。PostToolDecision 可以 accept（content 和 value 二选一）或 block（feedback、info?、additionalContexts?）。执行器可以 exec.deferContext(message) 把附加内容排在结果后注入，也可以 exec.concludeTurn() 合上这一轮。isConcurrencySafe(args) 是同步的纯判断，默认 false（独占），只有返回 true 的调用才能进有序的并发池，独占调用会形成屏障。每个调用都有 token，嵌套调用带 rootCallId 和 parent，子调用走同一条 pipeline。

## 十一、LLM 流式层：适配器 seam 上的最小协议

LLM 这一层是 ctx.llm 这条接缝：llm/llm 定义消息和流式输出的词汇表，适配器实现接口，agent loop 是最大的消费方。一次模型调用是一个完全组装好的 GenerateOptions：provider、model、messages、tools?、temperature?、maxTokens?、stop?、signal? 等等；适配器返回的就是一份 StreamChunk 流。

Message 是一个带标识、不可变的内容块数组。ContentBlockMap 有七种块：text、reasoning、image、file、tool-call、tool-addition、tool-removal。工具结果是单独的 ToolResultMessage（toolCallId、content、isError），不是内容块。消息来源又是另一张声明合并的 map：user、model、tool、system-prompt。StreamChunk 是封闭的可辨识联合：block-start、text-delta、reasoning-delta、tool-call-delta、block-end、usage、finish。index 把每个 delta 对到自己的块，block-end 带已经拼好的完整块；switch 的末尾是 assertNever，新增一种 chunk 会在所有消费方编译报错。finish 的 reason 可扩展：stop、tool-calls、max-tokens、aborted、error。

BlockAssembler 是唯一的共享折叠实现：push 一个 chunk 看一次状态，blocks() 给完整块，interruptedBlocks() 给被打断时还能安全收尾的前缀，usage、finish、replayState 读收尾信息，message(source) 拼出 assistant 消息。max-tokens 的结束会丢掉所有 tool call（被截断的调用不能安全执行），同一决定也会裁掉对应的回放数据。每个适配器必须遵守的约定很硬：usage 在 finish 之前；工具参数全程是原始 JSON 字符串；错误有抛出和带内 finish 两条路，共用 LlmFailure（message、code、status?、providerRetryAfterMs?、requestId?、offloadImages?）；一次适配器调用就是一次提供方尝试（适配器禁用库内重试，重试是 agent 层另一条带编号的 attempt）；流空闲有超时；上下文溢出只有 CONTEXT_WINDOW_EXCEEDED 一个规范 code；空 completion 是可重试的 EMPTY_RESPONSE。TokenUsage 的计数字段互不重叠：inputTokens 只算未缓存输入，cacheReadTokens、cacheWriteTokens 另记。成功 finish 可以带一个 ReplayEnvelope，回放状态归适配器所有、只有同一个适配器实例才能读到。

registerAdapter 返回的 handle 不只可释放，还能 replace(providers: string[]) 原子地换掉同一适配器实例的路由集合：先整批校验，再在一个同步区段里换，中间没有空窗。适配器还会通过 registerConfigurableProviders() 声明「可以运行但尚未注册」的 route，供设置界面展示休眠的提供方。按确切路由解析的模型元数据 LlmResolvedModelInfo 会带 contextWindow、defaultMaxTokens、reasoning（可按强度排序的 efforts 和 defaultEffort）、systemPromptUpdate（'in-history' 表示原生支持在历史中更新系统提示）、toolUpdate。GenerateOptions 的 messages 是已派生的历史，开头的 system-role message 带系统提示；一次出站调用还带 sessionId（路由用的会话身份）和 purpose（辅助调用的分类）。流式层的空闲超时默认五分钟。

## 十二、上下文压缩：用 replace 节点改写历史

压缩是另一条能力接缝：dsh-compaction 是 Service Definition，dsh-compaction-basic 是 Service Provider，dsh-command-compact 是面向用户的 Consumer。它不在 agent loop 的骨架上，是可选能力，但它的接口必然依赖 dsh-session 和 dsh-llm。

压缩往 SessionEventMap 里声明合并了三种只写日志、不进 surface 的事件：compaction/start { turn }、compaction/summary { summary、rawOutput?、llmStreamCall?、shadowedRange、shadowedSeqs、shadowedTokenCount、provider、model、maxTokens?、usage? }、compaction/end { turn, error? }。真正的摘要挂在另一条 user/message 上，带 surfaceOp: { op: 'replace', startSeq, endSeq }。start 是锁：start 与 end 之间夹着整个操作，中途崩溃会留下可检测的悬空锁，而不是假装完成的 end。

CompactionEngine 暴露三个动作：compactIfNeeded(agent, trigger, signal) 处理自动的压力（pressure）或上下文溢出（context-overflow），compactNow(agent, signal) 对空闲会话手动压缩，compactRegion(start, end, agent, signal) 压一个两端平衡、不含开头系统消息的区间。成功返回 CompactionResult：compactionId、startSeq、summarySeq、endSeq、summary、shadowedRange、shadowedSeqs、shadowedTokenCount。之前还有可选的 ctx.toolResultPruner 做确定性的头中尾剪枝；它每次替换都记一条 compaction/prune 的 shadow-price 事件，方便纯消费方减数。

## 十三、Profile 与 bundle：插件树的叠层组装

![image](https://pbs.twimg.com/media/HZy6_ggbgAApcU4.png)

运行中的 dsh 是一棵插件树，由启动时按序叠上的若干层组合。

![image](https://pbs.twimg.com/media/HZy7C05a0AAzxO5.png)

profile 是存放在 Harness home 里的具名组装：它列出自己叠放的那些 bundle，存放自己安装的树外插件，并保存用户自己的 cordis.patch.yml。bundle（组合包）是 Cordis 配置项及其挂载代码的分发格式；它插入的任何内容，都还可以被它上面各层 patch。

两者都在各自的 package.json 里用 dsh 字段声明：dsh.profile 列出一个 profile 的 bundle，dsh.bundle 指向一个 bundle 的 patch 文件。

随附的 profile 大多在 dsh-base 之上叠应用模式 bundle。dsh-base 提供模型适配器、工具、持久化、沙箱与审批策略、设置、凭据、遥测和插件管理器。standalone 的 profile 不应用 dsh-base，自己带一棵完整的显式配置树。dsh-official-bundles 是随附 profile 与 bundle 元组的权威列表。

各层以固定顺序应用到一张空条目列表上；最终的 YAML 组合决定 dsh-hmr 是否监视配置——没启用时，改配置要重启才生效。dsh --profile web --dump-config 打印启动时的配置树；打印出来的任何条目，都能被用户自己的 patch 替换。

## 十四、写一个插件，注册一个 Tool



插件的最小形态，是一个导出 apply 的 TypeScript 模块：

```
import type { Context } from '@deepseek-ai/cordis'

export const name = 'hello-plugin'

export function apply(ctx: Context) {
  console.log('[hello-plugin] plugin loaded!')
}
```

把它挂进配置，是在 cordis.yml 的 patch 里 insert 一条：

```
- insert:
    - id: hello
      name: '/absolute/path/to/deepseek-harness/scratch-plugin/src/my-plugin.ts'
```

name 必须是绝对路径。patch 文件只贡献配置，不会改变 loader 解析模块路径时使用的 profile 目录。

要等别的服务就绪，导出 inject。要给模型加一个工具，注入 tools 后用 @deepseek-ai/dsh-tools 的 defineTool：

```
import type { Context } from '@deepseek-ai/cordis'
import { defineTool } from '@deepseek-ai/dsh-tools'

export const name = 'greet-tool'
export const inject = ['tools']

export function apply(ctx: Context) {
  ctx.tools.register(defineTool({
    name: 'greet',
    description: 'Greet someone by name.',
    parameters: {
      name: { type: 'string', required: true, description: 'The name to greet' },
    },
    output: {
      schema: { type: 'string' },
      render: (_args, value) => [{ type: 'text', text: value }],
    },
    async execute(args) {
      return `Hello, ${args.name}!`
    },
  }))
}
```

inject 让 Cordis 等工具注册表就绪。defineTool 从 parameters 推导并校验 args；execute 返回 output.schema 声明的规范值，output.render 把它转成面向模型的内容。要手动清理的资源交给 ctx.effect(() => { ...; return () => cleanup })。插件同时有对象形态和继承 Service 的类形态；多数场景函数形态就够了。

## 十五、把这些零件串起来

- 注册即副作用，卸载即撤销：插件能随便插、随便拔，靠的是 ctx 把每条注册和清理配对。

- 服务发现靠 ctx 上的 key，不靠 import：换一个 Provider 只改配置。

- 状态只有一个事实来源：SessionEvent 日志。内存里的消息、请求、投影，都是它的投影。

- 可替换性靠接缝的三层：Definition 定契约，Provider 实现，Consumer 使用。

- 核心包也是插件：「没有特权内核」是这套框架最后要落到的结论。

至此，插件框架的几个核心部件都讲到了：Cordis 管依赖和生命周期，接缝管可替换性，session log 管事实，agent loop 把它们串成一次运行。

## 附录：术语速查

按正文里的用法给一行定义，方便回头查。

| 术语 | 在 DSH 里指什么 |
| --- | --- |
| Cordis | 插件框架本体：把插件、服务、依赖与可逆副作用装进同一个上下文 |
| 插件 | 给 ctx 增加能力、注册服务并随卸载撤销的模块；函数、对象或 Service 子类三种形态 |
| Context | 服务容器，按 ctx.<key> 取服务 |
| inject | 声明依赖的字段；依赖未就绪时插件留在 PENDING |
| Fiber | 一个已挂载插件的实例，持有状态机、上下文与全部可逆注册 |
| Service Definition / Service Provider / Consumer | 能力接缝的契约层 / 实现层 / 使用层，三层完整才构成一个接缝 |
| scope | 注册的可见范围与撤销归属；core/scope 的 Scope、ScopeLayer、ScopedLayers 等 |
| PENDING / LOADING / ACTIVE / FAILED / UNLOADING / DISPOSED | Fiber 状态机的六个状态 |
| dispose | 卸载并撤销该 Fiber 的全部注册，递归卸载子插件，等所有异步清理结束 |
| ctx.effect | 注册带清理函数的副作用；卸载时按逆序调用，同一个 effect 的清理串行 |
| waterfall | 环绕式中间件事件：listener 收 (…args, next)，不调 next() 即短路 |
| emit / parallel / serial / bail | 另外四种事件派发语义 |
| session / agent / capability 事件域 | 落日志并广播 / agent/* / fs/、tools/、telemetry/* |
| SessionEvent | append-only 的类型化事件，Session 的唯一事实来源 |
| session/event | 所有已提交 SessionEvent 的公共事件 |
| surface / surfaceOp | 日志折叠出的可见节点视图 / 事件对它的操作（append、replace、insert-after） |
| deriveMessages() | 从同一份日志投影模型消息历史，消息不单独存 |
| SessionEventMap | 声明合并的会话事件类型总表，新增事件要往里加 |
| turn / step | 一次或多次 step 的完整回合 / 一次模型请求及它触发的工具执行 |
| step boundary | step 边界；steering 与输入认领落在这一批边界 |
| assistant/message / assistant/attempt | 已交付的模型消息（带 usage、stream）/ 没进 surface 的尝试结算 |
| request/header / request/context | 模型可见的请求配置 epoch / 运行时上下文 |
| system/message | 系统提示节点，seq 0 为头节点 |
| tool/call / tool/result | 工具调用参数与结果事件 |
| ToolDefinition / defineTool | 工具定义（schema、execute、projectContent、finalizeContent 等）/ 简化注册的 DSL |
| ToolStep | 每个模型 step 开始前对 ctx.tools.getAll(agent) 的冻结快照 |
| ToolRegistry | ctx.tools 的注册表：register、include、get、getAll |
| ToolRestriction | 受限作用域对继承工具的 allow/deny 过滤 |
| ToolExecution / ToolGuard | 一次工具执行的上下文 / 只能 deny 或 abstain 的单调拒绝守卫 |
| ToolErrorInfo | 工具报错对象：message、info?，不是字符串 |
| tools/pre-execute、tools/post-execute | 工具前后的 waterfall，hooks、审批在这里 |
| isConcurrencySafe | 工具自己声明的并发安全分类，默认 false |
| PTC | 程序化工具调用：run_code 暴露整个工具目录，子调用进同一流水线 |
| registerAdapter | 在 ctx.llm 注册 LLM 适配器，返回可 replace(providers) 的 handle |
| StreamChunk | 流事件联合：block-start、text-delta、reasoning-delta、tool-call-delta、block-end、usage、finish |
| BlockAssembler | 流块折叠的共享实现 |
| LlmFailure / TokenUsage | 统一的 LLM 失败对象 / 计数字段互不重叠的 token 统计 |
| FinishReason | stop、tool-calls、max-tokens、aborted、error |
| reasoning effort | 推理强度：off、minimal、low、medium、high、xhigh、max |
| ReplayEnvelope | 只有同一适配器实例才读得到的回放状态 |
| compaction | 上下文压缩：摘要 + replace 节点改写历史 |
| compaction/start、compaction/summary、compaction/end | 压缩锁、摘要事件、结束事件 |
| shadowedRange / shadowedSeqs | 被摘要替换的序号范围 / 序列 |
| tool-result pruner | ctx.toolResultPruner 的可选剪枝接口 |
| context overflow | CONTEXT_WINDOW_EXCEEDED，规范的上下文溢出码 |
| agent loop | 默认驱动 ctx.agentLoop，dsh-agent-loop |
| Agent / AgentHandle | 一个 agent 实例 / ctx.agents.create() 返回的所有权句柄 {agent, dispose} |
| AgentRegistry | 活跃 agent 的注册表；AgentFactory 可换 |
| Inbox | 两层队列 nextTurn + nextStep，事件 agent/inbox/spliced 等 |
| followup / steer / inject | 入队的三种方式：下一轮、下一步、立刻 |
| agent/pre-step | 请求派生之前唯一的 waterfall，可 reject 或 enter |
| agent/request-error | 请求错误时返回 {kind:'retry'} 的 waterfall |
| agent/turn-stopping | 回合即将结束时的 serial 终检 |
| agent/assistant-stream | 实时流增量事件，不是日志 |
| ctx.systemPrompt | 提示词组装服务：section、context、tools、variable、assemble |
| PromptSection / PromptContext | 提示词 section（name、order、text、complete 等）/ 持久 user 角色快照 |
| SystemUpdate | 一次系统提示变更：system/message 加 surface 意图 |
| Profile / bundle | Harness home 里的命名装配 / Cordis 配置项与挂接代码的分发单位 |
| dsh.profile / dsh.bundle | package.json 里声明 profile 的 bundle 列表 / bundle 的 patch 文件 |
| dsh-base | 大多数内置 profile 叠在它上面的基础 bundle |
| cordis.patch.yml | 用户的补丁层，可改任意插件条目 |
| SessionProjection | 对已提交事件折叠出的客户端视图（ctx.sessionProjections） |
| SessionSurface | 折叠后的节点：nodes、systemNodes、replaceGeneration、contentGeneration |
| message projection | 对已有消息内容的纯函数投影 |
| dsh-scope / core/scope | 零依赖 scope 原语库（ScopeKey、Scope、ScopedLayers） |
| TurnBoundaryProjection | lastStepBoundary、lastStepStartSeq 等 turn 边界投影 |
| Branded | 品牌字符串 ID，如 SessionId、ToolCallId |
