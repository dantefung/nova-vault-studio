---
title: "qizong007：Herdr / Orca / T3 Code / Paseo 横向实测，最终选 Paseo"
date: "2026-12-02"
source: "X/Twitter"
author: "@qizong007"
url: "https://x.com/qizong007/status/2128112814934122740"
---

# qizong007：Herdr / Orca / T3 Code / Paseo 横向实测，最终选 Paseo

> 实测大半个月四款 Agent 编排客户端后的选型记录。作者列出 8 个「痒点」需求：订阅御四家想要统一客户端体验、苹果安卓双持且移动端体验过关尽量不开 VPN、不想被封号（不走反代）、启动快、支持插件等定制、2 台电脑 + 2 台服务器、orchestrator 功能要有但别太复杂、开源且 No telemetry。逐条过滤下来 Paseo 满足最好；Herdr 也留着常用但「太 geek」，优点是最精要——左栏（Spaces 绑机器 / Agents 监状态）+ 中 TUI + 右栏（Files/Changes）非常清晰；Orca 功能没问题但「缺个好的设计师、设计太满太多」；由此引申「做减法真的很重要」。

<!-- more -->

最近大半个月试过了 Herdr、Orca、T3 Code、Paseo，综合用下来还是选了 Paseo，它同时满足了我的多个小需求（像是多个痒点叠加起来的蛋糕）：

1. 我订阅了御四家，并且我想要统一的客户端体验
2. 我需要它能同时支持苹果安卓的移动端（我米果双持），体验要过关，并且尽可能不需要移动端开 vpn
3. 我不想被封号（不走反代）
4. 启动速度要快
5. 支持一定定制化能力（比如插件系统）
6. 我有 2 台电脑+2 台服务器
7. orchestra 该有的 feature 要有，但是也不要太复杂，精简（orca 缺个好的设计师，功能性做的没问题，但是整体设计太满太多了，而且有的设计让人觉得性能不好的样子）
8. 开源 & No telemetry

发现一通过滤下来，Paseo 比较好的满足了👍（天呐，我发现我好挑剔。。。🤦‍♂️）

herdr 也是我留着用的比较多的，其实也不错，但是太 geek 了还是

最近自己在做产品，深有感触，做减法真的很重要（很难，我在这方面也做的不好）。

Herdr 的能力是这里面最精要的，缺点就是太 geek 了，但它就是简简单单的左侧栏（Spaces-绑机器/Agents-监控代理状态）、中 TUI、右边栏（Files/Changes），没了，非常清晰。

## 相关页面

- [[sources/fankai-paseo-model-ranking]]
- [[sources/copperforge-orca-mastery]]
- [[concepts/multi-agent-remote-control-layers]]
