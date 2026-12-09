---
title: "LangBot：把企微/飞书/钉钉/QQ/Telegram 等多平台机器人接入做成统一平台"
date: "2026-12-08"
source: "X/Twitter"
author: "Larry & Jacky (@xqliu)"
url: "https://x.com/xqliu/status/2130157924911821265"
coverImage: "../images/xqliu-langbot-multi-platform-bot/001.jpg"
---

# LangBot：把企微/飞书/钉钉/QQ/Telegram 等多平台机器人接入做成统一平台

> Larry & Jacky 介绍 LangBot：统一接入企微/飞书/钉钉/QQ/Telegram/Discord/Slack/LINE/Matrix 等 IM 平台，对接 ChatGPT/Claude/Gemini/DeepSeek/GLM/Kimi/Ollama 及 Dify/n8n/Langflow/Coze，省去每加平台重写会话管理的成本。

<!-- more -->

你要是自己维护过公司群里那个答疑机器人，就知道麻烦的地方其实不在接模型，而在每个平台的消息格式、回调、鉴权都得单独写一遍，写完企微还得再写飞书，写完飞书还得再补一个钉钉。LangBot 就是把这一整层做成了平台，微信（企业微信、企微智能机器人、公众号）、飞书、钉钉、QQ、Telegram、Discord、Slack、LINE、Matrix 都塞进同一套里，模型那头 ChatGPT、Claude、Gemini、DeepSeek、GLM、Kimi、Ollama 随便挂，也能去接 Dify、n8n、Langflow、Coze 这类编排的东西。仓库 2022 年 12 月就建了，现在 GitHub 上快 2 万星。

除了多平台接入，里面还有 agent 那一套、知识库编排和插件系统。作者说它的定位就是让你快点搭出来、调通，然后直接发到 Slack、Telegram、微信这些平台上，不用自己从头攒 adapter。

我估计对小团队最实用的是省掉「每加一个平台就重写一遍会话管理」这件事，本来企微群里那种需求最碎，改个提示词、加个知识库、限个权限，都得在好几个入口各改一遍。

![](../images/xqliu-langbot-multi-platform-bot/001.jpg)

仓库里能看到各个 IM 平台怎么接、模型和编排工具怎么挂，以及 agent、知识库和插件那部分的文档。 https://github.com/langbot-app/LangBot

## 相关页面


