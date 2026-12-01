---
title: "cu30rry：pstack 中最该做的 10 件事（日文）"
date: "2026-11-30"
source: "X/Twitter"
author: "@cu30rry_"
url: "https://x.com/2127305592855523369/status/2127305592855523369"
---

# cu30rry：pstack 中最该做的 10 件事（日文）

> 回应 codeartz 提问，用日文列出自己最常用的 pstack 10 个操作：① `/in-your-own-words` 动手前用自己的话复述任务，一往返回就能发现读错；② `/reframe` + `/sharpen` 生成「专家会怎么做」的 prompt；③ `/create-verification-skill` / `/create-formal-verification-skill` 建验证基础设施（维护用 `/maintain-*-verification-skill`）；④ `/correct` + `/reflect` 让代码库更确定性、把对话经验沉淀成 Skill；⑤ `/statechart` 生成形式验证状态迁移图当评审产物；⑥ `/arena` 做设计第二意见（可把当前方案也列入候选对比）；⑦ `/swarm` 并行验证与 Fuzzing；⑧ 不懂的机制用 `/how` 问原理、`/why` 问来龙去脉、`/teach` 要简明版；⑨ `/technical-writing` 写文档（日文场景再套 `/yomiyasu`）；⑩ 卡住就问 `/poteto-help`。此外长任务后会用 `/ketchup` / `/ketchup-video` 快速掌握概要。此条引用 codeartz (@hanjeahwan_dev) 的原提问。

<!-- more -->

pstack でやるべきこと 10 選

質問があったので、私がよくやっていること10 選を紹介します！

1. /in-your-own-words タスク実施前に自分の言葉で言い直させる。読み違いが1 往復で見つかる
2. /reframe と /sharpen で「専門家ならどうするか」を考えたプロンプトを作成する
3. /create-verification-skill・/create-formal-verification-skill で検証の基盤を作る（メンテは /maintain-verification-skill・/maintain-formal-verification-skill）
4. /correct・/reflect でコードベースをより決定論的にし、会話履歴から学びをSkill 化する
5. /statechart で形式検証の状態遷移図を作らせ、レビュー成果物として評価する
6. 設計のセカンドオピニオンを /arena で実施する。今の案も候補に加えた比較ができる
7. /swarm で並列で検証したり、Fuzzing をする
8. 知らない仕組みは /how で仕組みを、/why で経緯を聞いて、/teach で簡易的な説明にしもらう
9. /technical-wriiting でドキュメントを作る（日本語を使っているのであれば、このドキュメントに /yomiyasu を使う）
10. 困ったら /poteto-help に尋ねる

ここには入っていませんが、朝のタスク実施前など長時間タスクを走らせたあとは /ketchup や /ketchup-video を実施して概要を把握したりもしてます！

@cu30rry_ pstack 中该做的事情 10 选呢

## 相关页面

- [[sources/cu30rry-pstack-principles-playbook]]
- [[sources/qihui-pstack-feature-bugfix-playbook]]
