---
title: "路遥：搭建私人 AI 软件工厂的 6 个步骤（10 个 GitHub 资源 + 提示词）"
date: "2026-12-31"
source: "X/Twitter"
author: "路遥 (@JamesDa55049936)"
url: "https://x.com/JamesDa55049936/status/2138666240369360909"
---

# 路遥：搭建私人 AI 软件工厂的 6 个步骤（10 个 GitHub 资源 + 提示词）

> 让一个 AI Agent 自己跑了 126 次实验（23 次保留、102 次淘汰、1 次跑崩），结合 Karpathy 公开项目整理出搭建私人「AI 软件工厂」的 6 步方案：明确任务目标、建立长期记忆、研究开源项目、多 Agent 并行、通宵自动优化、多模型匿名互评，每步附可复制提示词与 GitHub 资源。

<!-- more -->

让一个 AI Agent 自己跑了 126 次实验。

其中 23 次结果被保留，102 次被淘汰，还有 1 次直接跑崩了。

整个过程中，AI 自己提出想法、修改代码、运行测试、评估结果，效果不好就回滚，继续下一轮实验。GitHub

我觉得这才是 2027 年最值得研究的 AI 编程方向。

结合 Karpathy 公开的项目和工程实践，整理了一套搭建私人「AI 软件工厂」的方案。

6 个步骤，10 个 GitHub 资源，每一步都附上可以直接复制的提示词。

━━━━━━━━━━━━━━

01｜明确任务目标

很多人用 AI 编程，第一步就错了。

一句「帮我优化这个项目」，AI 可能忙活半天，改了几十个文件，你却连性能提升了多少都不知道。

参考 Karpathy 的 autoresearch，提前确定目标、修改范围、评价指标和停止条件。

提示词：

「持续向我提问，直到你能够写出一页完整的任务说明，包含一个明确目标、允许修改的文件、能够输出评分的测试命令，以及任务停止条件。」

GitHub

https://github.com/karpathy/autoresearch

02｜给 AI 建立长期记忆

Karpathy 分享过一种 LLM Wiki 的玩法，让 AI 自己维护知识库，持续整理资料、更新文章、建立关联。

这样每次开启新会话，AI 都能重新获取项目背景。

提示词：

「阅读 Karpathy 的 LLM Wiki 方案，为当前项目建立长期知识库，记录架构设计、技术决策、历史 Bug 和解决方案。每次执行任务前先检索相关知识，完成后更新记录。」

LLM Wiki 设计方案

https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f

QMD 本地知识检索

https://github.com/tobi/qmd

Obsidian 知识库

https://github.com/obsidianmd/obsidian-releases

03｜让 AI 学会研究优秀的开源项目

以前为了使用某个功能，可能需要引入一个庞大的第三方依赖。

现在可以让 AI 先研究它的实现原理，再根据实际需求实现一个精简版本。

提示词：

「使用 GitHub CLI 研究指定开源项目的核心功能，分析实现原理和依赖关系，在遵守原项目许可证的前提下，实现满足当前需求的最小版本，并补充自动化测试。」

GitHub CLI

https://github.com/cli/cli

RenderGit，将整个代码仓库整理成方便 AI 阅读的页面

https://github.com/karpathy/rendergit

NanoChat，研究完整 AI 模型的训练与运行流程

https://github.com/karpathy/nanochat

04｜让多个 Agent 并行干活

一个负责前端，一个负责后端，一个负责测试，还有一个专门检查其他 Agent 的代码。

每个 Agent 都有独立的工作目录和运行环境。

提示词：

「为每个 Agent 创建独立的 Git Worktree 和 tmux 窗口，分配互不冲突的任务。每两分钟检查一次运行状态，区分任务完成、异常中断、等待审批和正常运行，发现异常及时通知我。」

tmux，多终端任务管理

https://github.com/tmux/tmux

NanoClaw，独立容器运行多个 Agent

https://github.com/nanocoai/nanoclaw

05｜开启通宵自动优化

这是整套软件工厂里，我最喜欢的一个环节。

睡觉之前给 AI 一个可以量化的目标，让它自己反复尝试。

比如降低接口响应时间、减少内存占用、优化数据库查询、缩短项目构建时间。

提示词：

「连续执行 20 轮优化实验，每轮只改变一个变量，运行相同的测试并记录结果。指标提升且回归测试通过则保留，否则撤销本轮修改。设置时间和 Token 预算上限，明天早上向我汇报效果最好的三个方案。」

Karpathy 的 126 次实验完整记录

https://github.com/karpathy/autoresearch/discussions/43

06｜让不同模型匿名互评

Karpathy 还有一个很有意思的项目，叫 LLM Council。

让多个大模型独立回答同一个问题，然后隐藏模型身份，互相评估、排名，最后汇总出一份答案。

提示词：

「调用三个不同的模型独立解决当前问题，隐藏各自身份，交叉评审其他模型的方案，从正确性、性能、成本、安全性和可维护性进行评分，最后通过实际测试验证最优方案。」

GitHub

https://github.com/karpathy/llm-council

━━━━━━━━━━━━━━

懒人直接把整篇帖子丢给 Codex 或 Claude Code，再补充一句。

「深入研究以上项目，结合我的软硬件环境，搭建一套私人 AI 软件工厂。

支持任务规划、长期记忆、多 Agent 并行开发、自动化测试、循环优化、失败回滚和多模型交叉评审。

创建中文可视化管理后台，实时展示任务进度、实验结果、Agent 状态和 Token 消耗。

设置预算上限，未经授权禁止合并代码、部署生产环境及执行敏感操作。先提交架构设计、实施方案和成本预估，等待我确认后再搭建。」

这套方案是基于 Karpathy 的公开实践组合整理的，并非他本人发布的一整套现成软件。

我现在越来越觉得，以后程序员之间的差距，可能在晚上睡觉的时候就已经拉开了。

你睡了 8 个小时，电脑也休息了 8 个小时。

别人睡了 8 个小时，AI 已经替他验证了上百个想法，淘汰了绝大多数错误方案。

第二天起床，他直接研究哪些结果值得留下来。

 https://x.com/0xCodila/status/2138427593892536455/video/1

[video](https://video.twimg.com/amplify_video/2138425176836509696/vid/avc1/1920x1080/hvoY9SgmSpauxQrV.mp4?tag=29)

## 相关页面

- [[sources/poteto-software-factory-dead-7-layers]]
- [[sources/leolabs-ai-software-factory-recap]]
- [[sources/jamesda-orca-ssh-worktree-design-mode-tips]]
