---
title: "写增长的子木：GEO 开源 Prompt Research——让 Agent 一条命令就能用（Skill 里带 MCP 兜底）"
date: "2026-12-29"
source: "X/Twitter"
author: "写增长的子木 (@CoderJeffLee)"
url: "https://x.com/CoderJeffLee/status/2137595626766627065"
coverImage: "../images/coderjefflee-geo-prompt-research-skill/001.jpg"
---

# 写增长的子木：GEO 开源 Prompt Research——让 Agent 一条命令就能用（Skill 里带 MCP 兜底）

> 工具帖（GEO Prompt Research 开源，v0.5.5）。V0.1 版要双击 .command 手动填 API Key，自己都嫌麻烦；现在一条命令在 Codex 等 Agent 里输入即可（npx skills add github.com/JeffLi1993/aeo-prompt-research --skill prompt-research）。本地两个工程：prompt-research-web（在线版，页面/免费额度/Cloudflare 任务调度/报告存储）与 prompt-research-core（开源研究引擎：读网页/提取主词/扩词/去重/判断搜索意图/按 Topic 聚类，Skill+MCP+CLI 一起放出）。用 Bug 举例为什么要拆：自己站跑只剩 20 条，查接口记录发现 Google 自动补全给 15 条一条都没进报告——原来为找长尾词写了个「不够 6 个单词就扔掉」的限制，接口钱花了最相关的词也没了；v0.5.5 改成先合并各来源去重，100 条以内先不按长度筛。取数据 API 单独抽成 Provider（数据源适配层，默认接 Sandbase，配 Key 就能用，以后接自己的数据源按接口写适配器，去重/分类/聚类不用改）。装 Skill 不必装 MCP：项目已配 MCP 就通过它发起任务/查进度/取结果，没配 Skill 自带能本地跑的脚本直接调同一模块（Node 20.19+）。同一份报告还能干嘛：站内内容（AI Slides 已支持上传 PDF 就补入口露出来；单独做了转换器藏在编辑器里就考虑独立落地页）、外链建设（找 NotebookLM alternatives 作者写对比，看哪篇漏了「从研究资料直接做成 Slides」）、PR/内容营销渠道。选开源求长青：拿自己站跑才发现六词限制多离谱，碰到某类问题没采到/分错意图，把词丢 GitHub 或直接改代码提 PR。

<!-- more -->

GEO 的 Prompt Research 开源了。V0.1 版我自己都嫌弃，当时装完 Skill，居然要我双击一个 .command 文件、手动填 API Key。我自己都嫌麻烦，谁还愿意用啊。

现在改成了一条命令，在 Codex 等 Agent 里输入即可：

```bash
npx skills add https://github.com/JeffLi1993/aeo-prompt-research --skill prompt-research
```

最早做网页版，想得很简单。你给我一个 URL，我帮你看看这个 Topic 下，大家会怎么搜，AI 联网又会搜些什么，再按主题和搜索意图分好组。

真到开源的时候，我想多做一步。能不能让你在自己的项目里，跟平时干活的 Agent 说一句话，跑完接着干？

![](../images/coderjefflee-geo-prompt-research-skill/002.jpg)

如果这个项目对你有用，或者你也想看看它接下来会长成什么样，欢迎去 GitHub 点个 Star ⭐。自己跑一跑、提个 Issue，或者把它分享给正在做 GEO 的朋友，也都欢迎。

开源地址：[https://github.com/JeffLi1993/aeo-prompt-research](https://github.com/JeffLi1993/aeo-prompt-research)

## 一、这次开源，我把哪部分拆出来了？

现在我本地就两个工程：

- prompt-research-web，跑在线版。页面、每天的免费额度、Cloudflare 上的任务调度、报告存储，都放这里。地址：[https://promptresearch.online/](https://promptresearch.online/)
- prompt-research-core，也就是这次开源的 Prompt Research 研究引擎。从读网页、提取主词，到扩词、去重、判断搜索意图、按 Topic 聚类，整套研究逻辑都在里面。Skill、MCP 和命令行也一起放出来了。地址：[https://github.com/JeffLi1993/aeo-prompt-research](https://github.com/JeffLi1993/aeo-prompt-research)

拿这两天修的一个 Bug 举例，就知道为什么要这么拆。

我用自己的站跑 prompt research，最后只剩 20 条。查接口记录发现，Google 自动补全给了 15 条，却一条都没进报告。原来我之前为了找长尾词，写了个限制：不够 6 个单词就扔掉。结果接口钱花了，最相关的词也没了。

![](../images/coderjefflee-geo-prompt-research-skill/003.jpg)

v0.5.5 改成了：先合并各来源并去重，100 条以内先不按长度筛，交给后面判断相关性。

取数据的 API 则单独抽成 Provider，也就是数据源适配层。现在默认接 Sandbase，配置一个 Key 就能用；以后接自己的数据源，只需按接口写适配器，后面的去重、分类、聚类都不用改。

## 二、装个 Skill，为什么还要折腾 MCP？

其实可以不装 MCP。

如果你的项目里已经配了 MCP，Skill 就通过它发起任务、查进度、取结果。没配也没关系，Skill 自己带了能在本地跑的脚本，直接调同一个模块。

准备好 Node.js 20.19+ 和 npm，装 Skill 就这一条命令。

```bash
npx skills add https://github.com/JeffLi1993/aeo-prompt-research --skill prompt-research
```

没配，第一次会在本机浏览器打开一个输入框，填完 Key，刚才的任务接着跑。福利，新注册 key，送 5 刀，能跑几个报告了 ～

我拿 OpenArt 的生图页试了下，在 Codex 里就发了个页面地址。

![](../images/coderjefflee-geo-prompt-research-skill/004.jpg)

跑完看报告，你就会发现真有意思。

![](../images/coderjefflee-geo-prompt-research-skill/005.jpg)

你可以顺着报告，让 Codex 帮你把现有页面的问题找出来，或者看看需要新增哪些页面。

这就是我想把它做成 Skill 的原因。这个开源项目负责把问题找出来。你的 Agent 能读到项目代码、产品文档和知识库，就有条件把答案也找出来。

## 三、同一份报告，还能拿来干嘛？

再看另一个项目 youmind.com。下面这张图里，PDF to PPT 出现了两次。

![](../images/coderjefflee-geo-prompt-research-skill/006.jpg)

一处建议补到已有的 AI Slides 页面里，另一处又建议单独做个 PDF to PPT 专题页。

做站的朋友应该很熟悉这个纠结。到底改老页面，还是开新页面？

我会让 Agent 先翻一下项目里的路由和页面，看看现状再定。如果 AI Slides 已经支持上传 PDF，进去就能转，那先把入口露出来，补个转换前后的例子。要是项目里单独做了个转换器，一直藏在编辑器里，那就值得考虑给它一个独立落地页。

站内内容可以这么干，外链建设呢？PR 呢？

- 做外链，拿图里的 NotebookLM alternatives，找找哪些作者写过这类对比。把文章和自己的产品文档放一起看，哪篇漏了「从研究资料直接做成 Slides」这个场景？有现成案例的话，就拿这个去跟作者聊。
- 做 PR 呢？
- 涉及到内容营销的各个渠道，是不是都可以考虑起来？

![](../images/coderjefflee-geo-prompt-research-skill/007.jpg)

这些活儿，你最清楚手上有哪些资料。把研究结果放回自己的项目里，Agent 才好接着往下做。

## 四、小结

![](../images/coderjefflee-geo-prompt-research-skill/008.jpg)

选择开源还有个原因，我希望这个项目能长青。

我拿自己的站跑，才发现前面那个六个单词的限制有多离谱。你拿自己的产品跑，可能会发现某类问题压根没采到，或者明明是去找某个品牌，结果给分到了购买意图里。

碰到这种情况，把那条词和你觉得应该怎么分丢到 GitHub 上，就很有用。愿意动手的，也可以直接改项目代码，提个 PR。大家一起把它磨好～

我的初心挺简单的。看到有趣、有用的想法就动手做。享受过程，顺手分享，不强求商业化 ～

如果这个项目对你有用，或者你也想看看它接下来会长成什么样，欢迎去 GitHub 点个 Star ⭐。自己跑一跑、提个 Issue，或者把它分享给正在做 GEO 的朋友，也都欢迎。

开源地址：[https://github.com/JeffLi1993/aeo-prompt-research](https://github.com/JeffLi1993/aeo-prompt-research)

## 相关页面

- [[sources/digitalli509-bing-webmaster-tools-seo-geo-5]]
- [[sources/xuliang198241-viral-topic-distill-tool]]
