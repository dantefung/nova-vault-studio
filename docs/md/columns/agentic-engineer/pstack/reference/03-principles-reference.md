---
title: "24 条工程原则速查表"
date: "2026-05-13"
source: "pstack.qiwihui.com"
url: "https://pstack.qiwihui.com/reference/03-principles-reference.html"
---

# 24 条工程原则速查表

在 `pstack`（`v0.15.51`）中，工程原则（Principle）不是从头走到尾的操作清单（那是 Playbook），也不是具体工具或脚本（那是 Skill），而是 `/poteto-mode` 在任务推进到特定拐点时按需加载（lazy loading）的决策准绳。触发对应条件时，Agent 必须先完整读取该原则的 `SKILL.md` 文件，再按约束做出工程取舍，并在回复中点名哪条原则改变了哪项具体决策。

全部 24 条原则按工程职责分为 5 组：Core（10 条）、Architecture（6 条）、Verification（5 条）、Delegation（2 条）、Meta（1 条）。下表为每一条原则都配好了可直接复制发送的一句话纠偏指令和关联实战章节。

## 如何使用本速查表

- **看懂 Agent 的动作**：当 Agent 在写功能前先删旧代码、修两次失败后停下来反证前提、或者多写一个验证脚本时，可以按分组查到它正在遵守的原则与硬性约束。
- **在对话中直接纠偏**：发现 Agent 绕过步骤或出现偷懒信号时，不需要重写大段提示词，直接复制对应行的「一句话纠偏指令」发给它即可。
- **首次阅读提示**：表格中的原则标识均为本地 `pstack` 插件内的完整技能目录名；首次出现的工程术语均附带大白话解释。

## 核心设计原则（Core，10 条）

| 原则标识 | 中文名称 | 触发条件（何时生效） | 执行动作与硬性约束 | 违背时的典型信号 | 一句话纠偏指令 | 实战章节 |
| --- | --- | --- | --- | --- | --- | --- |
| `principle-laziness-protocol` | 懒惰协议 | 重构代码、评估改动量（diff），或动念头增加抽象层、包装类、信号透传时 | 把散落在多处的同一判断收拢到单一事实源，对外只传简单标志；优先删代码而不是加代码，用最少改动行数解决当前问题 | 为了“结构优雅”平白多包两层转发函数，或把同一份条件判断复制在三处 | `应用 principle-laziness-protocol 原则，收拢重复判断并删掉多余包装层，用最少改动行数解决问题。` | [开发新功能与重构](../how-to/05-build-features-and-refactor.md) |
| `principle-foundational-thinking` | 基础结构优先 | 写业务逻辑之前、挑选核心类型与数据结构、排脚手架与功能开发顺序、评估多方共享状态时 | 先定清楚数据形状（data shape）并追踪高频读写路径，优先复用数据结构而非硬凑代码行复用；先建脚手架（如 CI、测试底座、共享类型）再填功能，保持小步单一提交；并发读写若无法保证“互相不影响”就先隔离 | 类型还没定就开始堆业务分支；功能写了一半才补测试与类型底座 | `应用 principle-foundational-thinking 原则，先敲定核心数据结构与测试底座，再按小步提交写业务逻辑。` | [契约设计与原型试探](../how-to/03-design-contracts-and-prototypes.md)、[开发新功能与重构](../how-to/05-build-features-and-refactor.md) |
| `principle-redesign-from-first-principles` | 第一性原理重设计 | 需要把一个新需求接入已有设计时 | 先通读所有受影响文件，再问“如果第一天就有这个需求，这套系统原本该怎么写”；拒绝外挂式打补丁，把新假设同步传播到类型、文档、示例与设计说明中，整体重设计后再分步落地 | 往老函数里硬塞一个新参数开关，或者改了代码却把旧文档和示例留在原地 | `应用 principle-redesign-from-first-principles 原则，不要外挂开关打补丁，先通读受影响文件从头对齐设计与文档再分步改。` | [契约设计与原型试探](../how-to/03-design-contracts-and-prototypes.md) |
| `principle-attack-the-premise` | 质疑前提 | 基于同一个前提（premise）的修复在同一个验证门禁连续失败 2 次及以上时 | 禁止继续写第 3 个同向补丁；先把前几次共同依赖的那句前提写出来，设计一个能直接证伪它的观察实验并观察失败分布规律；若证据推翻前提，改掉把系统推入故障源头的机制 | 同一条测试连改三次参数依然报错，却还在微调阈值或加兜底 | `应用 principle-attack-the-premise 原则，停下同向修补，写出前两次修复共同依赖的前提并用实验证伪它。` | [排查与修复 Bug](../how-to/04-investigate-and-fix-bugs.md)、[写好提示词与中途纠偏](../how-to/01-frame-prompts-and-steer.md) |
| `principle-subtract-before-you-add` | 先减后加 | 安排新增功能、重构或重写的施工顺序时 | 先删后建、先砍到最小可用再打磨质感；清理死代码、多余校验器、毫无新意的存根（stub）引用，以及模板过多、指令重复的 Prompt；只为真实观测到的用法设计，不写假想边界防御 | 旧废弃逻辑还没清理干净，就在上面继续叠新模块和冗余校验 | `应用 principle-subtract-before-you-add 原则，先删掉废弃代码和冗余抽象，再在干净基线上决定是否新增。` | [开发新功能与重构](../how-to/05-build-features-and-refactor.md) |
| `principle-minimize-reader-load` | 降低阅读心智负担 | 评审代码，或梳理一段让人越看越绕的代码时 | 计算“从问题到答案”要跳几层调用，以及读者脑中得记住多少隐式可变状态；内联只有单一调用方的转发包装与单实现适配器；把状态作用域往回收（返回值 > 局部变量 > 对象字段 > 模块状态 > 全局状态）；不变量只在边界校验一次；用“30 秒测试”检验新人能否说清“值从哪来、谁能改它” | 追一个字段来源要连跳 5 个只做透传的文件，或每个下游消费方都在重复判空 | `应用 principle-minimize-reader-load 原则，内联单调用转发包装并收窄状态作用域，让新人 30 秒内看清值从哪来、谁能改。` | [开发新功能与重构](../how-to/05-build-features-and-refactor.md)、[评审他人 PR 与处理线程](../how-to/10-review-others-prs-and-threads.md) |
| `principle-outcome-oriented-execution` | 结果导向执行 | 执行有明确阶段边界的计划内重写或大型迁移时 | 优先保证最终目标架构的正确性，不为了每一步中间态都“平滑兼容”而手写大批一次性过渡胶水代码；在计划边界内声明可接受的临时中断范围，迁移期间对当前改动区域跑高信号检查，收尾时跑全量静态与运行验证 | 内部重写过程中为了过渡安全保留两套并行接口，最后兼容层变成长期债务 | `应用 principle-outcome-oriented-execution 原则，声明计划内的临时中断边界，去掉一次性过渡胶水，直接面向目标架构落地并全量验收。` | [开发新功能与重构](../how-to/05-build-features-and-refactor.md)、[PR 提交、看护与栈式合入](../how-to/11-pr-shipping-and-babysit.md) |
| `principle-experience-first` | 体验优先 | 产品交互、UX 或功能取舍发生冲突时 | 宁可交付 3 个打磨顺滑的核心功能，也不要 10 个半成品；每多一个选项或按钮都必须说清理由；设计拍板前先用低成本原型试手感，把过渡反馈、对齐与报错状态做细；同时把终端用户、调用内部 API 的同事和后续维护者都当成“用户” | 只顾后台实现省事，给调用方或页面留下晦涩参数与生硬报错 | `应用 principle-experience-first 原则，先砍掉半成品选项，把核心交互、报错反馈和调用体验打磨顺滑再扩展。` | [契约设计与原型试探](../how-to/03-design-contracts-and-prototypes.md) |
| `principle-exhaust-the-design-space` | 穷尽设计空间 | 遇到仓库里没有先例的新交互，或依赖真实体感的架构与产品决策时 | 并行搭建 2 到 3 个互相竞争的原型方案，放在一起直观对比优劣后再拍板，而不是只选第一反应写死方案 | 没做对比直接选定唯一方案，写到一半发现交互手感不对推倒重来 | `应用 principle-exhaust-the-design-space 原则，别直接写死第一个想法，先在临时目录搭 2 到 3 个可对比原型测完再选型。` | [契约设计与原型试探](../how-to/03-design-contracts-and-prototypes.md)、[并行开发与代码审查](../how-to/09-parallel-work-and-code-review.md) |
| `principle-build-the-lever` | 打造杠杆工具 | 面对任何非琐碎任务（不限于批量改写，也涵盖复杂单次迁移、分析或检查）时 | 除了极少数一眼看穿的小修改，先手工做通第 1 个样本，再写一个可安全重跑的小脚本、codemod（代码自动改写脚本）、生成器或子代理只读 Skill，并在首样本上复跑验证；提交可复跑的工具文件给审阅者，只做最小工具、不造重型框架 | 几十处同类修改靠人肉逐个复制粘贴，或者交差时没有任何可复跑核对脚本 | `应用 principle-build-the-lever 原则，先手工验证第 1 个样本，再写一个可安全重跑的小脚本完成剩余处理并附上校验输出。` | [开发新功能与重构](../how-to/05-build-features-and-refactor.md)、[团队规范与自定义 Skill](../how-to/13-team-standards-and-custom-skills.md) |

## 架构与数据边界原则（Architecture，6 条）

| 原则标识 | 中文名称 | 触发条件（何时生效） | 执行动作与硬性约束 | 违背时的典型信号 | 一句话纠偏指令 | 实战章节 |
| --- | --- | --- | --- | --- | --- | --- |
| `principle-model-the-domain` | 领域建模 | 编写有状态流转逻辑、分支语句密密麻麻，或跨文件重复假设同一数据结构时 | 用合适的数据结构编码业务规则，让非法状态根本构造不出来：用状态机替换散落的布尔标志，用可辨识联合（discriminated union，带标签的联合类型）或注册表代替跨文件 `if/else` 链，用 Reducer 代替随意修改，按访问模式选索引或队列；简单局部逻辑则保持朴素，不为抽象而抽象 | 每次加新功能都要在 `if/else` 链末尾再拼一个分支，或新增一个必须和旧布尔值手动同步的状态字段 | `应用 principle-model-the-domain 原则，把散落的布尔标志和跨文件分支收进状态机或判别联合类型，让非法状态无法构造。` | [契约设计与原型试探](../how-to/03-design-contracts-and-prototypes.md)、[开发新功能与重构](../how-to/05-build-features-and-refactor.md) |
| `principle-boundary-discipline` | 边界守门 | 编写参数校验、错误处理或与 Web/CLI 框架对接的适配层时 | 只在系统边界（CLI 参数、配置文件、外部 API、网络报文）做解析、类型收窄和错误处理；进入边界之后完全信任内部类型，不重复写防御性判空；把核心业务逻辑抽成不依赖框架的纯函数，外壳只留薄薄一层胶水调用 | 核心计算函数里夹杂 HTTP 请求对象解析，或者内部函数入口仍在反复判断同一字段是否为空 | `应用 principle-boundary-discipline 原则，把解析和错误处理收拢到系统入口边界，抽离纯业务逻辑并删掉内部重复判空。` | [开发新功能与重构](../how-to/05-build-features-and-refactor.md)、[专项速查与术语表](04-specialized-reference-and-glossary.md) |
| `principle-type-system-discipline` | 类型系统约束 | 在静态类型语言中设计类型定义、函数签名或解析外部数据时 | 让编译器直接拦截非法状态与参数混用：语义不同但同为字符串或数字的字段（如用户 ID 与订单 ID）用品牌类型（branded type，给基础类型打上编译期标签）区分并只在创建时校验一次；JSON、RPC、环境变量与数据库行在边界解析后再入内；存在权威 Schema 时直接从中派生类型（TypeScript 语法细则可配合 `/typescript-best-practices`） | 把 `userId` 错传给 `orderId` 参数位置却能顺利编译通过，或者手写一套与 Schema 脱节的重复类型 | `应用 principle-type-system-discipline 原则，去掉 any 和无校验强转，在入口用 Schema 解析并派生类型，用品牌类型区分易混 ID。` | [开发新功能与重构](../how-to/05-build-features-and-refactor.md)、[专项速查与术语表](04-specialized-reference-and-glossary.md) |
| `principle-make-operations-idempotent` | 操作幂等化 | 设计可能在崩溃、重启或重试中反复执行的命令、生命周期步骤或循环任务时 | 幂等（多次执行与一次执行结果一致）设计：每步根据当前真实状态与目标的差值推进，不猜上次跑到哪；先写临时文件再原子重命名（atomic rename，要么完整替换要么保持原样）落盘；锁文件、半成品或已认领任务必须自带可验证过期或失效的证据，方便下次运行自动清理对账 | 进程中途断电重启后，再次运行报错“文件已存在”或写出重复脏数据 | `应用 principle-make-operations-idempotent 原则，按当前真实状态做差值推进，用临时文件加原子重命名落盘并支持重复执行不产脏数据。` | [长时无人值守与断点接管](../how-to/12-overnight-and-handover.md)、[形式化验证与状态图](../how-to/08-formal-verification-and-statecharts.md) |
| `principle-migrate-callers-then-delete-legacy-apis` | 迁移调用方并删除旧接口 | 当项目内部没有外部兼容包袱、准备用新内部 API 替换旧 API 时 | 在同一波重构中把所有调用方迁到新 API 并直接删掉旧 API；同步更新测试去断言新契约，并删掉只保护旧实现细节的陈旧测试 | 新旧两套内部接口长期并存，新功能走新接口、老页面还在调用旧接口 | `应用 principle-migrate-callers-then-delete-legacy-apis 原则，把全部内部调用方和测试迁到新接口，并在同一波改动中直接删除旧 API。` | [开发新功能与重构](../how-to/05-build-features-and-refactor.md) |
| `principle-separate-before-serializing-shared-state` | 先隔离再串行共享状态 | 多个并发子代理或任务可能写入同一个文件、Git 分支、键值或状态对象时 | 默认消除共享：每个执行单元写自己独立的文件、分支、键或目录，只在读取端合并结果（两个并发任务各自改写同一个 `state.json` 的不同字段依然算共享冲突）；只有当单一写入目标确实不可拆分时，才使用锁文件、单写者、分阶段串行或 CAS（比较并交换）控制并发 | 靠一句口头提示“请勿覆盖别人的字段”来防止并发写坏状态文件 | `应用 principle-separate-before-serializing-shared-state 原则，让每个并发任务写独立文件或独立分支再汇总，别靠口头约定共享同一状态文件。` | [并行开发与代码审查](../how-to/09-parallel-work-and-code-review.md)、[形式化验证与状态图](../how-to/08-formal-verification-and-statecharts.md) |

## 验证与调试原则（Verification，5 条）

| 原则标识 | 中文名称 | 触发条件（何时生效） | 执行动作与硬性约束 | 违背时的典型信号 | 一句话纠偏指令 | 实战章节 |
| --- | --- | --- | --- | --- | --- | --- |
| `principle-prove-it-works` | 用真实产出证明有效 | 任务完成、准备向人汇报“做好了”之前 | 直接检查真实产物：运行功能、读取真实返回值、查看完整代码 diff；禁止拿“编译通过”、文件时间戳、缓存输出或口头自评当证据；检查失败时先排查观测手段是否出错，尽量把核验写成可重跑脚本并贴出输出 | 回复只写了“构建成功、单测全绿”，却拿不出实际命令执行结果或页面截图 | `应用 principle-prove-it-works 原则，别只报编译通过，贴出真实环境复测前后的命令或界面原始输出。` | [首个带验证的任务](../tutorials/01-first-verified-task.md)、[建立运行时验证 Skill](../how-to/07-build-runtime-verification.md) |
| `principle-fix-root-causes` | 修复根因 | 排查与修复任何 Bug 时 | 先在真实环境稳定复现，连问“为什么”直到定位首次做出错误判断或漏处理合法状态的代码位置；先辨别触发状态是否合法，若属于不该出现的非法状态，在下游加 `if` 判空、重试、截断或吞掉异常只是在掩盖 Bug；修完后横扫同类代码消除同型缺陷，并补一个低成本常驻信号尽早暴露同类问题 | 没查清空值是从哪一步产生的，就在报错行前面加了一句 `if (!x) return` 了事 | `应用 principle-fix-root-causes 原则，删掉下游兜底判空，先查清非法状态首次产生的位置再修根因并横扫同类代码。` | [排查与修复 Bug](../how-to/04-investigate-and-fix-bugs.md) |
| `principle-sequence-verifiable-units` | 拆分为可验证单元 | 执行多步改动（批量替换、迁移、连续同类修改）或拆分提交与 PR 栈时 | 把任务拆成“已知绿灯状态 -> 单一改动 -> 运行检查 -> 通过再进下一步”的小闭环，就算用脚本改代码也要逐单元核对；提交顺序必须自身能自证清白：先交必败复现测试再交修复，先交减法清理再交重塑，先交基线采集再交优化 | 一口气改完 30 个文件才第一次跑检查，报错后分不清是哪一步引入的 | `应用 principle-sequence-verifiable-units 原则，把改动拆成小步可验证提交，每步验绿再进下一步并按先复现/清理后修改排序。` | [端到端功能交付演练](../tutorials/02-end-to-end-feature-walkthrough.md)、[PR 提交、看护与栈式合入](../how-to/11-pr-shipping-and-babysit.md) |
| `principle-test-behavior-not-implementation` | 测行为不测实现 | 编写、修改或决定是否保留测试用例时 | 测试只通过公开接口驱动，并断言调用方能观察到的返回值、错误类型（而非容易改动的报错字符串）、持久化状态或外部副作用；用两个假想改动筛掉坏测试：1) 破坏业务行为时测试必须挂；2) 只改内部实现、保持外部结果不变时测试必须继续绿；不达标就重写或删掉 | 改了一个私有辅助函数的名字，外部功能毫无变化，测试却大面积挂掉 | `应用 principle-test-behavior-not-implementation 原则，去掉对内部函数和 mock 次数的断言，改从公开接口断言最终可观测结果。` | [排查与修复 Bug](../how-to/04-investigate-and-fix-bugs.md)、[建立运行时验证 Skill](../how-to/07-build-runtime-verification.md) |
| `principle-explain-the-number` | 解释实测数字 | 采集性能或评测指标前，以及采信、汇报或依据数字做决策前 | 动手测量前先写下足以改变决策的结果门槛与噪声底线，若两次运行波动大于预期收益就停；用真实采样（profile）或运行期计数器回答“为什么没有再快一倍”，找出真正的资源或路径限制器（不得靠读代码盲猜）；逐项排查误差、跳过工作、缓存命中等假增益，汇报时必须同时带上运行次数、离散波动与限制器（性能基线可配合 `/benchmark-checklist`） | 仅跑 1 次就宣称“提速 40%”，却说不清瓶颈卡在磁盘、锁还是冷启动缓存 | `应用 principle-explain-the-number 原则，补齐运行次数、波动范围与真实瓶颈限制器，并排除缓存命中或跳过执行带来的假收益。` | [性能定位与持续调优](../how-to/06-profile-and-optimize-perf.md) |

## 委派与协作原则（Delegation，2 条）

| 原则标识 | 中文名称 | 触发条件（何时生效） | 执行动作与硬性约束 | 违背时的典型信号 | 一句话纠偏指令 | 实战章节 |
| --- | --- | --- | --- | --- | --- | --- |
| `principle-guard-the-context-window` | 保护上下文窗口 | 对话上下文快被撑满（超大命令日志、超长文件、反复读盘或并发规划）时 | 把重负载日志采集、原始文件扫描与多路调研交给子代理完成，主对话只保留精炼摘要和路径指针；控制单阶段涉及的文件数与轮次预算，避免上下文压缩失真 | 把上万行性能采样原文或整个大日志文件直接贴进主对话反复翻看 | `应用 principle-guard-the-context-window 原则，把大日志解析和全仓扫描交给子代理，主线程只留结论摘要和文件路径。` | [底层架构与按需路由](../explanation/02-architecture-and-safe-automation.md)、[性能定位与持续调优](../how-to/06-profile-and-optimize-perf.md) |
| `principle-never-block-on-the-human` | 不因可逆操作阻塞人工 | 面对可逆、可审查的工作（改代码、拆任务、整理笔记）想停下来反问“要不要做 X”时 | 自己做出合理判断直接推进，干完后展示结果与决策理由，让人在事后异步纠偏；仅在不可逆的高风险操作（向共享分支强推、正式对外发布、删除生产数据、向外部发消息）前暂停等人确认 | 每写完一小段可随时回退的代码，就停下来问一句“接下来要我继续改吗” | `应用 principle-never-block-on-the-human 原则，对可逆改码与验证直接做判断推进，只有不可逆外部动作前再停下确认。` | [长时无人值守与断点接管](../how-to/12-overnight-and-handover.md)、[写好提示词与中途纠偏](../how-to/01-frame-prompts-and-steer.md) |

## 元原则（Meta，1 条）

| 原则标识 | 中文名称 | 触发条件（何时生效） | 执行动作与硬性约束 | 违背时的典型信号 | 一句话纠偏指令 | 实战章节 |
| --- | --- | --- | --- | --- | --- | --- |
| `principle-encode-lessons-in-structure` | 把教训编码进结构 | 发现自己第二次手写同一条规则指令，或者反复收到同类人工纠正时 | 不要继续在文档或提示词里追加更多提醒文字；把这条规则直接编码成静态 lint 规则、元数据校验标记、运行时断言或自动化脚本；只有确实依赖人或模型临场判断、无法靠工具卡住的规则，才保留醒目提示并附上反面案例 | 同一个低级格式错误一再重犯，每次只往说明文档里多加一句加粗警告 | `应用 principle-encode-lessons-in-structure 原则，别再往文档加警告句，把这条重复错误改成 Lint、类型约束或自动检查脚本。` | [团队规范与自定义 Skill](../how-to/13-team-standards-and-custom-skills.md)、[底层架构与按需路由](../explanation/02-architecture-and-safe-automation.md) |

## 高频跑偏现象速查

如果你一时想不起具体原则名，直接按下面最常见的 5 种跑偏现象反查对应纠偏短句：

| 你看到的现象 | 对应触发的原则 | 可直接发送的纠偏指令 |
| --- | --- | --- |
| 只说“改好了、编译通过”，没展示运行结果 | `principle-prove-it-works` | `应用 principle-prove-it-works 原则，贴出在真实环境复测前后的命令或界面原始输出。` |
| 同一个报错改了两轮还在同一个方向打转 | `principle-attack-the-premise` | `应用 principle-attack-the-premise 原则，先写下前两次修复依赖的共同前提，并设计一个实验验证它是否成立。` |
| 没删旧代码就急着往上叠新模块或加兼容层 | `principle-subtract-before-you-add` | `应用 principle-subtract-before-you-add 原则，先清理废弃代码和冗余判断，再在干净基线上修改。` |
| 单测写满了对内部私有函数或 mock 调用次数的断言 | `principle-test-behavior-not-implementation` | `应用 principle-test-behavior-not-implementation 原则，改为从公开接口断言最终可观测结果。` |
| 贴了一个漂亮的“提速百分比”，没提样本数和瓶颈点 | `principle-explain-the-number` | `应用 principle-explain-the-number 原则，补齐运行次数、波动范围、瓶颈限制器，并排除缓存或跳过执行导致的假收益。` |

## 下一步读什么

- 学习在对话中途用原则短句纠偏的完整操作方法：[写好提示词与中途纠偏](../how-to/01-frame-prompts-and-steer.md)。
- 查阅 22 个 Playbook 与 36 个 Skill 的触发与分工：[Playbooks 全量速查表](01-playbooks-reference.md)、[Skills 与 Agent 全量速查表](02-skills-reference.md)。
- 查看 TypeScript 16 条实践规则与全书术语定义：[专项速查、跨宿主安装与全书术语表](04-specialized-reference-and-glossary.md)。
