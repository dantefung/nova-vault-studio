---
title: "复刻土豆姐 3 个项目级基础 Skill 的四阶段提示词（design-principles / project-goals / empirical-research）"
author: "更夫・AI出海 (@CopperForgeAI)"
date: "2026-12-29"
source: "X (Twitter)"
url: "https://x.com/CopperForgeAI/status/2137749222007190010"
tags: ["ai", "agent", "skill", "prompt", "poteto", "工程实践"]
---

# 复刻土豆姐 3 个项目级基础 Skill 的四阶段提示词（design-principles / project-goals / empirical-research）

> **作者**：更夫・AI出海 (@CopperForgeAI)  
> **原文链接**：https://x.com/CopperForgeAI/status/2137749222007190010  
> **发布日期**：2026-12-29  
> **摘要**：土豆姐新出的三个skill，没有开源，我自己做了一个： 提示词如下： 请帮我为当前项目建立 3 个项目级基础 Skill：`/design-principles`、`/project-goals`、`/empirical-research`。不要套模板写空话，严格按以下 4 个阶段推进： ### 阶段 1：先读证据，再补问（不要上来就瞎猜） 1. 先扫描当前项目里你能访问的一手材料：git 提交记录 / PR review / 历...

---

> **引用推文**（lauren (@poteto) · https://x.com/poteto/status/2137630422595231887）：
>
> i've been enjoying using these 3 skills in my new project
>
> - /design-principles: durable principles that you use to make decisions
> - /project-goals: how do you measure success of the overall project and its subsystems?
> - /empirical-research: research new asks and ideas against your principles and skills, empirically checked
>
> i think in 2027 you will probably only need these 3 elemental ones so your agents can work more autonomously. you will need to stay in the loop in the beginning as you flesh these principles and goals out, but when you have enough, and you eval them, you will find that models become very capable at making decisions on your behalf

土豆姐新出的三个skill，没有开源，我自己做了一个：
提示词如下：

请帮我为当前项目建立 3 个项目级基础 Skill：`/design-principles`、`/project-goals`、`/empirical-research`。不要套模板写空话，严格按以下 4 个阶段推进：

    ### 阶段 1：先读证据，再补问（不要上来就瞎猜）
    1. 先扫描当前项目里你能访问的一手材料：git 提交记录 / PR review / 历史对话 / 现有文档（如 AGENTS.md、README、规则或复盘记录）。
    2. 从中提炼我已经反复表现出的：偏好、红线、否决过的方案、反复纠正你的问题、当前已有的指标或检查脚本。
    3. 针对证据里**尚未明确的关键取舍**，向我发起简短访谈：
       - 每次只问 1～2 个问题，尽量用「具体两难场景 + 选项」让我拍板，不重复问材料里已有的信息。
       - 最多问 6～8 轮；发现我前后要求自相矛盾时，直接指出来并让我裁决，禁止迎合。

    ### 阶段 2：生成 3 份项目级 SKILL.md（写入本项目的 skills 目录）
    每份 Skill 必须包含清晰的 `name`、`description`、触发条件和执行规则：

    1. **`/design-principles`（怎么拍板）**
       - 只写长期有效、能直接用来裁决二选一的原则，禁止「代码要优雅、质量要高」这类正确废话。
       - 每条原则必须按固定格式写清：`原则陈述（A 优先于 B）` + `适用边界/反例` + `出处（引真实 commit / 历史决策 / 访谈结论，禁止编造）`。
       - **检查左移**：标注哪些条目其实不该靠 Agent 自觉，而应沉淀为确定性检查（lint / 类型约束 / 测试 / 校验脚本），单独列出改造建议。
       - **授权边界**：明确写出哪些决策你可以直接拍板，哪些必须停下来问我；每次我新拍的板，执行完把通用结论回写进本文件。

    2. **`/project-goals`（什么算做好）**
       - 定义 1 个项目整体北极星目标 + 每个核心子系统的成功标准与底线。
       - 拒绝「更快、更稳、更好」等模糊词；每个目标必须绑定一个**可验证指标**、**当前基线（Today）**和**可重复执行的检查方式**（代码项目写可直接运行的命令/脚本，非代码项目写可核验的量化或清单口径）。
       - 规定硬门禁：改动完成后必须重跑基线检查，拿不出前后对比证据不报完成。

    3. **`/empirical-research`（先实证再动手）**
       - 规定收到新需求、新想法或准备动大结构时，**动手前**必须过三道门：
         - Gate 1：对照 `/design-principles`，有没有原则冲突？
         - Gate 2：对照 `/project-goals`，能不能拉动整体或子系统目标？
         - Gate 3：跑最小隔离实验 / 查一手数据，用真实运行或实测结果验证前提。
       - 固定输出结论：`VERIFIED（附证据产物）` / `NOT VERIFIED（附否决原因与证据）` / `NEED DECISION（指出原则未覆盖的新分叉）`。
       - 无论通过还是否决，把本次实证暴露出的新边界反哺回前两个 Skill。

    ### 阶段 3：锁定前的盲测 Eval（不通过不放权）
    - 写完初稿先不要锁定。从我的历史记录或让我提供 **5 个过去的真实决策 / 纠错案例**。
    - 在**忽略我当时真实决定**的前提下，仅凭你刚写好的 `/design-principles` 和 `/project-goals` 逐条独立作答，然后与我的实际选择对比。
    - 列出所有判错或犹豫的案例，定位是原则太虚、缺边界还是目标没写清，当场修订对应 Skill，直到复现我的判断。

    ### 执行要求
    - 先开始阶段 1：汇报你从当前项目读到了哪些一手证据、提炼出哪些初步候选原则与子系统目标，然后提出你的第 1 个访谈问题。
