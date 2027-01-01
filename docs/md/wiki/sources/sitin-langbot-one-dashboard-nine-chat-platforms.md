---
title: "一个后台，九个聊天软件：LangBot 把 AI 助手接进 QQ、微信、飞书、钉钉"
date: "2027-01-01"
source: "X/Twitter"
author: "sitin (@sitinme)"
url: "https://x.com/sitinme/status/2138813709699231819"
coverImage: "../images/sitin-langbot-one-dashboard-nine-chat-platforms/001.jpg"
---

# 一个后台，九个聊天软件：LangBot 把 AI 助手接进 QQ、微信、飞书、钉钉

> sitin 的 LangBot 深度长文（6 条 Thread）：把 AI 助手接进 QQ、微信、飞书、钉钉这些大家本来就在用的聊天软件，让机器人在群里答疑、查文档、回答客户问题。后端 Python，前端是浏览器里的 Web 面板，配机器人、选模型、建知识库、拖工作流都在页面上点，不用手改配置文件。官方维护 9 个平台接入（QQ、微信、企业微信、飞书、钉钉、Discord、Telegram、Slack、LINE），社区补了 KOOK、Matrix、Mattermost、WhatsApp、Zalo 等。核心能力：多平台接入、多模型支持（GPT/Claude/Gemini/DeepSeek + Ollama/LM Studio 本地模型）、知识库问答、外部应用接入（Dify/n8n/Coze/Langflow）、能力扩展（插件/MCP/Skills）、自动化工作流（Beta）、统一管理（权限控制、消息记录、调用量统计、运行监控、多用户协作）。安装：一键脚本装 lbctl、自动准备 Python 或切 Docker，跑完打开 http://localhost:5300，升级用 lbctl upgrade。仓库带 llms.txt 和 AGENTS.md。

<!-- more -->

想给社群或者客服群配一个 AI 机器人，麻烦的往往不是模型。QQ 要接 OneBot，企业微信要配应用消息，飞书、钉钉各有一套事件回调，Discord、Telegram、Slack 又是另一种写法。

每个平台一份 token、一份文档，接上模型只是开头，后面还得补知识库、定时提醒、限流和敏感词。折腾完，手里散着七八个脚本和配置文件，换个人都接不住。

LangBot 把这些收进了一个后台，后端 Python，前端是浏览器里的 Web 面板，配机器人、选模型、建知识库、拖工作流都在页面上点，不用手改配置文件。

它要做的事一句话能说清：把 AI 助手接进 QQ、微信、飞书、钉钉这些大家本来就在用的聊天软件，让机器人在群里答疑、查文档、回答客户问题。

> 很多人已经把 AI 助手搭好了，团队遇到问题却还是在群里问，最后又得把问题复制给 AI，再把答案搬回来。
>
> LangBot 主要解决的，就是这段连接与运行问题。
>
> 它是一个开源 AI 机器人与智能体平台，可以把模型、知识库、工具和工作流接入大家已经在用的聊天软件，并通过浏览器后台统一配置和管理。
>
> 比如把产品手册接进去，帮社群回答常见问题；把公司制度整理好，让同事在群里查流程。如果你已经在 Dify、n8n 里搭好了应用，也可以接过来，复用现有的逻辑。
>
> 几个核心能力：
>
> - 多平台接入： 支持微信、企业微信、飞书、钉钉、QQ、Telegram、Discord、Slack 等聊天平台。
> - 多模型支持： 可以自由接入 GPT、Claude、Gemini、DeepSeek 等大模型，也支持 Ollama、LM Studio 等本地模型服务。
> - 知识库问答： 上传自己的文档、产品资料、公司制度等，让机器人基于自己的知识库回答问题。
> - 外部应用接入： 可以连接 Dify、n8n、Coze、Langflow 等平台，复用已经搭建好的 AI 应用。
> - 能力扩展： 支持插件、MCP 和 Skills，让机器人具备联网搜索、查询数据、处理文件、调用外部工具等能力。
> - 自动化工作流： 支持可视化工作流和定时任务，可以实现自动报名、资讯汇总、消息推送等操作，目前相关功能仍处于 Beta 阶段。
> - 统一管理： 支持权限控制、消息记录、调用量统计、运行监控和多用户协作。
> — sitin (@sitinme)，[原帖](https://x.com/sitinme/status/2133181598900302130)
>


![](../images/sitin-langbot-one-dashboard-nine-chat-platforms/001.jpg)

一个后台，九个聊天软件

官方维护的接入有 9 个：QQ（个人号和官方机器人）、微信（个人微信、公众号）、企业微信（应用消息、对外客服、智能机器人）、飞书、钉钉、Discord、Telegram、Slack、LINE。社区还补了 KOOK、Matrix、Mattermost、WhatsApp、Zalo 等一批，Matrix 桥一下，Signal、iMessage 也能接进来；邮件和网页对话窗同样能当入口。

一个实例里可以同时跑多个机器人，不同群配不同人设和模型。每个机器人有自己的消息策略：谁能用、多久限一次、哪些词不能出现，在后台勾选就行。命令前缀默认是 /，从旧版本升上来的机器人继续用 !。

![](../images/sitin-langbot-one-dashboard-nine-chat-platforms/002.jpg)

不只是陪聊，三种处理器

LangBot 把机器人的干活方式分成三种，后台里叫处理器。

Chat。 最省事，消息进来直接交给模型，带多轮上下文，适合答疑和闲聊。

Agent。 给模型配上工具：查知识库、调 MCP 服务器、在沙箱里跑代码，多轮推理之后再回答。沙箱支持 Docker、nsjail、E2B 三种后端；Skills 按需激活，用户问到了才把对应的指令包拉进上下文，平时不占 token。

Workflow。 固定的活交给流程图。从消息、命令、定时、平台事件或 Webhook 开始，后面接分类、调模型、调 Agent、调 API、存数据、回复。目前是 Beta，但已经能用了。

![](../images/sitin-langbot-one-dashboard-nine-chat-platforms/003.jpg)

知识库、工作流，还有个会自己搭流程的助手

客服场景最常用的是知识库。把产品手册、常见问题、价格表导进去，内置引擎做向量检索加 Rerank 重排序，默认用 Chroma，Rerank 可以接 Cohere、Jina、Voyage。想用外面的也行，RAGFlow、Dify、FastGPT、WeKnora 都有插件能接。

工作流在画布上拖节点。最近几个版本加了工作区助手：你用一句话说清楚要自动干什么，它在画布上把节点连好、试跑一遍，你确认了再启用。典型的客服流程长这样：客户消息进来，先判断有没有订单号，有就查物流，没有就转人工或检索店铺政策，最后把结果拼成回复。

模型这边用 LiteLLM 做统一后端，OpenAI、Claude、Gemini、DeepSeek、通义千问、智谱、Moonshot、xAI 填上 key 就能用，本地的 Ollama、LM Studio、Rapid-MLX 也支持。已经在 Dify、Coze、n8n、Langflow 里搭好的应用不用重写，直接接进来当机器人。

![](../images/sitin-langbot-one-dashboard-nine-chat-platforms/004.jpg)

装起来

桌面版有 macOS 和 Windows 安装包，点开就跑，不用装 Python 和 Docker，目前是 Beta，只在这台电脑开机时在线。要机器人 24 小时在线，用一行命令装到服务器：

curl -fsSL https://langbot.app/install.sh | bash

Windows 用 PowerShell：

irm https://langbot.app/install.ps1 | iex

脚本会装好命令行工具 lbctl，自动准备 Python，也可以切到 Docker，全程不要管理员权限。跑完打开 http://localhost:5300，以后升级用 lbctl upgrade。习惯 Docker 的：

git clone https://github.com/langbot-app/LangBot

cd LangBot/docker

docker compose --profile default up -d

要 HTML 渲染服务就把 profile 换成 all，v4.12.3 新加的消息转换能把长回复转成图片发出去。后台里先选聊天平台、再选模型、发条消息，三步就能跑通。用 Claude Code、Codex 的话，仓库里带了 llms.txt 和 AGENTS.md，可以让它照着官方指引装好、配好，最后在目标平台发一条真实消息验证。

写在最后

只想要一个能回答问题的聊天框，直接调模型 API 就够了。LangBot 值钱的地方在接和管：9 个平台一套后台，知识库、工作流、插件、沙箱长在同一个地方，团队里还能按配置、运营、只读分角色，消息记录和调用日志能导成 CSV。要做社群助手、内部答疑或者企微客服，它省掉的是把七八个轮子拧在一起的那两周。

延伸阅读：

项目地址：https://github.com/langbot-app/LangBot

官网：https://langbot.app/

文档：https://langbot.app/docs/zh

扩展市场：https://space.langbot.app/market

## 相关页面

- [[sources/xqliu-langbot-multi-platform-bot]]
