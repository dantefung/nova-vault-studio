---
title: "soragoto：ripgrep 里的狠活——字面量优化与 SIMD 预筛选"
date: "2026-12-04"
source: "X/Twitter"
author: "@__soragoto__"
url: "https://x.com/__soragoto__/status/2128688766932144523"
---

# soragoto：ripgrep 里的狠活——字面量优化与 SIMD 预筛选

> 从「在 AGENTS.md 里强行提醒 agent 用 rg 不用 grep」聊到 rg 内部的狠活：① 内置每个字节出现频率表，从待搜字符串挑两个相对罕见字节，用 SIMD（一条指令同时处理多份数据）批量预筛选，再回来完整比较；② 若 SIMD 预筛选反而劣化性能，rg 会自己把它关掉；③ 遇到 `rg '[A-Z]+114514'` 这类正则，rg 可能不做正则而是先直接字符串搜 114514，再对命中位置跑正则。作者称这些只是九牛一毛，附 BurntSushi 的两篇资料（regex-internals 字面量优化、memchr 算法）；并提醒别小看 grep，字符串搜索领域随便抓个知名工具都是神仙打架。

<!-- more -->

相信你已经经常在你的 AGENTS.md 里强行提醒你的傻 agent 有 rg 就用 rg 不许用 grep 了

但是你知道 rg 这个命令里究竟有多少狠活吗……一个一个讲的话，基本全是我自己也看不懂的字符串黑魔法，所以我只说看起来比较狠而且容易懂的地方

比如你在搜索某个字符串的时候，它自己内置了一张每个字节出现的频率表，利用这张表，它从你要搜的字符串中挑两个相对罕见的字节，然后用 SIMD（这玩意让 cpu 用一条指令同时处理多份数据，也是个性能优化黑魔法） 批量检查，再回来把检查结果完整比较，哦它还有更狠的，它在用 SIMD 预筛选时候，如果它发现自己反向优化性能了，它还会把这玩意给关了……

还有，你写了个 rg '[A-Z]+114514' ，有时候你的 rg 会觉得老实跑正则很枯燥吧，它选择直接字符串搜索 114514 然后把搜索命中的位置拿出来跑正则……

上面写的这几个在这玩意的狠活里十不足一

如果你真有兴趣看看这些玩意究竟还有什么大狠活的话，或许可以看看这些地方，作者的博客里还有很多相关知识，不过看起来的确非常枯燥就是了……

https://burntsushi.net/regex-internals/#literal-optimizations

https://github.com/BurntSushi/memchr#algorithms-used

不过不要因为这个就小看了 grep

grep 里的狠活也不是我这种菜比能看明白的，字符串搜索领域随便抓个有点知名度的东西都是神仙打架……

## 相关页面

- [[sources/9hills-ai-coding-patterns-and-antipatterns]]
