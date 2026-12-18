---
title: "X 原创长文完整精读（8 篇）"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/articles/"
---

# X 原创长文完整精读（8 篇）

Lauren Tan 在 X 发布的全部原创长文完整精读，含每篇的核心论点、关键干货与文中出现的提示词技法。

## 目录

- [用 Grok Bot 自动化任何事](articles/automate-anything-with-grok-bot.md)
  - 自动化的本质是一种人人都能学会的思维方式：先想清「目标」（终局要做成什么），再设计「流程」（怎么一步步达成），然后交给机器或代码去跑。Grok Bot 把这件事对不会写代码的人开放了——bot 有自己的电脑，能做你在这台电脑上能做的几乎所有
- [编程已死，编程万岁](articles/coding-is-dead-long-live-coding.md)
  - 手写代码作为一种「手艺」正在消失，为此哀悼的人不该被羞辱——我们欠前人的一切。但编程并没有真的死去：它活在模型的权重、我们使用的框架与语言里；而用自然语言表达意图的新一代建造者，会以手工时代达不到的速度与质量造出东西。
- [编程已死，工程万岁](articles/coding-is-dead-long-live-engineering.md)
  - 写语法这件事确实结束了，但工程比以往任何时候都更被需要——瓶颈已不是模型，而是你能围绕模型提供的一切：rules、skills、context、内部搜索工具、prompt 方式。用 Factorio 打比方：问题只在于你是帮这座工厂生长，还
- [深度编码（deepcoding）：把上下文前置](articles/deepcoding.md)
  - vibecoding 只给一个终态草图、几乎不说明实现与中间细节，做原型很好，但推到生产就会掉进「Agony Pyramid™」。deepcoding 把流程倒过来：在 agent 开始写代码之前，先把高信号的上下文与指导灌进去——就像在文
- [我如何使用 Cursor（以及为什么要先深后广）](articles/how-i-use-cursor.md)
  - 真正有效的 agent 工作流不是「在 GUI 里同时跑多个 CLI」，而是建立对 agent 的信任：像带新人一样给它规则、技能、工具与长期记忆。编排本身可以很高效，但必须深度优先——先把少数问题做深，再去谈广度并行。
- [值得信任的循环：把 agent 队列当早餐工厂来管](articles/loops-you-can-trust.md)
  - 管一堆 agent 就像 Andy Grove 在《High Output Management》里的早餐工厂：限速步骤决定整条线的产出，而在软件里这个「煎蛋」就是复现与验证。只有让每一段都产出可检验的证据、并且随时能停线，循环才值得你放手
- [pstack 完全指南（第一部）：验证就是一切](articles/the-complete-guide-to-pstack-pt-1.md)
  - 在 agent 工具箱里，最高优先级的是一套高质量的「验证技能」——它更像关键基础设施而不是普通 skill。只要 agent 能自己闭环验证，你就不再是瓶颈；再配合 agent 友好的 CLI、Feature Map 与云端并行，整个团队
- [pstack 完全指南（第二部）：研究、计划与架构](articles/the-complete-guide-to-pstack-pt-2.md)
  - 验证解决之后，下一个问题是「到底该建什么」。pstack 的答案是：先用 /teach、/recall、/how、/why 建立可压缩、可传承的心智模型，再用 prototyping 与 /architect 以「代码」而不是抽象文档来做计
