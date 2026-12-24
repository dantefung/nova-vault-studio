---
title: "想风：超详细域名邮箱教程，从入门到精通——Cloudflare + Gmail 收发全搞定"
date: "2026-12-24"
source: "X/Twitter"
author: "想风 (@xaiwind)"
url: "https://x.com/xaiwind/status/2136072162952045032"
coverImage: "../images/xaiwind-domain-email-cloudflare-gmail-tutorial/001.jpg"
---

# 想风：超详细域名邮箱教程，从入门到精通——Cloudflare + Gmail 收发全搞定

> 域名邮箱（自定义邮箱，support@你的域名.com）新手教程。三种方案两种免费、一种 5 美元/月，重点讲第三种（Cloudflare 收发信、日常操作全在 Gmail）：①方案一 Zoho 国际版（zoho.com 保留永久免费；绑 1 域名最多 5 用户、每人 5GB，但**不支持 IMAP/POP** 不能接 Gmail/Outlook；.cn 版已取消免费）②方案二 Cloudflare+Resend+Gmail（Cloudflare 收信转发到 Gmail 免费不限量；Resend 发信免费每天 100 封、每月 3000 封；SMTP 填 smtp.resend.com:465、用户名 resend、密码为 API Key；最多绑 3 域名）③方案三 Cloudflare+Gmail（$5/月，每月 3000 封含、超出每 1000 封 0.35 美元、额度按账号共用；**Cloudflare 没有邮箱，它相当于收发室**；六步配置：开通 Workers Paid→DNS 托管并清掉旧邮箱 MX/SPF/DKIM 记录→Email Routing 加 Gmail 目标地址并创建转发规则→启用后检查 MX（route1/2/3.mx.cloudflare.net）+SPF（v=spf1 include:_spf.mx.cloudflare.net ~all）+DKIM（cf2024-1._domainkey）→Email Sending Onboard Domain 开通发信→API Token 只勾 Email Sending Edit→Gmail 添加发信地址填 smtp.mx.cloudflare.net:465、用户名 api_token、密码为 API Token、SSL→「用此相同地址回复」让回信自动用对地址）。多域名管理：Gmail 接收转发域名无查到上限、发信地址上限 99 个（按地址算）、Cloudflare 每域名转发规则 200 条；API Token 可共用；附 wrangler 命令行批量配置（login / email routing addresses create / email routing enable / email routing rules create / email sending enable）。装 Cloudflare MCP 让 AI 帮你配：官方 https://mcp.cloudflare.com/mcp，Claude Code（claude mcp add --transport http -s user）/ Codex（codex mcp add + login）/ Cursor（mcp.json）；权限按需给（Zone 读、DNS/Email Routing/Email Sending 编辑）；先「列出所有域名只查询不要修改」确认连通；把活交给它时**第 4、5 条别删**（先查现有 DNS 记录列出要增改删哪些→等确认再动手→改完检查 MX/SPF/DKIM 生效）；MCP 拿到编辑权限真能删记录，删错一条 MX 邮箱就收不到信；点验证链接和 Gmail 填 SMTP 两件事 AI 替不了，**API Token 别发给 AI**。七个常见坑：能收信回信却显示 Gmail 地址（只配了收信）/ Gmail 添加不上域名地址（发信要按域名逐个开通）/ 转发规则报错 Destination address is not verified（收件 Gmail 没点验证链接）/ 先删旧 MX 新 MX 还没加上（中间发来的信被退回，先验证 Gmail 再动 MX）/ 记录加好本机却查不到（缓存，用 dns.google/resolve 查）/ 自己给自己发测试信收件箱没有（换邮箱发）/ 其他平台发的信被拒收（开通发信会新增 DMARC p=reject）。2027 Gmail 变化：网上说的「取消域名地址发信」计划已撤回，谷歌 2026-12-16 官方更新说明「用这个地址发送邮件」继续保留、个人账号也能用、含 SMTP 自定义域名；2027-01 真正停掉的是网页版 Gmailify 与查收其他账号邮件（POP），本文方案都没用到。

<!-- more -->

大家好！今天来看域名邮箱（自定义邮箱），也就是 support@你的域名.com 这种地址，新手也能学会！

三种方案，两种免费，一种每月 5 美元。重点讲第三种：用 Cloudflare 收发信，日常操作全在 Gmail 里完成。

本文配置过程有手动后台操作，也有配置 Cloudflare MCP 后大白话操作，建议第一个域名邮箱可以手动，后续熟悉了其他邮箱就用大白话操作就好了！

### 目录

- 一、域名邮箱是什么
- 二、三种方案怎么选
- 三、方案一：Zoho 国际版
- 四、方案二：Cloudflare + Resend + Gmail
- 五、方案三：Cloudflare + Gmail
- 六、多个域名怎么管
- 七、装上 Cloudflare MCP，让 AI 帮你配
- 八、常见坑
- 九、2027 年 Gmail 有什么变化

### 一、域名邮箱是什么

![](../images/xaiwind-domain-email-cloudflare-gmail-tutorial/002.jpg)

平时用的邮箱，后缀都是别人家的：

- 国内：QQ 邮箱、163、189 邮箱
- 海外：谷歌 Gmail、微软 Outlook

域名邮箱的后缀是自己的域名，比如 support@shoptofly.com。阿里云、腾讯云这些云厂商也有这项服务。

好处有两个：

- 看着正规。客户收到品牌域名发来的信，比收到一串数字的 QQ 邮箱更放心。
- 审核更顺。申请平台账号、提交应用时，域名邮箱更容易证明你和网站的关系。

前提条件：手里得先有一个域名。

### 二、三种方案怎么选

![](../images/xaiwind-domain-email-cloudflare-gmail-tutorial/003.jpg)

| 对比 | Zoho 国际版 | Cloudflare + Resend + Gmail | Cloudflare + Gmail |
| --- | --- | --- | --- |
| 费用 | 免费 | 免费 | 5 美元/月 |
| 收信 | Zoho 自己的邮箱 | 转发到 Gmail，不限量 | 转发到 Gmail，不限量 |
| 每月发信 | 没查到官方固定数字 | 3000 封 | 含 3000 封 |
| 每天发信 | 没查到官方固定数字 | 100 封 | 按账号定，信誉好会涨 |
| 超出额度 | 换付费版 | 发不出去，要升级付费版 | 每 1000 封 0.35 美元 |
| 能绑几个域名 | 1 个 | 3 个（Resend 免费版） | 几十个也够用 |
| 邮箱空间 | 每人 5GB | Gmail 免费 15GB | Gmail 免费 15GB |
| 优点 | 有独立邮箱，注册就能用 | 不花钱，界面还是熟悉的 Gmail | 收发都在一个后台，超额能继续发 |
| 缺点 | 不能接第三方邮件软件 | 要管两个平台，每天限量 | 要付月费，SMTP 发信还是测试版 |

方案二和方案三，每月都是 3000 封。5 美元买的不是更多的信，是没有每天 100 封这道坎，超了也能接着发，域名还能多绑。

先说结论：

- 只有一个域名，想要一个独立邮箱：选 Zoho。
- 不想花钱，域名不超过 3 个，每天回信不到 100 封：选 Resend。
- 域名多，或者已经订阅了 Cloudflare Workers：选第三种。

### 三、方案一：Zoho 国际版

Zoho 国际版（zoho.com）还保留着永久免费计划。中国版（zoho.com.cn）已经取消了。

入口在这里：[Zoho Mail 价格页](https://www.zoho.com/mail/zohomail-pricing.html?zredirect=f&zsrc=langdropdown)

注意：网址里不带 .cn 的才有免费计划。

![](../images/xaiwind-domain-email-cloudflare-gmail-tutorial/004.jpg)

页面往下翻，找到 Forever Free Plan。免费版给这些：

- 绑定 1 个域名，最多 5 个用户
- 每人 5GB 空间
- 不支持 IMAP / POP，也就是不能接到 Gmail、Outlook 这类软件里，只能用 Zoho 自己的网页和 App

页面上还有一行小字：只在部分数据中心提供。注册时没看到免费计划，多半是地区的原因。 这与其他方案一样 同样需要验证域名配置

### 四、方案二：Cloudflare + Resend + Gmail

![](../images/xaiwind-domain-email-cloudflare-gmail-tutorial/005.jpg)

三家各管一件事：

- Cloudflare：收信，把邮件转发到 Gmail，免费
- Resend：发信，免费版每天 100 封、每月 3000 封
- Gmail：平时看信、写信的地方

详细步骤看 L 总这篇：[Cloudflare + Resend + Gmail 配置教程](https://x.com/Lonely__MH/status/2104878176811807050)

它和方案三的收信部分一模一样，区别只在发信。在 Gmail 里填 SMTP 时，换成 Resend 的信息：

| 项目 | 填写 |
| --- | --- |
| SMTP 服务器 | `smtp.resend.com` |
| 端口 | `465` |
| 用户名 | `resend` |
| 密码 | Resend 的 API Key |

SMTP 就是发邮件用的通道。Gmail 拿着这组信息，才能替你的域名把信发出去。

### 五、方案三：Cloudflare + Gmail

先搞清楚一件事：Cloudflare 没有邮箱。

它相当于一个收发室。信到了转交给 Gmail，回信时再帮你盖上域名的章寄出去。所以收信和发信要分开设置，两边都配好才算完。

第一步：开通 Workers 付费计划

收信转发是免费的，发信要付费。免费计划也能发，但只能发给自己验证过的邮箱，没法给客户回信。

在 Cloudflare 后台打开 Compute → Workers plans，选 5 美元的 Paid。

![](../images/xaiwind-domain-email-cloudflare-gmail-tutorial/006.jpg)

5 美元能发多少信？

- 每月含 3000 封，平均一天 100 封，回客户邮件绰绰有余
- 超出后，每 1000 封 0.35 美元。一个月发 1 万封，多付 2.45 美元，合计 7.45 美元
- 额度按账号算，所有域名共用，不是每个域名各有 3000 封
- 发给自己验证过的邮箱，不占额度
- 收信转发不占额度，也不限量

每天还有一个发信上限，新账号会低一些，正常发信后慢慢涨。后面第三步的截图右上角就能看到，图里是每天 1000 封，不够可以点 Request higher quota 申请。

这 5 美元买的是整个 Workers 付费计划，部署网站、跑程序也用得上，不只是邮箱。

第二步：设置收信

域名的 DNS 要先托管在 Cloudflare 上。DNS 就是域名的通讯录，别人发信前，会先查这里写的收信地址。

1. 清掉旧邮箱的记录

之前用过 Zoho 这类邮箱的，先去 DNS → 记录，删掉这几条：

- 指向旧邮箱的 MX 记录（Zoho 是 mx.zoho.com、mx2.zoho.com、mx3.zoho.com）
- 旧邮箱的验证 TXT 和 DKIM 记录（Zoho 的 DKIM 名称是 zmail._domainkey）

再把 SPF 那条 TXT 改成：

```plaintext
v=spf1 include:_spf.mx.cloudflare.net ~all
```

新域名没有这些记录，直接跳过。

旧邮件要先备份。 改 DNS 不会把老邮件搬过来。

2. 添加收件的 Gmail

打开 Email Service → Email Routing，把你的 Gmail 加为目标地址。Cloudflare 会发一封验证邮件，点里面的链接。

3. 创建转发规则

让 support@你的域名.com 转发到这个 Gmail。

还有个 catch-all 选项，能把发到这个域名的所有邮件都转过来。省事，垃圾邮件也会变多，新手先只转 support@。

4. 启用 Email Routing

启用后，DNS 里应该多出这几条：

| 类型 | 名称 | 内容 |
| --- | --- | --- |
| MX | `@` | `route1`、`route2`、`route3.mx.cloudflare.net` 共三条 |
| TXT | `@` | 上面那条 SPF |
| TXT | `cf2024-1._domainkey` | Cloudflare 的 DKIM |

MX 决定信送到哪，SPF 和 DKIM 用来证明信不是冒名的。

5. 测试

用 QQ 或 Outlook 给 support@你的域名.com 发一封信，去 Gmail 看有没有收到。

第三步：开通发信

打开 Email Service → Email Sending，点 Onboard Domain 添加域名。

![](../images/xaiwind-domain-email-cloudflare-gmail-tutorial/007.jpg)

图里绑的是主域名 shoptofly.com。给客户回信，用主域名就行。程序批量发通知，建议另开一个子域名，发信信誉分开算。

开通后会新增一组 cf-bounce 开头的记录，处理退信用的，别删。

第四步：创建 API Token

API Token 就是给 Gmail 用的发信密码。

进入 API tokens，新建一个自定义 Token。起个认得出的名字，再选择你的账号。

![](../images/xaiwind-domain-email-cloudflare-gmail-tutorial/008.jpg)

往下找到 Email & Messaging，只勾 Email Sending 的 Edit，其他权限都不要给。

![](../images/xaiwind-domain-email-cloudflare-gmail-tutorial/009.jpg)

点 Continue to summary，核对一遍，再点 Create Token。

![](../images/xaiwind-domain-email-cloudflare-gmail-tutorial/010.jpg)

Token 只显示一次，马上存好。 谁拿到它，谁就能用你的域名发信。

第五步：在 Gmail 里添加发信地址

电脑上打开 Gmail，点右上角齿轮 → 查看所有设置 → 账号和导入 → 添加其他电子邮件地址。

![](../images/xaiwind-domain-email-cloudflare-gmail-tutorial/011.jpg)

填名称和域名邮箱，「视为别名」保持勾选。

![](../images/xaiwind-domain-email-cloudflare-gmail-tutorial/012.jpg)

下一页填 SMTP 信息：

| 项目 | 填写 |
| --- | --- |
| SMTP 服务器 | `smtp.mx.cloudflare.net` |
| 端口 | `465` |
| 用户名 | `api_token`，就填这几个字 |
| 密码 | 上一步的 API Token |
| 安全连接 | SSL |

![](../images/xaiwind-domain-email-cloudflare-gmail-tutorial/013.jpg)

图里的服务器是 route3.mx.cloudflare.net，那是收信用的 MX 地址，截图这次也添加成功了。Cloudflare 官方文档给的发信地址是 smtp.mx.cloudflare.net，照表格填更稳。

点「添加账号」后，Gmail 会往你的域名邮箱发一封确认信。收信已经配好，它会转到这个 Gmail 里，点链接确认。

![](../images/xaiwind-domain-email-cloudflare-gmail-tutorial/014.jpg)

第六步：让回信自动用对地址

还在「账号和导入」这一页，「回复邮件时」选 用此相同地址回复。

![](../images/xaiwind-domain-email-cloudflare-gmail-tutorial/015.jpg)

客户写信到 support@shoptofly.com，回信就从 support@shoptofly.com 发出。

写新邮件用的是默认地址，发送前看一眼「发件人」。

大功告成！

### 六、多个域名怎么管

![](../images/xaiwind-domain-email-cloudflare-gmail-tutorial/016.jpg)

一个 Gmail 能绑多少个

收信和发信，分开算：

| 项目 | 上限 |
| --- | --- |
| Gmail 接收转发的域名 | 没有查到数量限制 |
| Gmail 能添加的发信地址 | 99 个 |
| Cloudflare 每个域名的转发规则 | 200 条 |
| Cloudflare 每个账号的收件邮箱 | 200 个 |

99 个是按地址算，不是按域名算。 每个域名只用一个 support@，一个 Gmail 最多能管 99 个域名。每个域名用 support@、sales@、hi@ 三个地址，就是 33 个域名。

用方案二的话，先卡住的是 Resend 免费版的 3 个域名。

怎么分配收件邮箱

每个域名重复一遍上面的收信、发信设置，API Token 可以共用。

可以全进一个 Gmail，也可以分开收：

| 来信地址 | 转发到 |
| --- | --- |
| `support@域名A.com` | Gmail 1 |
| `support@域名B.com` | Gmail 1 |
| `support@域名C.com` | Gmail 2 |

一个人管，全进一个 Gmail 最省心。几个人分工，就各进各的邮箱。

用命令行批量配置

域名多的话，用命令行更快。 Cloudflare 的命令行工具叫 wrangler，登录后几条命令就能配完一个域名：

```bash
# 登录 Cloudflare
npx wrangler login

# 添加收件邮箱，然后去邮箱里点验证链接
npx wrangler email routing addresses create 你的邮箱@gmail.com

# 启用收信
npx wrangler email routing enable 你的域名.com

# 创建转发规则
npx wrangler email routing rules create 你的域名.com \
  --name "support to gmail" \
  --match-type literal --match-field to \
  --match-value support@你的域名.com \
  --action-type forward --action-value 你的邮箱@gmail.com

# 开通发信
npx wrangler email sending enable 你的域名.com

# 查看收信状态，显示 ready 就是好了
npx wrangler email routing settings 你的域名.com
```

删旧的 MX 记录，要去网页后台，或者用下一节的 MCP。

### 七、装上 Cloudflare MCP，让 AI 帮你配

![](../images/xaiwind-domain-email-cloudflare-gmail-tutorial/017.jpg)

命令也不想记，就把活交给 AI。如果域名多，强烈建议使用 Cloudflare MCP ！

MCP 就是给 AI 用的插头。插上 Cloudflare 官方的 MCP，Claude Code、Codex、Cursor 就能直接查、直接改你账号里的 DNS 和邮件设置，你只管用大白话提要求。

它和 wrangler 的区别：

| 对比 | wrangler | Cloudflare MCP |
| --- | --- | --- |
| 怎么用 | 敲命令 | 对 AI 说话 |
| 改 DNS 记录 | 不能直接改 | 可以 |
| 配置收信、发信 | 可以 | 可以 |
| 适合谁 | 熟悉命令行 | 新手，或者域名多 |

第一步：安装

三个工具任选一个，用的都是同一个官方地址：[https://mcp.cloudflare.com/mcp](https://mcp.cloudflare.com/mcp)

Claude Code，在终端里运行：

```bash
# -s user 表示所有项目都能用
claude mcp add --transport http -s user cloudflare https://mcp.cloudflare.com/mcp
```

Codex，在终端里运行：

```bash
# 添加
codex mcp add cloudflare --url https://mcp.cloudflare.com/mcp

# 登录授权
codex mcp login cloudflare
```

Cursor，打开 ~/.cursor/mcp.json，写入：

```json
{
  "mcpServers": {
    "cloudflare": {
      "url": "https://mcp.cloudflare.com/mcp"
    }
  }
}
```

文件里已经有别的 MCP，只加 cloudflare 这一段，别整个覆盖。

第二步：登录授权

Claude Code 要重新打开，输入 /mcp，选中 cloudflare 登录。Codex 运行上面的登录命令，Cursor 在 MCP 设置里点登录。

浏览器会跳到 Cloudflare 的授权页。权限按需要给，配邮箱用到这几类就够：

- 域名（Zone）：读取
- DNS：编辑
- Email Routing：编辑
- Email Sending：编辑

授权页上的名称可能略有不同，对着意思选。

第三步：先问一句，确认连上了

```plaintext
用 Cloudflare MCP 列出我账号里的所有域名，只查询，不要修改
```

能列出域名，就是装好了。列表是空的，多半是少给了域名读取权限，重新授权一次。

第四步：把活交给它

复制下面这段，换成自己的域名和邮箱：

```plaintext
用 Cloudflare MCP 帮我配置域名邮箱：
1. 域名：你的域名.com
2. 把 support@你的域名.com 转发到 你的邮箱@gmail.com
3. 同时开通 Email Sending
4. 先查现有的 DNS 记录，列出要新增、修改、删除哪些
5. 等我确认后再动手，改完检查 MX、SPF、DKIM 是否生效
```

第 4、5 条别删。 MCP 拿到编辑权限，就真的能删记录。删错一条 MX，邮箱就收不到信。

有两件事 AI 替不了你：点邮箱里的验证链接，还有在 Gmail 里填 SMTP。

API Token 也别发给 AI。 自己创建，自己粘贴到 Gmail 里。

### 八、常见坑

![](../images/xaiwind-domain-email-cloudflare-gmail-tutorial/018.jpg)

坑一：能收信，回信却显示 Gmail 地址。 转发只管收信。第三步到第六步没做，回信就还是从 Gmail 地址发出。

坑二：Gmail 里添加不上域名地址。 先查这个域名有没有开通 Email Sending。发信要按域名逐个开通，A 域名开了，B 域名不会跟着开。

坑三：创建转发规则报错 Destination address is not verified。 收件的 Gmail 还没点验证链接。去垃圾箱也找找。

坑四：先删了旧 MX，新的还没加上。 中间这段时间，别人发来的信可能被退回。先验证好 Gmail，再动 MX，删完马上启用。

坑五：记录加好了，电脑上却查不到。 可能是本机、路由器或代理软件缓存了旧结果。用浏览器打开下面的地址，查到的更准：

```plaintext
https://dns.google/resolve?name=你的域名.com&type=MX
```

坑六：自己给自己发测试信，收件箱里没有。 用收件的那个 Gmail 发信测试，Gmail 可能当成重复邮件，不再显示。换一个邮箱发。

坑七：其他平台发的信被拒收。 开通发信时，没有 DMARC 记录的域名会新增一条 p=reject，意思是没通过验证的信直接拒收。能防别人冒名，也可能误伤你自己：还在用别的平台发信的，先在那边配好域名验证。

### 九、2027 年 Gmail 有什么变化

![](../images/xaiwind-domain-email-cloudflare-gmail-tutorial/019.jpg)

网上有说法，Gmail 2027 年要取消用域名地址发信。这个计划已经撤回了。

谷歌在 2026 年 12 月 16 日更新了官方说明：「用这个地址发送邮件」继续保留，个人账号也能用，包括通过 SMTP 接入的自定义域名。邮件转发到 Gmail 也不受影响。

2027 年 1 月真正停掉的，是网页版的这两项：

- Gmailify：给其他邮箱套上 Gmail 功能
- 查收其他账号的邮件（POP）：让 Gmail 主动去别的邮箱取信

本文的方案都没用到它们。

不想用网页版 Gmail，也可以换成 Thunderbird，或者 macOS 自带的「邮件」应用。

### 最后

先把收信跑通，再配发信。一次只查一头，出问题也好找。再次提醒，先手动配置熟悉一次，后续可用 Cloudflare MCP 提高效率！因为用 Cloudflare MCP 真的太方便了，强烈推荐！

参考资料：

- [Cloudflare Email Service 价格](https://developers.cloudflare.com/email-service/platform/pricing/)
- [Cloudflare Email Service 限制](https://developers.cloudflare.com/email-service/platform/limits/)
- [Cloudflare SMTP 发信文档](https://developers.cloudflare.com/email-service/api/send-emails/smtp/)
- [Cloudflare 官方 MCP](https://github.com/cloudflare/mcp)
- [Resend 价格](https://resend.com/pricing)
- [Gmail 添加其他发信地址](https://support.google.com/mail/answer/22370?hl=zh-Hans)
- [Gmail 第三方邮箱支持变更说明](https://support.google.com/mail/answer/17101213?hl=en)

我是想风[@xaiwind](https://x.com/@xaiwind)，一个关注出海与 AI、AIGC 的创作者。本文基于 AI 辅助与个人实践融合创作。

## 相关页面

- [[sources/bozhou-ai-outsea-backlink-agent-accounts]]
