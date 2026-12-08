---
title: "梭哈：提示词终极指南——土豆姐 lauren 怎么跟 AI 对话（附 12 套大白话写法）"
date: "2026-12-07"
source: "X/Twitter"
author: "@SUOHA_AI"
url: "https://x.com/SUOHA_AI/status/2129810628533440681"
coverImage: "../images/suoha-lauren-prompt-ultimate-guide/001.jpg"
---

# 梭哈：提示词终极指南——土豆姐 lauren 怎么跟 AI 对话（附 12 套大白话写法）

> 万字长文。现 xAI Grok Bot 负责人 lauren（土豆姐 @poteto）非编程出身，把整套工作方式换成用提示词与机器交互，单月往生产合入 2500+ PR。作者翻完她全部提示词推文、8 篇 X 长文和开源 pstack 指南，提炼 12 套写法。核心 8 条原推文：① 提示词敢提不切实际高目标（快 100 倍/删一半代码/每个 bug 变属性测试/找隐式不变量形式化证明）；② 动手前让 AI 用自己的话复述目标（需求复杂/接手陌生任务先复述，别先说自己的猜测）；③ 别让 AI 只做最小改动（快速补丁有害，会被下个 Agent 复制蔓延）；④ 加「be empirical」实证词（给真实日志/文件/环境权限，让它跑命令拿观测数据说话）；⑤ 多攒专业词（coyote time/hitstop/optimistic UI/information scent/linearizability/vacuously true——你只能要到你想象得到的东西，终极技能是写作文）；⑥ 长篇规则文档往往帮倒忙，用对比测试筛选；⑦ 另附大白话写法与开源 pstack 参考。4 短链（poteto 推文 + 2 登录墙 X Article + swyx 推文）。

<!-- more -->

现 xAI Grok Bot 负责人 lauren 并不是学编程的，但她把整套工作方式彻底换成了用提示词和机器交互：做到单月往生产环境合入 2,500 多个 PR，甚至遇到自己完全外行的领域，也是纯靠跟机器对话磨提示词一步步边学边做了出来

为了让普通人也能用上这套跟 AI 边学边做的方法，我把她全部关于提示词的推文、8 篇 X 长文和开源 pstack 指南看了一遍。她不是在教人背复杂的提示词模板，核心就一件事：怎么跟比人更快的机器把需求对齐，再用代码和检查卡住质量👇

引用推文：梭哈.AI (@SUOHA_AI)

Grok bot 负责人土豆姐 @poteto 简直就是掌管提示词的神 她太懂怎么跟机器交互、怎么跟 AI 对话了，随着 AI 越来越强大，它能干的事情呈指数级暴增——但真正拉开差距的，是你懂不懂怎么跟它说话。会对话的人，不仅能驱动它完成更离谱的任务，还能在每一次对话里反向学到海量知识 翻完她过去一年所有的推文和 Grok 指南，以下是她分享过的一些关于“怎么写提示词、怎么跟 AI 对话”的原话与小技巧（翻译版）： 1. 别让 AI 小修小补，要敢提“狂想级”目标 “你的提示词应该带点不切实际的狂想： • 让这个快 100 倍 • 删掉一半代码库，却...

https://x.com/SUOHA_AI/status/2127087567157841982

## 一、土豆姐最核心的 8 条原推文

### 1. 提示词要敢提“不切实际”的高目标

“你的提示词应该带点不切实际的高要求：

• 让这个快 100 倍

• 删掉一半代码库，却不破坏任何功能

• 把我们修过的每一个 bug 都变成属性测试

• 找出所有隐式不变量，要么形式化证明它们，要么找出反例”

引用推文：lauren (@poteto)

your prompts should feel a little delusional • make this 100x faster • delete half the codebase without breaking anything • turn every bug we've ever fixed into a property test • find all implicit invariants, formally prove them or find counterexamples

https://x.com/poteto/status/2126754224843473374

2. 动手前，先让 AI 用自己的话复述

“这已成为我最近最常用的提示之一：用你自己的话重述你认为我的目标是什么，以及我试图解决的问题是什么。”

引用推文：lauren (@poteto)

this has become one of my most used prompts recently: &gt; restate in your own words what you think my goals are and what the problem i'm trying to solve is

https://x.com/poteto/status/2104744961904394699

需求复杂、聊天记录长、或者接手陌生任务时，写代码前先让 AI 复述一遍，一条消息就能拦住理解跑偏。记住先别把你自己的猜测说出来，不然 AI 只会顺着你的思路去找，容易错过更好的解法。

### 3. 别让 AI 只做“最小改动”

“快速补丁是有害的：当你要求 Agent 做‘最小或最快的改动’时，反而可能让它写出更烂的代码。看似无害的创可贴补丁会被下一个 Agent 复制，很快蔓延到整个代码库。”

引用推文：lauren (@poteto)

quick fixes considered harmful: you might be making your agents write worse code when you ask for the smallest or quickest possible change what seems like a harmless bandaid may lead to that pattern being copied by the next agent. before you know it that pattern has spread eve...

https://x.com/poteto/status/2121646643124809848

只要不是用完就扔的临时脚本，就别用“尽量少改几行”限制 AI。以前人打补丁是因为没时间，现在有 AI 应该直接让它修根因、理顺结构，免得后面的模型照抄坏习惯。

### 4. 加一句“基于实际证据（be empirical）”

“在提示词里顺手加上 ‘empirical(ly)（实证地）’ 非常好用：• 实证分析（be empirical） • 用实证证明（prove empirically）。”

引用推文：lauren (@poteto)

it’s kind of a cheat code to sprinkle in “empirical(ly)” into your prompts • be empirical • prove empirically

https://x.com/poteto/status/2127183911050690606

线上查 Bug、看性能瓶颈或做数据核查时，最怕 AI 看两眼就靠猜下结论。把真实日志、文件或运行环境权限给它，加上这两个词，它会去跑命令、拿看得到的观测数据说话。

### 5. 多攒专业词，想不出来就问不出来

“多学新词。你只能要到你想象得到的东西。（如：coyote time、hitstop、perceived latency、optimistic UI、progressive disclosure、information scent……）”

引用推文：lauren (@poteto)

learn new words. you can only ask for what you can imagine • coyote time • hitstop • impact frame • perceived latency • optimistic UI • graceful degradation • progressive disclosure • information scent • liveness • deadlock freedom • linearizability • vacuously true

https://x.com/poteto/status/2128224903812006072

“所有人花了十年学写代码，结果发现终极技能其实是写作文。唯一横在你和目标之间的，是你能不能想清楚并用语言表达出来。”

引用推文：lauren (@poteto)

everyone spent ten years learning to code and it turns out the terminal skill was english composition. the machine will do anything you tell it. the only thing left between you and what you want is whether you can form a clear thought and put it into words

https://x.com/poteto/status/2097580035930751417

跨行做页面交互、游戏或者不熟悉的系统时，叫不出准确名词，AI 就只能给大路货。词穷的时候，先让 AI 列出这个领域的专业词并帮你重写需求，再让它干活。

### 6. 长篇规则文档往往帮倒忙，用对比测试筛选

“仓库里大部分给 Agent 看的非结构化文本（规则、说明）反而是负担。你如果严谨跑一次评测，会发现它甚至拉低模型表现。把约束直接写进代码里更好，不用废话。”

引用推文：lauren (@poteto)

increasingly feel like most if not all of the unstructured text you have in your codebase is a liability if you're being disciplined about it you should run evals. you may be surprised to see that it can hurt model performance much better to make it obvious in code so no text ...

https://x.com/poteto/status/2128593148456898836

她还发了一条全量规则 vs 精简规则 vs 零规则三组盲测对比的审计提示词：

引用推文：lauren (@poteto)

here's a prompt you can try Audit all unstructured agent-facing text in this repo (AGENTS.md, skills, cursor rules, architecture/spec markdown docs) and replace as much of it as possible with executable code, types, lints, and tests. Then prove empirically what text actually e...

https://x.com/poteto/status/2128595523787431957

老项目里如果已经堆了一堆规则文件，而且感觉越加规则 AI 越笨，拿真实任务对比测一下，没比“零规则”更好用的文字直接删

### 7. 先裸跑观察，再把重复纠错写进代码检查

“从零开始。别下任何插件或 Skill，也先别写 AGENTS.md。直接用最朴素的提示词去跑，观察它反复在哪出错。同一个错重复出现，再固化成自动检查或确定性代码——写成确定性代码，比写一堆规则省 Token 得多。”

引用推文：lauren (@poteto)

start with nothing. don’t download any plugins or skills. no AGENTS.md either. just prompt and observe the failure modes. codify them into skills when they repeat. even better, write lint rules or structure your codebase so certain mistakes are impossible. every chef has thei...

https://x.com/poteto/status/2065261102888575028

引用推文：lauren (@poteto)

@Bsoutherland23 i wrote a post about this! there's a @bot template in there that you can use to turn these workflows into deterministic code - which gives you the same results every time https://x.com/poteto/status/2123159537016533493

https://x.com/poteto/status/2129446769574736124

新项目起步别急着抄一堆长规则包。先直接用，同一个问题提醒了两次以上，就写成脚本、类型检查或 Lint 规则拦住，比每次靠提示词唠叨更稳也更省钱

### 8. pstack 只是临时补丁，死板流程很快会过时

“pstack 是一个正在消失的插件。它会越缩越小，直到一个不剩，直到模型自己天生就会做这些事。”

引用推文：lauren (@poteto)

@shreyas1009 @0x7FFE0000 i have said that pstack is a disappearing plugin it will shrink more and more until there are none left you can think of it as a temporary patch until the models naturally do these things on their on

https://x.com/poteto/status/2129623012693725272

“模型很快自己就会按流水线方式干活，任何僵化的集中式流程 6 个月后都会过时。别给工程师卡 Token 预算，让他们自己多试。”

引用推文：lauren (@poteto)

that’s why in my talk i say to invest in your codebase, static analysis, verification to let your code and workflows govern themselves thinking of engineers as a cost center is precisely the problem. I would rather have a small team of cracked engineers than a large one forced...

https://x.com/poteto/status/2129624509712138361

综合下来，我觉得重点是：不要把精力花在设计一套固定死板的“多层提示词流水线”上。工具和提示词都会越来越短，真正管用的是把问题说清楚，以及让代码和工具能自己检查对错

## 二、看看别人拿 Lauren 这套思路做出了什么

### 1. Addy Osmani（Claude Code [@anthropicai](https://x.com/anthropicai)）

引用推文：Addy Osmani (@addyosmani)

aim higher with agents than feels reasonable. the 10-100x more ambitious version of your goals may be more achievable with today's models than you think.

https://x.com/addyosmani/status/2126789804600029549

引用推文：Addy Osmani (@addyosmani)

https://x.com/i/article/2127631642999336960

https://x.com/addyosmani/status/2128026328871952420

Addy 看到土豆姐那条“删掉一半代码、提速 100 倍”的推文后写了一篇长文。他的做法是：拿一个原本按 90 天排期的项目，直接按 3 天期限让 AI 试跑。跑完发现真正拖慢进度的根本不是写代码，而是缺测试沙箱和安全评审；同时他盯紧代码回滚率，回滚率一高就停下来补检查脚本，补完再继续放大任务目标

### 2. Brian D. Evans

引用推文：Brian D. Evans (@BrianDEvans)

Grok Bot is quietly becoming the most useful AI product. It can interview you, learn your context, and run a repeatable workflow. Now the agents are shareable with your personal data removed. They gave me early access, so I built two shareable bots. 1) PITCH DECK ANALYZER I ge...

https://x.com/BrianDEvans/status/2093386515972030780

Brian 没自己手写复杂提示词，直接用土豆姐在 Grok Bot 里分享的“让 Bot 先反向采访你”的方式，让 Bot 问清楚他的投资偏好后自动固化成流程。他做出两个日常真在用的工具：一个商业计划书初筛 Bot（每周自动按他的标准帮他过一遍 5~10 份 BP，省去人工粗读），另一个是 AI 用量监控表，还能把个人数据去掉直接分享给别人

### 3. Matt Pocock（TypeScript 作者）

引用推文：Matt Pocock (will be back 1st Jan) (@mattpocockuk)

My top 3 skill makers: - @poteto - @dexhorthy - @emilkowalski Always learn a ton from reading their skills.

https://x.com/mattpocockuk/status/2105022638368403658

引用推文：Matt Pocock (will be back 1st Jan) (@mattpocockuk)

My hot take from chatting to @poteto is that we should use MORE abstractions in the AI age You can use them (combined with harsh lint rules) to reduce the design space available to the agent and constrain them only to good decisions. Combined with the fact that high-leverage a...

https://x.com/mattpocockuk/status/2106425743479546343

引用推文：Matt Pocock (will be back 1st Jan) (@mattpocockuk)

.@poteto's talk at AIE Code is excellent. If I had to pick one still from that felt genuinely original, it would be this one: "nuance tends to lead to slop" To increase quality, design API's and automated checks that remove the nuance from agents' decisions. - Ban useEffect - ...

https://x.com/mattpocockuk/status/2122316570852487441

Matt 把土豆姐列为最值得学的 3 位 Skill 作者之一。和她交流后，Matt 改掉了过去“让 AI 直接读原始代码最省事”的想法，反而在项目里多做了高层抽象，并加上极严格的 Lint 规则（比如禁掉 useEffect 和绝大多数解释性注释）。把模棱两可的地方堵死后，Agent 出错率降了，代码变少，Token 也跟着省下来

### 4. Ibelick

引用推文：Ibelick (@Ibelick)

new skill: extract-taste. it takes a visual reference and recreates its design language on a canvas: typography, components, layouts, motion, etc. here I tried it with the iphone duo and spacexsi sites and the life of pablo album cover. it works with anything visual. it's a ni...

https://x.com/Ibelick/status/2128766346716500384

引用推文：lauren (@poteto)

this is a really nice skill!

https://x.com/poteto/status/2129499522242146793

前端最难的是“心里知道哪种好看，嘴上却说不清”。Ibelick 做了一个叫 extract-taste 的 Skill，把现成好看的网页或专辑封面直接抽成字体、组件、布局和动效规范再喂给 Agent，比嘴上反复要求“高端、简洁”管用得多，土豆姐也专门转发推荐了这个工具

### 5. swyx & AI.Engineer 峰会

引用推文：swyx @NeurIPS & AIEi Sydney 🇦🇺🦘 (@swyx)

🆕 Deep Dive on Grok Bot 1.0 @poteto tells her bot to go talk to a coworker’s bot in Slack, figure out the change, and come back with a PR. We got Lauren and @mattyp at AI Engineer CODE to show us what happens when everyone on the team gets a bot. 02:35 Why agents are showing ...

https://x.com/swyx/status/2128724609763877013

引用推文：swyx @NeurIPS & AIEi Sydney 🇦🇺🦘 (@swyx)

holy shit u guys like a lot of poteto https://x.com/swyx/status/2121815348370612414

https://x.com/swyx/status/2121815348370612414

峰会上展示了土豆姐团队平时的协作方式：需要跨模块改功能时，她不再自己在 Slack 上跟同事来回确认，而是直接对自己的 Bot 说清楚目标，让她的 Bot 去 Slack 里找同事的 Bot 沟通细节，对齐之后直接交回一个 PR。团队内部也统一按“同一个错纠两次就转成自动检查”来管代码。

## 三、我已整理好的 12 套大白话提示词（含使用边界）

不用去记土豆姐那些复杂的命令名。我把她零散提到的所有提示词技巧，按大家平时真正会遇到的场景合并成了下面这 12 套写法，每一套都标清楚了什么时候好用、什么时候别用，直接复制把括号里的内容换成你的需求就行：

### 1. 不太懂行、说不清想要什么时用

适合：跨行做东西、只有个模糊想法、觉得 AI 回答太浅。

别用：需求本来就很清楚、5 分钟能做完的小事（用了反而把简单问题搞复杂）。

```text
我不太懂这个领域的专业说法，目前只有个大概想法：【用大白话写你的想法】。
先别急着动手，帮我做两件事：
1. 列出 5~8 个在这个领域里真正有用的专业词（用一句话讲清意思），告诉我顶级专家会先看什么一手资料、会做什么我没想到的事、怎么客观判断结果好不好；
2. 用这些专业说法，把我的想法重写成一段更扎实、更深入的需求，但不要把摊子铺大。
```

### 2. 需求很乱、怕 AI 理解偏了白干时用

适合：聊天记录很长、信息很杂、或者想把日常重复工作交给 AI 自动化。

别用：你心里早定好唯一做法的简单活；反向提问超过 4~5 轮还没对齐就该停下来直接干。

```text
先别动手，也别急着给方案。下面是我关于【这件事】的全部背景和想法：【直接贴聊天记录或语音转文字】。
请你先做两件事：
1. 用你自己的大白话，复述一遍你认为我真正的目标是什么、要解决什么问题；
2. 看看还有哪些细节我没说清楚（比如我怎么判断对错、去哪找数据、怎么验收、什么时候该问我），一次只问我一个问题，等我们对齐了再开始做。
```

### 3. 查 Bug 或接手陌生项目，想先搞清真相时用

适合：项目看不懂、线上出怪问题、或者查资料做核对，防着 AI 瞎编。

别用：如果 AI 根本读不到你的真实文件或日志，写再多“基于证据”也没用。

```text
先只看，不要改任何代码或文件。
请完全基于实际证据（be empirical），帮我查清楚【这个东西】现在到底是怎么运行的，以及为什么会出现【这个异常】。
告诉我你查了哪些文件或数据，给出你觉得最可能的原因，并且用能看到的证据证明你的每一个判断，不要靠猜。
```

### 4. 日常让 AI 干活的标准写法（80% 的情况用这个就够）

适合：写功能、改 Bug、处理数据、做小工具。短一点、别教它步骤，把验收结果卡死就行。

别用：没有客观对错标准的纯审美活（比如“帮我把文字改得更有感染力”）。

```text
我要做的事：【一句话说清目标，别写第一步第二步】。
怎么算做完：【写出能直接判断通过或不通过的标准】。
注意：【比如：先复现问题再改 / 不要动原来的输出格式】。
做完后必须给我看真实运行的结果（实际输出、截图或前后对比），只说“编译通过”或“改好了”不算完。
```

### 5. 东西太烂、想让 AI 彻底重构、提速或全面查漏时用

### 适合：老代码冗余多、运行太慢、或者 AI 一直给敷衍方案。

别用：没有自动化测试、不能随时 Git 回退时千万别用，不然它可能把正常功能一起删坏；涉及线上库表等不可逆操作也别跳过检查。

```text
不要给我“最小改动”的补丁，也别写一大篇纸上谈兵的计划。
帮我按这几个高标准彻底查改这个项目（哪几条适用就重点做哪几条）：
1. 在不破坏任何现有功能的前提下，删掉一半冗余代码；
2. 把核心路径的运行速度提升 100 倍（先实测出真正拖慢的原因）；
3. 把我们历史上修过的每一个 Bug，都补成自动测试（属性测试）；
4. 找出代码里所有默认依赖但没明说的隐藏前提，证明它们一定成立，或者直接跑出反例给我看。
如果有两三种不同改法，直接各写一个能跑的版本比一比，拿真实数据告诉我哪个最好；实验定不了的偏好问题再留给我选。
```

### 6. 活太多、想让 AI 自己跑完我过会儿再看时用

适合：批量改文件、全量迁移、长时间调优。

别用：如果 AI 自己都检查不了结果对不对，千万别让它自动循环，不然只会更快地攒出一堆错东西。

```text
我先离开一会儿，你接着往下做，直到【写清最终完成标准】为止。能反悔的小决定你自己定，别中途停下来问我。
按这个规矩跑：每次只改一处、立刻测一次、记一行日志（改了什么、为什么改、测出来什么结果）。没效果的改动直接撤回，卡住了就换思路。
全部跑完后给我一页大白话总结：做了哪些、还有哪些需要我拍板（顺便写上你的建议和风险）。
```

### 7. 老是重复提醒同一个错，或规则越写越长时用

适合：清理越写越长的规则文件或长提示词，或者同一个错已经在对话里纠正了两次以上。

别用：只做一次的临时任务没必要专门整理规则。

```text
帮我检查一下现有的规则文档或长提示词（或者复盘我们最近反复改的错），把每条要求分成三类：
1. 代码里本来就看得出来的（直接删）；
2. 能做成脚本、检查规则或测试自动拦住的（改成自动检查，然后把文字删掉）；
3. 确实只能靠文字交代的（压成一句话）。
剩下要留的文字，拿一个真实任务对比测一下：带着这些字 vs 不带这些字，没明显变好的一律删掉。
```

8. 切回多线程工作忘了做到哪，或者看不懂 AI 一长串技术回复时用

适合：同时开好几个窗口干活、或者 AI 回了一堆黑话你还是没搞懂它到底改了啥、为什么这么选。

别用：刚从头到尾亲自盯完的简单小任务。

```
先别动代码。用简单大白话告诉我，从我上次发消息到现在你改了哪些东西、为什么要按这个方案做（没选另一条路的取舍是什么）

如果有需要我拍板的事，只把能让我做决定的关键背景、证据和你的建议列出来
```

9. 业务流程很绕、怕并发或重试出漏洞，想先画图再查反例时用

适合：订单状态流转、支付退款重试、权限审批流这类逻辑特别绕、最怕出现重复扣款或状态卡死的功能。

别用：简单的静态展示页面或一次性小脚本

```
先别改代码。先把【这个功能】从头到尾的所有状态流转画成一张流程图给我看，确认没漏掉情况；

然后专门针对并发、重试和超时场景，找出哪些地方可能会出现【比如：重复通知 / 重复扣款 / 状态卡死】，给出具体的反例路径，我们确认后再动手改。
```

10. 教完 AI 做一遍事，想让它记住以后每次照着做不走样时用

适合：刚花时间跟 AI 对齐完一套流程（比如抓热点 → 过滤 → 按格式输出），以后要天天复用，不想下次开新窗口又重教一遍

别用：以后大概率不会再用第二次的临时任务。

```
你刚才已经把这件事按我的要求跑通了。现在把我们刚才对齐好的步骤、判断标准、要用的工具、以及最后怎么检查结果，整理保存成一套固定操作模板（Skill）

以后我让你跑这个任务时，直接按这套模板执行，不要每次重新自由发挥。
```

11. AI 汇报说“提速了 40% / 优化好了”，怀疑它在拿假数据糊弄你时用

适合：AI 改完性能或跑完测试后向你报喜，担心它是靠缓存预热、跳过了关键步骤、或者测错了指标出来的“假提升”。

别用：不涉及性能数据对比的纯文案、纯想法发散任务。

```
先别下结论说“变快了”或“改好了”。把测试条件说清楚：
1. 一共跑了多少次、最快最慢分别是多少、测试数据和真实线上情况有什么差别；
2. 排查一遍有没有因为缓存预热、跳过了关键分支、或者测错了指标导致数字虚高；
3. 拿出改动前后完全同条件对比的真实跑分和实际输出给我看。
```

12. 老项目越改越乱，想翻历史记录把废注释和重复坑清干净时用

适合：多人（或多 Agent）改过很久的老代码库，里面到处是临时绕路写法和过时注释，新 AI 老是照抄坏代码。

别用：还在快速搭架子的早期草稿项目，没必要花时间清扫。

```
先别加新功能。去翻一下最近的代码提交记录（git log）、修过的 Bug 和评审意见，找出我们和 AI 反复踩过哪些同样的坑：
1. 把只复述代码的废话注释删掉，把真正重要的提醒改成自动检查规则或类型限制；
2. 找出那些靠临时凑合绕过去的写法，列一个清单告诉我哪些可以直接删掉、哪些需要理顺结构。确认后一小步一小步改，每一步都拿出实跑证据。
```

我认为：模型越强，提示词越短。把“敢提大目标 + 动手前先复述 + 拿实跑结果验收 + 把重复约束写进检查脚本”这四件事做顺，比背任何长模板都管用。

⚠️最后说明：上面这 12 套提示词是我顺着土豆姐（@poteto）的提示词底层逻辑整理和设计的，不一定全对，也不代表土豆姐（@poteto）本人的建议

议大家多去翻翻她的原推文、演讲视频和开源出来的技巧，结合自己的真实任务亲手多捣鼓、多试几轮，摸出来属于自己的东西

以上内容由研究员梭哈.AI [@SUOHA_AI](https://x.com/SUOHA_AI) 独立完成，或许有缺漏，请指正

## 相关页面


