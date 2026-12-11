---
title: "Skills 译文"
date: "2026-12-05"
source: "pstack.ganhai.cloud"
url: "https://pstack.ganhai.cloud/skills-zh/"
---

# Skills 译文

这里是 pstack 官方 skills 和使用指南的中文译文，供对照阅读。它也常被称为 pstack 官方文档中文译本；本网站是非官方学习站，真正执行时，Cursor 用的是你已经安装的 pstack 插件。

另见：[官方指南](official-guide.md) · [插件 README](official-guide/plugin-readme.md) · [子代理](agents.md) · [英文原文](https://pstack.ganhai.cloud/en/skills-zh)

## 先看这几个

  * [/poteto-mode](poteto-mode.md)匹配 playbook，按可验证单元推进
  * [/architect](architect.md)写代码前先定类型、签名和模块结构
  * [/arena](arena.md)并行做 N 个方案，选一个再嫁接其余长处
  * [/blast-radius](blast-radius.md)上线前找出改动会弄坏哪里，跑真实代码证明
  * [/interrogate](interrogate.md)只保留跑出来的已验证问题
  * [/create-verification-skill](create-verification-skill.md)生成像用户一样驱动应用的验证 skill

## 工作方式

这三个决定 pstack 怎么接你的任务：先用 /setup-pstack 配好模型，把任务交给 /poteto-mode，用法问题问 /poteto-help。

  * [/poteto-help](poteto-help.md)问用法，并给一段可以发出的提示词
  * [/poteto-mode](poteto-mode.md)匹配 playbook，按可验证单元推进
  * [/setup-pstack](setup-pstack.md)按角色设置 pstack 用的模型和预算

## 干活的 skill

每个管一类具体的活，/poteto-mode 会按需调用，你也可以直接用斜杠命令叫它们。

  * [/architect](architect.md)写代码前先定类型、签名和模块结构
  * [/arena](arena.md)并行做 N 个方案，选一个再嫁接其余长处
  * [/automate-me](automate-me.md)按你的工作方式写一个自己的 mode
  * [/benchmark-checklist](benchmark-checklist.md)汇报测到的提速或退步前，先逐项核对
  * [/blast-radius](blast-radius.md)上线前找出改动会弄坏哪里，跑真实代码证明
  * [/bro](bro.md)用直白的话重述上一条消息，不用术语
  * [/correct](correct.md)把反复犯的错变成过不了的检查
  * [/create-formal-verification-skill](create-formal-verification-skill.md)为测试难覆盖的性质做形式化验证
  * [/create-verification-skill](create-verification-skill.md)生成像用户一样驱动应用的验证 skill
  * [/figure-it-out](figure-it-out.md)没有合适的 playbook 时，现场设计一份
  * [/how](how.md)回答「X 怎么工作」，写出架构说明
  * [/in-your-own-words](in-your-own-words.md)用自己的话重述目标和问题
  * [/interrogate](interrogate.md)只保留跑出来的已验证问题
  * [/ketchup](ketchup.md)补上你离开后本会话发生的事
  * [/ketchup-video](ketchup-video.md)用无声幻灯片视频补上进展
  * [/maintain-formal-verification-skill](maintain-formal-verification-skill.md)把形式化验证重新与代码对齐
  * [/maintain-verification-skill](maintain-verification-skill.md)定期让验证 skill 和应用保持一致
  * [/make-bot-ui](make-bot-ui.md)做唤醒 Grok Bot 的自定义界面
  * [/no-comments](no-comments.md)派 Comment Sicko 审注释并修正
  * [/no-prose](no-prose.md)审查未结构化的面向 agent 的文字，把可强制执
  * [/recall](recall.md)重建近期工作上下文，给一份当前状态简报
  * [/reflect](reflect.md)从这次对话提炼经验，写进具体的 skill
  * [/reframe](reframe.md)教你描述正在构建的东西所需的专业术语，借用解决同类
  * [/sharpen](sharpen.md)开工前问专家会怎么做
  * [/show-me-your-work](show-me-your-work.md)为无人值守的工作留下可审查的决策日志
  * [/statechart](statechart.md)把 TLA+ 模型画成状态图
  * [/swarm](swarm.md)扇出 N 个并行 worker，收齐后出一份报告
  * [/tdd](tdd.md)明确要 TDD 或测试很便宜时，先写失败测试
  * [/teach](teach.md)跑 how 和 why，用平实的话讲清一段工作
  * [/technical-writing](technical-writing.md)写文档、README、PR 描述的分层写作标准
  * [/typescript-best-practices](typescript-best-practices.md)读写 TypeScript 文件时的最佳实践
  * [/unslop](unslop.md)去掉文字里的 AI 腔，保留原意和语气
  * [/why](why.md)查清代码为什么长成现在这样

## 原则

设计和写代码时的判断准则，通常由其他 skill 按情境调用，一般不直接当入口。

  * [principle-attack-the-premise](principle-attack-the-premise.md)同一前提的修复接连失败，先质疑前提
  * [principle-boundary-discipline](principle-boundary-discipline.md)守卫集中在系统边界，内部信任类型
  * [principle-build-the-lever](principle-build-the-lever.md)建工具或脚本来做事和证明，不靠手工
  * [principle-encode-lessons-in-structure](principle-encode-lessons-in-structure.md)同一条指令写第二次，就改成检查或脚本
  * [principle-exhaust-the-design-space](principle-exhaust-the-design-space.md)没有先例的决定，先做 2–3 个原型比较
  * [principle-experience-first](principle-experience-first.md)用户体验优先于实现便利
  * [principle-explain-the-number](principle-explain-the-number.md)相信测到的数字前，先找出限制它的因素
  * [principle-fix-root-causes](principle-fix-root-causes.md)追到根因再修，不用守卫掩盖症状
  * [principle-foundational-thinking](principle-foundational-thinking.md)写逻辑前先把核心类型和数据结构做对
  * [principle-guard-the-context-window](principle-guard-the-context-window.md)大块输出交给子代理，主线程只留摘要
  * [principle-laziness-protocol](principle-laziness-protocol.md)偏向删除，做能解决问题的最小改动
  * [principle-make-operations-idempotent](principle-make-operations-idempotent.md)崩溃或重试之后，都收敛到同一终态
  * [principle-migrate-callers-then-delete-legacy-apis](principle-migrate-callers-then-delete-legacy-apis.md)同一波迁完调用方，再删掉旧 API
  * [principle-minimize-reader-load](principle-minimize-reader-load.md)减少读者要追的层数和脑中状态
  * [principle-model-the-domain](principle-model-the-domain.md)用结构表达领域，不靠散落的条件判断
  * [principle-never-block-on-the-human](principle-never-block-on-the-human.md)能撤销的先做完再给人看，不可逆才停下
  * [principle-outcome-oriented-execution](principle-outcome-oriented-execution.md)直接收敛到目标架构，不堆临时兼容代码
  * [principle-prove-it-works](principle-prove-it-works.md)直接检查真实产物，不从间接信号推断
  * [principle-redesign-from-first-principles](principle-redesign-from-first-principles.md)把新需求当作第一天就有的前提来重新设计
  * [principle-separate-before-serializing-shared-state](principle-separate-before-serializing-shared-state.md)并发写同一状态时，先消除共享
  * [principle-sequence-verifiable-units](principle-sequence-verifiable-units.md)拆成小单元，每段检查通过再往下做
  * [principle-subtract-before-you-add](principle-subtract-before-you-add.md)先删死代码和冗余，再在更简的基础上加
  * [principle-test-behavior-not-implementation](principle-test-behavior-not-implementation.md)像用户一样调用，断言看得到的结果
  * [principle-type-system-discipline](principle-type-system-discipline.md)让非法状态无法表示，在边界解析外部数据
