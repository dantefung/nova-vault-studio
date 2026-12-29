---
title: "夏木GROW：8 个 AI 视频制作 GitHub Skills（编剧导演摄影场记质检）"
date: "2026-12-26"
source: "X/Twitter"
author: "夏木GROW (@Tanghulu188)"
url: "https://x.com/Tanghulu188/status/2136659516444070297"
coverImage: "../images/tanghulu188-8-ai-video-skills-github/001.jpg"
---

# 夏木 GROW：8 个 AI 视频制作 GitHub Skills（编剧导演摄影场记质检）

> 工具清单帖（8 个 GitHub Skills，按 AI 短片制作顺序重排）。给 Codex 配上这 8 个开源 Skill 相当于同时招了编剧、导演、摄影师、场记和视频质检员——①Viral Short Script 爆款短视频策划（黄金前三秒/故事冲突/情绪节奏/结尾反转）②Video Director AI 导演（拆秒级分镜/人物动作/场景变化/摄影机运动）③Google Flow Scripting 分镜编剧（多镜头剧本/角色设定/参考图/前后镜头衔接）④Cinematography 摄影指导（景别/焦距/光圈/构图/灯光/色彩，治 AI 味）⑤Multiclip Continuity AI 场记（逐镜头核对人物/服装/道具/空间/时间找穿帮）⑥Google Flow Prompting 提示词专家（参考图/首尾帧/人物动作/场景控制）⑦Veo Flow Prompting 视频生成指导（复杂动作/运镜/对白/环境音效/多镜头）⑧Veo Prompt Lint 生成前质检（查矛盾指令/遗漏描述/不合理镜头，最省钱）。其中 5 个来自同一开源项目 ai-video-prompting，可按制作阶段让 Codex 自动调用。

<!-- more -->

严肃收藏！做 AI 视频、AI 漫剧、AI 短剧的朋友，这 8 个 GitHub 项目真的值得研究。

卧槽！GitHub 上居然有人把整个电影制作团队做成了 Skills。🤯

给 Codex 配上这 8 个开源 Skill，相当于同时给自己招了编剧、导演、摄影师、场记和视频质检员。

尤其是正在用 Google Flow、Veo 做 AI 视频的朋友，建议收藏一下。

很多人做 AI 视频应该都遇到过这些问题：

第一镜头和第二镜头的主角长得不一样。

上一秒穿着白衬衫，下一秒变成了黑西装。

明明写了电影级运镜，生成出来却像监控录像。

反复抽卡几十次，积分烧完了，片子还没剪出来。

其实这些环节，都可以提前让 AI 参与规划。

我按照一条 AI 短片的制作顺序，把这 8 个 Skills 重新整理了一遍。

① Viral Short Script｜爆款短视频策划

负责设计黄金前三秒、故事冲突、情绪节奏和结尾反转，尤其适合短视频自媒体。

https://github.com/raphaelbgr/ai-video-prompting/tree/main/skills/viral-short-script

② Video Director｜AI 导演

把一句简单的创意拆解成精确到秒的分镜脚本，规划每个镜头的人物动作、场景变化和摄影机运动。

https://github.com/uniqaiapp/video-director

③ Google Flow Scripting｜分镜编剧

负责多镜头剧本、角色设定、参考图规划和前后镜头衔接，适合制作连续剧情的 AI 短片。

https://github.com/agbelemi/google-flow-scripting-skill

④ Cinematography｜摄影指导

专门处理景别、焦距、光圈、构图、灯光和色彩。

如果你的视频看起来总有一股浓浓的 AI 味，建议重点研究这个。

https://github.com/raphaelbgr/ai-video-prompting/tree/main/skills/cinematography

⑤ Multiclip Continuity｜AI 场记

这个是我个人最看好的。

负责逐一检查相邻镜头中的人物、服装、道具、空间位置和时间变化，提前找出剧本里的穿帮问题。

https://github.com/raphaelbgr/ai-video-prompting/tree/main/skills/multiclip-continuity

⑥ Google Flow Prompting｜提示词专家

针对 Google Flow 优化图片和视频生成提示词，包括参考图、首尾帧、人物动作和场景控制。

https://github.com/krishamaze/skills/tree/main/skills-lab/google-flow-prompting

⑦ Veo Flow Prompting｜视频生成指导

专门针对 Veo 等视频模型，处理复杂动作、运镜、对白、环境音效和多镜头生成指令。

https://github.com/raphaelbgr/ai-video-prompting/tree/main/skills/veo-flow-prompting

⑧ Veo Prompt Lint｜生成前质检

正式消耗积分之前，先检查提示词里有没有相互矛盾的指令、遗漏的描述和不合理的镜头要求。

这个对于经常抽卡的人来说，可能是最省钱的一个。

https://github.com/raphaelbgr/ai-video-prompting/tree/main/skills/veo-prompt-lint

这里面有 5 个 Skill 来自同一个开源项目，嫌麻烦的可以直接收藏整个仓库：

https://github.com/raphaelbgr/ai-video-prompting

我觉得更值得研究的玩法，是让 Codex 根据不同的制作阶段，自动调用对应的 Skill。

创意策划 → 剧本创作 → 分镜设计 → 摄影指导 → 连续性检查 → 提示词生成 → 生成前审核 → 视频生成。

以后做一条 AI 短片，你只需要告诉它：

“我想拍一部发生在 1980 年代中国农村的悬疑短片，时长 3 分钟，结尾要有反转。”

然后让这支 AI 剧组开始干活。

以前拍电影最怕剧组烧钱。

现在最怕剧组烧 Token。😂

![](../images/tanghulu188-8-ai-video-skills-github/001.jpg)

![](../images/tanghulu188-8-ai-video-skills-github/002.jpg)

![](../images/tanghulu188-8-ai-video-skills-github/003.jpg)

![](../images/tanghulu188-8-ai-video-skills-github/004.jpg)

## 相关页面

- [[sources/cheery9998-ai-short-film-tutorial]]
- [[sources/tutumochi-douyin-xiaozhan-muse-auto-ops]]
