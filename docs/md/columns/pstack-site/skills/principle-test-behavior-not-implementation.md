---
title: "principle-test-behavior-not-implementation"
date: "2026-12-05"
source: "pstack.ganhai.cloud"
url: "https://pstack.ganhai.cloud/skills-zh/principle-test-behavior-not-implementation/"
---

# principle-test-behavior-not-implementation

来源

这是中文译文，方便对照阅读。本站不发行中文版插件。

对照英文：[本站英文页](https://pstack.ganhai.cloud/en/skills-zh/principle-test-behavior-not-implementation)

英文原文出处：cursor/plugins 仓库 [`pstack/skills/principle-test-behavior-not-implementation/SKILL.md`](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/principle-test-behavior-not-implementation/SKILL.md)（提交 `aa9d1df`）

# 测行为，不测实现

测试描述代码使用者通过接口能观察到什么：返回值、错误、可读回的状态，以及对外部系统的影响。私有辅助函数、内部调用顺序和中间数据属于实现细节。

用两种假想的修改检验每个测试：

  * **破坏行为** （返回错误值、跳过效果或重复执行效果）。如果测试仍能通过，它什么也证明不了。常见原因包括断言太宽松、期望值由被测代码算出，以及断言测试自己构造的数据。
  * **修改内部实现** ，保持所有可观察结果不变。如果测试失败，说明它绑定了实现细节。

保留能发现行为错误、又能经受内部重构的测试，其余的重写或删除。给代码具体输入，通过公开接口运行它，并根据需求推导预期值。断言外部服务收到的内容属于行为；断言内部辅助函数被调用则不属于。把「不会发生」与「会发生」的用例配对。检查调用方依赖的错误类型，不要锁定错误消息的措辞。
