---
title: "principle-migrate-callers-then-delete-legacy-apis"
date: "2026-12-05"
source: "pstack.ganhai.cloud"
url: "https://pstack.ganhai.cloud/skills-zh/principle-migrate-callers-then-delete-legacy-apis/"
---

# principle-migrate-callers-then-delete-legacy-apis

来源

这是中文译文，方便对照阅读。本站不发行中文版插件。

对照英文：[本站英文页](https://pstack.ganhai.cloud/en/skills-zh/principle-migrate-callers-then-delete-legacy-apis)

英文原文出处：cursor/plugins 仓库 [`pstack/skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md`](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md)（提交 `aa9d1df`）

# 先迁移 Caller 再删除 Legacy API

  * 更新测试以断言新契约，删除只保护 refactor 前实现细节的测试

**适用条件：**

  * 无外部用户依赖 backward compatibility
  * 项目能承受 coordinated breaking change
  * 新 API 是 simplification 或 refactor initiative 的一部分
