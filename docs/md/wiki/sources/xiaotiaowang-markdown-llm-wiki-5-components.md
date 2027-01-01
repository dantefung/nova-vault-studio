---
title: "给 Coding Agent 搭纯 Markdown 的 LLM Wiki，最管用的 5 个工程组件"
date: "2027-01-01"
source: "X/Twitter"
author: "Pei (@XiaotiaoWang)"
url: "https://x.com/XiaotiaoWang/status/2138950407510507552"
---

# 给 Coding Agent 搭纯 Markdown 的 LLM Wiki，最管用的 5 个工程组件

> Pei 认为把几千篇笔记切碎塞进向量库，搜具体配置照样飘；2027 年给 Coding Agent 搭纯 Markdown 的 LLM Wiki，亲手做 5 个工程组件最管用：① 根目录极薄 AGENTS.md 路由表（≤120 行）映射子目录，实测两跳定位目标文件 Token 消耗降 70%；② 每篇笔记配 YAML Frontmatter（status/owner），用 Node 脚本把日期日志与稳定正文分离，杜绝过期文档覆盖；③ 封 ripgrep（rg --json）加 tree-sitter 符号提取做检索工具，30 条实测对比向量 RAG，精准配置项 Recall@5 拉到 95%+；④ 写确定性审计脚本 audit-wiki.mjs，提交前自动扫断链、孤儿文档与超期草稿，报错直接拦提交；⑤ 接 Git Hook 自动刷新索引树，零数据库容器即可支撑长期复利。

<!-- more -->

把几千篇笔记切碎塞进向量库，搜具体配置照样飘。2027 年给 Coding Agent 搭纯 Markdown 的 LLM Wiki，亲手做这 5 个工程组件最管用：

1. 根目录写极薄 AGENTS.md 路由表（≤120 行）映射子目录，实测模型两跳定位目标文件 Token 消耗降 70%。

2. 每篇笔记配 YAML Frontmatter（status/owner），用 Node 脚本把日期日志与稳定正文分离，杜绝过期文档覆盖。

3. 封 ripgrep（rg --json）加 tree-sitter 符号提取做检索工具，30 条实测对比向量 RAG，精准配置项 Recall@5 拉到 95%+。

4. 写确定性审计脚本（audit-wiki.mjs），提交前自动扫断链、孤儿文档与超期草稿，报错直接拦提交。

5. 接 Git Hook 自动刷新索引树，零数据库容器即可支撑长期复利。

## 相关页面

- [[sources/xiaoni-61-llm-wiki-practice]]
- [[sources/llm-wiki-product]]
- [[sources/huangyun-05-after-agents-md-engineering]]
