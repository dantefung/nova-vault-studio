---
title: "meow（@meow2149）：Agent 长期记忆系统完整设计指南——九大模块、分层递进与本地优先架构"
date: "2026-11-28"
source: "X/Twitter"
author: "meow (@meow2149)"
url: "https://x.com/meow2149/status/2126748351265968611"
coverImage: "../images/meow-agent-long-term-memory-system-architecture/001.webp"
---

# meow（@meow2149）：Agent 长期记忆系统完整设计指南——九大模块、分层递进与本地优先架构

> AI Agent 工程师 meow（@meow2149）深度拆解 Codex、Claude Code、OpenClaw 与 Hermes Agent 等前沿 Coding Agent 的记忆机制，系统性提出 Harness 独立记忆子系统（Memory Subsystem）的九大模块设计：涵盖记忆准入（LLM+结构化输出）、分层记忆（L0 核心/L1 事实与经验/L2 原始会话）、双路径写入（同步用户指令+异步后台 Worker、Hermes Frozen Snapshot 冻结快照保护 Prompt Cache）、主动混合检索（BM25+Embedding+RRF 与三项记忆工具）、后台记忆整合（Dreaming 睡眠计算：Consolidation/Reflection/Promotion/Demotion）、时间与记忆衰减、隔离安全性（防 Persistent Memory Poisoning）、程序性记忆（提炼为 Git+SQLite 双态管理的 SKILL.md），以及基于 SQLite + FTS5 + sqlite-vec 的 Local-first 纯本地单权威存储架构。

<!-- more -->

## 推文原文

如果自己开发一款 Agent，长期记忆系统应该怎么设计？

最近研究了 Codex、Claude Code、OpenClaw、Hermes Agent 等产品的记忆机制，也参考了一些 Agent Memory 领域的研究。

如果让我来设计，我会在 Harness 中构建一套独立的记忆子系统（Memory Subsystem），主要包含以下九个部分。

1、记忆准入（Memory Admission）

采用 LLM + Structured Output，从经过授权的历史会话和任务执行记录中提取用户偏好、历史决策、领域知识和执行经验。

根据长期价值、适用范围和证据质量筛选记忆，区分用户明确陈述、外部观察和模型推断。未经验证的推断仅作为候选记忆，不直接当作已确认事实使用。

每条记忆都会保留原始来源和来源类别。在数据采集阶段过滤不应留存的敏感信息，并将历史记录的留存授权与跨会话记忆的用途授权分开管理。

2、分层记忆（Hierarchical Memory）

采用三级记忆结构：

▪︎ L0：核心记忆与导航索引。
▪︎ L1：结构化事实、领域知识与任务经验。
▪︎ L2：原始会话、工具调用及执行记录。

结合渐进式披露（Progressive Disclosure），新会话默认加载经过权限过滤的 L0，L1 按需检索，L2 则用于回溯有权访问的原始证据。

为核心记忆设置固定的 Token 预算，避免常驻上下文随记忆总量持续膨胀。

记忆层级决定信息的加载方式，并不代表信息的可信度。

3、双路径写入（Dual-path Writing）

用户明确要求保存、更正或删除记忆时，同步提交变更；获得跨会话记忆用途授权的普通会话，则由后台 Worker 异步提取。

每条记忆包含 ID、内容、来源、作用域、版本、状态等字段。

通过事务、幂等键和乐观锁处理重复提交与并发更新。根据主体、属性、适用条件及有效时间识别事实冲突，结合来源和证据进行裁决，无法裁决时保留争议状态。

借鉴 Hermes Agent 的 Frozen Snapshot 机制，将记忆持久化与 Prompt 更新分离，在会话内尽量保持核心记忆所在提示词前缀的稳定，便于复用 Prompt Cache。关键更正通过增量上下文同步，必要时重建快照。

同步提交后，后续读取会开启新的数据库读事务来获取最新记录。全文和向量索引采用最终一致性（Eventual Consistency），新记忆可能延迟出现在搜索结果中，但过时版本不能再作为当前事实返回。

4、主动记忆检索（Active Memory Retrieval）

采用混合检索（Hybrid Retrieval），结合 BM25 全文检索与 Embedding 向量相似度检索，通过 RRF（Reciprocal Rank Fusion）融合两路排序结果。结构化字段则通过数据库索引进行精确查找。

先根据权威数据源中的当前权限、作用域及用途授权圈定候选范围，让这些约束直接参与各路 Top-K 召回，而不是依赖可能滞后的索引权限字段，或在全库检索后再做过滤。

向 Agent 暴露三个记忆工具：

▪︎ memory_search：检索相关记忆。
▪︎ memory_read：读取指定记忆的详细内容。
▪︎ session_search：检索历史会话及原始证据。

让 Agent 根据当前任务自主发起检索，支持多轮查询和证据回溯，并设置检索预算。

检索相关性与记忆可信度分开评估。召回结果还需结合适用条件、目标时间、证据质量和版本状态，来判断是否适用于当前任务。

5、后台记忆整合（Dreaming）

借鉴 Sleep-time Compute 的思想，引入独立的 Memory Worker，异步整理跨会话记忆。

主要负责四类任务：

▪︎ Consolidation：合并重复记忆，整理关联知识。
▪︎ Reflection：回溯原始证据，修正错误归纳。
▪︎ Promotion：将稳定、证据充分且需要频繁使用的记忆纳入核心层。
▪︎ Demotion：将不再适合常驻上下文的记忆移出核心层，保留按需检索能力。

采用持久化任务队列和增量游标处理新增及变更数据，按需回溯关联记忆，避免反复扫描全部历史记录。

记忆变更与对应的后台任务在同一事务中提交，通过任务重试、幂等处理和可恢复的增量游标，确保即便进程异常退出，已提交的变更仍能被 Worker 重新处理。

记忆晋升以证据支持和复用需求为依据，而不是单纯依赖召回次数。整合后的记忆仍保留原始来源及派生关系。

通过来源追踪（Provenance Tracking）识别同源证据，防止因召回反馈环（Recall Feedback Loop），导致同一条记忆在反复提取和整合中被误判为获得了新的独立证据。

6、时序记忆与遗忘（Temporal Memory & Forgetting）

对于随时间变化的事实，参考 Zep / Graphiti 的双时态模型（Bitemporal Model）。

▪︎ Valid Time：事实在现实中的有效时间区间。
▪︎ Transaction Time：事实版本从被系统记录到被替代或撤回的时间区间。

通过版本及 supersedes 关系维护事实演进，支持查询当前事实、历史事实，以及系统在过去某个时间点所掌握的信息。

事实版本按查询指定的时间点来选择，但访问权限、用途授权和删除状态始终以当前读取时的有效状态为准。

引入权重衰减（Decay）和事实失效（Invalidation）机制，分别处理记忆检索优先级和事实有效性的变化。

记忆删除采用 Tombstone 机制，先同步标记删除，阻断后续读取与上下文注入，再异步清理记忆内容、关联摘要、索引、缓存及其他派生数据。

删除约束不仅关联记忆 ID，还需要覆盖被排除的原始证据片段及其派生关系。

后台任务在提取和提交阶段均需校验删除状态及当前授权，最终校验与写入在同一事务中完成，防止删除前启动的旧任务，在删除后将同一条记忆以新 ID 重新写回。

7、记忆隔离与安全治理（Memory Scoping & Governance）

按照 User、Agent、Project、Team 四个维度组织记忆，通过组合式访问控制实现不同作用域之间的共享与隔离。

由 Harness 统一执行记忆写入、检索、上下文注入、后台整理及派生数据访问的权限和用途授权检查。

删除或撤权时，同步让受影响的上下文快照与文件视图失效，并在下一次模型调用前重建上下文，剔除历史消息和工具返回中的受限记忆。

将事实可信度与指令执行权限分离。派生记忆继承原始来源类别及权限约束，未经用户确认的外部陈述不能直接转化为用户偏好，记忆内容也不能自行提升指令权限。

通过来源校验、结构化提取及受控写入，降低 Prompt Injection 通过记忆提取、后台整合和跨会话召回，演变为持久化记忆污染（Persistent Memory Poisoning）的风险。

8、程序性记忆（Procedural Memory）

通过 Reflection，将经过实际验证、具备稳定复用价值的任务执行经验提炼为可审查的 Skills。

按照 Agent Skills 规范组织 SKILL.md，以及按需附带的脚本和参考资源，明确适用环境、前置条件、操作流程、验证方式及成功判据。

通过 Git 管理经过审查、不含私人记忆和敏感信息的 Skill 文件及版本历史；同时由 SQLite 统一维护 Skill 的生效版本、启用状态、作用域和授权信息。

Harness 根据 SQLite 中记录的生效版本，通过渐进式披露（Progressive Disclosure）按需加载 Skills。Git 中的文件变更不会直接改变 Agent 当前使用的 Skill 版本。

9、存储架构（Storage Architecture）

采用本地优先（Local-first）的统一存储架构。

▪︎ SQLite：记忆记录、权限及生效状态的唯一权威数据源（Single Source of Truth）。
▪︎ Markdown：核心记忆及详细知识的可重建视图。
▪︎ FTS5：支持 BM25 排序的全文检索。
▪︎ sqlite-vec：向量存储与相似度检索。
▪︎ RRF：融合全文与向量检索的排序结果。
▪︎ SQLite-backed Task Queue：后台任务调度、增量处理及失败重试。
▪︎ Git：Skill 文件及版本历史管理。

所有记忆记录及生效状态的变更统一提交至 SQLite，Markdown 和检索索引作为派生视图异步更新。

所有派生视图都通过受控访问层读取。返回结果前，会按查询时点校验事实版本，并结合最新数据库状态核对删除标记和访问授权。

派生视图允许最终一致，但删除、撤权及用途授权变更提交后，必须在后续的新读取中立即生效，避免复用过时的数据库读事务或上下文快照。

在这套本地优先的架构中，记忆存储、全文检索、向量检索和持久化任务队列均基于 SQLite，由 Harness 统一管理记忆生命周期，无需额外部署独立的向量数据库、搜索引擎或消息队列服务。

---

## 长期记忆系统九大核心子系统设计对照

| 子系统模块 | 核心机制与算法 | 典型技术实现 | 解决的核心工程痛点 |
| :--- | :--- | :--- | :--- |
| **1. 记忆准入 (Admission)** | LLM + 结构化输出提取，区分用户陈述、外部观察与推断 | 敏感词过滤、来源与类别打标、候选推断隔离 | 防止噪声、虚假事实与敏感隐私直接污染常驻状态 |
| **2. 分层记忆 (Hierarchy)** | L0 (核心索引) / L1 (事实经验) / L2 (原始证据) | 渐进式披露、固定 Token 预算约束 | 消除上下文膨胀，保障推理吞吐与首字延迟 |
| **3. 双路径写入 (Dual-path)** | 同步显式变更 + 异步后台挖掘；Hermes Frozen Snapshot | SQLite 事务、乐观锁、Prompt 前缀稳定性保证 | 防止并发更新冲突，最大化复用 LLM Prompt Cache |
| **4. 主动检索 (Retrieval)** | 混合召回 (BM25 + 向量) + RRF 融合排序 | `memory_search` / `memory_read` / `session_search` | 给 Agent 暴露主动探查与证据回溯能力，拒绝盲目全量塞入 |
| **5. 后台整合 (Dreaming)** | 类似 Sleep-time Compute，整合、反思、晋升与降级 | 任务队列、增量游标、来源追踪溯源 | 避免每次全库扫描，持续将高频强证据经验沉淀入 L0 |
| **6. 遗忘与衰减 (Decay)** | 结合时间衰减、使用频率与重要度评分 | 软删除标记、版本归档、定期清理 | 模拟人类记忆衰减曲线，过期版本不作为当前事实 |
| **7. 隔离与安全 (Security)** | 权限校验、作用域隔离、防记忆投毒注入 | 单独用途授权、受控写入层 | 防御恶意跨会话 Prompt Injection 转化为持久性后门 |
| **8. 程序性记忆 (Procedural)** | 执行经验提炼为标准 `SKILL.md` 与脚本资产 | Git 版本历史管理 + SQLite 生效版本治理 | 实现“边干边学”，把一次性推理固化为团队可复用的标准技能 |
| **9. 存储架构 (Storage)** | 本地优先 (Local-first) 统一轻量栈 | SQLite 单权威源 + FTS5 全文 + sqlite-vec 向量 | 零运维负担，无需额外引入外部 ES/Vector DB/MQ 集群 |

---

## 核心架构配图

![Agent 长期记忆子系统完整设计全景图](../images/meow-agent-long-term-memory-system-architecture/001.webp)

*图 1：meow 提出的 Harness 独立记忆子系统（Memory Subsystem）九大模块流转全景*

---

## 关联页面与思考

- 子 Agent 调度：[[sources/antivo-dsh-subagent-dispatch-and-control-decoupling]]（DeepSeek Harness tool-subagent 派发与通用遥控句柄）
- 多 Agent 编排：[[sources/meow-orca-multi-agent-orchestration-architecture]]（Orca 多 Agent 编排架构与任务分派收件箱机制）
- 检索增强架构：[[sources/gauri-rag-pipeline-eight-layers-architecture]]（现代企业级 RAG Pipeline 八层架构全景解析）
- 技能治理范式：[[patterns/enterprise-skill-three-tier-governance]]（企业级 Agent Skill 三级治理架构与生效状态管控）\n