---
title: "傲慢：Google 开源多 Agent 同时运行方案（100 个 Agent 只需 20 个工作槽位轮流跑）"
date: "2026-12-28"
source: "X/Twitter"
author: "傲慢 (@bei351009016)"
url: "https://x.com/bei351009016/status/2137461204176011527"
coverImage: "../images/bei351009016-google-agent-substrate-fleet/001.jpg"
---

# 傲慢：Google 开源多 Agent 同时运行方案（100 个 Agent 只需 20 个工作槽位轮流跑）

> 工具帖（Google 开源多 Agent 并行方案 agent_substrate_fleet）。设计非常巧妙：100 个 AI Agent 只需要 20 个工作槽位，就能轮流完成任务。当一个 Agent 暂停工作时，系统自动保存它的记忆和工作环境，把计算资源让给其他 Agent；再次唤醒时甚至可以换一台机器继续干活。已开源，支持 Antigravity、Codex 和 Claude Code。属工具帖，无提炼价值，未做 /wiki-ingest 提炼。

<!-- more -->

谷歌开源了一个多 Agent 同时运行的方案。

设计非常巧妙，100 个 AI Agent 只需要 20 个工作槽位，就能轮流完成任务。

当一个 Agent 暂停工作时，系统自动保存它的记忆和工作环境，把计算资源让给其他 Agent。

再次唤醒时，甚至可以换一台机器继续干活。

这套方案已经开源，支持 Antigravity、Codex 和 Claude Code。 https://x.com/Saboo_Shubham_/status/2137447476391199208/photo/1

![](../images/bei351009016-google-agent-substrate-fleet/001.jpg)

https://github.com/Shubhamsaboo/awesome-llm-apps/tree/main/advanced_ai_agents/multi_agent_apps/agent_substrate_fleet

## 相关页面

- [[sources/yn0206-8-ai-squads-practice]]
- [[sources/qishu-lab-orca-bot-project-worker-anatomy]]
