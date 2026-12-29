---
title: "Nooc：开源一个自用的 SEO/ASO 小工具（整合 Google/Bing/App Store 数据走 MCP）"
date: "2026-12-28"
source: "X/Twitter"
author: "Nooc (@noobnooc)"
url: "https://x.com/noobnooc/status/2137572082292760741"
---

# Nooc：开源一个自用的 SEO/ASO 小工具（整合 Google/Bing/App Store 数据走 MCP）

> 工具帖（两段 Thread，开源 SEO/ASO 小工具）。整合 Google、Bing、App Store、Google Play 的数据，通过 MCP 暴露给 AI，完全自部署到 Cloudflare 上，无需担心数据安全问题。自己持续用了两个月确实有用且有效才发。在 Agent 里绑定 GitHub/Cloudflare、本地登录 Google/Bing/ASC，把仓库地址甩给 Agent 就能部署；部署后把 MCP 接入 Agent 设定时任务，AI 定期分析网站和 App 数据。

<!-- more -->

开源一个自己做的 SEO/ASO 小工具。

可以整合 Google、Bing、App Store、Google Play 的数据，并通过 MCP 暴露给 AI，完全自部署到 Cloudflare 上，无需担心数据安全问题。

自己持续用了两个月确实有用且有效才敢发出来的，现在用 AI 自动化做 SEO 有一些起色了。

https://github.com/noobnooc/searchkeep

直接在 Agent 里绑定好 GitHub、Cloudflare，在电脑上登录 Google、Bing、ASC，然后把仓库地址甩给 Agent 让它帮你部署就行了。

部署好过后，将 https://xxx.xxx/mcp 接入 Agent，设置定时任务，就可以让 AI 定期分析你的网站和 App 数据了。平时直接问 Agent 网站的数据也挺有用的。

## 相关页面

- [[sources/digitalli509-bing-webmaster-tools-seo-geo-5]]
