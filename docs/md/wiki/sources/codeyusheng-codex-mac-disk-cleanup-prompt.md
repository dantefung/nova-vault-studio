---
title: "让 Codex 帮 Mac 清理出几十 G 硬盘空间（提示词）"
date: "2027-01-01"
source: "X/Twitter"
author: "代码余生 (@CodeYuSheng)"
url: "https://x.com/CodeYuSheng/status/2139008222346530903"
coverImage: "../images/codeyusheng-codex-mac-disk-cleanup-prompt/001.jpg"
---

# 让 Codex 帮 Mac 清理出几十 G 硬盘空间（提示词）

> 代码余生 分享一段提示词：让 Codex 全面扫描电脑磁盘空间，排查 12 类可清理内容（废弃 node_modules、Node 历史版本、Maven/Gradle 缓存、npm/yarn/pnpm 缓存、Docker 镜像与构建缓存、Xcode 构建产物与模拟器、IDEA/VS Code 缓存、Python venv 与 pip 缓存、Homebrew 历史版本、软件卸载残留、重复文件与 >1GB 大文件、历史日志），按可释放空间排序并列出路径、大小、用途、删除风险与是否会重新生成。

<!-- more -->

卧槽，Codex 居然帮我的 Mac

清理出了几十个 G 的硬盘空间 😂

不用安装任何清理软件。

就这一段提示词，

大家可以实测一下👇

「帮我全面扫描电脑的磁盘空间，

重点排查以下内容：

1. 废弃项目的 node_modules
2. Node.js 历史版本
3. Maven、Gradle 依赖缓存
4. npm、yarn、pnpm 缓存
5. Docker 废弃镜像及构建缓存
6. Xcode 历史构建产物及模拟器
7. IDEA、VS Code 等开发工具缓存
8. Python 虚拟环境及 pip 缓存
9. Homebrew 历史版本及缓存
10. 软件卸载残留及历史安装包
11. 重复文件及超过 1GB 的大文件
12. 系统及应用产生的历史日志

按照可释放空间从大到小排列，

列出具体路径、占用大小、用途、

删除风险及是否会重新生成。

不要动源码、个人资料、数据库

以及 Docker 数据卷。

先只读扫描，输出清理方案，

等我逐项确认后再执行。

最后统计实际释放了多少 GB 空间。」

![](../images/codeyusheng-codex-mac-disk-cleanup-prompt/001.jpg)

## 相关页面

- [[sources/gkxspace-prompt-tuning-examples]]
- [[sources/rainandust-prompt-writing-examples]]
- [[sources/jjbondbuilds-violent-ai-refactor-prompt]]
