---
title: "unslop"
date: "2026-12-05"
source: "pstack.ganhai.cloud"
url: "https://pstack.ganhai.cloud/skills-zh/unslop/"
---

# unslop

来源

这是中文译文，方便对照阅读。本站不发行中文版插件。

对照英文：[本站英文页](https://pstack.ganhai.cloud/en/skills-zh/unslop)

英文原文出处：cursor/plugins 仓库 [`pstack/skills/unslop/SKILL.md`](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/unslop/SKILL.md)（提交 `aa9d1df`）

# Unslop

编辑文本，去除 AI 模式。扫描下列模式，然后重写。保留含义，匹配预期语气。

规则编号是其他 skill 引用的稳定 id。删除的规则留空号。

  3. 不要用不提供事实的 -ing 短语结尾，例如「highlighting…」。
  4. 不要模糊归因，例如「专家认为」。点名来源或删掉。
  5. 不用 AI 常见词：additionally、crucial、delve、enhance、foster、landscape、pivotal、showcase、testament、underscore、vibrant。
  6. 不用「serves as」「stands as」「boasts」「features」代替「is」或「has」。
  7. 不写「Not just X, but Y」。直接说要点。
  8. 不要硬凑三项。
  9. 同一事物只用一个名字，并保持一致。
  10. X 和 Y 不在真实尺度上时，不要写「from X to Y」。
  11. 不用 em dash、en dash、连字符充当破折号，也不要用括号代替。改用句号或逗号。
  12. 冒号只放在列表或示例前，不要在句中连接想法。
  13. 不要把每个专名或缩写都加粗。
  14. 不用加粗标签加冒号重复本行内容。以句号结尾、后接新细节的加粗引导语可以保留。
  15. 标题用 sentence case。
  16. 不用装饰性 emoji。
  17. 使用直引号。
  18. 删除聊天机器人套话，例如「I hope this helps!」「Let me know if…」。
  19. 不用赞美或附和开场，直接回应。
  20. 删除填充语，例如把「In order to」改为「To」，删掉「It is important to note that」。
  21. 最多保留一个不确定表达：「may」。
  22. 不写泛泛的结尾。说明具体计划或事实。
  23. 不用抽象隐喻名词，例如 substrate、wedge、vector、nexus、primitive、harness、surface、scaffolding、paradigm、ratchet、north star、flywheel。换成具体说法。
  24. 说清它做什么，不说感觉。写出机制或数字。无法改成具体指令、事实或数字的句子就删掉。
  25. 一句表达一个想法。难读的句子要拆开。
  26. 使用主动语态。除非动作主体未知或无关，否则点明主体。
  27. 删除副词，或换成更有力的动词和数字。
  28. 用平实的词，例如用「use」而不是「utilize」或「leverage」。
  29. 有直白说法时，不用隐喻、格言、拟人或比喻动词。
  30. 写完整句子，保留冠词和动词。把箭头和缩写展开说明。
