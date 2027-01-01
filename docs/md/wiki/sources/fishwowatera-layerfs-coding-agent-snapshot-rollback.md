---
title: "Agent Infra 系列 · LayerFS：Coding Agent 工作区的快照与回退"
date: "2027-01-01"
source: "X/Twitter"
author: "我喜欢秋天 (@FishWoWaterA)"
url: "https://x.com/FishWoWaterA/status/2138985528183922925"
coverImage: "../images/fishwowatera-layerfs-coding-agent-snapshot-rollback/001.png"
---

# Agent Infra 系列 · LayerFS：Coding Agent 工作区的快照与回退

> 我喜欢秋天 实测 Coding Agent 回退的坑：Git 只管理被跟踪的文件，node_modules 和 dist 在 .gitignore 里，退回第 5 步后有 5 个文件对不上、一个依赖文件被删后仍缺失，而 git status 干净、测试也通过。LayerFS（Ephemeral AI Lab 开源，Rust + MIT）沿用 Git 的分支与提交，但管理范围扩大到整个项目目录（含 .git、依赖和构建产物）：先导入 Store（SQLite 或 PostgreSQL），把分支挂载成 Workspace 目录，按内容切块、相同块只存一份。同样步骤 15,847 个文件全部一致，回退 0.06 秒。

<!-- more -->

Agent 跑了 8 步，你想退回第 5 步，git reset 能退干净吗？

我在一个前端项目里用脚本模拟了一次。每一步都改源码、改依赖，再生成一个构建文件，走完 8 步后用 Git 退回第 5 步。git status 显示工作区很干净，测试也通过，但逐个文件比对哈希，有 5 个文件和第 5 步对不上。其中一个依赖文件在第 7 步被删掉，回退之后仍然缺着。

同样的步骤换到 LayerFS 上，15,847 个文件全部一致，回退用了 0.06 秒。

这 5 个文件为什么会漏掉？补上它们，要付出什么代价？

## 1. Git 回退漏掉了什么

漏掉的文件都在 .gitignore 里。Git 只管理被跟踪的文件，node_modules 和 dist 不在其中，git reset --hard 自然不会动它们。

![](../images/fishwowatera-layerfs-coding-agent-snapshot-rollback/002.png)

图 1：退回第 5 步之后的工作区。

人写代码时，这很少成为问题。我们大致记得自己动过什么，觉得不对就删掉 node_modules 重装。Agent 的习惯不同，它会为了排查问题去改依赖里的源码，会反复生成中间文件，也会装上一个包，试完又换另一个。这些操作多数不进 Git，后面的步骤却会受影响。

测试也未必能发现。那个被删掉的文件是 lodash.js，测试没有引用它，所以照样通过。Agent 看到测试通过，很可能就在这个和任何一步都对不上的环境里继续工作。

要让 Git 记住全部文件也可以。我另建了一个仓库，每一步都用 git add -Af 强制提交，回退后同样没有差异。代价是第一次提交花了 8.8 秒，之后每步 0.13 到 0.30 秒，.git 约 170 MB。这个办法能用，但依赖和构建产物会混进代码历史，得单独维护一个仓库。

## 2. LayerFS 的做法

[LayerFS](https://github.com/Ephemeral-AI-Lab/layerfs) 是 Ephemeral AI Lab 今年 8 月开源的文件系统，用 Rust 编写，MIT 许可。它沿用了 Git 的分支和提交，管理范围则扩大到整个项目目录，.git、依赖和构建产物都包括在内。

项目先导入一个 Store，里面保存全部历史。Store 可以是一个 SQLite 文件，也可以是多台机器共用的 PostgreSQL。需要干活时，把某个分支挂载成目录，这个目录叫 Workspace。编辑器、编译器和测试工具看到的都是普通文件，不需要适配。

![](../images/fishwowatera-layerfs-coding-agent-snapshot-rollback/003.png)

图 2：两个 Workspace 共用一份存储，块的数量为示意。

挂载时不复制文件，读到哪里才从 Store 取哪里。写入先放在 Workspace 自己的一层，提交时再存进 Store。按照[官方的概念文档](https://github.com/Ephemeral-AI-Lab/layerfs/blob/main/docs/concepts.md)，文件会按内容切块，相同的块只存一份。大文件改了一小段，也只需要增加受影响的块。

退回第 5 步，就是从那个提交分出一个新分支，再挂载出来：

```bash
layerfs branch fork shop/app retry work --at <第 5 步的提交>
layerfs workspace mount shop/app retry --host
```

原来的 8 步还留在 work 分支上。我觉得这比 reset 更适合 agent：退回去之后可以同时开三个分支试三种改法，走错的那条也能留着，事后再查它错在哪里。

提交需要主动触发，命令跑完不会自动存。接入时可以让 harness 在每次工具调用之后提交一次，实测一次提交约 0.02 秒，放进 agent 的循环里几乎感觉不到。

## 3. 准备时间与磁盘占用

LayerFS 的另一个卖点是省时间、省空间。官方给出的数字是，10 个项目的 node_modules 只占 166 MB，整文件复制要 4.98 GB。整文件复制是一个偏弱的对照，所以我换成了日常会用的几种办法。

测试在一台 Mac 上进行，LayerFS 版本为 2.0.1。项目用 React、MUI 和 Vite，依赖约 1.58 万个文件、170 MB。

![](../images/fishwowatera-layerfs-coding-agent-snapshot-rollback/004.jpg)

图 3：新开一份工作区的时间与磁盘占用。两个坐标轴都是对数刻度。

LayerFS 新开一份只要 0.07 秒，跑完测试和构建再提交，平均增加 0.3 MB。项目要先导入一次，用时 0.9 秒，占 32 MB。

不过，worktree 也没有想象中那么慢。npm 缓存是热的时候，npm ci 只要 1.5 秒，主要问题是每份都要占 170 MB。如果用 macOS 的 APFS 克隆来复制依赖（cp -Rc），时间是 2 秒，每份只占约 6 MB。

只是想并行开三五个 agent，worktree 加克隆已经够用，不必为了省这一两秒引入一套新的文件系统。份数到了几十上百，或者每一步都要留一份快照时，差距才会累积起来。按这次的数字估算，100 份克隆约 200 秒、600 MB，LayerFS 约 7 秒、60 MB。

## 4. 使用代价

大量写入会变慢。 在挂载目录里删掉依赖重装，两次分别是 8.3 秒和 9.9 秒，普通目录是 3.1 秒和 2.7 秒。macOS 上的本机挂载走 NFS，写大量小文件时开销很可能就来自这里。构建也从 1.1 到 1.3 秒变成 1.4 秒，跑测试的差别不大。依赖最好在导入之前装好，不要让每个 agent 进去再装一遍。

回退只覆盖文件。 数据库里的记录、已经发出的请求、写到项目目录之外的文件，都不会跟着退回去。Agent 如果在第 6 步跑了数据库迁移，文件退到第 5 步，表结构还是第 6 步的。

冲突仍然要处理。 我让两个分支改同一个文件，先后发布到 main。第二个被拒绝，合并时也报了冲突，没有覆盖任何内容。后一个分支的改动还在，选哪一份得由人或 agent 决定。

本机挂载没有隔离。 --host 模式下，命令直接在你的机器上运行，能碰到项目以外的文件。需要隔离时，要改用 Docker 沙箱。

项目还很新。 2.0 与 1.1.0 不兼容；内置的 SQLite 备份，以及对 Lima 和 Apple container 的支持，会在 2027 年 1 月 10 日前移除。官方也写明，目前[不保证断电时数据不丢](https://github.com/Ephemeral-AI-Lab/layerfs/blob/main/docs/versioned/2.0.0/limitations.md)。代码仍然要推到正常的 Git 远端，LayerFS 里只放可以重新生成的过程。

## 5. 适用场景

LayerFS 用到的技术大多早已存在，写时复制、内容去重和分层文件系统都有成熟的实现，官方也专门写了一页[与同类方案的对比](https://github.com/Ephemeral-AI-Lab/layerfs/blob/main/docs/prior-art.md)。它做得比较好的地方，是把这些组合成了 agent 能直接用的操作：每步提交一次，从任意一步分叉，再把选中的分支发布回去。

我觉得有两类场景值得试。一类是让 agent 反复试错，比如性能优化、疑难 bug，经常需要回到中间某一步换个方向。另一类是同时跑几十个 agent，最后只留下最好的一两个结果，常见于评测和自己搭建的 agent 平台。

日常开发里，一两个 agent 改改代码，Git worktree 就够了。只是它回退不了依赖和构建产物，如果 agent 动过这些文件，退回去之后最好删掉重装，再看测试结果。

模型能连续工作的时间越来越长，中途走错再退回来会很平常。现在的 coding agent 大多能回退对话和代码，依赖和构建产物还得靠重装。LayerFS 离放心使用还有一段距离，但如果你在做 agent 平台，我建议先把“每步存一份完整目录”加进设计里，用克隆目录实现第一版也可以。

## 相关页面

- [[sources/zcswl7961-production-ai-agent-5-layers]]
- [[sources/poteto-software-factory-dead-7-layers]]
