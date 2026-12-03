---
title: "Chasen Liao：用 ast-grep Skill 把 Agent 工具上下文砍掉 85%"
date: "2026-12-02"
source: "X/Twitter"
author: "@chasen_liao"
url: "https://x.com/chasen_liao/status/2127963155691442561"
coverImage: "../images/chasen-liao-ast-grep-skill-context-slimming/001.jpg"
---

# Chasen Liao：用 ast-grep Skill 把 Agent 工具上下文砍掉 85%

> 用 ast-grep（本机语法树 CLI）解决大型项目中 Agent 工具调用的上下文膨胀：传统方式要么整文件灌进上下文，要么正则硬搜捞出注释字符串，复杂结构还要手写几百行临时解析脚本。作者在 159 文件、34,762 行真实 TypeScript 库上让 Claude Code 与 Antigravity 同时调研实测，两组 100% 准确、逐字节 diff 零差异前提下：工具返回字符量下降 85.1%、上下文净膨胀下降 77.5%、未缓存输入 Token 下降 60.1%、输出 Token 下降 57.6%、端到端耗时缩短 38.2%、手写 627 行临时脚本开销归零。开源两个 Skill：**ast-grep**（语法树结构搜索 + 批量 Codemod，先 dry-run 预览 diff 再落盘，修掉 PowerShell 转义）与 **ast-grep-outline**（探索陌生目录先看目录再读章节，先拿函数/类/导出签名与精确行号再按行打开）。附安装命令（npm i -g @ast-grep/cli + npx skills add Chasen-Liao/Chasen-Skills）与让 Agent 自检安装的提示词模板。

<!-- more -->

面对大型项目的时候，Agent 只会往上下文里塞垃圾！！

前几天我在研究如何精简 AGY 上下文的时候发现了一个神级项目 ast-grep ，发现可以很好的解决这种工具调用的上下文膨胀问题👇

平时让 Agent 摸底陌生目录、查嵌套调用或者跨文件重构，它要么把几百上千行无关代码整文件灌进上下文，要么靠正则硬搜把注释和字符串全捞出来，遇到复杂一点的结构甚至现场手写几百行临时解析脚本，Token 哗哗掉，上下文瞬间就爆了

这个问题我测下来最干净的解法是 ast-grep，直接用本机语法树 CLI 按需干活，不像常驻 MCP 那样每轮还要白占用 schema token

我让 Claude Code 和 Antigravity 同时去调研并写了实测用例，在 159 个文件、34,762 行的真实 TypeScript 代码库上跑同一套结构摸底、嵌套审计和跨文件 Codemod，两边结论完全一致

在两组都 100% 准确、159 个文件逐字节 diff 零差异的前提下，接入 ast-grep 后的实测数据：

- 工具返回字符量下降 85.1%
- 上下文窗口净膨胀下降 77.5%
- 未缓存输入 Token 下降 60.1%，输出 Token 下降 57.6%
- 端到端耗时缩短 38.2%
- 原本被迫手写 627 行临时解析脚本的开销直接归零

我把这套用法打包成了两个开箱即用的 Skill 开源出来了👇：

- ast-grep：基于语法树做结构搜索和批量 Codemod 重写，补齐了先 dry-run 预览 diff 再落盘的安全流程，顺手修掉了 Windows PowerShell 里的转义问题
- ast-grep-outline：让 Agent 探索陌生目录和大文件时先看目录再读章节，先拿函数、类、导出签名和精确行号，再按行号精准打开目标区间，不再整文件乱拉

装法也很简单，先装本机 ast-grep CLI

npm install -g @ast-grep/cli

再把两个 Skill 装上：

npx skills add Chasen-Liao/Chasen-Skills --skill ast-grep

npx skills add Chasen-Liao/Chasen-Skills --skill ast-grep-outline

或者你也可以直接把这段提示词发给你的 Agent：

“先去看看 https://github.com/Chasen-Liao/Chasen-Skills 里的 ast-grep 和 ast-grep-outline 这两个 Skill 文档，再结合我本机环境和你当前已有的工具和配置做一次自检：检查本机有没有装 ast-grep CLI 且版本是否达到 0.51 及以上，看看和你现有的搜索工具或 MCP 有没有冲突或重叠，把自检结果和建议告诉我，等我确认后再动手安装；我确认安装后，帮我把 CLI 和这两个 Skill 装好，并在你的全局配置文件里加上简短规则，以后遇到陌生代码库摸底、大文件读取、语法结构搜索或跨文件重构时优先调用它们”

![](../images/chasen-liao-ast-grep-skill-context-slimming/001.jpg)

![](../images/chasen-liao-ast-grep-skill-context-slimming/002.png)

## 相关页面

- [[sources/qihui-pstack-feature-bugfix-playbook]]
- [[sources/addy-osmani-claude-code-code-review]]
