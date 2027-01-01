---
title: "2027 最重要的第一件事：把项目里的 AGENTS.md、CLAUDE.md、Skills 和 MCP 彻底清理一遍"
date: "2027-01-01"
source: "X/Twitter"
author: "南鸢 nuyoah (@nanyuan0412)"
url: "https://x.com/nanyuan0412/status/2138827466202550567"
coverImage: "../images/nanyuan-2027-clean-up-agent-config-declutter/001.jpg"
---

# 2027 最重要的第一件事：把项目里的 AGENTS.md、CLAUDE.md、Skills 和 MCP 彻底清理一遍

> 南鸢 nuyoah 的观点：2027 年第一件事是把项目里的 AGENTS.md、CLAUDE.md 以及 .claude/skills/、.cursor/rules/ 和 MCP 彻底清理一遍，能删的通通删掉——现在的 AI 已不需要 2026 年那些「拐杖」，过去一年塞进去的 Skill、防呆规则和凑数 MCP 不仅每次开局白吞几万上下文 Token，还会把新模型的原生推理上限锁死。附完整指令（结合 git log 逐一排查过去一年添加的所有 Skills、MCP 与规则文件修改，移除为弥补旧模型缺陷写的防呆补丁、通用方法论 Skill、原生工具/CLI 已能替代的冗余 MCP，保留并精简项目独有业务逻辑、架构红线与必须连接外部系统的核心工具；在新分支更新并创建 Draft PR 列出每项删留建议与理由）。使用条件：已切到最新一代主力模型、且之前一直到处找 Skill 缝缝补补。补充：GEMINI.md 也漏了。

<!-- more -->

2027 最重要的第一件事

把你项目里的 AGENTS.md、CLAUDE.md，以及 .claude/skills/、.cursor/rules/ 和 MCP 彻底清理一遍，能删的通通删掉。

现在的 AI 早就进化到不需要 2026 年那些“拐杖”了。过去一年大家塞进去的很多 Skill、防呆规则和凑数 MCP，不仅每次开局白吞几万上下文 Token，还会把新模型的原生推理上限锁死。做完断舍离，响应速度、指令遵循度和代码质量反而直接起飞。

【完整指令】

「检查我项目里的 Agent 配置体系，结合 git log 逐一排查我过去一年添加的所有 Skills（.claude/skills/ 等）、MCP 以及 AGENTS.md / CLAUDE.md 修改，以当前最新模型的原生能力评估是否仍需保留：

移除：为弥补旧模型缺陷写的防呆补丁、通用方法论 Skill，以及原生工具/CLI 已能替代的冗余 MCP；

保留并精简：项目独有的私有业务逻辑、架构红线和必须连接外部系统的核心工具。 请在新分支更新所有对应的 Skills、MCP 与规则文件，并创建一个 Draft PR，在 PR 描述中列出每项删留建议与理由供我 Review。」

【使用条件】

你已经切到并且日常使用的都是最新一代的主力模型，且之前一直在缝缝补补到处找 skill 累计的朋友

![](../images/nanyuan-2027-clean-up-agent-config-declutter/001.jpg)

补充一下，还有 GEMINI.md ，遗漏了

## 相关页面

- [[sources/govin-skills-mcp-cleanup-token-sweep]]
- [[sources/fly3nn-100x-prompt-agents-md]]
- [[sources/huangyun-05-after-agents-md-engineering]]
