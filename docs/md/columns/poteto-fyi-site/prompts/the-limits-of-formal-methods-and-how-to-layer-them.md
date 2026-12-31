---
title: "形式方法的能力边界与分层"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/prompts/the-limits-of-formal-methods-and-how-to-layer-them/"
---

# 形式方法的能力边界与分层

> 对形式方法保持热情但要调低预期（她自己声明不是专家）：它不能保证代码没有 bug，只能证明在某些假设下符合 spec，而 spec 来自人的意图而不是数学；只要软件是给人用的，就没有东西能证明 spec 是对的。她做 /statechart 主要是为了让代码里隐式的状态机变得可读，从而在高层次评审“是否符合意图”。她建议分层：约束与护栏（类型、lint、API 设计、重构）+ 经验验证（测试、eval、真实使用）+ 只对真正需要的部分做形式验证；模型检查（TLA+/TLC）擅长找 bug 但 spec 会漂移，所以要和跑代码的经验验证配对。

## 中文提示词（对照翻译）

```text
所以我认为在近期到中期，你仍然需要给代码库分层：约束与护栏（类型、lint 规则、API 设计、重构）、实证验证（测试、eval、真实使用），以及给那些真的需要的部分做形式化验证。任何一层单独都抓不全所有问题，但叠在一起就能多抓很多，也能把留给你人工复核的部分压缩下去
```

## 原版英文提示词（逐字）

```text
so i think in the near-medium term you'll still need to layer your codebase: constraints and guardrails (types, lint rules, api design, refactoring), empirical verification (tests, evals, real usage), and formal verification for the parts that really need it. none of these catch everything on their own, but layered  together, they catch a lot more and shrink what's left for you to review
```

## 适用场景

准备引入 TLA+/Lean/Kani 之前；或需要回应“上了形式验证就没 bug 了”这种说法时。

## 核心洞察

形式方法证明的是“符合 spec”，不是“符合你想要的东西”；分层才是现实答案。

## 完整英文原帖

```text
while i'm quite bullish on formal methods, i think it's worth tempering expectations and doing your own research on it (disclaimer: i am not an expert in it). it cannot guarantee your code is bug free, only that it matches the spec under certain assumptions, and the specs come from what people want, not math. as long as we build software for humans, nothing can prove that your spec is right, only you can judge.

i created the /statechart skill in pstack primarily because it helps make the state machines implicit in your code more obvious and legible to you, so you can shrink the review surface and review the work at a higher level: does it actually match your intent and goal? i used this skill a ton while building my game http://tibo.dog, below you can see the statechart for story mode where i was able to find many bugs with it.

in that sense, i think model checking (eg TLA+ with TLC) is quite useful for understanding and checking properties of your system e2e, and you don't have to write tons of new verification code for it. the spec isn't your actual code so there's always a risk of drift, but so far i've had good experiences finding actual bugs with it. i tend to pair it with empirical verification (running the code) also to confirm it's real

other types of formal verification like proving theorems (eg Lean, Dafny), bounded model checking (eg CBMC, Kani) etc have their own tradeoffs. proofs cover every possible input, but only for the properties specified, and it takes a lot more code/work. bounded model checking can run on your actual code, which avoids drift, but it only checks up to a certain number of steps, so it's better at finding bugs than proving there aren't any

so i think in the near-medium term you'll still need to layer your codebase: constraints and guardrails (types, lint rules, api design, refactoring), empirical verification (tests, evals, real usage), and formal verification for the parts that really need it. none of these catch everything on their own, but layered  together, they catch a lot more and shrink what's left for you to review

but also maybe in the limit, the bitter lesson will prevail and flawless code will just be printed out perfectly every time with no bugs. even in that scenario, /statechart still seems very helpful in confirming that the agent understood your intent correctly. give it a try if you haven't already!

https://github.com/cursor/plugins/tree/main/pstack/skills/statechart
```

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖；中文版为对照翻译，非原帖原文 https://x.com/poteto/status/2118416074601545968。
