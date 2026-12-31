---
title: "验证 skill 与 feature map"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/prompts/the-verification-skill-and-the-feature-map/"
---

# 验证 skill 与 feature map

> /create-verification-skill 会生成一个教 agent 如何运行、控制、调试你应用的 skill，同时生成她称之为 feature map 的东西：应用里所有功能，以及从用户视角如何到达和使用它们，让 agent 像一个真实用户那样导航。feature map 会很快过期，所以要用 /maintain-verification-skill 作为每日自动化（cursor cloud agents）检查应用变化并保持更新。

## 中文提示词（对照翻译）

```text
/create-verification-skill
https://github.com/cursor/plugins/blob/main/pstack/skills/create-verification-skill/SKILL.md

/maintain-verification-skill
https://github.com/cursor/plugins/blob/main/pstack/skills/maintain-verification-skill/SKILL.md

把 /maintain-verification-skill 作为每日自动化任务跑在 cursor cloud agents 上。这个 skill 会检查你的应用有没有变化，并让功能地图（feature map）保持最新。
```

## 原版英文提示词（逐字）

```text
/create-verification-skill
https://github.com/cursor/plugins/blob/main/pstack/skills/create-verification-skill/SKILL.md

/maintain-verification-skill
https://github.com/cursor/plugins/blob/main/pstack/skills/maintain-verification-skill/SKILL.md

run /maintain-verification-skill as a daily automation with cursor cloud agents. this skill will check your app for changes and keep your feature map up to date.
```

## 适用场景

应用还没有验证 skill 时；或团队想把“agent 能自己验证”变成基础设施时。

## 核心洞察

验证 skill 是会腐烂的基础设施，必须配一个自动维护的循环，否则它比没有更糟。

## 完整英文原帖

```text
pstack now includes 2 skills i recommend everyone use or copy:

/create-verification-skill
https://github.com/cursor/plugins/blob/main/pstack/skills/create-verification-skill/SKILL.md

/maintain-verification-skill
https://github.com/cursor/plugins/blob/main/pstack/skills/maintain-verification-skill/SKILL.md

if you don't already have one, /create-verification-skill creates a skill that teaches your agent how to run, control, and debug your app.

it also creates something i call the feature map: a map of all the features in your app and how to get to it and use it from a user's pov. it allows agents to navigate and use the app just like a real user which greatly increases its ability to verify its own work. but of course, this feature map goes out of date very quickly.

run /maintain-verification-skill as a daily automation with cursor cloud agents. this skill will check your app for changes and keep your feature map up to date.

having a strong verification skill will end up becoming critical infra for your team and become the foundation of boosting everyone's productivity and quality and also enable more interesting automations to be built.

install https://cursor.com/marketplace/cursor/pstack and you'll get auto updates for my skills. enjoy!
```

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖；中文版为对照翻译，非原帖原文 https://x.com/poteto/status/2082874054483255805。
