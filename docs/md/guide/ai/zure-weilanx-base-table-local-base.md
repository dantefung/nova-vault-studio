---
title: "Weilanx Base Table：本地多维表格插件，让 Claude Code 直接读写 JSON"
author: "蔚蓝WEILANX (@zureA255062)"
date: "2026-12-18"
source: "X (Twitter)"
url: "https://x.com/zureA255062/status/2133902602114941243"
tags: ["vscode","插件","多维表格","claude-code","开源","数据管理"]
---

# Weilanx Base Table：本地多维表格插件，让 Claude Code 直接读写 JSON

> **作者**：蔚蓝WEILANX (@zureA255062)  
> **原文链接**：https://x.com/zureA255062/status/2133902602114941243  
> **发布日期**：2026-12-18  
> **摘要**：把多维表格塞进 VS Code 让 Claude 直接读写，太无敌了！！！

以前管账号台账、视频选题库和项目排期，要么放在在线表里每次让 Claude Code 读写都得折腾 API 权限和限流，要么存成纯 Markdown 表格一超过十列直接看瞎眼。

我干脆自己写了个开源插件 Weilanx Base Table，VS Code、Cursor 和 Obsidian 桌面端手机端全支持，现在本地管数据爽太多了：

1. 整个多维表格就是一个本地纯 JSON 格式的 .wbase 文件，界面跟飞书多维表格一样丝滑，支持多视图切换、16 种条件筛选、多字段排序、可折叠分组和彩色单选多选标签。

2. 对 AI Agent 彻底零门槛，Claude Code 或 Codex 根本不用接任何外部鉴权，直接读这个 JSON 文件就能查统计、批量改状态或者追加新记录，编辑器里打开的表还会实时刷新。

3. 日常编辑手感也拉满了，支持行号复选框连选、一键复制到 Excel 和飞书自动分格、批量撤销恢复，在 Obsidian 里单元格写双链还能跟着笔记改名自动更新，也能直接导出 CSV 和 Excel。

整个项目免费开源，直接把仓库里的 Agent 安装说明扔给 Claude Code 就能一键装完校验，GitHub 地址放第一条评论自取。

---

把多维表格塞进 VS Code 让 Claude 直接读写，太无敌了！！！

以前管账号台账、视频选题库和项目排期，要么放在在线表里每次让 Claude Code 读写都得折腾 API 权限和限流，要么存成纯 Markdown 表格一超过十列直接看瞎眼。

我干脆自己写了个开源插件 Weilanx Base Table，VS Code、Cursor 和 Obsidian 桌面端手机端全支持，现在本地管数据爽太多了：

1. 整个多维表格就是一个本地纯 JSON 格式的 .wbase 文件，界面跟飞书多维表格一样丝滑，支持多视图切换、16 种条件筛选、多字段排序、可折叠分组和彩色单选多选标签。

2. 对 AI Agent 彻底零门槛，Claude Code 或 Codex 根本不用接任何外部鉴权，直接读这个 JSON 文件就能查统计、批量改状态或者追加新记录，编辑器里打开的表还会实时刷新。

3. 日常编辑手感也拉满了，支持行号复选框连选、一键复制到 Excel 和飞书自动分格、批量撤销恢复，在 Obsidian 里单元格写双链还能跟着笔记改名自动更新，也能直接导出 CSV 和 Excel。

整个项目免费开源，直接把仓库里的 Agent 安装说明扔给 Claude Code 就能一键装完校验，GitHub 地址放第一条评论自取。

![image](https://pbs.twimg.com/media/HZwBb-5WQAAvB7w.jpg?name=orig)

![image](https://pbs.twimg.com/media/HZwBb_QWoAANxM8.jpg?name=orig)

![image](https://pbs.twimg.com/media/HZwBb-5XYAA5-f1.jpg?name=orig)
