---
title: "WquGuru：本地跑 Qwen Image 2.1 越狱模型"
date: "2026-12-15"
source: "X/Twitter"
author: "WquGuru (@wquguru)"
url: "https://x.com/wquguru/status/2132841990677221629"
coverImage: "../images/wquguru-qwen-image-21-uncensored-local-model/001.jpg"
---

# WquGuru：本地跑 Qwen Image 2.1 越狱模型

> 把下载量接近 150 万的 Qwen Image 2.1 越狱（Uncensored）量化模型装到本地，小机器也能跑，「潘多拉魔盒」就打开了。同一串里作者补了一句「本地模型大有可为」，并转发了自己另一条讲智源 OpenComplex 开源药物设计引擎 OCDDE 的推文：推理时的 Scaling Law 在分子世界是否成立——34 个隐蔽口袋恢复测试里，AlphaFold 3 只有 50% 的靶点被找回，OCDDE 达 85.3%。

<!-- more -->

相信我，把这个下载量接近 150 万的 Qwen Image 2.1 越狱模型装本地，潘多拉魔盒就会打开（小机器也可以）👇👇👇

https://huggingface.co/chatrlabs/Qwen-Image-2.1-Uncensored-Omni-Quantized

> 引用 @ModengSir 的推文：AI 数字人房产带看业务值得深入研究
> https://x.com/i/article/2132781161717837824

![本地 Qwen Image 2.1 越狱模型生成的三视图角色设定图（黑蕾丝上衣、皮裙、长靴的虚拟女性，正面/背面/半身特写）](../images/wquguru-qwen-image-21-uncensored-local-model/001.jpg)

![同一模型生成的海边旅行穿搭人像：蓝白条纹衬衫、白裤、编织草包，背景是港口与帆船](../images/wquguru-qwen-image-21-uncensored-local-model/002.jpg)

![同一模型生成的冬日街拍人像：红色大衣、米色围巾、手捧热饮，落雪中的暖黄路灯街道](../images/wquguru-qwen-image-21-uncensored-local-model/003.jpg)

本地模型大有可为

> 以下引用作者自己的另一条推文（https://x.com/wquguru/status/2133002713395036641）：

> 一边海外头部闭源模型（如 Claude）对生物研究设置了越来越高的安全审查与访问门槛。
>
> 另一边，中国科学家正在给 AI 制药搭建一套开源底座。
>
> 这两天查资料，发现了一组数据：
>
> 美国口服固体仿制药中，61% 来自印度。
>
> 而印度进口的医药原料中，高达 73.7% 来自中国。
>
> 美国近 1000 种药物依赖至少一种仅在中国生产的化学原料。
>
> 过去我们熟悉的是中国在全球制药供应链中的角色。
>
> 但如果有一天，全世界的科学家也开始使用中国开发的工具来设计药物呢？
>
> 最近读了智源人工智能研究院 OpenComplex 团队的技术报告。
>
> 有意思的是，带领这支团队的叶启威，曾经参与打造了 LightGBM 和超级麻将 AI Suphx。
>
> 而他们这次推出的开源药物设计引擎 OCDDE，让我想到了 AI 行业一个非常熟悉的话题：
>
> 推理时的 Scaling Law 在分子世界里也成立吗？
>
> 从 o1 到 DeepSeek-R1，我们已经见识了增加推理时算力的价值。
>
> 数学模型可以探索多条证明路径，Coding Agent 可以尝试多种代码实现。
>
> 那么，让 AI 探索同一个蛋白质的数百种可能形态，会发现什么？
>
> 蛋白质始终在运动。有些潜在的药物结合口袋，恰恰藏在一张静态快照遗漏的那些瞬间里。
>
> OCDDE 通过大量采样，探索同一个蛋白质的不同空间构象，报告里有一组反差非常强烈的数字——在 34 个隐蔽口袋恢复测试中（Oracle@400，即每个靶点在 400 次采样内能否找回目标口袋），成功找回口袋的靶点比例：
>
> AlphaFold 3 仅有 50%，OCDDE 高达 85.3%
>
> 报告还有一句话特别吸引我：
>
> “Operable by scientists or agentic LLMs.”
>
> 当 Coding Agent 已经拥有终端、编译器、浏览器和测试框架的时候，AI Scientist 也正在拥有自己的开源工具链。
>
> 我也用 AI 做了一部 45 秒的微观概念短片。
>
> 从一个人伸手拿水杯的瞬间出发，穿过袖口、皮肤、血管，一路进入分子世界。
>
> 评论区结合 Agent 和 LLM，拆解这篇论文里 5 个值得关注的方法论。👇

## 相关页面

- [[sources/wquguru-mira-vs-orca-t3-ade]]
- [[sources/wquguru-orca-linux-t3-windows-mira-mac]]
