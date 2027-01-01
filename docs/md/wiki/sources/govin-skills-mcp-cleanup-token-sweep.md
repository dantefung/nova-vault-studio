---
title: "别再乱装 skills 了：给 AI 做一次大扫除，省 80% Token"
date: "2027-01-01"
source: "X/Twitter"
author: "govin.eth | G哥 (@goan999999)"
url: "https://x.com/goan999999/status/2138867540109787625"
coverImage: "../images/govin-skills-mcp-cleanup-token-sweep/001.jpg"
---

# 别再乱装 skills 了：给 AI 做一次大扫除，省 80% Token

> govin.eth 提醒：疯狂收藏 GitHub 给 AI 装上百个 Skills，真正常用的只有几个，多余技能描述占上下文、重复指令干扰判断。给出五步清理法：检查各工具 skills 目录（~/.codex/skills、~/.claude/skills、~/.gemini/skills、~/.agents/skills）→ du -sh 看占用 → 把闲置/重复的移入 ~/skills-backup 备份目录 → 用 codex/claude/gemini mcp list 清闲置 MCP → 清理过时的全局指令文件（AGENTS.md / CLAUDE.md / GEMINI.md）。精准调用 10 个核心 Skills 远比堆砌 100 个更有价值。

<!-- more -->

别再乱装 skills 了！你疯狂消耗的 token，可能有很大一部分都浪费在了这些没用的 skills 上！

教你给 AI 做一次大扫除，目标是节省 80% Token，执行效率翻倍

无论你使用 Codex、Claude Code、Gemini CLI、Grok Bot，还是 Muse，都建议定期检查自己的技能库

Codex：~/.codex/skills

Claude：~/.claude/skills

Gemini：~/.gemini/skills

通用 Agent：~/.agents/skills

Grok Bot、Muse：各自的技能及插件配置目录

你疯狂收藏 GitHub 项目，给 AI 安装了上百个 Skills，真正经常使用的却只有几个

多余的技能描述占用上下文，重复的指令干扰任务判断，最终导致成本增加、执行效率下降

建议每周做一次清理，具体操作方法如下：

1. 检查已经安装的 Skills

打开 Mac 或 Linux 终端，执行：

ls ~/.codex/skills

ls ~/.claude/skills

ls ~/.gemini/skills

ls ~/.agents/skills

2. 检查 Skills 占用空间

du -sh ~/.codex/skills/* | sort -h du -sh ~/.claude/skills/* | sort -h du -sh ~/.gemini/skills/* | sort -h du -sh ~/.agents/skills/* | sort -h

3. 清理长期闲置、功能重复的 Skills

建议先移入备份目录，需要时再恢复，以 Codex 为例：

mkdir -p ~/skills-backup/codex

mv ~/.codex/skills/技能名称 ~/skills-backup/codex/

其他 AI 工具替换对应目录即可

4. 检查并移除不必要的 MCP

codex mcp list claude mcp list gemini mcp list

以 Codex 为例，移除闲置 MCP：

codex mcp remove 服务名称

5. 清理过时的全局指令

Codex：~/.codex/AGENTS.md

Claude：~/.claude/CLAUDE.md

Gemini：~/.gemini/GEMINI.md

删除重复规则、过时要求和无关指令，根据任务动态加载 Skills。清理前先备份你想要的记忆！

精准调用 10 个核心 Skills，远比盲目堆砌 100 个 Skills 更有价值！

> 嘿！谷歌这个 6300+ Star 的开源项目，赶快直接给 Codex 装上了多媒体外挂！
>
> 如果你还在让 AI 写代码、手动找素材、切换工具生成图片和视频，那真的可以试试谷歌官方开源的 Gemini API CLI
>
> 只需要接入一个工具，就能让 Codex、Claude Code、Cursor 调用 Gemini 的多模态能力
>
> 1. 生成图片、视频、配音和背景音乐，素材直接保存到本地项目
>
> 2. 读取 PDF、分析视频、转录录音，减少手动整理资料的时间
>
> 3. 后台执行深度调研，主线程继续开发，两个任务互不耽误
>
> 4. 自动生成网页和游戏所需的多媒体素材，打通内容生产与代码开发流程
>
> 安装也很简单，Mac 用户打开终端执行：
>
> curl -fsSL https://t.co/w1mLqHFwrl | bash
>
> 然后配置 API：
>
> gemini-api auth login
>
> 项目采用 Apache 2.0 开源协议，工具免费安装，部分模型调用需要付费
>
> 真正值得研究的，是让一个 AI 调度多个模型，直接完成从创意、素材生成到产品交付的完整工作流
> — govin.eth | G哥 (@goan999999)，[原帖](https://x.com/goan999999/status/2138863301241303197)
>


![](../images/govin-skills-mcp-cleanup-token-sweep/001.jpg)

## 相关页面

- [[sources/fly3nn-100x-prompt-agents-md]]
- [[sources/murong-vercel-agents-md-8-rules]]
- [[sources/huangyun-05-after-agents-md-engineering]]
