---
title: "cu30rry：pstack 的两条设计原则与 /poteto-mode 路由架构"
date: "2026-12-02"
source: "X/Twitter"
author: "@cu30rry_"
url: "https://x.com/cu30rry_/status/2128057836521312718"
---

# cu30rry：pstack 的两条设计原则与 /poteto-mode 路由架构

> 日文推文，拆解 pstack 的组成（/poteto-mode、Playbook、Principles、Skill）与两条核心设计原则：① 定义高质量工作的流程；② Guard the Context Window（守住上下文窗口）。用户基本不需要直接意识 Playbook 与 Principles——/poteto-mode 作为 Router 会根据请求选择相应 Playbook，没有匹配的就转到 /figure-it-out（设计 Playbook 的 Skill）；Principles 是「这时该怎么办」的判断材料集合，凝聚工程师重要思考法，让 Agent 迷茫时也能被一流工作方式引导。/poteto-mode 定义了 Playbook/Principle 索引、启动条件与公共作业，用户只跟它交互即可，没有「这时该用哪个」的认知负担。另一关键是每个 Skill 都紧凑、且不在一开始就全部加载——因为上下文被压挤会明显降低推理质量，所以像 /poteto-mode 这样的整合型 Skill 要尽量薄。pstack 在「浓密（严格）与轻薄」之间平衡得很好，既保推理质量又能完成工作。作者自己做 Skill 时也把 /poteto-mode 当作一个上下文来引用。引用了 @zerebom_3 的 pstack 依赖可视化。

<!-- more -->

pstack は /poteto-mode・Playbook・Principles・Skill で構成され、Skillの数には驚きますが、覚えることは主な設計原則は2つだけです

1. 質の高い仕事の手順を定義
2. Guard the Context Window

基本的に、Playbook と Principles については私たちは意識することはありませんし、覚える必要もありません

/poteto-mode が Router として依頼にあったPlaybookを選択してくれるからです

依頼に合致するPlaybookがなければ、/figure-it-out という Playbook を設計するSkillに回します

Principles はエージェントの判断材料で「この時どうするか？」を定義した Skill の集まりです

ここにエンジニアとして重要な思考法が詰まっているので、エージェントが迷っても、一流の仕事を方向づけすることができます

/poteto-mode はこのPlaybook・Principleのインデックスと起動条件、共通の作業の定義をしている Skill なので、私たちは基本的に /poteto-mode とやり取りするだけでよく、「この時、何使えばいいんだっけ？」というような認知負荷がないのが優れたポイントです

そして、重要なのは各 Skillがコンパクトでありつつも、最初からすべてを読み込まない設計になっている点です

これが、Guard the Context Window で、コンテキストウィンドウが圧迫されると推論の質が明確に落ちるため、/poteto-mode のような統合型 Skillはできるだけ薄く定義する必要があります

しかし、pstack は濃密（厳格）な部分と薄い部分のバランスが非常に優れているので、推論の質も維持して作業をすることができるのです

私も Skill を作るときはこの /poteto-mode をコンテキストの1つとして参照させています

pstackのスキルの依存関係を可視化して見た

思ったより小さいスキルが相互に参照しあってそう https://x.com/zerebom_3/status/2127763693710754166

## 相关页面

- [[sources/cu30rry-pstack-10-essential-commands]]
- [[sources/cu30rry-pstack-principles-playbook]]
- [[sources/qihui-pstack-feature-bugfix-playbook]]
