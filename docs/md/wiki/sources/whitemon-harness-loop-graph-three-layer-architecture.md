---
title: "Whitemon：底座、闭环、流图——决定 Agent 能否干活的三层架构"
date: "2026-12-06"
source: "X/Twitter"
author: "Whitemon (@0xWhitemon) / shadouyoua 译"
url: "https://x.com/shadouyoua/status/2129395604401045750"
coverImage: "../images/whitemon-harness-loop-graph-three-layer-architecture/001.jpg"
---

# Whitemon：底座、闭环、流图——决定 Agent 能否干活的三层架构

> 译介 Whitemon 700 万曝光长文：Agent 翻车就改提示词/换更贵模型/敲大写 IMPORTANT 是死循环，问题多在模型外围工程系统。2026 年这套系统清晰分为三层：底座 Harness（环境——给模型手脚、硬盘记忆、权限围墙，管「Agent 能做什么」）、闭环 Loop（证据——配一把真会亮红灯的验收尺子，管「怎么证明做对了」）、流图 Graph（流转——定工作形状让正确步骤在正确时机拿正确输入，管「接下来轮到哪步」）。顺序：先搭环境、再建反馈、最后画流转，按顺序自检第一个答「否」的层就是故障归属层。含 Karpathy 关于新可编程抽象层的独白、30 秒速览版与排查清单。8 张配图。

<!-- more -->

原作者：Whitemon（[@0xWhitemon](https://x.com/0xWhitemon)）[https://x.com/0xWhitemon/status/2119430401701621865](https://x.com/0xWhitemon/status/2119430401701621865)

你的 Agent 翻车了，于是你重写了一遍提示词。它又翻车了，你咬咬牙换了更贵的模型。第三次还是翻车，你在末尾敲了一排大写的「IMPORTANT」，然后合上手掌祈祷。过去整整一年，大多数开发者都死死困在这个死循环里。

可毛病十有八九出在模型外围的工程系统，跟提示词写得够不够花哨关系不大，多数时候也怪不到模型头上。到了 2026 年，这套外围系统终于有了清晰的分层叫法：底座（Harness）、闭环（Loop）和流图（Graph）。

圈里很多人把这三个词混着喊，仿佛它们是一回事。其实它们各自兜底截然不同的故障类型；一旦找错了层，你很容易白白烧掉一整周去修一个本来就没坏的模块。

下面把这三层彻底拆透：每一层究竟管什么、能治什么病、修完后下一个爆雷点在哪，以及怎么一眼定位你的 Agent 缺了哪一层。建议先收藏，后面那份排查清单搭系统时随时用得上。

## 30 秒速览版

![图注：围绕单个模型的三层工程结构（Harness 管环境、Loop 管证据、Graph 管流转），按顺序自检，第一个回答「否」的那一层就是故障归属层。](../images/whitemon-harness-loop-graph-three-layer-architecture/002.jpg)

底座（Harness）给模型装上手脚、硬盘记忆和权限围墙；闭环（Loop）给它配上一把真正会亮红灯的验收尺子；流图（Graph）给整项工作定好形状，让正确的步骤在正确的时机拿到正确的输入。

```
HARNESS   Agent 能做什么           环境（environment）
LOOP      Agent 怎么证明自己做对了   证据（evidence）
GRAPH     接下来该轮到哪一步         流转（flow）
```

如果全篇你只打算记住一句话，记住这个顺序就行：先搭环境，再建反馈，最后画流转。

## 为什么这件事突然变得绕不过去？

去年年底，Andrej Karpathy 发了一条至今最坦诚的行业现状独白（浏览量超 1,710 万）：

Andrej Karpathy（[@karpathy](https://x.com/karpathy/status/2004607146781278521)）：当程序员这么多年，我从没像现在这样觉得自己落伍了。只要把过去一年涌现出来的工具链真正串起来，我的战斗力就能暴涨 10 倍。在传统软件层之上，长出了一个全新的可编程抽象层，涵盖 Agent、子代理、提示词、上下文、记忆、模式、权限、工具、插件、Skills、Hooks、MCP、LSP、斜杠命令、工作流和 IDE 集成。感觉就像有人把一件威力惊人的外星神器塞进我们手里，却忘了附带说明书，大家只能一边扛着 9 级行业地震一边摸索怎么握住它。

把 Karpathy 念出来的那串清单再读一遍：Agent、子代理、提示词、上下文、记忆、模式、权限、工具、插件、Skills、Hooks、MCP。这压根混不下同一个筐里，它其实是把三层架构硬塞进了同一句话。

一旦把这三层拆开摆平，「AI Agent 不靠谱」立刻就从玄学变回了普通的软件工程问题，每一类毛病都有章可循、有药可医。

## 第一层：底座（Harness）

底座就是包裹在模型外围、让它能真正干活的全部基础设施。我听过最干净的定义只有一句话：把模型从你的架构图里抹掉，纸上剩下的所有东西全都是底座。

把同一个模型扔进空白聊天框，它顶多给你吐几段建议；把它放进带终端、单测、浏览器、项目记忆和权限控制的代码仓里，它就能直接交付新功能。模型权重一字未改，变的是底座。

OpenAI 当年用 Codex 零手写代码搭建完整产品时，迎面撞上的正是这道墙。早期推进慢得要命，根源压根怪不到模型太弱，纯粹是执行环境没铺全。他们的解法压根没在提示词里喊「再努力一点」，直接逐项排查模型到底缺了哪项能力，然后把那项能力做成 Agent 看得见、绕不开的硬设施。

连 Terraform 和 Ghostty 的创始人 Mitchell Hashimoto 也直言，通用 Agent 底座完胜他试过的所有产品内置对话框：

Mitchell Hashimoto（[@mitchellh](https://x.com/mitchellh/status/2077788454860316915)）：拿一套通用 Agent 底座（比如 Codex、Claude、OpenCode）配上 CLI 和 MCP，体验吊打我试过的所有产品自带的「随便问我」聊天窗。一大原因是能随时切最新前沿模型，另一大原因是能自由混入多源上下文。凭什么要用你家那个封闭盒子，不用我自己的？

## 一个真正靠谱的底座由 6 块拼成

![图注：真实 Agent 底座的六大构件：任务契约、索引地图、克制的窄工具、落盘记忆、硬权限围墙与全链路追踪日志。](../images/whitemon-harness-loop-graph-three-layer-architecture/003.jpg)

1. 契约（Contract）：在 Agent 动手之前，先把模糊需求翻译成带终点线的明确契约。

```
goal:        fix login redirect loop (#482)
inputs:      issue, repo, logs
output:      reviewable pull request
constraints: no schema changes, touch only auth/
done_when:   new test reproduces the bug
             same test passes after the fix
             full suite is green
```

这几个字段里最要紧的是 done_when。少了这一行，Agent 就会不动声色地把难题偷换成一道简单题，做完还兴冲冲向你报喜。

2. 地图（Map）：千万别把几十份文档一股脑塞进上下文窗口。给 Agent 一份简短的根目录索引文件，告诉它资料分别藏在哪，需要时再按需去翻。

```
AGENTS.md
-> architecture   docs/architecture.md
-> tests          docs/testing.md
-> security       docs/security.md
-> commands       docs/commands.md
```

上下文窗口绝非硬盘仓库，它是一笔稀缺的注意力预算。一份地图能帮它省下预算，一本大部头说明书在 Agent 写第一行代码前就把注意力吃光了。

3. 工具（Tools）：每多挂载一个工具，就多给模型挖了一个选错路的坑。十个边界清晰的小工具，远胜四十个功能打架的万能工具。每个工具都必须定义清楚输入格式、可预测输出、显式报错状态和权限级别。

```
READ FILES     allowed
RUN TESTS      allowed in sandbox
WRITE FILES    allowed in workspace
NETWORK        scoped by task
DEPLOY         needs approval
DELETE DATA    needs approval
```

4. 记忆（Memory）：上下文窗口是内存条（RAM），底座才是硬盘（Disk）。架构决策、踩过的死胡同和遗留风险必须写进文件和 Git 提交记录里，绝不要只留在聊天记录中。

```
PROGRESS.md
goal    fix #482 login redirect loop
tried   reorder auth middleware -> still red
known   only happens with expired session cookie
next    inspect auth/refresh.py
never   touch migrations/
```

这才是 Agent 扛过进程崩溃、上下文重置或跨会话交接的秘诀：下一棒接手的是真实工作状态，再也不用啃一段含糊其辞的聊天摘要。

5. 围墙（Walls）：「请不要动数据库迁移文件」只是一厢情愿的祈祷；操作系统里根本没给它的写权限，才叫真正的围墙。模型可以提出操作建议，但能不能落盘执行，必须由模型外部的策略层说了算。永远别让同一套系统既负责定计划、又负责批风险、还自己亲手执行带副作用的操作。

6. 追踪（Traces）：每一次运行都必须留下人类一眼看得懂的足迹：加载了哪些上下文、调了哪些工具、改了什么文件、跑了哪些测试、重试了几轮、花了多少钱。没有追踪日志，翻车就是一桩悬案；有了日志，每次翻车都是下一次加固系统的原材料。

## 「写两遍」的工程巧招

多数团队把核心规范全写在自然语言文档里。Agent 读了，乖乖听话两天，第三天顺手就忘了个干净。破解招数极其朴素：把每一条重要规则写两遍，一遍写成 Agent 能读懂的指引，另一遍写成它绝对绕不过去的硬检查。

```
GUIDE  (AGENTS.md, the agent reads it)
UI code may not query the database directly

CHECK  (CI, the agent can't argue with it)
lint fails if src/ui/** imports src/db/**
```

指引负责讲清道理，硬检查负责在模型犯糊涂那天兜住底。日积月累下来，踩过的每一次坑都会沉淀成基础设施；下一任 Agent 根本不用背诵历史事故，因为底座替它记住了。

Anthropic 现在几乎把这一整层打包做成了托管产品（浏览量超 2,180 万）：模型负责推理，沙箱负责动手，两边谁挂了会话日志都能完好留存：

Claude（[@claudeai](https://x.com/claudeai/status/2041927687460024721)）：正式推出 Claude Managed Agents：提供规模化构建与部署 Agent 所需的全套能力，将深度调优的 Agent 底座与生产级基础设施合二为一，让你几天内就能从原型推向上线。

## 底座搭完之后，下一个爆雷点在哪？

有了像样的底座，你的 Agent 已经能独自闷头干上一小时。然后它抬头给你发了一句：「搞定！所有测试现在应该都能过了。」

盯紧「应该」这两个字。底座让 Agent 拥有了干活的本事，可系统里至今还没有任何机制逼它把活干对。

## 第二层：闭环（Loop）

其实每个 Agent 内部本来就藏着一个小循环：调模型、跑工具、喂回结果、再来一遍。真正称得上闭环工程（Loop Engineering）的，是你刻意设计这套循环：彻底告别「换个姿势再问一次」或无脑重试，搭出一套具备明确目标、客观证据和强制退出的执行反馈系统。

这套思路火得极快，Claude Code 直接把它做成了一条内置命令（浏览量 214 万）：

Boris Cherny（[@bcherny](https://x.com/bcherny/status/2030193932404150413)）：今天上线 /loop 命令，支持按周期自动调度持续任务（最长连续跑 3 天）。例如：/loop 盯紧我所有 PR，构建挂了自动修，收到评审意见就拉一个 worktree 子代理改好。

## 解剖一条真正好用的闭环

![图注：围绕明确 done_when 目标运转的四步证据闭环（产出 → 校验 → 反馈 → 修复），配合三大硬性退出阀（全绿完工、连续两次撞同一结果、预算耗尽）。](../images/whitemon-harness-loop-graph-three-layer-architecture/004.jpg)

```
TRIGGER    什么触发一轮循环（测试挂了、新工单、定时任务）
GOAL       精确的验收条件，别写「继续优化」
STATE      下一轮循环必须继承的关键状态
ACTION     Agent 被允许执行的操作范围
EVIDENCE   证明已经修好的客观证据
FEEDBACK   具体哪里挂了、差在哪
STOP       无论如何必须停手的硬边界
```

闭环工程最核心的铁律浓缩起来就一句：永远别围着模型的自信心打转，要围着客观证据打转。「Agent 自己说做好了」绝不算终止条件，测试全绿才算。

## 证据分三六九等

![图注：验证证据的强弱天梯：从最硬的确定性校验（单测退出码为 0、编译通过）逐级降到最虚的模型自我汇报（“看着没问题”）。](../images/whitemon-harness-loop-graph-three-layer-architecture/005.jpg)

```
STRONGEST    deterministic   tests exit 0, schema validates, build compiles
             observable      the trace shows it really ran the test
             independent     a reviewer in a separate context
WEAKEST      self-report     "looks good", "I'm confident", "should pass"
```

整套验收机制的强度，取决于你肯放行的最弱证据。只要你的闭环肯采信「模型说它做完了」，无论里面套了多少步骤，到头来都只是一场自说自话的自我汇报游戏。

## 先写验收测试，再动业务代码

在 Agent 碰任何一行正式代码之前，先把「全绿」的标准落成代码，并且先跑出一份在当前代码上确实会失败的复现测试。一条在动手前就绿了的测试，什么都证明不了。这招还白送一个隐藏红利：如果你连验收检查都写不出来，说明你压根还没把需求想透。写检查，本身就是在写最严密的规格说明书。

## 喂「诊断反馈」，别只甩一个「报错判决」

光扔回一句「红了（Red）」只是冷冰冰的判决书，Agent 从里头捞不到半点线索。像样的反馈必须写明预期结果、实际现象、精准代码行以及已经试过的死胡同：

```
FAILED      test_expired_session_redirect
EXPECTED    302 -> /login
SAW         302 -> /dashboard  (auth/refresh.py:61)
FENCE       auth/refresh.py only
DEAD ENDS   middleware reorder
```

把 EXPECTED 和 SAW 摆在一起，红灯立刻变成了路标；加上 DEAD ENDS，就能拦住第三轮尝试悄咪咪绕回第一轮踩过的旧坑。

## 给每条闭环装上逃生阀

没有退出机制的循环谈不上执着，纯粹是在拿你的 API 账单漏水。

```
for attempt in range(3):
    artifact = build(state)
    evidence = verify(artifact)          # tests, not vibes

    if evidence.passed:
        return artifact
    if evidence.saw in state.dead_ends:  # same result twice
        break
    state.dead_ends.append(evidence.saw)
    state.repair = evidence.gap

return escalate_to_human(state)
```

中间那条判断最值钱：只要 Agent 连续两次撞出分毫不差的同一个报错结果，就说明它已经从循环里学不到任何新信息了，再多跑十轮也是白费。 这时候缺的往往是它视野外的一块拼图，或者一开始需求就提偏了。闭环能修好干活的质量，却修不好提错的问题。

看看 Claude Code 缔造者 Boris Cherny 总结的长时自治 5 条秘诀里的第 5 条，简直是一句话点透闭环工程：

Boris Cherny（[@bcherny](https://x.com/bcherny/status/2063792263067754658)）：让 Opus 连续自主跑上几小时甚至几天的第 5 条诀窍：务必给它配齐端到端自我验证的手段，Web 开发配浏览器插件，移动端配 iOS/Android 模拟器 MCP，后端开发让它能拉起完整的真实服务自己测一遍。

## 闭环也跑顺了，下一步哪里还会卡壳？

现在单个步骤已经稳如老狗。可真实世界里的需求工单哪有这么乖？一张真实工单往往长这样：修掉登录 Bug，顺便排查计费模块和后台管理有没有复用同一个工具函数，最后再把接口文档更新掉。

你让一个 Agent 在同一条上下文里从头干到尾，结果第二段审计读了第一段留下的笔记，直接顺着原话复读了一遍。整条流水线又慢又串行，全场只有一个声音，更致命的是同一个 Agent 既当选手又当裁判给自己打分。

这时候你把闭环调出花来也没用，因为病根早就跳出了单个步骤内部，长在了步骤与步骤之间的接缝里。

## 第三层：流图（Graph）

今年 7 月，Peter Steinberger 随手发了一句短问，直接引爆 310 万浏览：

Peter Steinberger（[@steipete](https://x.com/steipete/status/2078277297791189132)）：大伙儿还在聊闭环（Loop），还是已经切到流图（Graph）了？

时间线几小时内就给出了掷地有声的回应：

Santiago（[@svpino](https://x.com/svpino/status/2078516761318584774)）：闭环工程已死，流图工程万岁！

Rohit（[@rohit4verse](https://x.com/rohit4verse/status/2078776077745623498)）：闭环是上一波解锁，流图才是下一波跃迁。Agent 正在从单线程 while 循环毕业，进化成真正的组织架构图：各司其职的专精节点并行奔跑，状态在节点之间精准流动。AI 正在以倍速重演过去 50 年的软件工程史。

## 流图到底由什么构成？

流图只有三样东西：节点（Nodes）是有清晰边界的独立小任务，吃进一份输入、吐出一份输出；边（Edges）是货真价实的依赖关系，前一个节点的产出直接喂给后一个节点；状态（State）是跨越节点存活下来的共享数据。

```
NODE    one bounded job, one input in, one output out
EDGE    a real dependency, this output feeds that input
STATE   what survives between nodes
```

把上面两层串起来豁然开朗：一条闭环，其实只是「单个节点配一条指回自己的边」的极简流图。 流图从不打算取代闭环，它是在多个闭环需要彼此交接接力棒时，顺理成章长出来的调度骨架。

![图注：把一张复杂工单重塑为并行流图：拆解范围后并行扇出修 Bug、审计费、审后台、更文档四个独立闭环节点，由纯代码合并结果，最后按回滚代价过闸门提 PR。](../images/whitemon-harness-loop-graph-three-layer-architecture/006.jpg)

## 「提前起跑」测试

工作流图里大半箭头压根算不上真依赖，只是画图人顺着脑子里的习惯随手排的先后次序。对着每一根箭头拷问一句：如果 B 在 A 干完之前就抢跑，到底会搞坏什么？ 如果答案是「啥也不会坏」，立刻把那根箭头删掉，让它们并行跑。

计费模块审计能不能在修复代码落地之前先动身？完全可以，那就并行。PR 能不能在代码修好前就提交？当然不行，所以这根箭头才是真依赖。

## 决定流图好不好用的 4 刀切法

- 按故障边界拆节点：如果两步会因为截然不同的原因挂掉，拆成两个节点；如果它们永远同生共死，合并成一个。
- 给每个工人配独立上下文：四个 Agent 挤在同一份上下文里凑不成一支战队，充其量只是一个 Agent 轮流戴四顶帽子。第一个落笔写下的观点，转眼就会传染成全场的唯一共识。
- 答案唯一确定的活儿交给纯代码：合并、排序、去重、计数全写普通函数就行。只有当「存在多种合理答案」时，才轮得上请大模型出场。
- 把通过验收的产出立刻冻结：某个节点一旦闯过验收闸门，它的输出立刻设为只读。后面哪怕某个节点翻了车，也只拿着反馈重跑挂掉的那一颗节点。把已经做对的活儿跟着一起重跑，纯属白送一次把它改坏的机会。

Rohit 一句话点破了流图真正存在的理由：

Rohit（[@rohit4verse](https://x.com/rohit4verse/status/2079945989511905549)）：闭环工程最大的死穴，是同一个 Agent 既干活又自己打分，没人抓得住它的盲区。流图把这事彻底治好了：独立节点负责审校输出，而且哪一步坏了只挂那一步，绝不连累整场运行陪葬。

## 什么时候千万别上流图？

绝大多数任务根本用不着流图。只要你把五个节点揉回一条单闭环里毫无损失，那就老老实实只用单闭环。说句公道话，LangGraph 和 Google ADK 早在「Graph Engineering」这个热词刷屏之前，就在干节点、边和共享状态这套活了。词是新词，可从单闭环演进到多节点协同的趋势千真万确。记住一条原则：不到任务逼着你拆分的那天，绝别提前过度设计。

## 在整套体系里，人类应该站在哪？

在零级阶段，你自己就是整套系统：手替它跑命令，眼睛替它看报错，脑子替它决定下一步。全场反倒只有大模型干得最轻松。

造 Agent 的目标，从来就跟「彻底踢走人类」毫无关系。你是整张流图里响应最慢、时薪最贵的那个节点，所以你只应该守在「一旦出错无法挽回」的那道关口上。审批闸门按回滚代价定价，别按模型嘴上的自信度定价：

```
ONE-CLICK UNDO   docs, tests, one function      ships on green
CLEANUP UNDO     shared helpers, auth, schemas  green + trace + second opinion
NO UNDO          migrations, deletes, emails, $ a human signs
```

盯着最后那一档：后面压根没挂任何置信度分数。没有 0.95，也没有 0.99。既然没给模型留分数线，它就永远没机会跟你讨价还价。

## 一眼定位：你的系统到底坏在哪一层？

![图注：按层序排列的故障速查表：底座毛病会盖住闭环毛病，闭环毛病会盖住流图毛病，务必从上往下认领第一条命中的症状。](../images/whitemon-harness-loop-graph-three-layer-architecture/007.jpg)

动手改任何配置之前，从上往下扫一眼下面这张表，你撞上的第一条症状，就是你眼下最该动刀的地方，别跳级去修下一条。

```
SYMPTOM                                         FIX THE
you copy-paste between chat and terminal        harness (tools)
it retries things it already tried              harness (memory)
"done" means nothing until you check            loop (the check)
retries burn budget on the same error           loop (feedback + exits)
every step is right, the whole thing is slow    graph (shape)
one failure means everything reruns             graph (gates)
the same mistake comes back every week          all layers (learning)
```

## 让每一次翻车，都变成系统的永久升级

普通开发者只顾着擦屁股修好眼前那份产出；真正顶尖的工程团队，每次翻车都要灭掉这一整类故障，诀窍在于把每条教训精准归档到管它的那一层里：

```
FAILURE                               LESSON BECOMES               LAYER
couldn't see production logs          read-only log tool           harness
retried last week's dead approach     line in the "never" list     harness
touched a file it shouldn't           permission it no longer has  harness
"fixed" with no reproducing test      required check in CI         loop
same error 6 times in a row           same-result-twice exit       loop
two audits overlapped                 split rule in scope node     graph
typo and auth change got same review  undo-price gate              graph
```

留心看一眼右侧那一列：压根没有「提示词（Prompt）」这一行。 在提示词里苦口婆心写一句「请注意别重复干活」只是祈祷；把拆分规则写进调度器里才叫结构。下个季度换了新模型，你的提示词可能又被读出新花样，可一条写死的自动化测试永远只认同一个真相。

## 毁掉 Agent 系统的 5 个致命坑

1. 过早上流图。Agent 连单次任务还没跑通，就先在白板上画了一张十二节点的大图。先铺好底座和一条闭环，攒够真实运行日志，只把真正跑出规律的环节固化成节点。
2. 让同一个模型既写代码又当考官。自己审自己，盲区百分之百重叠。第一道防线靠自动化测试，第二道靠独立上下文的审查员，凡是不可逆的操作统统留给人类拍板。
3. 把「继续重试」当闭环。那压根算不上闭环，只是一张不设上限的信用卡账单。每一条闭环都必须配齐目标、硬证据、重试上限和熔断出口。
4. 把底座塞成杂物抽屉。工具堆得越多，模型踩坑的岔路口就越多。优秀的底座讲求精准克制，绝非堆得越满越好。
5. 一出事就甩锅给模型。烂接口、过期状态、含糊的工具定义和缺失的退出阀，换再强的模型也救不活。哪一层出的故障，就找哪一层算账。

## 上线前自检清单

![图注：上线前逐项打钩的三层自检清单（底座 6 项、闭环 5 项、流图 5 项），若有多项未达标，升级更贵模型只会让翻车更快、更烧钱。](../images/whitemon-harness-loop-graph-three-layer-architecture/008.jpg)

底座（Harness）

- 开跑前已经白纸黑字定好验收终点线
- 根目录指引文件写成地图，别写成大部头手册
- 每个工具都有清晰契约与显式失败状态
- 决策与踩坑记录全落盘进文件，不留在聊天窗里
- Agent 运行在独立沙箱或 Git worktree 中
- 每一次工具调用都留下可追踪日志

闭环（Loop）

- 写业务代码前先把「全绿」检查写好
- 验收测试在动手前至少故意跑红过一次
- 反馈同时包含预期结果（expected）与实测现象（saw）
- 锁死重试次数上限与 Token 预算上限
- 连续两次撞出同一结果立即升级交给人处理

流图（Graph）

- 先验证过单闭环确实扛不住，才动用流图
- 每一根依赖箭头都通过了「提前起跑」测试
- 每个干活的节点都独享干净上下文
- 已经验收通过的节点立刻冻结成只读
- 人工审批卡口按回滚代价分级，别按模型自信度放行

如果上面好几条你都打不出勾，换个更聪明的新模型救不了你，它只会帮你以更快的速度、花更多的钱翻车。

## 真正的范式转移

提示词工程告诉模型该干什么，上下文工程决定模型能看见什么，底座工程搭起它动手干活的真实世界，闭环工程逼它拿证据自证清白，流图工程统筹下一步该由谁来接棒。

```
PROMPT    -> instruction
CONTEXT   -> working view
HARNESS   -> environment
LOOP      -> evidence
GRAPH     -> coordination
```

大模型每隔一个季度就会换一茬。可你亲手攒下来的任务契约、窄工具、自动化测试、状态文件和审批闸门会一直留下来，而且每归档一次真实故障，它们就变得更强一分。这才是今天真正拿得住的护城河。

底座赋予 Agent 能力，闭环逼出 Agent 诚实，流图带出 Agent 秩序。

下次你的 Agent 抬头跟你说「搞定了」的时候，记得反问一句：这话，到底是哪一层替你签的字？

## 相关页面

- [[sources/hanakoxbt-loops-graphs-agent-orchestration]]
- [[sources/edison-aware-multi-agent-orchestration-architecture]]
- [[concepts/agentic-architectures]]
