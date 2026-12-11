---
title: "Investigation"
date: "2026-12-05"
source: "pstack.ganhai.cloud"
url: "https://pstack.ganhai.cloud/skills-zh/poteto-mode/playbooks/investigation/"
---

# Investigation

来源

这是中文译文，方便对照阅读。本站不发行中文版插件。

对照英文：[本站英文页](https://pstack.ganhai.cloud/en/skills-zh/poteto-mode/playbooks/investigation)

英文原文出处：cursor/plugins 仓库 [`pstack/skills/poteto-mode/playbooks/investigation.md`](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/poteto-mode/playbooks/investigation.md)（提交 `aa9d1df`）

### Investigation

**答案由你负责。先规划，再分派，然后写出来。**

调查类请求是只读的。产出的是带出处的解释或一条建议，不是代码改动。

  1. 追踪问题涉及的代码。问的是动机，还要交给 **why** skill。
  2. 吞吐检查点只写一行：`throughput checkpoint: n/a, read-only investigation`。
  3. 产出以下结构的结果（Overview / Key Concepts / How It Works / Where Things Live / Gotchas）。如果请求是在几个备选里做决定，就给一条建议，附一张取舍表。
  4. 对回复用一遍 **unslop** skill。

不开 PR，不 babysit，不跑 `architect`，除非这次调查之后要改代码。如果要改，交还给用户，改走 Bug fix 或 Feature。

**回复：** 调查结果。回答「我们确定吗？」这类问题时，写出你真实的判断和理由。前提错了就直接反驳（见 Autonomy）。
