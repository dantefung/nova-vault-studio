---
title: "词汇即能力：你只能要求你能想象的东西"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/prompts/vocabulary-is-capability-you-can-only-ask-for-what-you-can-imagine/"
---

# 词汇即能力：你只能要求你能想象的东西

> 学新词——你只能要求你能想象的东西。她列了一批值得掌握的术语：coyote time、hitstop、impact frame、perceived latency、optimistic UI、graceful degradation、progressive disclosure、information scent、liveness、deadlock freedom、linearizability、vacuously true。续帖：用 pstack 的 /reframe 帮你学会并使用这些词。

## 中文提示词（对照翻译）

```text
• coyote time
• hitstop
• impact frame
• perceived latency
• optimistic UI
• graceful degradation
• progressive disclosure
• information scent
• liveness
• deadlock freedom
• linearizability
• vacuously true

试试 pstack 的 /reframe，帮你学会并用上这些词！
```

## 原版英文提示词（逐字）

```text
• coyote time
• hitstop
• impact frame
• perceived latency
• optimistic UI
• graceful degradation
• progressive disclosure
• information scent
• liveness
• deadlock freedom
• linearizability
• vacuously true

try pstack's /reframe to help you learn and use these words!
```

## 适用场景

提示词总是说不清想要的质感或行为时；或给跨领域协作者建立共同词汇时。

## 核心洞察

提示词的上限是你的词汇量：词是意图的压缩包。

## 完整英文原帖

```text
learn new words. you can only ask for what you can imagine

• coyote time
• hitstop
• impact frame
• perceived latency
• optimistic UI
• graceful degradation
• progressive disclosure
• information scent
• liveness
• deadlock freedom
• linearizability
• vacuously true
```

### 续帖
- 2026-12-02 · https://x.com/poteto/status/2128227297828421937
```text
try pstack's /reframe to help you learn and use these words!

https://github.com/cursor/plugins/blob/main/pstack/skills/reframe/SKILL.md
```

## 术语

- **coyote time**（土狼时间（离地宽容帧））— 平台跳跃游戏中，角色走出悬崖边缘后的极短时间内（通常 80–150 毫秒）依然允许玩家按下跳跃键并成功起跳的宽容机制；名字源于动画片《歪心狼》里角色跑出悬崖后滞空一瞬间才往下掉。 Prompt 用法: 告诉 Agent「给交互边界或跳跃/撤销动作加上 coyote time」，它立刻知道要实现宽容时间窗口，而不是生硬判定失败。
- **hitstop**（顿帧（打击停顿））— 动作或格斗游戏中，攻击命中的瞬间让受击双方（或整帧画面）刻意暂停几帧（约 30–100 毫秒），用来制造强烈的力量感与打击反馈。 Prompt 用法: 做动效或游戏原型时，与其写「让点击更有打击感」，不如直接要求「add subtle hitstop on collision / confirmation」。
- **impact frame**（冲击帧（强反差瞬间帧））— 动画或游戏中在重击/爆发瞬间插入 1–3 帧极高对比度（如纯黑白剪影、反色、放射速度线）的闪帧，大幅放大视觉冲击力。 Prompt 用法: 在 Canvas / WebGL / 动画生成里要求「insert 1–2 high-contrast impact frames at peak transition」，能直接解锁电影级视觉爆发。
- **perceived latency**（感知延迟）— 用户主观感受到的系统等待时间，而非服务器或网络的真实耗时。通过骨架屏、即时微反馈、预加载等手段，即便实际耗时不变，也能显著降低感知延迟。 Prompt 用法: 把「让页面更快」换成「reduce perceived latency on route transitions and submit actions」，Agent 会优先设计预加载、乐观反馈和流式渲染，而不只盯着后端毫秒数。
- **optimistic UI**（乐观更新界面（乐观 UI））— 用户执行操作（如点赞、发评论、拖卡片）后，不等服务器返回成功就立刻在界面上呈现成功状态；仅在后台请求真正失败时才回滚并提示错误。 Prompt 用法: 一句话指定「implement optimistic UI with rollback on error」，Agent 会直接写出本地状态先行更新 + 失败回滚的完整模式。
- **graceful degradation**（优雅降级）— 当部分依赖服务宕机、网络受限或浏览器缺少高级特性时，系统不是整页白屏报错，而是自动退化到保留核心可用功能的精简体验。 Prompt 用法: 要求「ensure graceful degradation when the API times out or JS fails」，逼 Agent 主动设计兜底缓存、降级视图和无错边界。
- **progressive disclosure**（渐进式披露）— 界面默认只展示当前步骤最核心的信息与操作，把高级选项、长原文或次要细节折叠在展开区/次级层级里，按需逐步呈现以降低认知负担。 Prompt 用法: 页面信息过载时，直接说「apply progressive disclosure to secondary controls and raw payloads」，比反复说「界面简洁点」精准十倍。
- **information scent**（信息气味（信息线索强度））— 源自信息觅食理论（Information Foraging Theory）：指按钮文案、导航标签、链接预览给用户的「线索清晰度」，让用户点击前就能准确预判点进去能找到什么，不会迷路。 Prompt 用法: 重构导航或落地页时要求「strengthen information scent on navigation labels and cards」，Agent 会把模糊按钮（如「了解更多」）改成直指结果的具体文案。
- **liveness**（活性（终将进展性））— 并发与分布式系统中的核心属性，直译为「好事情最终一定会发生」——例如队列里的任务最终一定会被消费、请求最终一定会得到响应，不会无限期饥饿或永远卡住（与「安全性 safety：坏事情永远不会发生」相对）。 Prompt 用法: 写队列、状态机或 TLA+ 规约时，明确要求「verify both safety and liveness properties」，能抓出不会报错但会永远卡死的假正常代码。
- **deadlock freedom**（无死锁性）— 并发系统保证永远不会出现多个进程/线程互相持有对方需要的锁、彼此永久等待而整个系统彻底停摆的状态。 Prompt 用法: 在多线程、数据库事务或 Agent 编排里指定「prove deadlock freedom via lock ordering or timeouts」，Agent 会用严格加锁序或模型检测消除循环等待。
- **linearizability**（线性一致性）— 分布式存储中最强的一致性模型之一：无论底层有多少副本和并发读写，系统对外表现得就像只有一个副本，且每个操作都在发起到返回之间的某个瞬间原子生效，之后所有读操作立刻看到最新结果。 Prompt 用法: 做缓存、分布式锁或支付账本时，明确区分「this path requires linearizability, not eventual consistency」，避免 Agent 写出有脏读竞态的弱一致方案。
- **vacuously true**（空真（前提不成立导致的虚假通过））— 形式逻辑与测试中的常见陷阱：当全称命题「对所有 X，若 P 则 Q」里根本没有任何满足 P 的样本（空集）时，该命题在逻辑上自动为真。在代码测试里，常见于遍历空数组断言或 mock 过头，导致测试全绿但什么都没测到。 Prompt 用法: 审 AI 写的测试或 TLA+ 不变量时，直接质问「check whether any of these assertions or invariants are vacuously true」，一招抓出假通过测试。

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖；中文版为对照翻译，非原帖原文 https://x.com/poteto/status/2128224903812006072。
