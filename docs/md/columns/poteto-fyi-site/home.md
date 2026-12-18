---
title: "Lauren Tan @poteto Agent 工程与提示词全书"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/"
---

# Lauren Tan @poteto  Agent 工程与提示词全书

系统整理 SpaceXSI（YouTube 元数据原样）Grok @Bot 核心工程师 · pstack 作者 · React Compiler 核心团队成员（前 Meta / Netflix / Cursor） 在 X 发布的全部提示词教程、长文与实操指南，以及她关于「如何真正用好 AI Agent」的全部公开访谈、播客与大会演讲。所有 Prompt、数字与引语均对照本地一手原文核验并标注出处与口径。
## 提示词诊所：选一个痛点，直接抄 Lauren 的原版处方

点击左侧你在日常指挥 Agent 时遇到的真实卡点，右侧立即匹配 Lauren Tan 的原版英文提示词、对应 pstack 技能与一手出处。
Skill: /in-your-own-words
Principle: Fix Root Causes
### 需求太乱、信息太杂，怕 AI 理解歪了白干一小时

Lauren 在 X 上获赞 1.36 万（13,595）的高频第一提示词：在 AI 动任何一行代码之前，强制它把嘈杂对话压缩成结构化问题陈述，用 10 秒钟抓出误解。
```
restate in your own words what you think my goals are and what the problem i'm trying to solve is
```
    一手出处： [X 原帖 (2026-09-29 · 13.6K likes) ↗](https://x.com/poteto/status/2104744961904394699)       提示词放大
Skill: /sharpen
Principle: Redesign from First Principles
### 叫 AI「优化一下」或「重构一下」，它只敷衍改了两三行

Lauren 获赞 3.8 万的爆款心法「Delusional Prompts」：温和的目标只会换来微调；给出略显夸张但附带硬性验证底线的目标，才能逼模型重新审视算法、架构和死代码。
```
• make this 100x faster
• delete half the codebase without breaking anything
• turn every bug we've ever fixed into a property test
• find all implicit invariants, formally prove them or find counterexamples
```
    一手出处： [X 原帖 (2026-11-28 · 38.2K likes) ↗](https://x.com/poteto/status/2126754224843473374)       词汇扩容
Skill: /reframe
Principle: Experience First
### 心里大概知道想要什么体验，但专业词匮乏、怎么描述 AI 都做不到位

呼应她 12 月 2 日 X 帖「learn new words. you can only ask for what you can imagine」：先让 /reframe 为你列出 8–12 个专家术语及跨领域同构概念，再用新词汇重写你的需求，而不是让模型照字面瞎做。
```
/reframe the settings page saves some fields right away and others only on submit, and people lose edits.
```
    一手出处： [pstack Official Guide (02-poteto-mode.md) ↗](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/02-poteto-mode.md)       实证验真
Skill: /create-verification-skill · /benchmark-checklist
Principle: Prove It Works · Explain the Number
### AI 嘴上说「已修复 / build passed」，一跑全是幻觉和假提速

她在 11 月 29 日 X 帖称撒入「empirical(ly)」是作弊码（be empirical / prove empirically）；在官方指南中，遇到只给构建日志不给真实证据时直接点名 Prove It Works 原则。
```
apply prove it works. show me the real output, not the build log.
```
    一手出处： [pstack Official Guide (10-recipes-and-pitfalls.md) ↗](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/10-recipes-and-pitfalls.md)       环境加固
Skill: /correct
Principle: Encode Lessons in Structure
### 同一个低级错误在聊天里骂了三遍，下次新开会话 Agent 照犯不误

聊天纠偏是一次性的，必须把教训沿着「反金字塔」上移到确定性代码层：先架构、再类型、再带修复建议的 Lint 规则、再测试，最后才是文档。
```
/correct agents keep adding new config flags without registering them in the schema
```
    一手出处： [pstack Official Guide (10-recipes-and-pitfalls.md) ↗](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/10-recipes-and-pitfalls.md)       文本清债
Skill: /correct · /no-comments
Principle: Subtract Before You Add · Guard the Context Window
### 仓库里的 AGENTS.md、Cursor rules、Skill 文档越堆越厚，AI 反而越来越笨

Lauren 12 月 3 日高赞实战 Prompt（1.8 万赞）：把仓库里所有面向 Agent 的非结构化文本做一次彻底审计，能删的删、能转 Lint/类型/测试的全部下沉到确定性代码。
```
Audit all unstructured agent-facing text in this repo (AGENTS.md, skills, cursor rules, architecture/spec markdown docs) and replace as much of it as possible with executable code, types, lints, and tests. Then prove empirically what text actually earns its context window.

1. Inventory: list every doc, rule, and skill file, its byte size, and classify each claim into:
   - Restates code or types (delete)
   - Mechanically enforceable (convert into a linter, compiler check, typed API, or test, then delete the prose)
   - Irreducible judgment call (candidate to keep, only if concise)

2. Prune and enforce: move enforceable rules into CI/lints/tests first, delete the dead prose, and shrink root instructions to only what automated checks cannot catch.

3. Run a blinded ablation eval before keeping any remaining instructions/skills:
   - Pick 1 to 2 representative real tasks from this repo with an objective rubric and stress tests.
   - Pre-register a prune rule before running (for example: drop the larger text set unless its median beats the smaller set by at least 2 points).
   - Run 3 fresh isolated replicates per condition on clean commits that differ ONLY in the text under test:
     - A: full current instructions/skills
     - B: domain-only instructions
     - C: minimal root instructions only (0 skills/extra docs)
   - Audit transcripts for leaks (verify which files were actually opened vs just sitting in the system prompt).
   - Grade blinded diffs + built artifacts only (strip branch names, SHAs, and notes) using a separate judge model + automated probe tests.

4. Report the scorecard, which docs/skills were never opened, where extra text hurt or helped, and delete everything that fails the pre-registered prune rule. Turn any recurring failure modes into tests or lints, not new prose.
```
    一手出处： [X 原帖 (2026-12-03 · 18.2K likes) ↗](https://x.com/poteto/status/2128595523787431957)       通宵自治
Skill: /figure-it-out · /show-me-your-work · /ketchup
Principle: Never Block on the Human · Sequence Work into Verifiable Units
### 想在睡觉前或开会前放手让 Agent 持续干完大任务，又怕它半路卡住或乱改

给它一份完整的「通宵契约」：声明你要离开、明确可通过/失败判定的验收标准、要求持续记录可审计的决策日志，并预先回答它会停下来问你的权限问题。
```
im going to bed, keep going autonomously until every fixture passes. do not stop. keep a decision log i can audit in the morning.
```
    一手出处： [pstack Official Guide (10-recipes-and-pitfalls.md) ↗](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/10-recipes-and-pitfalls.md)       陌生代码库
Skill: /how · /why · /teach · /recall
Principle: Fix Root Causes · Guard the Context Window
### 刚接手陌生模块或线上一团乱麻的 Bug，不想让 AI 上来就瞎改一通

先只读、后动手；先机制（/how）、再历史（/why）、最后要求说服你「修的是根因而不是表象」（/teach），把排查和改代码拆成两步。
```
use /how first to understand how this initialization works. then use /why to figure out why it broke recently.
```
    一手出处： [pstack Official Guide (10-recipes-and-pitfalls.md) ↗](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/10-recipes-and-pitfalls.md)            Core Architecture · 核心心智模型 01
## 信任 Agent 的「反金字塔」：把纠偏尽量往上推，文本只是最后手段

这是 Lauren Tan 在 10 月 X 帖与 11 月 AI Engineer CODE 演讲《All Code Is Slop (Except Mine)》中反复强调的第一原则：代码库是 Agent 最大的输入，工程精力应当大量投入到顶层的确定性结构里，越往下越难扩展。点击任意层级查看详情。（注：Lauren 10 月原帖为 4 层，11 月 AIE 演讲将「静态分析」与「运行时/形式化验证」分开论述，本站据此拆为 5 层展示。）
    Inverted visual bars     ↑ 越往上：确定性越高 · Token 越省 · 越应投入精力  |  ↓ 越往下：越依赖模型自觉或人工，最难扩展    Detail Panel
LAYER 01  投入最多精力（最顶层·确定性最高）
### 代码库本身与架构设计
  Codebase & Architecture · 让错误从结构上「不可能被写出来」

> "make the easy thing the right thing"
  来源： [Matt Pocock Q&A (2026-10-03) · 06:09 ↗](https://www.youtube.com/watch?v=MN9dGgmLyso&t=369s)
LAYER 02  高确定性·极高 Token 性价比
### 静态分析、类型系统、Lint 与自动化测试
  Static Analysis, Types, Lints & Tests · 在任何人读代码前自动拦截
Lint 规则、强类型系统（让非法状态无法表示）、编译器与单元测试/属性测试是最省 Token 的反馈信号。每次发现 Agent 犯错，先问「能不能写成一条错误信息直接告诉它怎么修的 Lint 规则」。

> "whenever you're correcting your agent, think about how you can make that a deterministic check instead of adding another line to your rules or your agents.md"
  来源： [AI Engineer CODE Keynote (2026-11-14) · 03:08 ↗](https://www.youtube.com/watch?v=O_zcc6Xl12g&t=188s)
LAYER 03  信任闭环的核心支点
### 运行时验证与形式化验证
  Runtime & Formal Verification · 运行真实产物 + 数学证明不变量
给 Agent 装上「手和眼」：用确定性 CLI（如包装 Playwright / CDP）跑真实应用、录屏、抓 trace 和 snapshot；在最难测且代价最高的状态机/并发逻辑上叠加 TLA+ / Lean 4 形式化验证。同时检验 Agent 是否真的理解了你的意图。

> "the single most important skill that should be in your toolkit is verification"
  来源： [Matt Pocock Q&A (2026-10-03) · 16:14 ↗](https://www.youtube.com/watch?v=MN9dGgmLyso&t=974s)
LAYER 04  克制使用·定期修剪与评测
### 非结构化文本（Rules / Skills / AGENTS.md）
  Prose (Rules, Skills, AGENTS.md) · 依赖模型自觉遵守，只留给需要判断力的事
Lauren 在 12 月进一步提出「仓库里大多数非结构化文本都是负债」——它们无法被强制执行、会悄悄过时并消耗上下文窗口。只把真正需要工程判断力的内容留在极简 Skill/原则里，其余尽量上移到第 1–3 层，并用 eval 检验删除后是否影响表现。

> "increasingly feel like most if not all of the unstructured text you have in your codebase is a liability"
  来源： [X Post (2026-12-03) · 8.6K likes ↗](https://x.com/poteto/status/2128593148456898836)
LAYER 05  最难扩展·作为最后一层防线
### 人工 Review（抽样而非逐件卡点）
  Human Review (Sampling) · 像主厨巡台抽检菜品，而不是每盘菜亲自端出厨房
当 PR 速度从每天 3 个变成每天 300 个，逐行审查所有 PR 根本无法扩展。Lauren 的做法是：前端把第 1–3 层做到足够可靠，然后通过「抽样检查提交历史 + 审核产物（录屏/截图/决策日志）」发现系统漏洞，再去修环境而不是修单个 PR。

> "for scale, you cannot be tasting every single dish that comes out of your kitchen, especially if you have multiple restaurants"
  来源： [Matt Pocock Q&A (2026-10-03) · 49:34 ↗](https://www.youtube.com/watch?v=MN9dGgmLyso&t=2974s)          The Trust Ladder · 核心心智模型 02
## 信任阶梯：从管 1 个 Agent 到单月交付数千个 PR 的五级演进

Lauren 在 Matt Pocock 直播问答（2026-10-03）与多场演讲中强调：不要一上来就下载一堆插件与技能，也不要先写 `AGENTS.md`（原文：start with nothing）。信任必须逐级赢取，跳过验证直接并行只会更快地制造垃圾。
       L1  1 个 Agent
### 停止当「人肉代理」：先建验证闭环

不要一上来就下载一堆插件与技能、也不要先写 AGENTS.md（原文：start with nothing）。先把单一 Agent 的验证工具做好（给它手和眼），让它能自己跑代码、看现象、反复迭代直到拿出真证据。
   /create-verification-skill · Prove It Works      L2  1–3 个 Agent
### 先把意图对齐，再让它动手

模型写代码越来越快，真正瓶颈变成「意图传递」。先语音倾倒或丢上下文，再让它用自己的话复述目标与问题；词穷时用 /reframe 学专家词汇，太泛时用 /sharpen 深化提示词。
   /in-your-own-words · /reframe · /sharpen      L3  持续迭代
### 把每一次纠偏上移到环境

聊天窗里的批评下次会话就忘。每拔掉一根杂草（重复错误），就用 /correct 把它固化为架构约束、类型、Lint 规则或测试，让全仓库的下一个 Agent 再也犯不了这个错。
   /correct · /no-comments · Samwise 园丁 Bot      L4  数十至上百 Agent
### 独立沙箱并行 + 通宵自主循环

信任单兵闭环后，用云端 Agent（独立 VM，避免本地 worktree 打架）通过 /swarm 和 /arena 并行探索，并在睡前签好「通宵契约」（明确可测验收条件 + 决策日志 + 卡死退出条件）。
   Cloud Agents · /swarm · /arena · /figure-it-out      L5  上千 PR / 月
### 外循环自治：Bot 接管 Slack / X / 会议 / Issue

通过 Grok Bot 或 Cursor Automations 建立外循环：Bot 常驻 Slack、监听 X 反馈、参加团队会议、自动派发云端编码 Agent 复现修复并附录屏证据，在严苛验证通过后甚至自主合并，人类转向抽检与方向决策。
   Grok Bot Routines · Cursor Projects · 抽检 Review     Verified Scale Callout     公开演讲与访谈披露数据   基于 Lauren Tan 及同事 2026 年 9–12 月公开演讲与访谈原话（含第三方口径标注）    2,500 → 3,000  个人单月向生产环境交付（shipped）PR 数：9 月 X 演讲自述 2,500，11 月 AIE 演讲自述 3,000；YC 访谈中同事 Roman Ugarte 称「putting up 4,000 PRs a month」（主持人提问口径为「over 4,000」）    11,000 ~0.5% revert  Grok Bot 团队单月向生产环境交付（shipped）约 11,000 个 PR（其中新功能占比不到 20%，其余为修 bug/打磨/可靠性/性能），回滚率约 0.5%     大部分 Tokens 转引 70%   AIE 演讲中 Lauren 转引从业者 Cindy 的说法（「70% 日常 Token 用于验证」），并表示与自己体验一致：「most of my token usage goes to verification」（Latent Space 未披露具体比例）     High Output Management Book Teardown Callout  [必读管理经典深度拆解   安迪·格鲁夫 · @poteto 力荐（7.6K 赞 + 长文开篇引用）
### 管理 Agent 最值得读的一本书：《格鲁夫给经理人的第一课》核心拆解

Lauren Tan 在 2026 年 6 月的长文《Loops You Can Trust》中直接用格鲁夫开篇的「三分钟鸡蛋早餐工厂」构建了整套 Agent 闭环管理理论，并在 11 月 30 日再次单发 X 帖强烈推荐（7.6K 赞）。当你从「亲手写代码」转向「指挥一支会失忆但极聪明的多 Agent 团队」，本书把生产瓶颈、低价值阶段质检、管理杠杆、抽检监控、任务相关成熟度（TRM）与系统化培训讲得极其透彻。
   查看 8 大支柱 + TRM 矩阵 →](high-output-management.md)     Top X Prompts     X 提示词与教学帖 TOP 精选 [全部 39 条 →](prompts.md)   [2026-11-28 ♥ 38.2K  让提示词“稍微妄想一点”](prompts.md)[2026-12-03 ♥ 18.2K  审计所有非结构化 agent 文本（四步提示词）](prompts.md)[2026-12-02 ♥ 13.9K  词汇即能力：你只能要求你能想象的东西](prompts.md)[2026-09-29 ♥ 13.6K  让 agent 复述你的目标](prompts.md)   [进入完整 X 提示词与教学帖（39 条）](prompts.md)   X Articles     X 原创长文精读 [全部 8 篇 →](articles.md)   [2026-11-18 · Automate Anything with Grok Bot 用 Grok Bot 自动化任何事
自动化的本质是一种人人都能学会的思维方式：先想清「目标」（终局要做成什么），再设计「流程」（怎么一步步达成），然后交给机器或代码去跑。Grok Bot 把这件事对不会写代码的人开放了——bot 有自己的电脑，能做你在这台电脑上能做的几乎所有事。](articles.md)[2026-09-25 · Coding is dead, long live Coding 编程已死，编程万岁
手写代码作为一种「手艺」正在消失，为此哀悼的人不该被羞辱——我们欠前人的一切。但编程并没有真的死去：它活在模型的权重、我们使用的框架与语言里；而用自然语言表达意图的新一代建造者，会以手工时代达不到的速度与质量造出东西。](articles.md)[2026-09-09 · The Complete Guide to pstack Pt. 2 pstack 完全指南（第二部）：研究、计划与架构
验证解决之后，下一个问题是「到底该建什么」。pstack 的答案是：先用 /teach、/recall、/how、/why 建立可压缩、可传承的心智模型，再用 prototyping 与 /architect 以「代码」而不是抽象文档来做计划——作者以此每月向生产环境交付数千个 PR，同时保持极高的代码质量。](articles.md)   [精读全部 8 篇 X 长文](articles.md)   Interviews & Talks     最新 Agent 访谈与演讲 [全部 9+1 场 →](interviews.md)   [2026-12-04 · Latent Space 1:02:38  为什么 AI Agent 正在变成 Bot：Grok Bot 1.0 深潜
11,000 个 PR 不等于 11,000 个功能——不到 20% 用于新功能；Lauren 说 pstack 会越缩越小、甚至消失，因为真正的瓶颈已经从写代码变成 intent；她最爱的技能是一句话的 in-your-own-words，让 agent 先用自己的话把需求复述回来。](interviews.md)[2026-11-20 · Matt Palmer 1:26:32  Grok Bot 问答：Lauren Tan 与 Matt Palmer 直播
Grok Bot 1.0 发布周的开放问答：会议参与、电话与 iMessage、Slack 与团队 bot、模板、Tailscale 接入本地 MCP、用量诊断，以及最有价值的一条工程建议——把长期稳定的行为写成技能并存进 Git（Origin/GitHub），把它从 context window 移到「自己的真相」里以避免长期上下文漂移。](interviews.md)[2026-11-14 · AI Engineer 17:31  所有代码都是屎山（除了我写的）——Lauren Tan @ SpaceX SI
Lauren Tan 用 Grok Bot 团队一个月 11,000 个 PR、revert 率稳定在约 0.5% 的实战数据，论证应把时间投在「倒金字塔」的顶层（最宽处）——代码库、架构、lint、类型、测试这些确定性约束——再叠加运行时与形式化验证，最后才写少量规则/技能文本。](interviews.md)   [浏览全部访谈与演讲档案馆](interviews.md)
