---
title: "Uber Engineering：Uber 如何每月评测 100 万次 Agent Skill 调用——5000+ 技能生态的分级治理、确定性断言与 LLM-as-a-Judge"
date: "2026-11-20"
source: "Uber Engineering Blog"
author: "Uber Engineering (@UberEng)"
url: "https://x.com/UberEng/status/2125008806249930999"
coverImage: "../images/uber-evals-one-million-agent-skills/001.webp"
---

# Uber Engineering：Uber 如何每月评测 100 万次 Agent Skill 调用——5000+ 技能生态的分级治理、确定性断言与 LLM-as-a-Judge

> Uber 拥有超过 5000 个技能的庞大 Agent 技能市场（Skill Marketplace），由全公司数百名工程师持续共建与维护，每月产生超 100 万次真实调用。本文深入拆解 Uber 平台工程与 AI 团队如何通过分级治理（Always-on / Core / Domain）、确定性断言与 LLM-as-a-Judge 双模评测，以及生产 Trace 回流机制，保障大规模智能体系统的稳定性与高质量演进。

<!-- more -->

![Uber Agent Skill Evals Cover](../images/uber-evals-one-million-agent-skills/001.webp)

## 核心背景：5000+ 技能生态的规模化挑战

随着 AI Agent 深度融入 Uber 的日常研发与业务运营，代码助手、故障排查、工单自动化、部署验证等工作流全面转向「技能驱动（Skill-driven）」。Uber 的技能市场迅速扩张到 5000 多个独立 Skill，每月调用量突破 100 万次。

然而，技能的爆发式增长带来了严峻的工程挑战：
1. **技能提示词漂移与冲突**：不同开发者编写的技能可能存在描述模糊、指令重叠，导致 Agent 选错技能或引发幻觉。
2. **模型家族升级的脆性**：底层模型从 Claude 切换到 GPT 或开源模型时，相同的 `SKILL.md` 表现可能大相径庭。
3. **隐蔽的微小体验割裂（Papercuts）**：很多技能在绝大多数用例下表现良好，但在特定边界参数下失败，传统端到端测试难以高频覆盖。

为了解决这一难题，Uber 研发了一套覆盖全生命周期的自动化评测与治理体系。

---

## 体系一：三级技能治理模型（Skill Tiering）

Uber 并未对所有技能一刀切，而是根据业务关键度与调用范围划分为三个层级：

1. **Always-on Skills（常驻技能）**：
   - 全局默认加载到所有工程师的每个会话中。
   - 包含最基础的环境探测、代码仓库索引、安全扫描与核心开发脚手架。
   - 准入门槛极高，必须经过 100% 确定性断言与大模型全量评测，确保零副作用与极低 Token 占用。

2. **Core Skills（核心市场技能）**：
   - 由平台团队和核心基础设施团队官方维护的高频技能（如部署发布、CI/CD 触发、数据库迁移审批）。
   - 具备完备的测试用例集与 CI 评测流水线，享有高优先级上下文注入。

3. **Domain Skills（领域长尾技能）**：
   - 各垂直业务线（外卖、打车、货运等）工程师自行创建与共享的长尾技能。
   - 采用去中心化共建机制，通过轻量级契约测试即可快速发布，并通过自动化 Trace 监控发现问题。

---

## 体系二：确定性断言与 LLM-as-a-Judge 双模评测

评测百万次调用如果全部依赖大模型裁决，将产生高昂的延迟与 Token 账单。Uber 采用了「快慢路径结合」的双模评测策略：

### 1. 确定性断言（Deterministic Asserts - 快路径）
- **语法与 Schema 校验**：严格验证输入输出是否符合 JSON Schema 或接口定义。
- **参数合法性与幂等性**：对只读查询和写操作进行前置隔离校验。
- **环境不变性检查**：断言工具调用后沙箱环境的状态变化是否符合预期（如生成的文件、执行的测试结果）。
- **优势**：毫秒级响应，零额外模型开销，可直接嵌入 Git 提交或每次 PR 构建中。

### 2. LLM-as-a-Judge（大模型裁判 - 慢路径）
- **语义对齐与意图理解**：评测 Agent 是否真正理解了人类模糊意图，选取的工具链是否最优。
- **黄金标准对照（Golden Datasets）**：由资深工程师标注的高价值交互轨迹作为 Baseline，评测召回率与准确率。
- **冗余调用惩罚**：分析 Agent 是否进行了不必要的重复调用或在无关上下文中滥用技能。

---

## 体系三：Trace 驱动的闭环优化与 Papercuts 消除

评测不仅仅是在测试集上打分，更核心的是指导技能的迭代修复：

- **生产 Trace 全量索引**：捕获真实会话中用户的原始意图、Agent 规划步骤、工具调用参数及最终成败。
- **聚合聚类与异常排查**：按照失败模式自动聚类，快速定位高频报错的「割手点（Papercuts）」。
- **Prompt 与逻辑自动修复推荐**：通过分析典型失败会话，平台能向技能作者提供精确的 `SKILL.md` 改进建议。

---

## 未来演进方向

Uber 技术团队公布了接下来的四个关键演进里程碑：
1. **Skill compiling per model（针对模型编译技能）**：不同模型家族对提示词长度、格式偏好不同，未来将根据目标模型自动编译输出最优形态的 `SKILL.md`。
2. **基于 Eval 的会话 Trace 深度挖掘**：持续归纳总结成功经验，将高分工作流提炼为通用技能模版。
3. **Skill 智能推荐**：根据当前仓库上下文和开发者意图，精准推荐相关技能。
4. **统一任务路由（Task Router）**：打造全局统一入口，自动将复杂任务分派到最适合的 Agent、技能与上下文中。

---

## 相关知识连接

- **设计模式**：[[patterns/enterprise-skill-three-tier-governance]]（企业级 Agent Skill 三级治理架构）
- **多智能体架构**：[[sources/meow-orca-multi-agent-orchestration-architecture]]（Orca 多 Agent 编排与 Worker 分派）
- **子 Agent 调度**：[[sources/antivo-dsh-subagent-dispatch-and-control-decoupling]]（DeepSeek Harness 派发与控制解耦）\n