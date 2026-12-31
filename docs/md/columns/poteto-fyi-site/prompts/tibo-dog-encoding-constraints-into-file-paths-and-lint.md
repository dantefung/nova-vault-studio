---
title: "tibo.dog：把约束编码进文件路径和 lint"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/prompts/tibo-dog-encoding-constraints-into-file-paths-and-lint/"
---

# tibo.dog：把约束编码进文件路径和 lint

> 四天做出游戏、约 1150 个 PR 的细节：每次在代码里发现问题，就让 bot 加一条 lint 规则；大量用 TLA+ 找各状态机（剧情、过场、游戏系统）的 bug，每个主要系统一个形式验证 skill；把上下文放进文件路径——每帧/每 tick 运行的代码用 .hot.ts 后缀，并用 lint 禁止在其中分配（对象字面量、闭包、new 等），让游戏循环几乎不产生垃圾、GC 不造成卡顿；注释被 lint 规则禁止，需要解释就改名或写测试。

## 中文提示词（对照翻译）

```text
• 我每次在代码里发现问题，都会让 bot 针对它写一条 lint 规则
• 大量使用 TLA+ 来找出游戏各个状态机（剧情、过场动画、游戏系统）里的 bug：每个主要系统配一个形式化验证 skill
• 我把上下文编码进文件路径里：每帧或每个 tick 都要跑的代码，扩展名用 .hot.ts，并加一条 lint 规则禁止在其中分配内存（不允许对象字面量、闭包、new 等），这样游戏循环几乎不产生垃圾，GC 也就不会造成卡顿
• 注释被 lint 规则禁止。如果代码需要解释，正确的做法是换个更好的名字，或者补一个测试
```

## 原版英文提示词（逐字）

```text
• every time i found an issue in the code i asked bot to make a lint rule against it
• used TLA+ heavily to find bugs in the game's various state machines: the story, cutscenes, the game's systems. there are many formal verification skills, one for each major system
• i put context into the filepaths: code that runs every frame or every tick gets a .hot.ts extension, and a lint rule bans allocating in it (no object literals, closures, new, etc.), so the game loop creates almost no garbage and GC doesn't cause stutters
• comments are banned by a lint rule. if code needs explaining, the fix is a better name or a test
```

## 适用场景

想用“文件命名 + lint”把性能或风格约束固化成不可能违反的规则时。

## 核心洞察

把约束编码进路径和 lint，agent 就不需要被告知，也不会忘记。

## 完整英文原帖

```text
trivia:

• started working on the game as a side project 4 days ago, landing ~1,150 PRs
• every time i found an issue in the code i asked bot to make a lint rule against it
• used TLA+ heavily to find bugs in the game's various state machines: the story, cutscenes, the game's systems. there are many formal verification skills, one for each major system
• i put context into the filepaths: code that runs every frame or every tick gets a .hot.ts extension, and a lint rule bans allocating in it (no object literals, closures, new, etc.), so the game loop creates almost no garbage and GC doesn't cause stutters
• game engine is mostly custom. three.js draws the 3D scene, but the simulation, post-processing and audio are all ours
• the simulation is fully deterministic, so every run replays exactly from its inputs. when you post a high score, the server replays your whole run to check it isn't cheated
• we generate dynamic og:images for every run based on your final stats, and it's all localized too! the game supports 10 languages
• my favorite feature: the music seamlessly transitions into different music for the various biomes, continuing the previous melody
• no audio files. all the music and sound effects are synthesized live in the browser by a custom Game Boy-style chip (two pulse voices, a wave voice, noise) plus a synthwave layer. the songs are written as text in code
• all the pixel art is code. every sprite is a file drawn with one shared palette and packed into a sprite atlas at build time
• it runs inside an X post, from the 245px card up to full screen. the bar is 60 fps with 500 enemies on a mid-range phone
• the build fails if the first download goes over budget. it's about 124 KB gzipped right now
• bots play the game headless to tune each difficulty against target survival rates
• comments are banned by a lint rule. if code needs explaining, the fix is a better name or a test
```

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖；中文版为对照翻译，非原帖原文 https://x.com/poteto/status/2117043478140276847。
