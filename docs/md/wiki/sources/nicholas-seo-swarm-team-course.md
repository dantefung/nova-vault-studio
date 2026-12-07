---
title: "Nicholas Dulait：Gemini 4 Neon SEO 工程全套实战课——搭一支 AI SEO 战队（译）"
date: "2026-12-06"
source: "X/Twitter"
author: "Nicholas Dulait (@NicholasDulait) / shadouyoua 译"
url: "https://x.com/shadouyoua/status/2129455318744932846"
coverImage: "../images/nicholas-seo-swarm-team-course/001.jpg"
---

# Nicholas Dulait：Gemini 4 Neon SEO 工程全套实战课——搭一支 AI SEO 战队（译）

> 译介 ChatSEO 联创的 SEO 战队实战课：11 月 18 日起 Neon 能在 Antigravity 独立拉战队——Neon 规划、Hydrogen 跑腿、独立核验员验货。以越野跑鞋独立电商贯穿案例。核心两开关：Orchestrator（会话内绑定规划+执行模型）与 /swarm（升级成有名字、共享任务板的战队）。步骤：网站独占独立工作区→挂 ChatSEO MCP 喂真实 Search Console 数据（不给数据就是四倍速批量生产猜测）→Neon 拍板/Hydrogen 跑腿→写死三份团队规章→拆得开不撞车的施工简报→/swarm 拉战队→核验员像 Google 一样逐页验收→外挂工具。GSC 实测增长案例：累计点击 10.3 万/展示 1290 万/均排 7.7。9 张配图。

<!-- more -->

原作者：Nicholas Dulait（[@NicholasDulait](https://x.com/NicholasDulait)，ChatSEO 联合创始人）[https://x.com/NicholasDulait/status/2128793177666593131](https://x.com/NicholasDulait/status/2128793177666593131)

这套配置，换作以前我愿意直接掏钱请专业代理商帮我搭。

现在你免费就能拿到全套方案，趁同行还没反应过来赶紧先搭起来。

从 11 月 18 日起，Gemini 4 Neon 已经能在 Google Antigravity 里独立拉起一整支战队：Neon 负责做规划，成本更低的 Hydrogen 工人负责跑腿干活，独立核验员会在你看到成品前先帮你把关验货。

全网所有人都在拿这支战队做 App、写小游戏、渲染炫酷演示视频，却几乎没人把枪口对准那件每个月都能稳稳进账的硬生意：让你的网站在 Google、ChatGPT 和 Claude 里被潜在客户搜到。

![图注：Google Search Console 实测增长案例一：接入数据驱动流程后，累计点击 10.3 万、展示 1,290 万，平均排名升至 7.7。](../images/nicholas-seo-swarm-team-course/002.jpg)

这就是完整落地课程：独立工作区、四个分工席位、团队必读的三份核心文件、/swarm 启动指令、核验员机制、交接文档与常用斜杠命令，全部奉上。

文里的每一条提示词都可以直接复制即用。

整篇课程用一家卖越野跑鞋的独立电商店铺作贯穿案例，主攻「trail running shoes（越野跑鞋）」及周边长尾词群。实操时直接替换成你自己的网站即可。

建议先收藏。这套流水线搭好一次，后面做每一个关键词词群都能无限复用。

动手前先搞清楚两个核心开关：

- Orchestrator（总编排）：在单个会话里把规划模型和执行模型绑定成搭档。
- /swarm（蜂群）：把当前会话升级成一支有明确名字、共享任务板的协作战队。

这两个开关缺一不可。

### 01 / 给你的网站划出一块独立工作区

一支没有围栏约束的 SEO 战队，迟早会顺手改掉一堆根本没人让它动的文件。

打开 Antigravity 桌面端，先新建一个空文件夹，比如叫 trail-shoes-seo，然后点击 New Project -> Add Folder 选中它。

一个网站独占一个文件夹。 千万别把两个网站混塞进同一个项目，因为战队会把目录里的全部文件当成上下文一股脑读进去。

文件夹里放什么，取决于你的建站方式：

- 代码/静态文件建站（Next.js、Astro、Hugo、Markdown 博客）：直接把代码仓库克隆进这个文件夹，让战队直接修改真实页面文件。
- CMS 建站（Shopify、WordPress、Webflow）：让战队把每个页面写成 Markdown 文件存进 pages/ 目录，你把验收通过的成品直接粘进 CMS 后台即可。

入口权限看套餐：Antigravity 里的 Neon 面向付费 Google AI Pro 与 Ultra 订阅开放。习惯用终端的话，按官方指引装好 CLI，在文件夹里直接敲 agy 就能启动。

### 在招人干活前，先给战队插上「SEO 大脑」

Neon 天生并不知道每个月有多少人搜「trail running shoes」，也不知道你网站上哪张旧页面已经在拿点击了。

你硬问，它只会凭记忆瞎编。给一支战队喂进猜测，它只会以四倍速度批量生产猜测。

所以我们先给团队挂上 ChatSEO MCP，让每一位工人都能实时调取你自己的 Search Console 数据、真实搜索量以及线上实时搜索结果页。把它写进 Antigravity 的 MCP 配置里：

```
{
  "mcpServers": {
    "chatseo": {
      "serverUrl": "https://api.chatseo.app/mcp"
    }
  }
}
```

从这一刻起，战队做出的每一项决策都有真实数据托底。

### 02 / 让 Neon 拍板规划，让 Hydrogen 跑腿干活

昂贵的深度思考额度必须花在决策上，而 SEO 里真正需要拍板的决策其实极少：

哪个搜索词归哪个页面打、这张页面必须包含什么内容才能干翻前三名、眼前这份草稿够不够格上线。

剩下的全是大量阅读和跑腿活：抓页面、拉搜索结果、核对链接有没有死链。这些全交给 Hydrogen。

我们客户跑出增长曲线靠的也是同一套逻辑：所有决策全部基于自己的 Search Console 真实数据，绝不靠模型脑补。

![图注：Google Search Console 实测增长案例二：2026 年 1 月起改用真实搜索数据决策后曲线陡升，累计点击 9,130 次、平均点击率 3.2%、平均排名 8.7。](../images/nicholas-seo-swarm-team-course/003.jpg)

在桌面端打开 Settings -> Models -> Orchestrator Settings：

- Planner（规划者）：Gemini 4 Neon，思考档位选 High。
- Executor（执行者）：Gemini 4 Hydrogen。

然后在对话框下方选中 Orchestrator。

Google DeepMind 的 Philipp Schmid 建议日常 Agent 任务用 High，只有极难推理才切 xhigh。起步老老实实用 High 就行；在动念头拉高档位之前，先查查到底是什么卡住了团队。卡住团队的多数时候是缺真实数据，跟模型够不够聪明关系不大。

在 CLI 里，用 /model 选中 Orchestrator。这套组合自带固定推理预算，在里面敲 /effort 不会生效。

你马上要拉起的这支战队有四个席位：

1. Coordinator（总协调 · Neon）：掌管全局计划，决定哪个词对应哪个页面，裁决所有分歧，独占共享文件写入权。
2. Research worker（调研工人 · Hydrogen）：拉取搜索词、线上排名前 10 的结构，以及 ChatGPT 和 Claude 目前对每个问题的回答，全部整理写进 research/ 目录。
3. Page worker（写稿工人 · Hydrogen）：只负责撰写和修改分配给自己的 pages/ 页面，其余文件一概不碰。
4. Verifier（独立核验员）：像真实访客和 Google 爬虫一样逐页打开审查，跑完硬核检查清单，把每一处不达标的问题打回给对应页面负责人。

![图注：四人 AI SEO 战队分工图：Neon 总协调定计划并独管内链与站点地图，两个 Hydrogen 工人分别承包调研与写稿，核验员逐页跑完 8 项检查再放行。](../images/nicholas-seo-swarm-team-course/004.jpg)

配两名一线工人就够了，千万别一口气拉五个。 每多加一名工人，就多了一双同时改写文件的手，互相覆盖冲突的风险直线飙升。

### 03 / 派第一个任务前，先把团队规章写死

Agent 读冗长的项目说明书，跟人类一样只会一目十行扫过去。

Schmid 总结的 Neon 实战习惯也是同一个道理：常驻规则尽量短小精悍，可复用的操作流程挪进 Skills，最终渲染出来的页面一定要亲眼验收。

所以我们给店铺只配三份文件，每份只干一件事：

- AGENTS.md：存永远不变的长期铁律。
- BUILD.md：存当前这个词群的施工契约，每一轮都会重写。
- SKILL.md：存核验员专用的审查标准与流程。

![图注：团队运行依赖的三份核心文件：AGENTS.md 管长期铁律，BUILD.md 管本轮专题契约，SKILL.md 管核验员的 8 项审查清单。](../images/nicholas-seo-swarm-team-course/005.jpg)

在项目根目录创建 AGENTS.md：

```
# Trail Shoes SEO team

Site: an online shop selling trail running shoes, EU shipping.

Standing rules
1. Every SEO decision starts from ChatSEO data (Search Console,
   volumes, live results). Never guess a search volume or a ranking.
2. One search intent = one page. Before creating a page, check
   that no existing page already targets it.
3. Never invent a fact, a price, a spec or a review. Unverified
   facts get [CHECK] and the verifier blocks the page.
4. Every page carries at least one thing the top 3 results don't
   have: our own photos, our own test, a real spec table.
5. Workers only edit the files the coordinator assigned to them.
6. The coordinator owns the internal link map and the sitemap.
7. A page is done when the seo-check skill passes. Not before.
```

第 4 条铁律，就是决定这支战队产出的是高价值内容还是垃圾站群的分水岭。

我们自己用 Claude Code 跑 SEO 用的也是完全相同的规章体系，完整配置可以看我之前那篇长文（56 万浏览）：[My chief of SEO, claude code opus 5.5](https://x.com/NicholasDulait/status/2104488222575190439)。

接着把核验方法保存为 .agents/skills/seo-check/SKILL.md：

```
---
name: seo-check
description: Review a page before it ships. Use on every page the
  team creates or edits.
---
For each page in pages/:
1. Title under 60 characters, contains the target search.
2. One H1. The first two sentences answer the search directly.
3. Answers every question in research/<page>/questions.md.
4. Has the original element named in BUILD.md, on the page.
5. Every internal link resolves. At least 3 pages link to it.
6. Product schema or FAQ schema is valid JSON-LD.
7. No [CHECK] left. No claim without a source or our own data.
8. Renders on desktop and on a phone-sized screen.
Report: page, check number, what you saw, which worker owns it.
```

放好这两份文件后，务必新开一个干净对话，先问它一句「当前加载了哪些项目规则和 Skills？」。如果它的回答里没出现 seo-check，核验员后面绝对不会去跑它。

### 04 / 写一份拆得开、不撞车的施工简报

如果你只甩给团队一句「帮我做越野跑鞋的 SEO」，最后只会收获四个 Agent 埋头把同一件事重复干四遍。

在任何人动笔写一个字之前，先把「完工长什么样」定死。对这家跑鞋店来说，完工标准有五条：

- 词群里每个搜索意图只对应唯一一张页面，绝不允许两张页面自相残杀。
- 每张页面的头两句话必须直接回答用户的搜索问题。
- 每张页面都必须落地我们承诺的原创要素：我们自己拍的湿岩防滑实测与实拍图。
- 品类主页面链接到每一篇指南页，每篇指南页反向链回品类页。
- 把今天 ChatGPT 和 Claude 对这批核心问题的回答原样存档，方便 28 天后对照验收。

把下面这段提示词直接粘进项目对话里：

```
Using ChatSEO, pull every search around "trail running shoes"
for our site: volume, our current position and page if any,
and the top 3 results for each.

Group the searches by intent. Then propose BUILD.md:
- one row per page: target search, page type (category, guide,
  comparison), new or existing URL, owner (research or page
  worker)
- the original element each page carries
- the acceptance cases above
- the shared files and their single owner

Don't edit anything yet. Show me BUILD.md for approval.
```

批复之前，务必亲眼审一遍它给出的文件归属地图。

调研工人独占 research/，写稿工人独占 pages/，总协调独占内链映射表和站点地图。凡是出现「一份共享文件挂了两个负责人」，那里必定发生 Agent 互相覆盖代码的惨案。

![图注：BUILD.md 归属映射表示例：每个搜索意图只对应一个页面、一位唯一负责人以及一项竞品抄不走的原创要素，共享文件严禁双人共管。](../images/nicholas-seo-swarm-team-course/006.jpg)

要是两个搜索词看着像该归进同一张页面，总协调必须在任何工人开工前就在 BUILD.md 里拍板定案。

关键词内部互相蚕食其实是规划失误：在这里抓出来零成本，拖到三个月后才在 Search Console 里发现就晚了。

### 05 / 用 /swarm 拉起整支战队

单开 Orchestrator，你只拥有一位规划师和一双手；敲下 /swarm，你才真正拉起一整支战队。

批准 BUILD.md 之后，在输入框里键入 /swarm，从自动补全列表选中它，然后把下面这段简报接在后面发出去：

```
/swarm Build the trail running shoes cluster from BUILD.md.

Team:
- coordinator: Gemini 4 Neon. Keeps BUILD.md current, assigns
  files, settles conflicts, owns links.json and the sitemap.
- research: Gemini 4 Hydrogen. Writes research/<page>/ for every
  page: searches, top 3 outlines, questions people ask, what
  ChatGPT and Claude answer today. Uses ChatSEO for all data.
- pages: Gemini 4 Hydrogen. Writes pages/<page>.md from the
  research folder. Edits only its assigned files.
- verifier: runs the seo-check skill on every finished page and
  reports failures to the owner through the coordinator.

Start with the category page and 2 guides. Stop when the
verifier passes all 3, then report.
```

一定要在简报里点名写清 Hydrogen。 工人默认会继承主对话的模型，而这里我们是刻意要把繁重的阅读和撰稿分摊给便宜模型。

从总协调的回复里点开 Swarm 面板（CLI 里敲 /swarm board）。

任务板上会实时摊开每一份派单、提问和验收报告。待命中的工人没被唤醒前零 Token 消耗，所以写稿工人等调研结果期间压根不会白烧你的额度。

工人默认共享同一个工作区，在第一笔文件写入落地前，扫一眼任务板确认每份文件都只挂了一位负责人。

首轮试跑只做 3 个页面，别一上来就铺 30 页。 这一轮检验的是战队默契，先别急着吃下整个词群。

### 06 / 让核验员像 Google 一样逐页验收

只躺在 Markdown 文件里看着工整的页面，从来没经受过真实世界的检验。

核验员必须像真实访客和 Google 爬虫那样，从四个维度把每张页面验个底朝天：

- 实机渲染：同时检查桌面端和手机端屏幕，参数表不能撑破版面，图片全部正常加载，购买按钮一眼可见。
- 直击答案：开头两句话必须正面回答核心搜索词，废话铺垫直接打回。
- 竞品对照：调 ChatSEO 页面审计跟线上前三名逐项比对，列出前三名覆盖了、我们却漏掉的要点。
- 结构化合规：JSON-LD 结构化数据校验通过，Title 和 H1 严丝合缝对齐简报，每一条内链都能正常跳转。

一份真正管用的缺陷报告应该长这样：

```
FAIL  pages/best-trail-shoes-wet-rock.md  (owner: pages)
Check 4: the wet-rock grip test promised in BUILD.md is not on
the page. The page says "excellent grip" with no test, no photo.
Check 2: the first paragraph is about the brand history. The
search is "best trail running shoes for wet rock".
Fix: put the test table and 2 photos above the fold, rewrite the
opening to name the 3 shoes that passed.
```

这只是示范样本，实战里你的核验员会如实汇报它亲眼抓到的问题。

所有返工指令一律经由总协调派发，绝不绕过总协调直接喊工人：

```
Coordinator: route each verifier failure to the page's owner.
After the fix, have the verifier re-run seo-check on that page
only. Don't mark the page done until it passes all 8 checks.
```

要是核验员因为缺少浏览器或断网导致某项跑不了，它会明确报出哪一项被阻塞，并告诉你自己手动核查的步骤。

我们晒出的每一份实战成绩，背后都钉着同一条铁律：绝不凭模型嘴上一句「写好了」就放行上线。

![图注：Google Search Console 实测增长案例三：坚持所有页面必须通过核验员放行后，2025 年 9 月底起持续走高，累计点击 1.17 万、平均点击率 4.9%。](../images/nicholas-seo-swarm-team-course/007.jpg)

### 为什么我绝不放过任何一条绕开核验员的内容？

做 ChatSEO 之前，我和搭档 Paul 曾一起做过一个商业计划书生成器网站。

当时的市场机会千真万确：成千上万的精准搜索量，竞争极低，用户掏钱意愿极强。

我们上线极快，发文也极快，可全程没人把关去问一句「这张页面到底有没有提供读者在别处拿不到的增量价值」。

结果呢？那个站从未拿过排名。连涨得慢都算不上，是彻底零排名。

2024 年 3 月，Google 把「规模化内容滥用（Scaled Content Abuse）」正式写进了反垃圾政策，不管内容是自动化生成、纯人工撰写还是人机混合，一视同仁。

高产本身压根不违规。真正踩红线的，是只为蹭排名批量生产、却给读者零新增价值的空壳页面。

蜂群战队天生自带高产基因，而核验员，就是把整支战队死死按在合规红线以内的最后一道保险丝。

全部通过之后，你至少要亲手点开一张成品页面自己读一遍。 核验员只是帮你把关的第一位读者，绝不能替代你当最后一位读者。

![图注：四步核验闭环：写稿工人交稿 → 核验员实机渲染并比对前 3 名 → 总协调把问题精准退回负责人 → 只重查修改页直至 8 项全绿。](../images/nicholas-seo-swarm-team-course/008.jpg)

### 07 / 给战队配齐文件夹之外的外挂工具

最终赢下排名的页面，往往藏着别人抄不走的一手料。

Google 推出了实验性的 Gemini API 命令行工具 gemini-api，让带 Shell 权限的 Agent 顺手多出几样狠活：分析各类文件、生成图片与音频，以及带权威信源链接的 Deep Research 深度调研。

注意它走你单独的 Gemini API 项目计费，跟 Antigravity 订阅额度分开算账。交互式配置时去 Google AI Studio 生成密钥，千万别把密钥放进项目文件夹里。

花钱调 API 之前，先把具体交付物框死。对跑鞋店来说，这三笔钱花得最值：

- 复核 BUILD.md，揪出我们漏写的验收用例。
- 跑一份带真实来源的 Deep Research，深挖越野跑者在湿滑岩石路面最真实的防滑吐槽，直接喂给指南页的问答板块。
- 为对比测评页生成一张干净清晰的鞋底齿纹结构示意图。

给总协调下达一份边界清晰的限定派单：

```
Coordinator: use gemini-api for these 3 jobs only:
1. Review BUILD.md for missing acceptance cases. Add none
   without my approval.
2. Deep Research on wet-rock grip complaints. Save sources to
   research/wet-rock/sources.md.
3. One lug-pattern diagram for pages/trail-shoes-comparison.md.
Show me every generated file before it goes on a page.
```

每一份生成的文件，放上页面前都必须亲眼打开检查一遍。调研摘要或许会帮你挖出新问题，但最终页面有没有真把问题答透，还得靠核验员去盯。

### 别人永远抄不走的核心资产

蜂群战队唯一生成不出来的东西，就是你自己手里的一手实证。

放到这家跑鞋店里，就是那场湿岩防滑实测：五双跑鞋、一块淋湿的岩板、每双鞋跑满十趟后的鞋底实拍特写。

把这批原始素材喂给战队，并在简报里点名要求围着它写，团队就会围绕实测数据搭起整张页面，彻底告别空洞形容词堆砌。

要是你的简报只含糊写一句「帮我写一篇很棒的对比测评」，战队就只能硬着头皮编造事实，最后被核验员全线拦截。

### 08 / 存好交接文档，把打分权交给 28 天后的 Search Console

每轮都从零开跑的战队，只会把上一轮踩过的坑原封不动再踩一遍。

Schmid 每逢任务切换阶段，都会强制生成显式交接文档（handoff）。趁着上下文里还存着完整运行状态，立刻把下一轮用得上的经验沉淀落盘。

一轮任务验收通过后，马上粘进这段收尾指令：

```
Write handoff/2026-12-trail-shoes.md:
- pages shipped (URL, target search, original element)
- pages blocked and why
- checks that failed most, and the rule that would prevent it
- decisions the coordinator made that aren't in AGENTS.md
- what ChatGPT and Claude answered for our 5 main questions
  today, word for word, with sources if they cited any
- the date to re-check: 28 days from publication
```

长期不变的铁律放进 AGENTS.md，单轮施工的细节留在对应的交接文档里。

顺手给每一轮记下几个基础指标：耗时、出动工人数、模型选型、未通过检查项以及界面显示的额度消耗（订阅额度和 Gemini API 账单分开记录）。

等到页面上线满 28 天，真正的考官才正式进场打分：

- Google 考场：去 Search Console 拉取每一条新 URL 的点击量、展示量与平均排名。
- AI 搜索考场：拿着同一套 5 个核心问题再去问 ChatGPT 和 Claude，跟交接文档里留存的原始回答逐字对比。你的店铺现在被点名了吗？你的页面被列进引用信源了吗？

![图注：28 天真实成绩单复盘流：上线当天留存交接文档与 AI 回答基线，28 天后用 Search Console 和 ChatGPT/Claude 重测结果反哺下一轮 BUILD.md。](../images/nicholas-seo-swarm-team-course/009.jpg)

关于 AI 搜索引用这套验收打法本身就是一整套独立课题，我们留到下一篇细拆。

切记：只有当你确实冒出另一件完全独立、归属清晰的新工作时，才考虑扩编加人。凡是要通改全站页面的大动作，先让总协调排好先后顺序再分派任务。

### 09 / 贴在键盘旁边的 10 条斜杠命令

你完全不用死记硬背整个 Antigravity，吃透下面 10 条命令和各自出场时机就够打全场：

- /plan：先通读项目并起草计划再动手改代码。每开一个新词群之前必跑。
- /grill-me：让 AI 一次只问你一个问题，把模糊需求盘清楚。写 BUILD.md 最快的方法。
- /swarm：按明确角色和核验员拆开并行作战。
- /browser：交由浏览器做实机渲染检查、截图和实时搜索结果页核对。
- /boost：遇到硬骨头时触发多轮深度推理与反复核验（付费套餐可用）。
- /teamwork：跨里程碑统筹大型工程，适合整站迁移这类大项目，做单个词群用不上（付费套餐可用）。
- /btw：在团队埋头干活的同时，开一个只读分支顺手问个旁支问题，不打断主线。
- /compact：压缩存档对话历史，腾出宝贵上下文空间。
- /learn：把你刚才的一次人工纠偏，提炼成待你批准的新规则或新 Skill。
- /antigravity-guide：直接对照官方文档查询产品用法。

如果平时在 CLI 里干活，再顺手记五个快捷指令：/swarm board 打开任务板、/context 看上下文占用、/usage 查模型额度、/diff 看文件改动、/resume 续上历史会话。

下面三条日常高频提示词建议随手存好：

梳理下一个新词群：

```
/grill-me I want to build the next cluster around "<search>".
Ask me one question at a time until BUILD.md has every page,
owner, original element and acceptance case. Then write it.
```

按已批复方案开跑蜂群：

```
/swarm Build BUILD.md with the same 4 roles as last run.
Read handoff/ first and apply every rule it proposes.
```

把本轮经验沉淀进下一轮：

```
Write the handoff for this run, then propose any rule from it
that belongs in AGENTS.md. Don't edit AGENTS.md without my yes.
```

五个帮你少踩废跑的小习惯：

- 每位工人必须拿到独占目录和可被核验员验证的具体产出。
- 工人卡壳时，点名告诉总协调是哪位工人卡在什么问题上。
- 敲 /compact 压缩对话前先把交接文档落盘（/compact 不会碰你的项目文件）。
- 顺嘴问的杂题全扔进 /btw，真正决定网站改动的拍板留在主对话。
- 每次 /learn 吐出新规则提案，先筛掉那些只适用于上一轮特定词群的临时细节。

### 10 / 跑通首轮之后，马上交给战队的 5 项后续任务

只要第一个词群顺利通关，同一支战队、同一套文件，就能把中小网站绝大部分 SEO 日常全接管下来：

- 攻下一个词群：原班人马，换一张新 BUILD.md。比如跑鞋店下一轮就打「waterproof trail shoes（防水越野跑鞋）」。
- 老页面衰退大扫除：从 Search Console 揪出过去 3 个月掉流量最狠的页面，逐页给出明确处方：翻新重写、合并跳转还是按兵不动。
- 高转化竞品对比页：针对用户真实搜索的「品牌 A vs 品牌 B」组合做对比页，每张页都塞进你自己的实测。
- 全站内链重塑：让总协调重画内链地图，确保每一张赚钱的核心转化页都能吃到高排名指南页导过来的权重。
- AI 搜索答案巡检：让调研工人拿着买家常问的问题轮番去问 ChatGPT 和 Claude，拉出一张「竞品被点名、你却榜上无名」的缺口清单。

拿这条衰退排查提示词改改就能直接用到你自己网站上：

```
Using ChatSEO, find the 10 pages on my site that lost the most
clicks over the last 3 months. For each, give a verdict:
refresh, merge into another page, or leave alone, with the
reason from the data. Write it as BUILD.md for the team.
Don't edit any page yet.
```

如果你还想看这套打法在 Claude 端的全套提示词，全部收在我阅读量最高的那篇长文里（95 万浏览）：[How to use Claude Opus 5.5 for SEO so well it feels illegal](https://x.com/NicholasDulait/status/2108212094214529135)。

### 把话说在前面：这套方案的局限与我的幸存者偏差

写实战教程必须交底，以下六点风险提前说清：

- Neon 才刚满两周：它是 11 月 18 日才刚发布的。本文晒出的流量增长全部来自我们长期在跑的同一套流程，现在拆给了四名 Agent 协作，并非 /swarm 跑两周就凭空变出的排名。
- Antigravity 细节更新很快：菜单路径、任务板和斜杠命令均以 Google 当前文档为准，gemini-api 也仍标着实验阶段。养成固定习惯前先确认最新版本行为。
- 强依赖付费订阅：Antigravity 里的 Neon 和 Orchestrator 需要 Google AI Pro 或 Ultra 套餐；纯免费账号只能拿这篇当架构参考来读。
- 跑鞋店只是教学样板：越野跑鞋店、湿岩测试和词群拆分都是为了让提示词更具体，并非真实客户案例。落到你自己的网站上，出问题的环节会不一样。
- 我们自带冷启动光环：我的搭档 Paul 是法国知名度极高的 SEO 专家，我们早期的不少外链源于业内口碑。一个 Google 还没建立信任的全新域名起步必然更慢，四个 Agent 变不出跳过信任周期的魔法。
- 边界判断：我非常笃定这套「契约 → 战队 → 核验员 → Search Console 验收」的先后顺序放之四海而皆准；但对于总共只有 20 张页面的小网站，四名 Agent 到底能不能打赢一个极其细心的真人，我持保留态度。

### 你的第一周实战排期表

- Day 1：建好独立文件夹，配好 Neon 规划 + Hydrogen 执行，接通 ChatSEO MCP。
- Day 2：写好 AGENTS.md 和 seo-check Skill，新开干净对话确认两份文件全部成功加载。
- Day 3：针对第一个词群跑出 BUILD.md，亲眼审完文件归属表再批准。
- Day 4：敲 /swarm 先跑通前 3 张页面，逐条细读核验员的每一份缺陷报告。
- Day 5：自己点开成品页面终审，上线达标页面，落盘交接文档，在日历里定好 28 天后的复盘提醒。

务必严格按这个顺序走，因为每一步都踩在上一步的地基上。

接通真实数据，写死规章制度，签好施工契约，拉起蜂群战队，然后放手让核验员对不合格的页面大声说不。

## 相关页面

- [[sources/shadouyoua-gemini-neon-8-step-agent-army]]
- [[sources/kkkeric-5-ai-employees-seo-automation]]
