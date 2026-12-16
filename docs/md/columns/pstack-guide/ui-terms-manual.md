---
title: "AI 生成界面常用修饰词手册"
date: "2026-12-16"
source: "pstack-guide 中文教程"
url: "https://openfabrica.github.io/pstack-guide/ui-terms/"
---

<script setup>
import HtmlViewer from '../../../.vitepress/theme/components/HtmlViewer.vue'
</script>

# AI 生成界面常用修饰词手册

> 用 v0、Claude、Cursor、Figma Make、Google Stitch 生成界面时，只说「好看一点」没有用——说出风格、布局和细节的名字，结果才会接近你想要的样子。本页收了 99 组英文修饰词，分视觉风格、页面布局、材质边框光影、色彩明暗、排版信息密度、组件状态、动效、响应式无障碍、技术栈词九组，每组都带中文释义和「反面写法」提示，20 种风格的实拍对照图可直接看差别。

**组合规则**：1 个视觉风格 + 1 个布局 + 1 组材质色彩 + 1 条排版密度 + 1 条约束；不要混用互相冲突的风格（例如毛玻璃 + 新粗野主义）。

**两类工具要分开看**：生成代码的工具（v0、Claude、Cursor 等）能读懂色值、Tailwind 类名、技术栈名称和 `avoid` 这类否定句；图像生成工具通常不严格按色值出图、不认识类名、对否定句不敏感，给它们用时只留风格、材质和氛围类词，否定要求写进 negative prompt 栏。

<HtmlViewer src="/pstack-guide-ui-terms/index.html" title="AI 生成界面常用修饰词手册" />

## 相关页面

- [pstack-guide 中文教程总览](./index.md) — 本专栏收录的 pstack-guide 页面
- [pstack 工程实战手册](../agentic-engineer/pstack/index.md) — pstack 的 23 章实战手册与全量速查
