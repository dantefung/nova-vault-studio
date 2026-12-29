---
title: "cxuan：通了个宵，终于把 Agent Sandbox 玩明白了（Akamai 双层隔离沙箱 + Wasm 短步骤）"
date: "2026-12-28"
source: "X/Twitter"
author: "cxuan (@criscxuan)"
url: "https://x.com/criscxuan/status/2137484358797959175"
coverImage: "../images/criscxuan-agent-sandbox-akamai-wasm-isolation/001.jpg"
---

# cxuan：通了个宵，终于把 Agent Sandbox 玩明白了（Akamai 双层隔离沙箱 + Wasm 短步骤）

> 架构长文（Agent Sandbox 工程性解读，火山引擎豆包日活 400 万亿/每秒 46 亿 Token 引出范式转变：从 Human-in-the-loop 到 Agent-in-the-loop，Agent 对 token 需求永无止境）。OpenAI/Anthropic/Google 相继披露前沿模型在网络安全/自主行动/隔离管控的动作，模型越强越不能把安全寄托在模型自觉上；业务落地执行沙箱必须由底层沙箱 Runtime 强制执行。Agent Runtime 选型痛点：给每个 Agent 每次 tool use 拉完整容器/MicroVM（E2B/Modal 路线）隔离好但冷启动几百毫秒到秒级，对高频突发/秒级事件驱动任务又重又烧钱。正解：Akamai Functions（CNCF Spin Wasm Serverless，多语言毫秒级冷启动）+ Agent Sandbox（Wasm 双层隔离）。辨析 Akamai Functions vs EdgeWorkers：EdgeWorkers 贴 CDN 前吃毫秒级超轻量逻辑，Akamai Functions 负责多语言/复杂工具处理。底层布局：全球 4,000+ Edge Points/1,000 Tbps，核心云区管 GPU/大模型/RAG/沙箱，边缘做接入/CDN 轻量/流式交付（Optimized Text Streaming 原生 SSE + Streamable HTTP，0.005 美元/GB 出站）。双层隔离沙箱：外层 Agent Sandbox（Agent/任务编排/tool use 作 Spin 应用跑在 Akamai Functions），内层 Code Sandbox（动态生成的 JS/Python 塞进嵌套受限 Wasm Runtime）。四套工程防线：①默认拒绝出站用白名单管网络 ②提示词管成功率 Runtime 管生死线（Wasm 只能调宿主显式授予能力，CPU/内存限制毙高风险 API）③KV Store 存上下文 Dynamic Functions 动态发布（事件驱动 Agent 不长期占整台服务器，拆成可控短步骤）④模型开放解耦核心区就近路由按调用计费（任意 OpenAI 兼容模型，无独立 SKU，按 Functions 调用计费）。边界：只聚焦执行隔离不是完整 Agent 治理平台；主打间歇性短步骤 Agent（每步约一分钟）；完整 Linux/bash/原生二进制该选 E2B/Modal MicroVM，高频突发/低频间歇短步骤才适合这条 Wasm 双层路线。

<!-- more -->

这是一篇工程性很强的架构文章，也是我最近了解到的一个技术前沿。

前几天，火山引擎公布了豆包调用的日活情况，大概是 400 万亿，这个数字已经让大家没概念了。我给大家说一下，这个数字折算一下，这相当于每秒都在稳定吞吐 46 亿个 Token。

就我给大家写完上面这行字之后，豆包已经消耗千亿个 token 了。

这代表着一种范式的转变，token 的消耗已经从 Human-in-the-loop，到了 Agent-in-the-loop 的阶段了，而 Agent 对于 token 的需求，永无止境。

![范式切换：从 Human-in-the-loop 到 Agent-in-the-loop](../images/criscxuan-agent-sandbox-akamai-wasm-isolation/001.jpg)

Human-in-the-loop 的核心是人，人负责统筹 -> 调用 -> 执行 -> 循环，而 Agent-in-the-loop 把核心换成了 Agent 。此时的人只需要制定一个 /goal ，剩下的都是不断的 Agent 循环。

与此同时，前段时间 OpenAI、Anthropic、Google 相继披露了前沿模型在网络安全、自主行动和隔离管控上的最新动作，模型能力越强，越不能把安全完全寄托在模型自觉上。

![三家头部实验室的真实动作：沙箱隔离与受限模型](../images/criscxuan-agent-sandbox-akamai-wasm-isolation/002.jpg)

当然，模型厂商在实验室里管控大模型，和业务落地时的执行沙箱并不是一回事。真正落到应用侧，当 Agent 开始调工具、动态写代码并直接执行时，安全边界必须交给底层的沙箱 Runtime 强制执行。

不过说到 Agent Runtime 的选型，其实是一件很头疼的事情。

如果给每个 Agent 每次 tool use 都拉起一个完整的容器或 MicroVM ，比如 E2B、Modal 路线，隔离做的确实好，但冷启动时间太长，动辄几百毫秒甚至到秒级，面对高频突发、执行几秒就结束的事件驱动任务，又重又烧钱。

那针对这个痛点，有没有既有具备完整的沙箱机制，还能把启动压到毫秒以内、按调用计费的？

你别说还真有，而解决这个痛点的，竟然是大家印象里的老牌 CDN 巨头，Akamai。

可能大家会想，一个 CDN 出身的，怎么还做了沙箱和 Agent Runtime 了？

我查了一下，Akamai 收购了 WebAssembly Serverless 的明星团队 Fermyon 后，直接推出了基于全球分布式 Serverless 计算层 Akamai Functions 扩展出来的 Akamai Agent Sandbox。

这个周末我仔细研究了一下他们的技术方案，这篇文章就跟大家好好聊聊。

Akamai 给出的新路线是 全球分布式 WebAssembly 函数 + 双层隔离沙箱（Function inside a function）。

![双层隔离架构：函数里套函数（Function inside a function）](../images/criscxuan-agent-sandbox-akamai-wasm-isolation/003.jpg)

首先来说 WebAssembly 分布式函数是什么。

传统云函数大多靠容器或轻量虚拟机跑，冷启动慢、内存开销大。

而 WebAssembly（Wasm）分布式函数，就是把代码编译成极轻量的 Wasm 字节码，放到靠近用户的全球分布式节点按需运行，不用拉起完整操作系统内核，启动能压到毫秒以内，还天生自带沙箱隔离边界。

把这条路线做进自家全球网络的产品就是 Akamai Functions，它基于标准化的 Wasmtime 运行时构建，属于全球分布式的 Serverless 计算层。

> 看到这大家能想到什么？这是不是和 CDN 的原理是一样的？果然是本家出身的啊。

开发者不用管服务器、区域配置，也不用操心副本扩缩，代码编译成轻量 Wasm 模块，一次部署就能在全球分布式节点跑起来（目前主要部署在 Akamai 全球核心计算节点，后续还会逐步向真正的边缘节点扩展）。

它的核心组件分三块：

本地用 CNCF 开源脚手架 Spin 写代码和调试，上线直接推给 Akamai 全球分布式的 Wasm Functions 跑，如果哪天想搬回公司自己的 Kubernetes 集群，还有 SpinKube 接手。

![一份 Spin 代码，两套运行去处（动态流程）](../images/criscxuan-agent-sandbox-akamai-wasm-isolation/004.png)

而且 WebAssembly 分布式函数只负责做一些轻量级的工作，如果涉及到业务肯定还要存文件、查数据库。

因为它向上直接打通了云主机（VM）、对象存储（Object Storage）、托管 K8s（LKE）和云数据库（DBaaS），所以不会把你局限在某一套专有数据库或存储栈里。

总的来说，这套底座大概是这样的：

![Akamai Functions 核心规格一览](../images/criscxuan-agent-sandbox-akamai-wasm-isolation/005.jpg)

而且内置了 KV Store，函数也可以直接切进 CDN 的请求与响应流程。

轻量的逻辑在分布式函数层就地消化，重载的模型推理再路由给后端的 LKE 和 GPU。

其实，Akamai 家之前有个 EdgeWorkers 也是干这事儿的。

> EdgeWorkers 是 Akamai 很早就有的 CDN 边缘 JavaScript 脚本服务，直接挂在 CDN 节点里跑极轻量的代码。

说到这儿，很多人容易把 Akamai Functions 和它自家的 EdgeWorkers 搞混。

但其实两者的分工其实非常清楚：

EdgeWorkers 贴在 CDN 上或 CDN 之前，专吃毫秒级超轻量逻辑，比如用户校验、修改 HTTP Header。

Akamai Functions 负责的是多语言开发、比较复杂的工具处理，顺带把上游数据中心的一部分负载分担到全球分布式计算层。

现在我们从 Akamai 的宏观角度 Akamai Cloud 上，其实就能看出来它的底层布局。

![Akamai Cloud 产品分工：从全球边缘到核心区域](../images/criscxuan-agent-sandbox-akamai-wasm-isolation/006.jpg)

它靠着全球 4,000+ Edge Points 和 1,000 Tbps 平台容量，它不是把所有大模型硬塞进每个边缘节点，而是做了一套从核心云到全球边缘的连续计算。

核心云区负责 GPU、大模型、企业数据、RAG 以及当前的分布式函数与沙箱执行；边缘侧专门做接入、CDN 轻量处理和流式交付。

比如边缘的 Optimized Text Streaming 原生支持 SSE 与 Streamable HTTP，不仅能低延迟推给交互式 AI 前端，还能直接在 MCP Server 前面做 CDN 交付与治理。

配合低至 0.005 美元/GB 的出站流量价格。。。这价格直接没谁了。

然后再来说一下双层隔离沙箱。

> 双层隔离沙箱把模型推理与代码隔离执行职责分离，所有的安全边界都由双层隔离沙箱来兜底。

双层沙箱顾名思义就是两层，区分内外：

外层是 Agent Sandbox：Agent 本身、任务编排、tool use 作为一个 Spin 应用跑在 Akamai Functions 上；

> 这里顺便展开一下：什么是 Spin 应用？

> 前面提过，Spin 是 CNCF 的开源 Wasm Serverless 框架。这次 Agent Sandbox 的底层能力，正是以 Spin 开源扩展插件形式公开发布的。

> 好处很直接：支持 JavaScript、TypeScript 和 Python，你在本地电脑跑 spin 就能测跟线上一模一样的隔离逻辑，不用先折腾一整套 VM 或容器集群，上线直接推到 Akamai Functions。

内层是 Code Sandbox：Agent 动态生成的 JS、Python 代码被塞进内部嵌套的受限 Wasm Runtime 中执行。

多套这一层的目的不言自明：哪怕生成代码有 Bug、含危险逻辑，或者中了提示词注入，它先会受阻的是内层边界，不会直接跑到外层 Agent 拿到全部环境权限。

在具体工程实践上，有四套关键机制：

![双层隔离沙箱的四套工程防线](../images/criscxuan-agent-sandbox-akamai-wasm-isolation/007.jpg)

## 1. 默认拒绝出站，用白名单管网络

内层生成的代码，默认禁止主动发起任何外部网络连接。

只有运营者显式加进 URL Allow-list 的目标服务，运行时才会放行。

## 2. 提示词管成功率，Runtime 管生死线

WebAssembly 天生只能调用宿主显式授予的能力，Sandbox 再加上 CPU、内存限制，直接把高风险系统 API 给毙了。

## 3. KV Store 存上下文，Dynamic Functions 动态发布

事件驱动的 Agent 不能长时间占用一台完整服务器。

每个步骤之间用 KV Store 保存必要上下文，把复杂任务拆成一个个可控短步骤。

如果 Agent 生成的是动态页面或轻量工作流，还能通过 Dynamic Functions 把结果立即发布成可运行的函数。

## 4. 模型开放解耦，核心区就近路由，按调用计费

模型接入支持任意 OpenAI 兼容模型，搭配 Akamai Inference、LKE 自托管模型或者外部兼容 API 都行，自托管也不会自动失去 Sandbox 隔离。

部署位置上，Akamai Functions 与 Agent Sandbox 当前都部署在全球 Akamai Cloud 核心区域节点，一次部署后请求会自动路由至最近可用实例。

计费没有独立 SKU，也没有单独的 Sandbox 平台费，直接按 Akamai Functions 调用计费，低频事件驱动任务的成本直接跟着任务按量计费。

Akamai 这套方案目前还在 Tech Preview 阶段，但有几条不适合的场景需要说清楚。

![选型与能力边界：什么时候用它，什么时候别硬上](../images/criscxuan-agent-sandbox-akamai-wasm-isolation/008.jpg)

第一，定位

Agent Sandbox 只聚焦 Agent 与生成代码的执行隔离，不是模型、Agent 框架、IDE、终端、代码仓库、CI/CD、提示词过滤器或完整 Agent 治理平台。

同样，KV Store 不等于完整 Agent 记忆系统，Dynamic Functions 也不等于任意应用托管。

第二，步长

它目前主打间歇性、短步骤 Agent，每个步骤约一分钟，跑完就暂停等下一条指令。

第三，选型

如果你的 Agent 需要完整 Linux、bash 终端、任意原生二进制，老老实实选 E2B、Modal 这类 MicroVM 或独立计算形态。

但如果你做的是高频突发、低频间歇、事件驱动的短步骤 Agent，不想为每个小任务养一堆空闲 VM，Akamai Functions + Agent Sandbox 这条 Wasm 双层路线，确实把冷启动、运行时安全和按次成本拉到了一个极佳的平衡点。

## 写在最后

当 Agent-in-the-loop 成为常态之后，隔离边界会成为一个放在首位的问题。

Akamai 用全球分布式 Wasm 函数配双层隔离沙箱，算是给这个难题交出了一份很有工程美感的答卷。

## 相关页面

- [[sources/yan5xu-agent-runtime-environment-practice]]
- [[sources/deepseek-harness-agent-runtime-architecture]]
