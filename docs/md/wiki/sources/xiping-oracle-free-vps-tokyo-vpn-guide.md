---
title: "如何领取甲骨文永久免费的东京 VPS 服务器，去搭建 VPN 机场"
date: "2026-12-30"
source: "X/Twitter"
author: "希平 (@xiping_ai)"
url: "https://x.com/xiping_ai/status/2138167591625515184"
coverImage: "../images/xiping-oracle-free-vps-tokyo-vpn-guide/001.jpg"
---

# 如何领取甲骨文永久免费的东京 VPS 服务器，去搭建 VPN 机场

> 希平 的甲骨文免费 VPS 全流程教程：为什么建议升级 PAYG 付费计划（免费额度内仍 0 元，月免费流量 10TB）、注册前准备、注册免费账号、登录控制台、升级 PAYG、设置扣费提醒、手动开 ARM 服务器、绑定固定公网 IP、让 AI 搭建 VPN、扩容。附实例名 oracle-tokyo-arm / 东京区域 / AD-1 的部署脚本说明，以及 Oracle 禁止同一人创建多个免费账号的提醒。

<!-- more -->

甲骨文一直都是我的白月光，哪怕我已经有了亚马逊云、谷歌云等 vps，但我还是依然执着于甲骨文。

为什么呢？

单比网速和稳定性，甲骨文与谷歌云、阿里云、亚马逊云相比，都是差不多的，毕竟他们都是全球的顶级云服务商，实力还在有的。

但在永久免费这一点上，甲骨文是王中王。

谷歌云虽然是机器免费，免费流量只有 200G，但在服务上收费，比如公网 IPv4 收费，Peering 流量收费。

亚马逊云仅仅是对新账号赠送 200 刀，有效期为一年，但最怕用着用着，一年后忘了取消，直接扣钱。

甲骨文的好处就是能真正永久免费用。 哪怕升级到付费计划，只要用的服务都在免费额度内，而且一个月的免费流量有 10TB，压根用不完。

目录

一、为什么我建议升级付费计划

二、注册前准备

三、注册甲骨文免费账号

四、登录甲骨文控制台

五、升级 PAYG 付费计划

六、设置扣费提醒

七、手动开一台 ARM 服务器

八、绑定固定公网 IP

九、让 AI 搭建 VPN

十、扩容

## 一、为什么我建议升级付费计划

甲骨文服务器，有免费计划；也有付费计划，叫做 PAYG（Pay As You Go，按量付费），区别如下：

| 账户类型 | 普通免费账户 | PAYG 付费账户 |
| :--- | :--- | :--- |
| 升级费用 | 0 元 | 0 元 |
| 固定月租 | 0 元 | 0 元 |
| ARM 免费 CPU | 2 核 | **4 核** |
| ARM 免费内存 | 12GB | **24GB** |
| 免费硬盘 | 200GB | 200GB |
| 免费出站流量 | 每月 10TB | 每月 10TB |
| 免费期限 | 无预设到期日 | 无预设到期日 |
| 超出免费额度 | 纯免费阶段受限 | 按实际用量扣费 |
| 开机容量限制 | 较严格 | 适用不同容量限制 |
| 升级时银行卡预授权 | — | 冻结 100 刀，随后撤销 |

所以，你可以看出，付费计划虽然叫做付费，但也可以免费额度的。

至于大家担心的时长额度，甲骨文官方明确写了，每个付费租户，每月可以免费使用：

3,000 OCPU 小时

18,000 GB 内存小时

那开一台，到底会用掉多少？就按一个月 31 天、24 小时不关机来算。

| 每月用量 | 4 核 24 GB（最高配置） | 1 核 6 GB（最低配置） | PAYG 免费额度 |
| :--- | ---: | ---: | ---: |
| CPU（OCPU 小时） | 2,976 | 744 | 3,000 |
| 内存（GB 小时） | 17,856 | 4,464 | 18,000 |

如果你跟我一样，只是想用来搭个机场 VPN，实现又快又稳定上网，那就开一台，选用最低配置 1 核 6 GB，用掉的还不到四分之一.

此外，免费账号是基本抢不到的，哪怕你用脚本去抢；而付费账号，我没有用任何脚本，按照正常流程提交申请，就申请成功了。

以及免费账号因使用率低，很容易被甲骨文官方回收，你就登不上去了；而付费账户，很少会被回收。

所以，只要你升级了付费计划，只开一台，选用最低配置 1 核 6 GB，每月流量用量在 10TB 以内，又没有额外开收费服务，这台机器也可以长期免费用。

## 二、注册前准备

| 准备项目 | 我们的方案 |
| :--- | :--- |
| 电脑 | Mac 或 Windows 电脑 |
| 网络 | 手机 4G/5G 热点 |
| 浏览器 | Chrome 无痕模式（Ctrl + Shift + N 开启） |
| VPN | 全部关闭 |
| 邮箱 | 建议国内的 QQ、163、Outlook（都关了 VPN，国外邮箱收不到验证码） |
| 手机号 | 国内+86 手机号 |
| 银行卡 | 只要是 Visa、MasterCard 万事达、Amex，国内外都可以 |
| 银行卡内余额 | 预留 1000 元人民币（升级账户时，会冻结银行卡 100 刀，升级成功后会释放） |
| 账户类型 | Individual 个人账户 |
| 注册国家 | China |
| 主区域 | 建议日本大阪、日本东京、新加坡、美西圣何塞、美西凤凰城、美中芝加哥、美东阿什本 |

1. 准备银行卡：已开通线上跨境支付通的 visa、万事达，比如招商银行实体全币种信用卡、招商万事达借记卡。

> 引用推文：希平 (@xiping_ai)
>
> 兄弟们，赶紧去办招行的神卡：万事达人借记卡 534 开头，年费 0 元，境外汇款手续费 0 元，境外消费返 0.5% 本人实测，这张卡可以直接绑定 google wallet 、apple pay、paypal 支付所有的 AI 订阅 轻松支付 Claude、gpt、Gemini 支付时，直接往卡里转人民币，5 秒到账，按照当天汇率支付，不收任何手续费。 开户流程： 1. 打开招行 App 搜“借记卡” 2. 拉到最后选“万事达人民币 IC 借记卡（普卡）” 3. 填资料 4. 预约附近网点办理（有些网点支持立刻领卡，有些网点需要 7 天制卡）
>
> https://x.com/xiping_ai/status/2128392541875929414

2. 选主区域：在晚高峰 20 点到 23 点，用你平时上网的有线带宽，让 codex、Claude、antigravity 或 muse 等客户端 ping 一下甲骨文的主区域，去测一下网速和丢包率，看哪个区域对你家的带宽更好。

如果你平时用美区，或者想尽可能申请到甲骨文服务器，那么建议选美西凤凰城、美西圣何塞。

```text
ping objectstorage.ap-osaka-1.oraclecloud.com        # 日本大阪
ping objectstorage.ap-tokyo-1.oraclecloud.com        # 日本东京
ping objectstorage.us-sanjose-1.oraclecloud.com      # 美国西部 圣何塞
ping objectstorage.us-phoenix-1.oraclecloud.com      # 美国西部 凤凰城
ping objectstorage.us-chicago-1.oraclecloud.com      # 美国中西部 芝加哥
ping objectstorage.us-ashburn-1.oraclecloud.com      # 美国东部 阿什本
```

![](../images/xiping-oracle-free-vps-tokyo-vpn-guide/002.png)

3. 链接手机热点：为了保持 IP 纯净，全程用手机流量的热点。成功注册前，都不要切换。

① 手机关闭 WiFi，打开个人热点，电脑去链接手机热点。

② 关闭 Clash 代理：系统代理、虚拟网卡模式。

![](../images/xiping-oracle-free-vps-tokyo-vpn-guide/003.png)

③ 关闭 Windows 系统代理：

按 Win + R，输入 ms-settings:network-proxy，按回车，进入 Windows 系统代理设置页面。

确认以下三个开关：

| 设置 | 建议状态 |
| :--- | :--- |
| 自动检测设置 | 关闭 |
| 使用设置脚本 | 关闭 |
| 使用代理服务器 | 关闭 |

![](../images/xiping-oracle-free-vps-tokyo-vpn-guide/004.jpg)

4. 打开 Chrome 无痕模式：电脑打开 Chrome，按 Ctrl + Shift + N 启用无痕窗口。

![](../images/xiping-oracle-free-vps-tokyo-vpn-guide/005.png)

## 三、注册甲骨文免费账号

只要注册成功，基本都能开出一台甲骨文的免费服务器。

在注册过程中，必须记下 Cloud 账户名称、邮箱、密码，往后登录必须用到的，一旦丢了，基本找不回。

1. 在 Chrome 无痕模式打开[甲骨文中国官网](https://www.oracle.com/cn/cloud/free/)，点「立即免费试用」。

![](../images/xiping-oracle-free-vps-tokyo-vpn-guide/006.jpg)

2. 建议填写自己的真实资料，全程用英文或中文拼音。

① 国家地区：中国

② 名字：MING（假如你叫刘明）

③姓氏：LIU（假如你叫刘明）

④别名：LIU MING（假如你叫刘明）

⑤电子邮件：QQ、163、Outlook 等国内邮箱（你都关闭了 VPN，本电脑的国外邮箱收不到验证码）

![](../images/xiping-oracle-free-vps-tokyo-vpn-guide/007.jpg)

⑥Customer type：Individual（个人）

⑦主区域：选对你家带宽网速比较好的区域，比如日本大阪 osaka、美国凤凰城 phoenix……注意，一旦选定，以后这个账号都改不了其他区域。

后续的步骤，我会以东京 tokyo 作为例子。

![](../images/xiping-oracle-free-vps-tokyo-vpn-guide/008.jpg)

⑧地址信息：建议用银行卡预留的地址，用 AI 去翻译成英文，在地址行 1 填英文地址。

⑨手机号：+86，填写自己国内手机号。

![](../images/xiping-oracle-free-vps-tokyo-vpn-guide/009.jpg)

此外，如果你想找到银行卡预留的地址，那么可以到银行 App 的预留信息，下图以招行 App 为例。

![](../images/xiping-oracle-free-vps-tokyo-vpn-guide/010.jpg)

3. 提交资料后，甲骨文就会显示正在设置账户，大概 5 分钟就会有结果。

结果会有两种情况：

第一种是设置不成功，也就是 ABC，往后每个月有时间就试一试，或者交给 muse 去抢。

第二种是设置成功，邮箱会告知已完全配置，并且招行短信会提示预授权冻结 SGD 1.38。

## 四、登录甲骨文控制台

收到开通邮件，在 Chrome 无痕模式打开[甲骨文控制台](https://cloud.oracle.com/)。

| 登录界面 | 输入内容 |
| :--- | :--- |
| 第一屏：Oracle Cloud 账户名称 | 注册的 Cloud 账户名 |
| 第二屏：用户名 | 注册的邮箱 |
| 第二屏：密码 | 注册时设置的密码 |

![](../images/xiping-oracle-free-vps-tokyo-vpn-guide/011.png)

首次登录，会要求你绑定身份验证器，按照要求去操作即可。这里我建议用谷歌或微软的身份验证器，因为这两个身份验证器都可以同步备份到云端，这样就不用担心设备丢失。

下次登录，就需要输入身份验证器的验证码，才可以成功登录。

![](../images/xiping-oracle-free-vps-tokyo-vpn-guide/012.png)

## 五、升级 PAYG 付费计划

注意，到了这一步，你的电脑还是需要链接手机热点，并且保持关闭 Clash、系统代理。

操作路径如下：

```text
甲骨文控制台
    ↓
左上角菜单（左上角三条横线）
    ↓
计费和成本管理
Billing & Cost Management
    ↓
支付方式 （如果没有银行卡，先绑定注册时的银行卡）
Payment Method
    ↓
Pay As You Go
    ↓
升级你的账户（选Individual）
Upgrade your account
    ↓
提交账户升级
```

![](../images/xiping-oracle-free-vps-tokyo-vpn-guide/013.jpg)

在升级时，银行短信会告知你预授权冻结 SGD 138.19，大概几分钟后，又会告知你预授权撤销。

如果没有收到短信，那么可以去银行 App 的银行卡查余额，只要余额不变，那就是没有划扣的。

大概几小时后，你就会收到升级成功的邮件，以及甲骨文控制台顶部的免费账户提示消失。

## 六、设置扣费提醒

收到邮件后，手机重新打开热点，电脑关闭代理，连接手机热点。

操作路径如下：

```text
甲骨文控制台
    ↓
左上角菜单（左上角三条横线）
    ↓
计费和成本管理
Billing & Cost Management
    ↓
预算（Budgets）
    ↓
创建预算
```

按照选型填写：

| 页面选项 | 填写内容 |
| :--- | :--- |
| Name（名称） | `Oracle-Monthly-Budget` |
| Description（描述） | `Oracle Cloud Monthly Cost Alert` |
| Budget Scope（预算范围） | ✅ Compartment，保持不变 |
| Target Compartment（目标区间） | ✅ 当前带有 `(root)` 的选项，保持不变 |
| Schedule（周期） | ✅ Monthly，保持不变 |
| Budget Amount（预算金额） | `1` |
| Day of the month（每月起始日） | ✅ `1`，保持不变 |
| Threshold Metric（告警指标） | ✅ Actual Spend |
| Threshold Type（告警类型） | ✅ Percentage of Budget |
| Threshold %（告警百分比） | `10` |
| Email Recipients（接收邮箱） | 填写你日常使用的邮箱，不一定填写注册邮箱 |
| Email Message（邮件内容） | 【甲骨文云费用预警】<br><br>你的 Oracle Cloud 账户已产生费用，达到月度预算的 10%。<br><br>请立即登录甲骨文控制台，检查服务器、硬盘、公网 IP、出站流量及其他收费资源，避免产生额外费用。 |
| Tags（标签） | 不用填写 |

![](../images/xiping-oracle-free-vps-tokyo-vpn-guide/014.png)

如果你的账单用美元结算，可以把月预算填 1，告警选实际花费 Actual Spend，百分比填 10，

后面花到 0.1 美元就达到了提醒条件，你的邮箱就收到了通知。

## 七、手动开一台 ARM 服务器

点左上角菜单，选 Compute → Instances，点 Create instance。

![](../images/xiping-oracle-free-vps-tokyo-vpn-guide/015.jpg)

### 1. Basic Information（基本信息）

① 服务器名字：随便取，其他先保持默认。

② Image and shape：点 Change image，选 Ubuntu → Canonical Ubuntu 24.04 Minimal aarch64 .

24. 04 是长期支持版，Minimal 是精简版，最后的 aarch64 对应 ARM。

![](../images/xiping-oracle-free-vps-tokyo-vpn-guide/016.jpg)

③Shape：点 Change shape，依次选 Virtual machine → Ampere → VM.Standard.A1.Flex .

![](../images/xiping-oracle-free-vps-tokyo-vpn-guide/017.jpg)

展开 A1.Flex，OCPUs 是 CPU 核数，amount of memory 是内存大小，建议填 1 和 6，后续还可以扩容的。

![](../images/xiping-oracle-free-vps-tokyo-vpn-guide/018.png)

### 2. Security（安全）

Security 保持默认，点 Next .

### 3. Networking（网络和 SSH 密钥）

| 页面选项 | 填写内容 |
| :--- | :--- |
| Virtual cloud network（虚拟云网络） | 选 Create new virtual cloud network |
| Subnet（子网） | 选 Create new public subnet |
| Private IPv4 address（私网 IPv4） | 保持自动分配 |
| Automatically assign public IPv4 address（公网 IPv4） | 保持关闭，实例创建成功后再绑定 |
| Add SSH keys（SSH 密钥） | 选 Generate a key pair for me，下载 Privare key、Public key，后面 codex、Claude 要用它登录服务器 |

![](../images/xiping-oracle-free-vps-tokyo-vpn-guide/019.jpg)

### 4. Storage（存储）

Storage 保持默认，我这里的系统盘显示 46.6GB。

点 Next .

### 5. Review（核对并创建）

核对一下配置，再点 Create，去创建实例 instances.

| 检查项目 | 当前配置 |
| :--- | :--- |
| Name（服务器名称） | oracle-tokyo-arm |
| Region（地区） | 日本东京 |
| Availability domain（可用域） | AD-1 |
| Capacity type（容量类型） | On-demand |
| Operating system（操作系统） | Ubuntu 24.04 Minimal aarch64 |
| Shape（服务器型号） | VM.Standard.A1.Flex |
| OCPU count（CPU 核数） | 1 核 |
| Memory (GB)（内存） | 6 GB |
| Network bandwidth (Gbps)（网络带宽） | 1 Gbps |
| Boot volume（系统硬盘） | 默认 46.6GB |
| Block volume（额外硬盘） | 无 |
| Use in-transit encryption（传输加密） | 已开启 |
| SSH keys（SSH 公钥） | 已添加 |
| Public IPv4 address（公网 IPv4） | No（创建实例成功，再补绑） |

如果提示缺货 Out of capacity，那就用 muse 去抢，或者换个时间再来。

如果看到服务器名字旁边显示 Running，State 显示 Succeeded，就开成功了。

到了这一步，恭喜你，你成功拿到了甲骨文永久免费的服务器。只要机还在，能够传三代。

![](../images/xiping-oracle-free-vps-tokyo-vpn-guide/020.jpg)

## 八、绑定固定公网 IP

回到 Compute → Instances，找到 Public IP 这一列。

如果显示有 ipv4，那么就不需要设置。

如果显示是一条横线或（Not Assigned），那么就需要去创建 ipv4，操作路径如下：

```text
点服务器名字，比如oracle-tokyo-arm
    ↓
网络
Networking
    ↓
附加的虚拟网卡
Attached VNICs
    ↓
主网卡名称
    ↓
IP管理
IP administration
    ↓
主内网IP右侧三个点
    ↓
编辑
Edit
```

![](../images/xiping-oracle-free-vps-tokyo-vpn-guide/021.jpg)

在随后弹窗的界面中，按照以下设置：

| 页面选项 | 当前设置 |
| :--- | :--- |
| Public IP type（公网 IP 类型） | Reserved public IP |
| Create new Reserved IP Address（创建方式） | Create new Reserved IP Address |
| Public IP Name（公网 IP 名称） | oracle-tokyo-arm-ip |
| Create in Compartment（创建所在分区） | 默认 root |
| Route Table（路由表） | Use VCN, subnet or VNIC route table |

![](../images/xiping-oracle-free-vps-tokyo-vpn-guide/022.png)

拿到公网 IP 后，直接复制下来，下一步交给 codex 去登录服务器，搭建机场 VPN .

![](../images/xiping-oracle-free-vps-tokyo-vpn-guide/023.jpg)

## 九、让 AI 搭建 VPN

接下来，就可以让 AI 去搭建 VPN，比如 codex、antigravity、Claude、muse……

你可以把下面这段改一改，把公网 IP 换成自己的，发给 Codex：

```text
请帮我在以下服务器上搭建 VPN：

- 服务器公网 IP：填写你的服务器公网 IP
- SSH 用户名：ubuntu
- 本机私钥路径：我刚刚下载了甲骨文服务器的 SSH 私钥，你自己去本地电脑找一下路径
- 系统：Ubuntu 24.04 Minimal ARM64
- 用途：访问 X、YouTube，以及使用 Codex、Gemini 等服务
- 其他：我有一台 Windows 电脑、两台手机，用的都是 Clash 客户端（如果你是苹果，可以再加一个小火箭Shadowrocket）

请直接帮我完成服务器部署、配置和连接测试，并生成可以直接导入 Clash 客户端的订阅链接。
```

![](../images/xiping-oracle-free-vps-tokyo-vpn-guide/024.jpg)

至于 VPN 客户端，我个人建议用 Fclash 或 Clash Mi，完全免费无广告，特别是 Clash Mi，能够实现全端统一界面，并且可以把上网配置快速同步到另一台设备。

> 引用推文：希平 (@xiping_ai)
>
> 都 2027 年了，翻墙别再守着小火箭 Shadowrocket 凡是能上网的设备，统统可以用 Clash Mi，比如苹果 iOS、安卓、苹果电脑、Windows 电脑、Linux、你家的安卓电视…… Clash Mi 是开源项目，是基于 Mihomo 内核开发的，界面简洁无广告，完全免费，而且不管你在哪一个设备用它，你都可以看到一致的界面。 以及你想分享到新设备用，直接用局域网同步，新设备扫个码，就能成功用上，就那么优雅。 --- 不少机场在苹果手机电脑只推荐小火箭，那是机场老板还想赚你租苹果 ID 的钱。每次花 5 块钱租个美区 ID 只为了下载小火箭，完全没必要。...
>
> https://x.com/xiping_ai/status/2138086920622154190

在导入 Clash 或者是小火箭之后，先打开 X、播放 YouTube 视频，以及打开 Speedtest 去测速。

订阅导入成功、网站能打开，只能说明已经连通。

我这几天用下来，我发现基本都很快，平时下载速度基本在 400mbps，上传速度在 50mbps，而且平时延迟时间在 80ms，晚高峰期的延迟时间在 150ms 以内。

![](../images/xiping-oracle-free-vps-tokyo-vpn-guide/025.jpg)

## 十、扩容

在推特上，很多人都执着于升级到 4 核 24G，那么有什么用处呢？

| 对比项目 | 1 核 6G | 4 核 24G |
| :--- | ---: | ---: |
| CPU 架构 | ARM64 | ARM64 |
| CPU 核心 | 1 核 | 4 核 |
| 内存 | 6 GB | **24 GB** |
| 理论网络带宽 | 1 Gbps | **4 Gbps** |
| 理论下载上限 | 125 MB/s | **500 MB/s** |
| 每月免费出站流量（账号共享） | 10 TB | 10 TB |
| 系统盘（沿用原盘） | 46.6 GB | 46.6 GB |
| 公网 IPv4 支持 | 支持 | 支持 |
| 免费额度内费用 | 0 元 | 0 元 |
| 支持原地调整规格 | 支持 | 支持 |

如果你跟我一样，只是为了搭建一个 VPN，上上网，其实升不升级，都无所谓的，毕竟带宽速度搞到 4GB，下载搞到 500 mb/s，在日常使用中，没什么区别。

如果还想扩容的话，可以下载我的脚本跟 md 使用教程，丢给 codex、Claude、antigravity，让它们帮你部署到甲骨文服务器，在服务器 24 小时去跑。

```text
夸克网盘：https://pan.quark.cn/s/e2e138fc6109
UC网盘：https://drive.uc.cn/s/28f9e5b9d9644?public=1
```

需要注意，脚本写的是实例名 oracle-tokyo-arm、东京区域和 AD-1，到时可以让 AI 帮你改成自己的。

还有个注意点，Oracle 官方明确每人只允许一个 Free Trial 或 Always Free 账号，并禁止尝试创建多个免费账号。

所以，当我们申请到一个账户，如果想要多一个账户，可以用家里人或朋友的资料去申请。

最后，希望每一个能看到这里的兄弟们，能够找到自己心仪的免费 vps，让自己刷 X、YouTube，跟刷国内抖音一样流畅。

当你们搭建成功之后，想给多少台设备用就给多少台设备用，想给多少人用就给多少人用，再也不用看任何人、任何平台的脸色。

## 相关页面

- [[sources/pluviobyte-cloudflare-domain-email-5usd-monthly-guide]]
