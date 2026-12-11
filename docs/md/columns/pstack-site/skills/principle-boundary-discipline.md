---
title: "principle-boundary-discipline"
date: "2026-12-05"
source: "pstack.ganhai.cloud"
url: "https://pstack.ganhai.cloud/skills-zh/principle-boundary-discipline/"
---

# principle-boundary-discipline

来源

这是中文译文，方便对照阅读。本站不发行中文版插件。

对照英文：[本站英文页](https://pstack.ganhai.cloud/en/skills-zh/principle-boundary-discipline)

英文原文出处：cursor/plugins 仓库 [`pstack/skills/principle-boundary-discipline/SKILL.md`](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/principle-boundary-discipline/SKILL.md)（提交 `aa9d1df`）

# 边界纪律

在数据跨越系统边界时（CLI 参数、配置文件、外部 API、网络）验证数据、收窄类型并处理错误。系统内部要信任类型，不要重复验证，也不要做多余的 nil 检查。在边界把原始数据解析成领域类型，不要让传输层和框架类型出现在公开接口中。业务逻辑放在没有框架依赖的纯函数里。调用这些函数的外壳要薄。

用两个问题检查：这份数据此刻正在跨越边界吗？如果没有，验证就是多余的。能不能把这里写成由外壳调用的纯函数？如果能，就提取出来。
