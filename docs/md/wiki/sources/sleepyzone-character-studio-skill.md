---
title: "SleepyZone：角色工坊正式支持 Skill——插件提供界面，Skill 提供方法，操作同一个角色库"
date: "2026-12-20"
source: "X/Twitter"
author: "SleepyZone (@zone__online)"
url: "https://x.com/zone__online/status/2134679154184634503"
coverImage: "../images/sleepyzone-character-studio-skill/001.jpg"
---

# SleepyZone：角色工坊正式支持 Skill——插件提供界面，Skill 提供方法，操作同一个角色库

> SleepyZone Character Studio（角色工坊）的关键更新：正式支持 Skill。过去它以 DSH 插件形态工作——界面承载在 DSH 中、生图交给本机 Codex CLI，好用但受限（换一个 Agent 或用别的生图能力，整套工作流就无法执行）。这次把创作方法独立成一份 Agent 可直接阅读并遵循的 Skill。一句话概括：**插件提供界面，Skill 提供方法，两者操作的是同一个角色库**——Skill 实现了插件所有能力，但脱离 DSH 和 Codex 的限制。Skill 能力覆盖完整角色工作流：创建角色→管理参考图→补全角色资料→生成角色卡→分析图片→生成素材→角色换装→场景生图→数据管理（如创作套装角色卡、提取服装）。快速上手示例指令：「使用 sleepy-character-studio，根据这张图片创建角色、补全资料并生成摄影棚版角色卡」「分析这张照片，把发型、服装、鞋子和姿势分别提取并保存到素材库」「给角色换上素材库里的白色连衣裙和黑色高跟鞋，在海边生成日落写真」「检查角色库中丢失的图片、失效引用和异常素材索引」。与插件关系：不是二选一只是入口不同——默认数据目录 ~/Documents/character-lab、与插件共享角色/素材/生成记录、无需额外安装 CLI、视觉分析和生图用当前 Agent 自己的能力、不绑定特定模型或生图服务；Skill 写入的新角色素材，回插件界面点右上角刷新即可看到。仓库：github.com/sleepy-zone/sleepy-character-lab/tree/main/skills/sleepy-character-studio。

<!-- more -->

SleepyZone Character Studio（角色工坊）发布后，收到了不少关注和反馈。谢谢每一位试用、提建议的人。

引用推文：SleepyZone (@zone__online)

没想到上次发完，大家对这个项目这么关注，评论区还发现了不少类似的项目，挺有意思。 趁着周末有时间，把项目整理后公开了（虽然还有点 Slop）。 正如上条推说的，这项目的起源很简单：设定、参考图和 prompt 散在各处，二创不够系统流程化。 正式再介绍一下【角色工坊】： 一个本地优先的角色设计工作台，把「角色生成 → 素材入库 → 角色二创」串成一个系统。 三块内容： 1. 角色卡：一张参考图（上传 / Codex 生成 / 本地路径）+ 几条基本信息。Codex 可以补全姓名和资料（地区填日本，就生成日式姓名），再生成固定版式的 4:3 初始角色...

https://x.com/zone__online/status/2129222038221210111

现在，我们带来一个关键更新：角色工坊正式支持 Skill 了。

过去，它以 DSH 插件的形态工作：界面承载在 DSH 中，生图交给本机 Codex CLI。好用，但也很受限制。换一个 Agent，或者想使用别的生图能力，整套工作流就无法执行。

所以我们把角色工坊的创作方法独立出来，写成一份 Agent 可以直接阅读并遵循的 Skill。

一句话概括：

插件提供界面，Skill 提供方法。两者操作的是同一个角色库。

也就是说，Skill 实现了插件所有的能力，但脱离了 DSH 和 Codex 的限制。

## Skill 能力：完整角色工作流

从创建角色到管理参考图，从补全角色资料到生成角色卡，从分析图片到生成素材，从角色换装到场景生图，一直到数据管理，Skill 都可以实现。

比如创作套装角色卡、提取服装：

![](../images/sleepyzone-character-studio-skill/002.jpg)

![](../images/sleepyzone-character-studio-skill/003.jpg)

## 快速上手

无需你关心内部实现，直接给你的 Agent 下达以下指令：

使用 sleepy-character-studio，根据这张图片创建角色，补全资料，并生成摄影棚版角色卡。

分析这张照片，把发型、服装、鞋子和姿势分别提取并保存到素材库。

给角色小雨换上素材库里的白色连衣裙和黑色高跟鞋，在海边生成一张日落写真。

检查角色库中有没有丢失的图片、失效的引用和异常的素材索引。

## 它和插件是什么关系？

不是二选一，只是入口不同。

- 默认数据目录为 ~/Documents/character-lab
- 与插件共享角色、素材和生成记录
- 无需额外安装 CLI 或命令行程序
- 视觉分析和生图使用当前 Agent 自己的能力
- 不绑定特定模型或图片生成服务

喜欢可视化操作，可以继续使用 DSH 插件；习惯在 Agent 里用自然语言完成任务，可以使用 Skill。通过 Skill 写入的新角色和素材，回到插件界面点击右上角的刷新按钮即可看到。

## 把方法交给 Agent，把创作留给你

从 DSH 插件到 Skill，让同一套角色创作方法，进入更多 Agent、更多工作流，也连接更多不同的模型和生图服务。

和我们最终的目标一致：让创作更简单，让管理更系统，让每个人都能快速拥有并持续丰富自己的角色库，而不是少数人的专属技能。

仓库地址与完整文档：

[https://github.com/sleepy-zone/sleepy-character-lab/tree/main/skills/sleepy-character-studio](https://github.com/sleepy-zone/sleepy-character-lab/tree/main/skills/sleepy-character-studio)

欢迎试用，也欢迎把你的角色作品、使用场景和建议分享给我们。

## 相关页面


