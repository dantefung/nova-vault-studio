---
title: "KK：5 个 AI 员工接真实搜索数据接管上千页英文站 SEO"
date: "2026-12-06"
source: "X/Twitter"
author: "KK (@kkkeric_ai)"
url: "https://x.com/kkkeric_ai/status/2129479894166012358"
coverImage: "../images/kkkeric-5-ai-employees-seo-automation/001.jpg"
---

# KK：5 个 AI 员工接真实搜索数据接管上千页英文站 SEO

> 长文：网站铺到几百上千页后人工盯不过来、AI 乱水文章反而打散权重。方案：用 Orca 搭专职 Bot 跑 Gemini 4 Neon 长上下文，接真实 SEO 数据，按职责拆 5 个 AI SEO 员工，产出 5 张 CSV（inventory/technical/topics/plan/links），plan.csv 每页给「留/改/合/建/删」判决。200 页站首轮数据按次几毛到几块、整轮几美元，每周人只花 1 小时抽查 20%。数据底座两层：自有站官方免费 API（GSC/GA4/Bing Webmaster/Cloudflare GraphQL，一律只读+时间窗口写死）+ 站外按次计费接口（关键词/域名/外链/权重/实时网页/社媒痛点）。4 条避坑边界、4 周顺序表、总控提示词。11 张配图。

<!-- more -->

网站刚上线一二十页，靠选品法挑好词、自己人盯着改改完全顾得过来。

但只要页面陆续铺到五六十页以上，或者像我们 BeatAPI 一样铺到上千个页面，事情就完全变了：精力只够盯住最核心的几页，剩下的长尾页根本顾不上逐页查数据和更新。

靠人工查数据、看竞品、改文案根本忙不过来；偷懒丢给 AI 批量水文章，发得越多，站内页面自己打架越严重，权重反而越散。

后来我们把整套做法改成了 AI 员工流水线：日常用 Orca（我们日常跑专职 Bot 的多 Agent 工具，用 CC / AGY 这类支持 MCP 的 Agent 也通用）搭专职 Bot

底层跑 Gemini 4 Neon 这类能吃长上下文的模型，把真实的 SEO 数据、网页读取和社媒数据 全接进去，按职责拆成 5 个各管一摊的 AI SEO 员工。

按一个 200 页的站跑完一轮来算，从全站盘点、竞品拆解、逐页定去留到 30 页批量改写，数据按次约几毛到几块钱，加上长上下文模型执行，整轮也就几美元，每周你自己只花 1 小时抽查 20% 的稿子。

先说结论：用 AI 做整站 SEO，核心就三块：用支持长期任务的 Agent 底座配长上下文模型当执行，用真实的 SEO 数据当大脑，你自己当老板只做最后抽查和拍板。

缺了真实数据大脑，AI 员工干活越快，你批量制造废话的速度就越快。

这篇分成 4 个部分，看完就能直接照着跑：

- 1、先看结果：这 5 个 AI 员工跑完长什么样，能省多少时间和人力
- 2、配好执行底座与数据大脑：3 分钟用 Orca + Gemini 4 Neon 接上真实 SEO 数据和网页读取
- 3、5 个 AI 员工怎么干活：从全站盘点、扒竞品、改稿质检，到每周一复盘
- 4、直接开跑：4 条避坑边界、4 周顺序表，和一整段丢给 Agent 就能用的总控提示词

![](../images/kkkeric-5-ai-employees-seo-automation/002.jpg)

### 一、先看结果：这 5 个 AI 员工跑完长什么样，省多少钱

很多人一听「AI 员工做 SEO」，脑子里还是「让 AI 写篇博客再复制粘贴」。

完全不是一回事。你把这 5 个 AI 员工按顺序接好跑完一轮，本地文件夹里会直接吐出上下游衔接的 5 张 CSV 文件：inventory.csv（全站库存）、technical.csv（技术死坑）、topics.csv（竞品缺口词）、plan.csv（每一页的处理结论：留/改/合/建/删）、links.csv（全站内链地图）。

拿最核心的 plan.csv 举例。接上一篇《AI 全自动化运营网站第一步》聊过的公开 AI 产品站 pdf.ai（DR 61、全站估算月访问 38.78 万、3,987 个排名词），如果把它当成要接管整站运营的案例跑一轮，吐出来的就是下面这样一页一行、直接能拍板的清单（2026 年 11 月实测快照）：

- /tools/pdf-to-markdown｜BeatAPI SEO API 实测数据（2026 年 11 月快照）：主词 pdf to markdown converter（月搜 4,400、CPC $5.31）排第 2，pdf to markdown（月搜 3,600、CPC $6.11）排第 3（2026-11-22 快照，12 月初实时搜索在第 3 到第 4 位波动）；单页估算月搜索流量 780，全站第 2 高；唯一判决：Keep；具体怎么改：已经稳在前排且是主力获客页，不要乱动核心标题和结构
- /tools/compress-pdf｜BeatAPI SEO API 实测数据（2026 年 11 月快照）：主词 compress pdf free（月搜 27,100、CPC $1.90）卡在第 16 名（记录于 2026-11-21），单页估算月搜索流量仅 128；唯一判决：Improve；具体怎么改：离首页就差一步且需求极大，读完前 3 竞品补对比表和内链，重点推上首页
- /resources/how-to-delete-the-chat-history｜BeatAPI SEO API 实测数据（2026 年 11 月快照）：蹭 ChatGPT 泛词 delete chat history（月搜 590），长期排在第 50 到 55 名（记录于 2026-11-18），估算月搜索流量仅 0.05 到 0.15；唯一判决：Cut（noindex / 410）；具体怎么改：跟 PDF 主业无关且长期 50 名开外几乎零流量，加 noindex 移出 sitemap 或返回 410，别继续稀释整站权重

过去要拉出这套覆盖 200 页的诊断和改写方案，还得每个月固定交两三百美元的传统面板月费。

换成 Agent + Gemini 4 Neon 配按量计费的 SEO 与网页数据接口后，不需要任何按月续费的面板订阅——200 页站跑完首轮全站盘点、竞品缺口词梳理加 30 页深度改写，数据按次约几毛到几块钱，加上模型执行整轮也就几美元。跑顺以后，你每周只需要周一花 1 小时看复盘报告、抽读 20% 的改写稿。

![](../images/kkkeric-5-ai-employees-seo-automation/003.jpg)

### 二、配好执行底座与数据大脑：3 分钟把真实 SEO 数据接进 Agent

没有真实数据大脑，再聪明的 AI 员工靠训练记忆也永远不知道 4 件事：这个词现在一个月有多少人搜、你站里哪些页卡在 5 到 20 名、今天 Google 首页排的是大站还是小站、竞品靠哪几个页面和外链吃饭。

不给它接真实数据，你问它这个词值不值得做，它照样能给你编出一套看着像模像样的数字。

真正靠谱的数据底座分两层：第一层是各平台官方免费开放的自有站一手 API（核心底盘），第二层才是看外部市场和竞品的按次计费接口（按需补位）。

第一层：自有站免费官方 API（全开只读权限，封装成脚本让 AI 员工直连）

下面这些全都是平台官方提供、不用花钱的接口，也是做整站 SEO 和 GEO 最核心的真数据：

- Google Search Console（GSC）官方 REST API（Google Cloud Service Account，只读权限 webmasters.readonly）：直接按词、页面、国家、日期拉曝光、点击、CTR、均排和单页索引状态，区分品牌词和非品牌词，专门捞出卡在第二页的高意图商业词。
- Google Analytics 4（GA4）官方 Data API（复用同一套 Service Account，只读权限 analytics.readonly）：按来源媒介直接把 ChatGPT、Perplexity、Claude、Gemini 等 AI 助手的真实进站会话、落地页跳出率，以及 AI 幻觉 URL 带来的 404 页拆出来。
- Bing Webmaster Tools 官方 API（站长后台生成只读 Key）：盯 Bing 的搜索曝光、点击、每日已索引页数和抓取报错总数（顺带避个坑：Bing 接口能报每天 4xx 总数，但明细接口经常返回空，真要查完整报错 URL 列表时再进后台导出即可）。
- Cloudflare 官方 GraphQL Analytics API（仅限本站域名的最小只读 Token）：近实时按 User-Agent 看 Googlebot、bingbot，以及 OpenAI 三个不同爬虫（OAI-SearchBot 联网搜录、ChatGPT-User 用户实时访问、GPTBot 模型训练）和 PerplexityBot、ClaudeBot 的抓取走势，排查防火墙有没有误拦 AI 爬虫。
- 自有站公开 HTTP 巡检 + 自有业务库只读接口：无鉴权直接查 robots.txt、sitemap.xml、/llms.txt、无 JS 初始 SSR HTML 和 JSON-LD；有条件的话，再把自家业务库的只读转化接口接进来，直接打通「进站 → 激活 → 付费」，别拿注册数当结果——我们自己实测，ChatGPT 来的用户激活后付费率比 Google 高出几倍，而免费向流量引来几百个注册，付费却是 0。
- 按目标市场按需拓展：如果你主攻俄语或韩国市场，也可以按同样思路把 Yandex Webmaster API 或 Naver 站长后台接进来，都是平台免费给的官方端口。

接这批官方接口时，有两条硬纪律提前定死：

- 1、一律只给只读权限：交给 AI 员工的 Service Account、Cloudflare Token、Bing Key 和业务库 Key 绝不开写权限（不给改 DNS、提交重抓或写库权限），避免 Agent 误操作伤及收录。
- 2、时间窗口写死在只读脚本里：GSC 延迟 2–3 天（周报要取 final 状态）、Bing 延迟约 1 天、Cloudflare 按 UTC 切天、业务库按本地时区切天，口径不锁死，AI 拼周报时一定会把不同时间窗的数硬凑成错的环比。

![](../images/kkkeric-5-ai-employees-seo-automation/004.jpg)

第二层：站外市场与竞品数据（按需补位，只查外部不查自己站）

官方免费接口只能看自家站，看不到竞品靠什么词吃饭、外链从哪来、今天美国 Google 首页谁在排、Reddit 和 X 上用户在吐槽什么。

这一块没必要买两三百美元的面板月费，我们自己是拿按次计费的统一接口（BeatAPI，[https://beatapi.io/seo](https://beatapi.io/seo)，1 个 API Key 和同一份余额覆盖下面 6 组站外数据，按量调用、零月费订阅；你手头有习惯的同类接口思路完全通用）来补外部视角：

- 关键词研究｜核心接口（MCP 能力名）：data:seo.keyword_overview / keyword_ideas / keyword_difficulty；帮 AI 员工解决什么问题：扩词，查月均搜索量、CPC、难度、意图和 12 个月分月走势
- 域名与竞争｜核心接口（MCP 能力名）：data:seo.domain_overview / ranked_keywords / top_pages / competitors；帮 AI 员工解决什么问题：盘清自家和竞品的排名词、主力吸流页和竞争域名
- 外链分析｜核心接口（MCP 能力名）：data:seo.backlink_summary / backlinks；帮 AI 员工解决什么问题：看外链总盘子、死链、引用域名、来源页与锚文本
- 权重与流量｜核心接口（MCP 能力名）：data:seo.domain_rating / domain_rating_history / site_traffic；帮 AI 员工解决什么问题：查 0 到 100 域名评分（DR）及历史，看全站月访问和 gen_ai 占比
- 实时网页｜核心接口（MCP 能力名）：web_map / web_search / web_read / web_research；帮 AI 员工解决什么问题：读 sitemap.xml、查当天 Google 首页、拉前 3 竞品正文
- 社媒痛点｜核心接口（MCP 能力名）：BeatAPI Social Data（1000+ 接口）；帮 AI 员工解决什么问题：抓 YouTube、X、Reddit、Instagram、TikTok 真实吐槽与讨论

![](../images/kkkeric-5-ai-employees-seo-automation/005.jpg)

让 AI 员工上岗前，只需要做 3 件小事：

- 1、配好 Orca + Gemini 4 Neon，3 分钟接进 Agent：我们自己日常是用 Orca 建专职 SEO 运营 Bot，模型直接选 Gemini 4 Neon——长上下文能一口气吞下几百页的整站库存表和竞品正文，跑批又快又省。接入数据只需要在 Agent 的 MCP 工具里挂上 https://beatapi.io/mcp 并填上你的 BEATAPI_API_KEY（其他支持标准 HTTP MCP 的 Agent 也通用下面这段配置）：

```
{
  "mcpServers": {
    "beatapi": {
      "type": "http",
      "url": "https://beatapi.io/mcp",
      "headers": {
        "Authorization": "Bearer ${BEATAPI_API_KEY}"
      }
    }
  }
}
```

你不用死背接口参数名。BeatAPI MCP 走的是 Search → Inspect → Run 三步：AI 员工调用前会先免费 inspect 拿到准确的入参结构，不会猜错字段白跑；400 参数报错或 503 上游异常通常不扣费（具体以接口返回和实际账单为准）。

- 2、建个空文件夹 seo-team/，写一份入职手册 brief.md：里面写清 4 件事：一句话说清你是谁、只有你才有的实测证据清单（后面每页都得从这掏真东西，掏不出来干脆别建）、最赚钱的 5 个核心页 URL、品牌名与禁词规矩。直接照这 6 行抄一份改就行：

```
# brief.md 示范
- 产品定位：面向海外开发者的统一 AI 模型与数据 API（beatapi.io）
- 5 个核心赚钱页：/zh/seo、/mcp、/pricing、/models/seedance、/zh/case/growth-diagnosis
- 原创实测证据：12-02 实测 pdf to markdown（CPC $6.11/KD 22）、自家站点 16 处内链修复截图
- 目标买家：独立开发者、出海 SaaS 团队、AI Agent 工程师
- 禁词与红线：不写「全网最便宜」「半价」，未上线功能不写成已上线，查不到的数写未知
```

- 3、正式派活前，先摸范围设上限：千万别不设 limit 让 AI 员工盲跑一整晚。先用 web_map 摸清页面总数，定好每轮处理批次和列表条数上限，你确认完再开工。

![](../images/kkkeric-5-ai-employees-seo-automation/006.jpg)

### 三、5 个 AI 员工怎么接力干活

拿 200 页左右的出海 SaaS 或工具站举例，5 个 AI 员工严格按顺序接力，上一个员工吐出 CSV，下一个员工照表干活。

![](../images/kkkeric-5-ai-employees-seo-automation/007.jpg)

1 号员工：全站盘点与体检

只要你已经有网站，第一步一定是先盘清手头已经有的 200 张牌，别上来就拍脑袋写新页。

- 建全站库存表（inventory.csv）：先跑自家 GSC（过去 28 天 final 数据）、GA4 与 Bing Webmaster 官方只读 API 拿一手表现，用 web_map 读 sitemap.xml 对照站内链接揪出漏进 sitemap 的新页；再调外部 SEO 接口 data:seo.domain_overview、top_pages、ranked_keywords 和 backlink_summary 补齐外部排名快照与外链视角，一页一行写清流量词、应主攻词和是否在 sitemap 里。
- 扫技术死坑（technical.csv）：通过本地 HTTP 请求（curl / Python 脚本）实查页面 HTTP 状态码、`<meta name="robots">` 里的 noindex、指错的 canonical、无 JS 初始 SSR HTML、孤岛页和重复 Title（注意不要只凭 web_read 正文去猜状态码和 meta 标签），顺手叠加 Bing 抓取统计和 Cloudflare 的搜索/AI 爬虫日志排查误拦截。老站见效最快的一波流量往往就藏在这张表里。

2 号员工：扒竞品、定页面去留、画内链

很多独立站排不上去，是因为站里三四个页面互抢同一个词，或者闷头写了竞品早就不做的死词。

- 4 步串调 SEO API 扒竞品缺口词（topics.csv）：先调 data:seo.competitors 找真正抢词的竞品，配 data:seo.domain_rating 和 data:seo.site_traffic 分清对方体量；再调 data:seo.top_pages 和 data:seo.ranked_keywords 拉出「竞品有排名、你没有」的缺口词；丢进 data:seo.keyword_overview 核对月均搜索量、CPC 和 12 个月走势；最后调 web_search 看当天美国 Google 首页实际排的是博客、对比表还是工具页，不硬撞巨头垄断词。
- 每页只领一个判决（plan.csv）：对照库存和词表，每页 5 选 1：
- Keep：稳在前排，先别乱动
- Improve：卡在第 5 到 20 名，推一把见效最快
- Merge：站内多页抢同一个词，弱页 301 合进强页
- Create：真缺口且 GSC 查过站内无任何曝光页，才建新页
- Cut：长期 50 名开外、几乎零流量且脱离主业的噪音页（就像前面 pdf.ai 蹭删 ChatGPT 记录的旧文），逐行标清有旧外链做 301、彻底下线做 410、仅给老客看加 noindex 并移出 sitemap
- 画全站内链（links.csv）：把整站 URL 和判决表一次交给 2 号员工，几分钟拉出映射表，让每篇博客和长尾页都用清楚的锚文本链回核心产品页。

![](../images/kkkeric-5-ai-employees-seo-automation/008.jpg)

3 号员工：读完前 3 竞品再改稿

跑批时简单活开低档思考，写稿开高档，最赚钱的 5 个核心页单独精修就行。给 3 号员工立死 3 条规矩：

- 1、动笔前先用 web_read + 社媒数据找前 3 竞品漏掉的东西：调 web_read 拉前 3 名竞品正文拆结构，再用 BeatAPI Social Data 搜一遍 Reddit 和 X 上的真实吐槽，把痛点和 brief.md 里的实测证据写进去。只把前 3 名换句话重写一遍，Google 已经有 9 篇一样的了，凭什么排你？
- 2、什么页面长什么样：产品/工具页放规格对比表、价格、实测和结构化数据；分类页补筛选和买家常见疑问；博客答完具体问题直接引流到产品页。
- 3、先改后建、小批交稿：先跑 Improve（10 页一批），再跑 Create（5 页一批）。没过 4 号员工质检，一页不准发线上。

4 号员工：上线前质检，防 Google 判成垃圾页

Google 的反垃圾政策（Scaled Content Abuse）打的不是 AI 写作，而是「批量铺出对读者没额外价值的空壳页」。每批稿子上线前必须过三道关：

- 第一道（4 号员工自动查 7 项）：至少一处前 3 竞品没有的原创证据、删净未核实占位符、单 H1 含主攻词、Title 60 字符内、至少 2 条站内描述性内链、配齐 JSON-LD 结构化数据、上线当天进 sitemap.xml。
- 第二道（4 号员工跨页查重）：把同批 20 个同类页放一起横向看，如果读起来像同一套模板只换了个产品名，干脆合回分类页。
- 第三道（你本人 5 抽 1 通读）：每批 10 页抽 2 页站在付费买家角度通读。问自己一句：朋友来问这事，你好不好意思直接把这页甩给他看？ 发不出口，整批打回改规则。

![](../images/kkkeric-5-ai-employees-seo-automation/009.jpg)

5 号员工：每周一 1 小时复盘

上线几周后，每周一让 5 号员工花 1 小时跑 5 项巡检，新任务直接写回 plan.csv 交给 3 号员工：

- 1、排第 5 到 15 名：补一点信息增量或几条内链，最容易推上首页
- 2、排前 5 但点击率低：花十分钟重写 Title 和 Description 拉点击
- 3、近 28 天掉点击：用 web_search + web_read 看谁超车了，顺手拿 data:seo.backlinks 查对方是不是刚补了外链，或是不是被 AI 摘要截流
- 4、意外冒头的新词：拿 data:seo.keyword_overview 核搜索量和 CPC，值得做直接进 Create
- 5、AI 搜索表现、AI 爬虫与真实付费复盘：盯紧 GSC 逐步灰度的 AI 展示份额（0–20% 到 80–100% 五档）、AI 搜索点击/CTR 和 AI 主题分组（提问在涨但你份额还在 0–20% 的主题直接拉进改写）；同步查 GA4 里的 ChatGPT / Perplexity / Claude 进站会话与 AI 幻觉 404、查 Cloudflare 里的 OAI-SearchBot / ChatGPT-User / PerplexityBot 抓取异动；有条件再叠自家业务库看各渠道的激活后付费率，顺手用外部社媒接口扫一眼 YouTube / X / Reddit 的品牌内容缺口。

![](../images/kkkeric-5-ai-employees-seo-automation/010.jpg)

### 四、直接开跑：4 条避坑、4 周顺序与总控提示词

开跑前先记住 4 条边界：

- 新域名跳不过养站期：刚买一周、0 外链的新站，一夜铺 100 篇好文章也不会马上放量，站外提及和外链（可用 data:seo.backlinks 扒竞品外链）要同步做
- 先改旧页再建新页，守住 60 天冷静期：老站最快的增量永远来自 Improve 和清理死坑；大改完的页面至少留 60 天观察，别每两周手痒重改标题和结构
- 跑批必须设上限、小步验收：接口列表查询都设合理 limit，改写按 10 页、新建按 5 页分批推进，跑完一批验一批再放大
- 你自己的 20% 抽读不能省：跳过这步，再便宜的 AI 员工也只是帮你更快触发垃圾内容惩罚

前 4 周落地顺序：

- 今晚：在 Orca（或其他支持 MCP 的 Agent）配好 Gemini 4 Neon 和 BeatAPI MCP，写完入职手册 brief.md，摸清全站页面数
- 第 1 周：派 1 号员工 跑完 inventory.csv 和 technical.csv，先修 404、noindex 和漏出 sitemap 的页
- 第 2 周：派 2 号员工 扒竞品缺口词，定完 plan.csv 和内链，执行合并和清理
- 第 3 周：派 3 号员工 按 10 页一批改 Improve，过 4 号员工 质检 + 你抽读 20%
- 第 4 周：对有原创证据的缺口词按 5 页一批跑 Create，启动 5 号员工 每周一复盘

![](../images/kkkeric-5-ai-employees-seo-automation/011.jpg)

复制就能用的「5 个 AI SEO 员工总控提示词」：

把下面这段话和 brief.md 放进 seo-team/ 空文件夹，直接丢给配好 BeatAPI MCP 的 Agent（比如我们日常在用的 Orca + Gemini 4 Neon）：

```
请作为我的整站 SEO AI 员工主管，严格按「1 号员工 → 2 号员工 → 3 号员工 → 4 号员工 → 5 号员工」的顺序接力推进，不要跳步，也不要未经我确认直接修改线上页面。

【我的站点信息】
- 域名：[你的域名，如 example.com]
- 目标市场：[如 us / en]
- 入职手册与原创证据文件：./brief.md（先通读并记住品牌定义、原创证据清单和 5 个最赚钱的核心页）

【数据与执行纪律】
1. 第一方自有站数据优先走免费官方只读 API / CLI（严禁使用写权限）：
   - Google Search Console（GSC）官方 REST API（webmasters.readonly，周报取 dataState=final，注意 2–3 天延迟）；
   - Google Analytics 4（GA4）官方 Data API（analytics.readonly，拆 AI 助手进站会话与 404 落地页）；
   - Bing Webmaster Tools 官方 API（只读 Key，盯索引与抓取报错；如目标市场覆盖俄语/韩国，可按需补 Yandex Webmaster / Naver 官方数据）；
   - Cloudflare 官方 GraphQL Analytics API（最小只读 Token，按 UTC 切天监控搜索与 AI 爬虫抓取异动）；
   - 自有站本地 HTTP 巡检（curl / Python 脚本查状态码、meta robots、canonical、SSR HTML 与 JSON-LD）及自有业务转化库只读接口（打通激活与付费口径）。
   - 不同平台时间窗口与时区必须按各源真实口径单独对齐，严禁把不同窗口的数据硬凑成环比。
2. 外部市场、竞品与实时搜索数据走 BeatAPI MCP（或同类按次计费外部接口）：
   - 竞品与关键词通过 capabilities_search / capabilities_inspect / capabilities_run 调用 data:seo.*（运行前先 inspect 确认入参，列表接口设合理的 limit，不要默认拉满 1000 行）；
   - 实时搜索页、sitemap 和竞品正文走 web_search、web_map、web_read；
   - 需要补充真实用户痛点或社媒讨论时，通过 capabilities_search 查找 YouTube / X / Reddit 等社媒接口。
3. 所有搜索量、CPC、难度、外链和流量必须来自真实官方接口或外部数据接口，严禁凭记忆编造；查不到的写「未知」，不写 0。
4. 分清口径：data:seo.ranked_keywords 是带记录日期的快照，实时首页格局必须用 web_search 核实；自然搜索流量估算与全站总访问估算不可混比。

【按顺序派活】
0. 范围摸底（现在先只做这一步）：读完 ./brief.md，用 web_map 读取我的 sitemap.xml 摸清页面总数，列出前 3 位员工的执行范围和分批计划，等我回复「确认」再继续。
1. 1 号员工｜全站盘点与技术体检（确认后执行）：
   - 优先读取自家 GSC（28 天 final）、GA4、Bing Webmaster 与 Cloudflare 官方只读 API，再结合 web_map、data:seo.domain_overview、data:seo.top_pages、data:seo.ranked_keywords、data:seo.backlink_summary，生成 ./inventory.csv（每 URL 一行：url、页面类型、28 天曝光/点击/均排、当前排名词、应主攻的唯一词、是否在 sitemap 中）；
   - 通过本地 HTTP 请求（curl / Python 脚本）实查页面 HTTP 状态码、`<meta name="robots">`（noindex）、canonical、SSR HTML 与 <title>（不要仅凭 web_read 正文猜测），结合 Bing / Cloudflare 抓取数据生成 ./technical.csv（标出非 200 状态码、noindex、错误 canonical、孤岛页、重复 Title 与 AI 爬虫拦截异动）。
2. 2 号员工｜竞品调研与页面规划（我验收上一步后执行）：
   - 用 data:seo.competitors、domain_rating、site_traffic 找出 3 家核心竞品，拉出缺口词并用 data:seo.keyword_overview 与 web_search 核对意图，输出 ./topics.csv；
   - 给 ./inventory.csv 每一行下唯一判决（Keep / Improve / Merge / Create / Cut，其中 Cut 必须标明 301 / 410 / noindex），输出 ./plan.csv；
   - 输出全站内链映射表 ./links.csv。
3. 3 号员工 & 4 号员工｜分批改写与上线前质检（我验收上一步后分批执行）：
   - 先做 Improve（每次最多 10 页），再做 Create（每次最多 5 页）；
   - 每页改写前先用 web_read 读排名前 3 竞品页，结合社媒真实吐槽和 ./brief.md 的原创证据出稿；
   - 每批输出草稿后，由 4 号员工自动跑 7 项硬检查 + 跨页查重，并标出供我人工抽读的 20% 页面清单。
4. 5 号员工｜每周一复盘运营：
   - 读取最新 GSC（含传统排名及逐步开放的 AI 展示份额/AI 点击/AI 主题分组）、GA4（AI 助手进站会话与幻觉 404）、Cloudflare（搜索与 AI 爬虫抓取趋势）及业务库激活付费数据，结合 web_search / data:seo.backlinks 排查异动，按 5 项巡检更新 ./plan.csv，严守 60 天冷静期。
```

相关工具与文档入口：

- BeatAPI SEO 数据 API 在线预览：[https://beatapi.io/zh/seo](https://beatapi.io/zh/seo)

### 写在最后

SEO 早就比不过「谁水文章水得快」了。

真正拉开差距的，是把盘点、查词、扒竞品、读网页、写草稿这些重复工作交给按次计费的 SEO 数据接口和 AI 员工，把你自己的时间留给两件事：攒出站里独一无二的实测证据，以及做好那 20% 的人工抽读。

如果你还没把选品流程跑顺，可以先回看上一篇《AI 全自动化运营网站第一步》；更完整的出海增长实战手册（6 册 BeatGTM 资料包 + 百问百答），我们都整理在 [BeatGTM 出海增长社群](https://my.feishu.cn/docx/RYjxdhaPtooCxrxOITjcUlalnFe) 里，欢迎带着你自己的网站和问题来交流。

觉得这套流程实用，欢迎先收藏起来按 4 周顺序照着跑。

我是 KKKK，前私募投资，纯文科转型 AI

现在和团队一起做出海 AI 产品：BeatAPI，以及开源的 BeatDesign、BeatGEO 和 BeatBrowser

后续会持续更新 AI 产品和出海增长的实战内容，欢迎关注

## 相关页面

- [[sources/gosailglobal-ai-tools-seo-checklist-15-pitfalls]]
- [[sources/longmen-inn-88-outsea-qa-lower]]
- [[concepts/agentic-architectures]]
