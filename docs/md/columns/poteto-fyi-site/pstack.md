---
title: "pstack：把 Lauren Tan 的工程纪律封装成可调用技能"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/pstack/"
---

# pstack：把 Lauren Tan 的工程纪律封装成可调用技能

想快，先深。pstack 让你写得更少但质量更高，并给你可以放心并行的严谨 agent 流程。 官方 pstack 插件目录下共包含 60 个技能目录（其中 59 个声明了 `disable-model-invocation: true`，仅在你显式触发或经由 `/poteto-mode` 路由时运行，唯一例外是初始化用的 `setup-pstack`）、24 条工程原则以及 22 套任务 Playbook。

## pstack 安装与完整使用方法（Cursor & Claude Code）

全部命令与规则逐字核自官方 `pstack/README.md`、`docs/guide/01-setup.md`、`02-poteto-mode.md` 与 `docs/harness/claude-code.md`：一条安装命令 + 一次配置对话即可上手。
### Cursor（原生支持）
```
/add-plugin pstack
```
     初始化配置命令   `/setup-pstack`      模型规则写入路径  `~/.cursor/rules/pstack-models.mdc`
* 在 Cursor 对话框直接运行 /add-plugin pstack 即可安装；想配齐 /deslop、control-cli、control-ui 可一并安装 cursor-team-kit。
* 运行 /setup-pstack 自动探测可用模型并写入 ~/.cursor/rules/pstack-models.mdc（alwaysApply: true），随后新开一个会话即可生效。
* 跨轮常驻技巧：在 / 菜单选中 /poteto-mode 后按 Option+Enter（Mac）或 Alt+Enter（Windows）开启 Custom Mode（普通 Enter 仅对单条消息生效）。

### Claude Code（官方内置适配）
```
/plugin marketplace add cursor/plugins
/plugin install pstack@cursor-plugins
```
     初始化配置命令   `/pstack:setup-pstack`      模型规则写入路径  `~/.claude/rules/pstack-models.md`      手动更新：  `claude plugin update pstack@cursor-plugins`
* Claude Code 会给插件命令加前缀，因此 /poteto-mode 写作 /pstack:poteto-mode，初始化运行 /pstack:setup-pstack（配置写入 ~/.claude/rules/pstack-models.md）。
* 第三方市场默认关闭自动更新：可运行 /plugin → marketplaces 标签 → 选 cursor-plugins → enable auto-update，或手动执行 claude plugin update pstack@cursor-plugins。
* 边界说明：无 Cursor Automations / Bugbot / Cloud Agents；environment: "cloud" 自动映射为本地 isolation: "worktree"，非 Claude 模型 slug 自动省略 model 跑当前会话模型，缺失能力按单行提示跳过（详见 docs/harness/claude-code.md）。
### 3 步快速上手

#### 选推理预算与角色模型

三档预算：large（xhigh，等同默认）、medium（每角色降 1 档省 Token）、small（降 2 档）；最高不超过 xhigh。默认代码/写作/判断用 claude-opus-5-5-xhigh-fast，评审面板默认 3 模型（claude-fable-5-2-high、claude-opus-5-5-high-fast、gemini-4-neon-xhigh）。Auto 用户可把角色设为 inherit-parent 或 auto 跟随主对话模型。配完后务必新开会话生效。

#### 生成项目验证技能（最值得选 Yes）

/setup-pstack 末尾会检查项目是否已有 verify-* 技能或测试脚手架，没有则询问是否生成。官方指南强调这是整套工具里回报最高的一步：生成 .cursor/skills/verify-`<app>`/ 后，Agent 能像真实用户一样驱动应用自证通过。若项目涉及并发、重试、状态机或解析器，还可顺手运行 /create-formal-verification-skill。

#### 只用 /poteto-mode 路由日常任务

      5-Element Prompt Formula + What to Leave Out     写好 /poteto-mode 提示词的 5 个要素
每个要素一句话就能写完：说清目标与验收证据即可，不需要写冗长规格文档。

* ✓ 目标（Goal）：说清哪里坏了，或想要什么新行为。
* ✓ 完成判定（Done check）：必须能明确判 Pass / Fail（不要写「改得更好」或「干一小时」）。
* ✓ 验收证据（Proof）：要求看真实命令输出、录屏、落库值或前后对比数据。
* ✓ 已知线索（What you know）：直接给症状、Job ID、报错日志、复现步骤或链接，省去 Agent 瞎找。
* ✓ 硬约束（Constraints）：如 repro first、don't change any code yet、zero behavior change。
    刻意留白的 2 件事
* ✕ 别教怎么做（The how）：不要在 Prompt 里自己列出「先跑 /architect 再跑 /arena 再跑 /interrogate」——Playbook 已有经过验证的编排顺序。
* ✕ 先别抛个人猜测（Your theory）：一上来给出根因猜想会把 Agent 搜索范围锁死；复杂/嘈杂问题先让它用自己的话复述问题（/in-your-own-words）。
   控制 Token 成本（4 条官方建议）
* 重跑 /setup-pstack 切到 medium 或 small 预算；主对话用强模型 + 代码子代理用更快更省模型是官方推荐的分拆方式。
* 把非关键角色设为 auto 或 inherit-parent，直接复用当前主对话模型。
* 缩短 arena runners 或 interrogate reviewers 列表——列表里每多 1 个模型就会多启动 1 个 subagent。
* 把 /poteto-mode 留给需要严谨性的任务；一眼看清的小改动无需套重流程。
###
      首个小功能（Feature）  docs/guide/01-setup.md
```
/poteto-mode add a --json flag to this command. text output stays byte-identical. verify both.
```
     修 Bug（五要素全齐）  docs/guide/02-poteto-mode.md
```
/poteto-mode the csv export drops its last row since yesterday's deploy. failing job id is 4812. repro first, then fix. done means the 60k-row fixture exports every row. show me the row counts before and after.
```
     长对话切只读排查  docs/guide/02-poteto-mode.md
```
/poteto-mode new task. figure out why the cache entry survives logout. don't change any code yet.
```
     本地 Worktree 隔离并行  docs/guide/02-poteto-mode.md
```
/poteto-mode new task. branch off `<base>` in a fresh worktree, then port the parser change there.
```
     离开电脑 / 托管推进  docs/guide/02-poteto-mode.md
```
/poteto-mode im stepping away. keep going until the migration check reports zero old callers. log your decisions.
```
     定制专属模式 / 固化防错  docs/guide/09-make-it-yours.md
```
/automate-me
```
     拿不准该用哪个技能  docs/guide/README.md
```
/poteto-help which skill should i use to review this branch?
```
     同类错犯两次时固化到仓库  docs/guide/09-make-it-yours.md
```
/correct agents keep calling the database client directly instead of going through the repository layer
```
## 14 个核心提示词与工作流技能

日常使用只需记住入口 `/poteto-mode` 和导航 `/poteto-help`；其余技能按场景自动编排或单独调用。
      `/poteto-mode` skills/poteto-mode/SKILL.md
任何非平凡任务的默认入口：把 poteto 的工程风格（简洁但详尽、慎用子 agent、去 AI 味的文字、简单的代码、验证过的工作）变成一套可执行的流程。

```
/poteto-mode this pr has a subtle bug where the scroll drifts every 750ms even when idle. repro first, then fix and verify.
```
     `/poteto-help` skills/poteto-help/SKILL.md
pstack 的导航：判断用户是问「怎么用」还是直接要干活，并把问题映射到具体 skill、playbook 或 guide 页面。

先从消息与上下文推断需求（安装、开始任务、选技能、修跑歪的 run、个性化），必要时只问一个多选题；检查会改变答案的三种状态（有没有 pstack-models.mdc、项目里有没有 verify-* 技能、有没有形式化验证技能）；回答先给结论，最多给一个示例 prompt，再给出来源文件的公开链接。只在你主动输入时运行，不会替你把活干了。
```
/poteto-help which skill should i use to review this branch?
```
     `/in-your-own-words` skills/in-your-own-words/SKILL.md
开工前先让 agent 用自己的话复述它理解的目标与你要解决的问题，用来检验 intent 是否对齐。

正文只有一句话：用自己的话重述你认为用户的目标是什么、想解决什么问题。带 disable-model-invocation，不会自动注入上下文，只在你显式调用时展开。Lauren 在访谈里说这是她现在最喜欢的技能，因为 agent 默认就能写出不错的代码，瓶颈已经变成它到底有没有听懂。
```
/in-your-own-words
```
     `/sharpen` skills/sharpen/SKILL.md
把任务改「深」而不是改「大」，然后重写你的 prompt 再发出去。它交付的是 prompt，不执行任务。

重写前先回答四件事：这个领域的顶尖专家会做而你没要求的事；他们会从什么原始材料出发（而不是别人已经咀嚼过的二手结论）；他们会用哪些具体方法与工具；除了你和 agent 之外还有什么能证明结果是对的。然后把 prompt 改写成要求这些内容，并要求 agent 用实验能判定的选择先做原型、按观察结果给建议，把实验判定不了的产品与偏好选择留给你。
```
/sharpen
```
     `/reframe` skills/reframe/SKILL.md
教你用专家的词说出你在造什么，并从邻域借来同构问题的术语，然后用新词重写你的描述。

从你自己的文件、代码和描述出发而不是从摘要出发。若描述可能指向多个问题，先列出两三个候选，各给一个命名术语和区分它的信号，再选最可能的那个并说明理由。接着给 8 到 12 个术语，按「会改变你造什么」的程度排序，每个给一句话含义、它对应你描述里的哪部分、一个真实项目或论文的链接、以及它能让你向 agent 要求什么。再找 2 到 3 个用别的名字解决过同类问题的邻域，说明哪些能迁移、类比在哪里断裂、哪些术语会回流。最后点名你没提但该关心的事，并用新词重写描述。每个链接都要打开确认用法，无法确认的引用删掉。
```
/reframe
```
     `/correct` skills/correct/SKILL.md
找出 agent 在这个仓库里反复犯的错，并让每一类错误变得不可能再犯。

假设每个贡献者都是只看得到自己打开过的文件、会抄最近似例子、走最短能编译路径的 agent。先读近期 commit、revert、review 评论、agent 指令文件和解释 workaround 的注释，把错误归类（同类发生两次才算一类）。然后在能生效的最高层级修：一，用架构消灭（状态只有一个归属、每个任务只有一种支持的做法、隐藏内部结构让错误 import 失败、删掉会被抄的旧路）；二，用类型让坏状态写不出来，仍能编译就加 lint 或 CI 检查，且报错要指名该用的文件、类型或函数；三，用测试锁住行为；四，最后才写文档或 agent 规则（只有判断类的事值得写）。最后在 agent 指令文件里维护一张规则与强制手段的对照表；纠正过一次的规则若本来就存在却无人强制，就是重复，应在同一次改动里升到最高层级。回复要逐类给出证据、选了哪一层、以及为什么更高层不可行。
```
/correct agents keep calling the database client directly instead of going through the repository layer
```
     `/bro` skills/bro/SKILL.md
用大白话讲清楚：不用术语，像一个人对另一个人说话那样重述上一条回复。

只重述上一条消息，要求停用术语、说得更简单更简洁、句子连贯。/ketchup 借用的是它的声音而不是它的任务：ketchup 用它那种朴素语气，但做的是汇报变更并列出待你决策的事项。
```
/bro
```
     `/ketchup` skills/ketchup/SKILL.md
把「你上次说话之后这个 chat 里发生了什么」讲清楚：大白话加小图，并把所有等你拍板的事列出来，让你只看这条回复就能决定。

假定用户只记得自己上一条消息。全程只读：不改代码、不起服务、不发任何东西，只用已有事实做图。汇总自己这轮的工作、子 agent 的报告、其他人的消息，并核对每个 PR、CI run、agent 的当前状态。正文控制在 100 词以内（不含图），每个待决事项约 30 词，按决策而不是按故事分配篇幅。说「测试过了」而不是「CI 绿了」，省略 hash、路径、命令、构建号。每个待决事项给出链接、对用户的影响、你推荐哪个及依据、风险；不知道的事实写 unknown，不要编。图最多 6 个框、每框最多 8 个词，状态列表与待办清单不许画成图。
```
/ketchup
```
     `/unslop` skills/unslop/SKILL.md
删掉文字里的 AI 味，适用于任何写作，包括 agent 自己的回复。

按一份带稳定编号的规则清单扫描后重写，保留原意、匹配语气。典型规则：删掉不增加事实的 -ing 收尾句；不写「专家认为」这类模糊归因；禁用 additionally、crucial、delve、enhance、foster、landscape、pivotal、showcase、testament、underscore、vibrant；用 is 或 has 而不是 serves as、boasts；不写「不只是 X，而是 Y」；不强行凑三点；一个东西只用一个名字；不用破折号或括号当连接符；标题用句首大写；不用装饰性 emoji；不用聊天机器人腔；最多一个 hedge；不用 substrate、wedge、harness、paradigm 这类抽象隐喻名词；一句一个意思；主动语态；给数字而不是副词。
```
can we unslop and tighten the new changes?
```
     `/no-comments` skills/no-comments/SKILL.md
review 前先剥掉注释：spawn 一个没写过这些代码的 Comment Sicko 来判，修掉被接受的发现，并对声称的约束给出可编码的替代方案。

范围是调用方给的文件或 diff，默认对 base 分支（main）取 diff 并含工作区。步骤：spawn subagent_type: comment-sicko（推理档位按 poteto-mode 的 Subagents 规则，不复述其规则）；审它的报告与 diff，拒收改业务代码、越界、动到异常保护、把有意保留的代码判成有罪；对薄的 IMPORTANT 或 do not remove 先用 /why 追符号；小问题直接删死路径、去参数、改用真实 API，需要定形状才跑一次 /architect 并停在草图；做最小的根因修复，根因在范围外就只落范围内最小修复并如实报告；对 do not remove、别改措辞、改前问 X 这类约束注释，提供最便宜的类型、运行时、测试或 lint 编码方案，交互式等批准，未获批准就删掉注释并把约束记为未解决。最后报告删除数、恢复的注释、重跑、architect 草图、修复与编码提议。
```
/no-comments
```
     `/create-verification-skill` skills/create-verification-skill/SKILL.md
生成一个项目内验证技能，让 agent 能像真实用户那样把 app 跑起来、走一遍功能、留下证据，任何语言、框架、平台。

先面试仓库而不是面试用户：搞清用户真正接触的界面、app 本地怎么起、agent 能用什么驱动（优先复用已有的 Playwright、Cypress、expect、PTY、curl，其次用浏览器加 CDP、tmux 或 PTY、纯 HTTP）、能采到什么证据、能否并行跑两个实例。然后写 .cursor/skills/verify-`<app>`/SKILL.md，含 Launch、Doctor、Drive、Evidence、Cleanup、Helpers 六段，全部用本仓库的真实选择器与命令，不留占位符；再建 features/README.md 与每个功能一个文件，四个必备二级标题是 Sub-features、How to get to it (user POV)、Driving it with `<harness>`、Gotchas。交付前必须自己端到端跑一遍：launch、doctor、驱动一个功能、采证、清理，并确认证据在清理后仍存在，没跑过的生成物只是草稿。最后指向 /maintain-verification-skill 做维护。
```
/create-verification-skill
```
     `/create-formal-verification-skill` skills/create-formal-verification-skill/SKILL.md
在「出 bug 代价最大、测试又最触不到」的代码处生成项目内形式化验证技能，用最合适的工具证明一条性质。

测试只覆盖有人想到的用例，形式化验证覆盖声明范围内的所有用例。先从代码里挑目标：代码做出的、被破坏会伤害用户、而测试很少触达的承诺，挑最强的而不是最容易验证的。让问题决定工具：事件能否以坏顺序发生，用模型检查器（任何语言下 TLA+ 是默认）；代码本身在每个输入下是否成立（内存安全、溢出、数据结构不变量），用能跑在代码上的 verifier；语言没有 verifier 就直说，并用生成输入测真实代码而不是手写模型；需要在任意规模成立才用证明。产出要忠于代码、能失败（必须在被破坏的变体上看到它失败）、发现保持为发现（不许为了通过而弱化性质）、诚实交代边界、不学验证语言也能读懂、一条命令可重跑，并记录覆盖的文件与最后一次对齐的 commit。交付前按生成的技能走一遍，用真实代码里一个破坏性质的临时改动验证它能抓住。
```
/create-formal-verification-skill the job lease and retry logic. a job must never run twice at once.
```
     `/statechart` skills/statechart/SKILL.md
把 TLA+ 模型或 Lean 4 证明画成 Mermaid 图，用业务方的话讲清系统如何在状态间移动、每条规则在哪被破坏、最短的 bug 路径是什么。

scripts/statechart 跑 scripts/statechart.ts（Node 22.18 至 22.x、Node 23.6 以上、Bun 1.1.5 以上或 Deno 2.0 以上），第一个位置参数选 TLA+ 或 Lean 4 模式，--out 必须是新目录或空目录。TLA+ 侧：在仓库外的临时目录写 spec 与 config，把业务方认可的每条规则写成 INVARIANT，Next 写成动作的析取，死锁用 no-op 终止动作规避；用 --view 模块提供 state、step、group、colors、title，把状态与箭头标签写成用户看到的事。图超过 500 个状态时只画 bug 路径。Lean 4 侧：对 pin 在 v4.34.1 的 .lean 文件运行，产出 lemmas.mmd（引理依赖图，上限 60 节点）、proof.mmd（证明树，上限 40 块）、report.md 与 facts.json；视图不能隐藏目标定理、sorry、失败步骤、自定义公理或 native 计算节点，退出码 0 表示封闭证明（仅用 propext、Classical.choice、Quot.sound），1 表示审计发现。TLA+ 的每条 bug 路径最后要在真实代码里按动作逐步复现。
```
/statechart what the user sees when they edit a note offline
```
     `/figure-it-out` skills/figure-it-out/SKILL.md
当没有任何现成 playbook 适配时，先设计一套可审计的打法：大规模迁移、野心很大的多段改动、或人类离开一段时间后回来审的工作。

交付物在代码之前就是流程本身：一组按任务规模调节严谨度的阶段，跑假设循环，并留下人类可以事后审计的决策痕迹。Phase A 定框：把 done 写成可证伪的谓词、量化范围、把严谨度定得偏高（单向门和高爆炸半径加更多门禁）。Phase B 设计：拆成可独立落地的单元，最危险的未知先做，脚手架与验证先于功能，先建 harness 并用改动前状态做基线；单向门设计跑 /architect（它会跑 /arena），已定的设计再跑一次 arena 就是过度工程。Phase C 跑循环：每个单元是一次实验，写明假设、做最小改动、在真实产物上量、前进就留、没进展就回滚；判定只有 VERIFIED、NOT VERIFIED、INCONCLUSIVE，inconclusive 不算通过。Phase D 用 /show-me-your-work 记决策痕迹。Phase E 用 Phase A 的谓词复核整体，并把反复出现的纠正编码成门禁、lint 或脚本。
```
/poteto-mode i'm stepping away. migrate every caller from the synchronous store to the new async one, keeping behavior identical. i want to trust it was done right when i'm back.
```
      3. 24 Engineering Principles     03 · Steer With Principle Names
## 24 条工程原则：一句话精准纠偏 Agent

无需写一整段长篇大论——当 Agent 开始跑偏时，直接点名原则名称，并用一句短指令让它汇报「这条原则具体改变了哪个决策」。
          Core 核心原则 Laziness Protocol 懒惰协议
优先删除代码，并用能解决问题的最小改动，抗拒过度抽象和多余层级。
   `apply laziness protocol. bias to deletion and the smallest change that solves the problem.`     Core 核心原则 Foundational Thinking 基础数据结构优先
写逻辑之前先定核心数据结构与数据形态。
   `apply foundational thinking. name the core data structures before writing logic.`     Core 核心原则 Redesign from First Principles 第一性原理重构
把新需求当作第一天就存在来整体设计，而不是往旧架构上打补丁。
   `apply redesign from first principles. integrate this requirement as if it had been there from day one.`     Core 核心原则 Attack the Premise 质疑共同前提
连续两次修复失败时，写下前两次共享的隐含前提并直接检验它，再做下一次修复。
   `apply attack the premise. write down the shared assumption behind the failed fixes and test it directly.`     Core 核心原则 Subtract Before You Add 先减后加
在堆新功能之前先删掉过时适配器、死代码与历史包袱。
   `use subtract before you add. delete the obsolete adapters first, then design what's left.`     Core 核心原则 Minimize Reader Load 最小化读者心智负担
合并多余中间层与隐蔽状态，减少阅读代码时需要在脑中维护的上下文。
   `apply minimize reader load. collapse unnecessary layers and hidden state.`     Core 核心原则 Outcome-Oriented Execution 结果导向收敛
重写时直接收敛到目标设计，不保留一次性的过渡兼容态。
   `apply outcome-oriented execution. converge directly on the target design without throwaway compatibility layers.`     Core 核心原则 Experience First 用户体验优先
把最终用户看到的体验结果置于实现便利性之上。
   `apply experience first. optimize for the user's result over implementation convenience.`     Core 核心原则 Exhaust the Design Space 穷尽设计空间
没有先例可循时，做出两到三个竞争原型用证据择优，绝不盲接第一版方案。
   `apply exhaust the design space. build two or three competing prototypes and pick from evidence.`     Core 核心原则 Build the Lever 打造杠杆工具
门槛在于任务是否「琐碎」（triviality），而非是否「重复」（repetition）：只要不是两三处显而易见的改动，就先造脚本、codemod 或验证工具，把确定性步骤交给工具，把 Agent 留给判断力。
   `apply build the lever. turn the repeatable manual steps into a script so a reviewer can rerun it.`     Architecture 架构原则 Model the Domain 领域建模
把反复出现的业务规则编码进单一结构中，而不是散落在各处 if/else 条件里。
   `apply model the domain. encode the repeated rules in one structure instead of scattered conditionals.`     Architecture 架构原则 Boundary Discipline 边界纪律
只在系统边界做校验与解析，内部一律信任强类型。
   `apply boundary discipline. validate at the boundary and trust internal types.`     Architecture 架构原则 Type System Discipline 类型系统纪律
通过类型收窄让非法状态在编译期根本无法表示。
   `apply type system discipline. make illegal states unrepresentable with types.`     Architecture 架构原则 Make Operations Idempotent 操作幂等
让重试总能收敛到同一个终态，不怕中断和重跑。
   `apply make operations idempotent. retries must converge on the same end state.`     Architecture 架构原则 Migrate Callers Then Delete Legacy APIs 迁调用方再删旧 API
在同一波改动里把所有调用方迁完并彻底删除旧 API，不留半截遗留。
   `apply migrate callers then delete legacy apis. finish the migration and delete the legacy API in one wave.`     Architecture 架构原则 Separate Before Serializing Shared State 先隔离再加锁
并行任务冲突时，先通过独立 worktree/沙箱消除共享，再考虑加锁协调。
   `separate before serializing shared state. give each attempt its own worktree, no locks.`     Verification 验证原则 Prove It Works 拿真证据证明能跑
验证真实产物（真实命令输出、录屏、写入后的存储值），绝不拿「build passed」当完工证明。
   `apply prove it works. run the real flow and show me the actual output, not the build log.`     Verification 验证原则 Fix Root Causes 修根因不修表象
改代码前必须先复现问题并追踪到根因。
   `apply fix root causes. reproduce and trace to the underlying cause before changing any code.`     Verification 验证原则 Sequence Work into Verifiable Units 拆成可验证小单元
每个小改动单元都以一项明确的验证收尾，通过后再进下一步。
   `apply sequence work into verifiable units. end each small unit in a check before starting the next.`     Verification 验证原则 Test Behavior, Not Implementation 测行为不测实现
断言用户可观测的外部行为，让测试在行为破坏时必红、在内部重构时常绿。
   `apply test behavior, not implementation. assert observable user behavior so refactors don't break tests.`     Verification 验证原则 Explain the Number 解释每个性能数字
报告任何提速/基准数据前，必须说清瓶颈是什么、排除了哪些测量偏差（配合 /benchmark-checklist）。
   `apply explain the number. run /benchmark-checklist and state what limits this measurement.`     Delegation 委派原则 Guard the Context Window 守卫上下文窗口
把大批量代码/文件阅读交给子 Agent，只把精炼结论带回主对话。
   `apply guard the context window. route bulk reading to subagents and return only distilled findings.`     Delegation 委派原则 Never Block on the Human 可逆操作别等人类确认
可逆工作不要问「要不要我做 X」，直接推进、展示结果，让人类按结果纠偏。
   `apply never block on the human. proceed on reversible work and show me the result.`     Meta 元原则 Encode Lessons in Structure 把教训编码进结构
同一条纠偏说第二遍时，立刻把它变成 Lint 规则、类型约束、运行时检查或脚本，而不是再加一行 Markdown 文本（配合 /correct）。
   `apply encode lessons in structure. turn this repeated correction into a lint rule, type check, or script.`       4. Overnight Contract    04 · Run Work While You Sleep
## 通宵自主运行契约（Overnight Contract）

过夜运行的前提不是勇气而是可检查性：一个能通过或失败的完成条件、一个隔离的 worktree 或云端 agent、一份早上可审的决策日志。文档给出一份四件套交接：目标、完成条件、权限、逃生口。
   OFFICIAL OVERNIGHT CONTRACT PROMPT
```
/poteto-mode im going to bed. migrate every caller to the new parser in a fresh worktree off `<base>`. done means zero old callers, all parser fixtures pass, old api deleted. keep a decision log. don't ask me before committing. /loop until done. if you're truly stuck after a few hours, stop and write up why.
```
     契约拆解（6 个生效部件）
* •im going to bed 是会话级覆盖：agent 停止提问并继续推进。
* •done means... 把目标变成每次迭代都能跑的检查。
* •fresh worktree off `<base>` 避免与其它开着的工作冲突。
* •don't ask me before committing 预先回答它会卡住的权限问题。
* •/loop 是 Cursor 内置的唤醒机制，不是 pstack 技能；autonomous-run playbook 用它按事件或心跳重查完成条件。
* •逃生口让它停在真正的死路上并写清原因，这比八小时的创造性曲解目标好。
     敢让它通宵前的 4 个信任前提
* ✓你自己手做过一次，或看 agent 做过一次，知道好长什么样。
* ✓agent 拿到了你会用的工具与信号：验证技能、profiler、日志。
* ✓每个阶段都能证明自己的工作在真实产物上成立，并能在不达标时停线。
* ✓你读过几份 transcript，把反复出现的失败变成了工具、技能或检查。
   次日晨间审计
/show-me-your-work 让过夜成果可审：每行记录时间、阶段、决策、理由、证据指针与结果，写在 decisions.tsv（多个 run 共用目录时写 .audit/`<task-slug>`.tsv），默认留在本地，工作足够重要时提交进 PR。它交回总结前会 spawn 一个不同模型家族的 reviewer 读日志与 transcript，回复以 Attention 段收尾，列出值得你亲自看的地方。只想要快速状态就用 /ketchup。
       5. Verification & Ship Pipeline    05 · Verify & Ship Pipeline
## 验证与交付链路（8 步拆解）：从「写清 Done」到「开 PR 落地」

按官方 `pstack/docs/guide/06-verify-and-ship.md` 章节与验证原则重组为 8 步实操链路。

01
### 先写完成条件

在第一个 prompt 里用任何顺手的措辞写清 done 是什么，让 agent 得到几个可跑的检查而不是一种要满足的情绪。改 CLI 就跑真命令；改 UI 就在运行中的 app 里走改动的流程；改 parser 或迁移就重放保存的输入；改性能就对比前后 profile；改存储就回读写入的值。
   /poteto-mode add json output to this command. text output stays byte-identical, the json parses, both run against the sample project. show me the evidence.
02
### 能编译不算证据

Prove It Works 原则要求 agent 在宣布成功前检查真实产物，而你的工作是把真实产物变成可检查的东西。要 artifact 而不是解释：先失败后通过的测试、前后对比视频、trace、截图；如果修复已合入，就在 main 上再跑一次同样的检查。检查跑不起来时，好的回复会说 inconclusive。

03
### 审数字

前后对比数字是最容易被无意搞错的证据：热缓存、一侧是 debug build、或者计时段里根本没跑那段工作，都能造出可信的加速。报告或据此行动前，用 /benchmark-checklist 的七个问题逐个要运行证据，结论只允许 faster、slower、no measurable difference、inconclusive。
   /benchmark-checklist vet the export speedup before it goes in the pr
04
### 生成运行时验证技能

agent 需要有脚本化的方式驱动你的 app。没有就跑 /create-verification-skill：它面试仓库而不是面试你，产出 .cursor/skills/verify-`<app>`/ 与 feature map，并在交付前自证一次（launch、doctor、驱动一个功能、采证、清理、确认证据存活）。把它当基础设施提交进仓库，团队里每个人和每个 agent 都用同一种方式驱动 app。
   /create-verification-skill
05
### 让验证技能保持诚实

app 会变，feature map 会过期。至少每天一次（最好由定时自动化触发）跑 /maintain-verification-skill：每个功能一个只读的源码读者并行跑，然后一次 live pass 驱动所有已映射功能；结论只允许 clean、changed（一个只动验证技能目录的 PR）、blocked。它永不改产品代码，live pass 抓到产品回归就如实报告而不是用改文档掩盖。
   /maintain-verification-skill
06
### 给测试触不到的性质上形式化验证

有些 bug 活在没人驱动的路径上：两个重试重叠、锁在写一半时过期、状态变更乱序到达。对代价高的这类代码跑 /create-formal-verification-skill：从代码里挑目标、让问题选工具（乱序用 TLA+，逐输入用跑在代码上的 verifier）、在破损变体上证明检查能失败、发现保持为发现。代码改过之后跑 /maintain-formal-verification-skill，判断失败是验证漂移还是真 bug。
   /create-formal-verification-skill the job lease and retry logic. a job must never run twice at once.
07
### 把行为画成状态图

反例在模型语言里能说服你，但拥有这个行为的 PM 或设计师需要在他们的语言里看到它。/statechart 从 TLA+ 模型生成用户视角的 Mermaid 状态图，让图与被检查的模型无法漂移；读者的规则变成不变量，图给每个破坏规则的状态打标，报告给出到达它的最短路径，交接前 agent 要在真实代码里复现每条 bug 路径。
   /statechart what the user sees when they edit a note offline
08
### 开 PR、babysit、再 land

开 PR 走 opening-a-pr playbook：从 worktree 出发把工作 rebase 成小的可落地提交、清理 diff、写一分钟简报当正文，stacked 的后续 PR 优于不断变大的分支。/poteto-mode babysit 按冲突、review 线程、CI 的顺序消阻塞，永不 rebase 或 force-push，停在 merge-ready 而不合并。land 时 shipping playbook 先用每个 PR 一个全新 agent 独立验证，只有从底部开始的连续已验证段才按顺序落地，遇断就报第一个断点。
   /poteto-mode babysit this pr. get it green.       6. 14 Prompting Pitfalls    06 · Pitfalls To Skip
## 14 条高频提示词与 Agent 避坑清单

直接提炼自官方 `pstack/docs/guide/10-recipes-and-pitfalls.md`。

#01
### 在 Prompt 里手写一串 Skill 执行顺序

不要写「先用 /architect 再用 /arena 再用 /interrogate」。Playbook 已经编排好了顺序，手写列表反而常打乱或漏掉关键步骤。只写目标与约束，仅在需要覆盖默认行为时才点名技能。

#02
### 给一个无法判定真假的完成条件

「把它做得更好」或「干一个小时」不能给循环提供验收标准。必须给出能明确通过或失败的命令、测试或产物。

#03
### 一上来就把自己的故障猜想塞给 Agent

你先说出猜想，Agent 就会顺着你指的方向缩小搜索范围。先让它用自己的话复述问题，再分享你的直觉。

#04
### 盲目接受第一版设计方案

单次尝试会把模型第一个想到的形态锁死。要它做出多个竞争原型或跑 /architect，看真实运行证据再选。

#05
### 对纯纸面抽象计划做对抗式评审

没有代码和原型支撑时，评审 Agent 会编造现实中根本不会发生的风险。先用原型消灭开放问题，再审真实产出。

#06
### 让多个并行 Agent 共用同一个 Worktree

它们会互相覆盖文件、抢端口和构建产物。要么用独立云端 Agent，要么明确要求「每次尝试独立 worktree」。

#07
### 还没建立验真闭环就开自主循环

一个无法自检成果的循环，只会更快地生产未经检查的垃圾。必须先把验证技能跑通，再让它循环。

#08
### 轻信未经复核的性能提升数字

热缓存或跳过代码路径都可能制造虚假提速。任何数字发出去前先跑 /benchmark-checklist。

#09
### 在聊天窗口里反复手工纠正同一个错

聊天里的纠偏只对当前会话有效。用 /correct 把防线直接焊进仓库的架构、类型、Lint 或测试里。

#10
### 拿 /arena 当并行分片工具用

/arena 是把同一份设计或代码任务做多份盲评择优；按模块分片并行扫描应该用 /swarm。

#11
### 全盘照单全收机器人或人类的 Review 意见

Review 评论常混杂真 bug 和噪声。只保留能被重新运行复现证实的发现，并记录丢弃了哪些意见及原因。

#12
### 把 auto 当成真实模型名传给子 Agent

在 pstack 配置里 auto 和 inherit-parent 的意思是省略 model 字段、继承主会话模型，而不是某个模型 slug。

#13
### 看到绿灯 Build 就宣布大功告成

编译通过只说明能编译。必须要求真实命令输出、交互录屏、存储回读值或前后对比基准作为证据。

#14
### 随手手写 SKILL.md 不走评审与验证

新增或修改技能应当走专门的技能编写与评估流程，防止把低质量文本塞进上下文窗口污染后续任务。
