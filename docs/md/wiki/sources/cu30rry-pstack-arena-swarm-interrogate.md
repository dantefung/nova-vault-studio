---
title: "cu30rry：pstack 并行三剑客 /arena /swarm /interrogate 用法"
date: "2026-12-02"
source: "X/Twitter"
author: "@cu30rry_"
url: "https://x.com/cu30rry_/status/2128084260821323928"
---

# cu30rry：pstack 并行三剑客 /arena /swarm /interrogate 用法

> 日文推文，介绍 pstack 三个并行 Agent Skill，**/poteto-mode 也会调用**：① **/arena**——对答案不唯一的设计，让多个方案就同一课题竞争，以一个为底座移植各家优点；用 Opus/Gemini Neon 跑可产出「抛弃前提」「实证」「实证且 200 分」三类方案再合成最佳。② **/swarm**——把互不干扰的工作拆开并行；有 race 模式可做真正的 best-of-n，也可用单点视角的小 Agent 群做 Fuzzing、猴子测试、探索测试。③ **/interrogate**——提交前让别的模型来「搞坏」代码，只保留能用真实命令输出证明的问题。选择建议：比方案用 /arena，拼数量或定真正 best-of-n 用 /swarm，交付前找漏洞用 /interrogate。

<!-- more -->

pstack には /arena・/swarm・/interrogate という並列でエージェントを動かす Skill があるが、どれもかなり使うことになるので覚えておくといいよ！

特に、/arena・/swarm は自分で意図して明示できると、神 Skill 化する！

※ /poteto-mode でも呼ばれます

・/arena：答えが1つでない設計を、同じ課題で競わせて、1つを土台に良い所を移植する

・/swarm：互いに干渉しないよう分割し、並列で作業を回す

・/interrogate：コミット前に、別のモデルにコードなどを壊しにいかせて、実際のコマンド出力で示せた問題だけ残す

- /arena はOpus・Gemini Neon でやれば、現環境ではbestに近い設計が作れるし、前提を捨てさせる案・実証的な案・実証的かつ200 点の案を作らせ、それを1つのベストにできる

- /swarm は単に並列作業をこなすだけじゃなく、race モードというものがあったりするので、これで本当の best-of-n を決めることもできるし、1つずつの観点を持った小さなエージェント群で Fuzzing やモンキーテスト・探索テストができるなど汎用性がかなり高い

ざっくり、まとめると以下のように使い分けるといいよ！

・案を比べたい → /arena

・量をさばきたい・真のbest of nを決めたい → /swarm

・出す前に穴を探したい → /interrogate

## 相关页面

- [[sources/cu30rry-pstack-10-essential-commands]]
- [[sources/qihui-pstack-feature-bugfix-playbook]]
- [[sources/cu30rry-pstack-principles-playbook]]
