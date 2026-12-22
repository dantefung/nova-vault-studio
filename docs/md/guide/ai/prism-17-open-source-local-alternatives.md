---
title: "17+ 款免费开源本地神器：替代年费 \ 的订阅（含给 Agent 的一键安装提示词）"
author: "Prism (@PrismChemAI)"
date: "2026-12-20"
source: "X (Twitter)"
url: "https://x.com/PrismChemAI/status/2134557644203667730"
tags: ["开源","工具","自托管","订阅替代","省钱","agent"]
---

# 17+ 款免费开源本地神器：替代年费 \ 的订阅（含给 Agent 的一键安装提示词）

> **作者**：Prism (@PrismChemAI)  
> **原文链接**：https://x.com/PrismChemAI/status/2134557644203667730  
> **文章链接**：https://x.com/i/article/2134503955548049408  
> **发布日期**：2026-12-20  
> **摘要**：把你今年花在软件订阅上的钱算一算，你会发现一件非常扎心的事实：明明看起来每一项都不怎么贵，但加起来就非常非常多。
写文档做表格的办公套件 Microsoft 365，一年 $99.99
合并拆分和转 Word 的 PDF 编辑器 Adobe

---

把你今年花在软件订阅上的钱算一算，你会发现一件非常扎心的事实：明明看起来每一项都不怎么贵，但加起来就非常非常多。

- 写文档做表格的办公套件 Microsoft 365，一年 $99.99

- 合并拆分和转 Word 的 PDF 编辑器 Adobe Acrobat Pro，一年 $239.88

- 修图调色工具 Adobe 摄影计划（Photoshop + Lightroom），一年 $239.88

- 云端笔记和知识库工具 Notion Plus，一年 $120

- 多设备同步网盘 Dropbox Plus，一年 $119.88

- 视频剪辑工具 CapCut Pro（剪映国际专业版），一年 $179.99

- 跨平台密码管理器 1Password，一年 $35.88

- 会议录音转文字工具 Oter. ai Pro，一年 $99.96


光上面这 8 项常见订阅，按 2026 官方年付价加在一起，一年就要默默划走 $1,135.46（折合人民币八千多块）。要是平时还做内容或写代码，再开个云端录屏 Loom（录屏自动出分享链接）、远程控制电脑 TeamViewer、AI 照片无损放大 Topaz Photo AI、程序员调接口的 Postman，或者 AI 拟真配音 ElevenLabs，一年光租软件就能轻松超过 $2,200

更让人憋屈的是：虽然你订阅的是满血的软件，但这些软件里面八成的专业功能，大多数人一年压根都用不到几次。并且它们本质上都是租来的，只要哪天停掉续费，软件打不开不说，连以前存进去的文档和工程都可能被锁死。

所以这篇文章通过本人的个人使用体验，帮你找到了20 款 2026 年依然活跃维护的开源平替免费资源。

文章最后还配了一段按需安装提示词：让Agent根据你的实际情况帮你去安装并配置好。

## 一、笔记、办公与 PDF（3 款，立省约 $460/年）

1. 思源笔记 SiYuan｜替掉 Notion Plus（$120/年）

仓库：https://github.com/siyuan-note/siyuan · 协议：AGPL-3.0

本地优先的块级双链笔记，写长文、建知识库、做反链卡片非常顺手，搜索几乎是毫秒级响应，数据全存在本地硬盘，断网照写。

可以在设置里挂免费 WebDAV 或 Cloudflare R2，零成本搞定多端同步。

2. LibreOffice｜替掉 Microsoft 365 Personal（$99.99/年）

仓库：https://github.com/LibreOffice/core · 协议：MPL-2.0 / GPLv3

微软个人版捆上 Copilot 涨到近 $100/年后，LibreOffice 是最实在的离线平替。文字（Writer）、表格（Calc）、演示（Impress）完全本地跑，开老文档、导 PDF 干脆利落。

3. Stirling-PDF｜替掉 Adobe Acrobat Pro（$239.88/年）

仓库：https://github.com/Stirling-Tools/Stirling-PDF · 协议：Open-Core（核心 MIT）

合并、拆分、压缩、加水印、删页、转 Word、扫描件 OCR这些最常用到的功能它都有。

## 二、修图、RAW 调色与矢量设计（3 款，立省约 $515/年）

4. GIMP 3.0｜替掉 Adobe Photoshop（摄影计划 $239.88/年，单买 $275.88/年）

仓库：https://github.com/GNOME/gimp · 协议：GPLv3+

老牌全能免费修图软件，也是目前最成熟的开源“平替版 PS”。平时抠图、裁封面、修瑕疵、调明暗、做社媒配图，完全没必要为了一月开两次 PS 交两百多刀年费。

缺点是没有 Photoshop 自带的 AI 生成式扩图和消除（Firefly），也不适合重度线下印刷排版。而且默认界面和快捷键跟 PS 习惯不一样，用惯 PS 的话，可以顺手打个开源补丁 PhotoGIMP（已支持 GIMP 3+），直接把布局和快捷键改成跟 PS 几乎一样。

5. darktable｜替掉 Adobe Lightroom（计入摄影计划，不重复算钱）

仓库：https://github.com/darktable-org/darktable · 协议：GPLv3

做给摄影师的开源 RAW 暗房，动态范围压榨、色彩模块和批量管理几万张底片的速度很顶，所有调色参数存成轻量的 .xmp 侧车文件，换电脑拷走文件夹就能无损还原。

但是界面太偏工程师风格，满屏光学参数术语，习惯了Lightroom的，可能需要适应一段时间。

6. Inkscape｜替掉 Adobe Illustrator（单买 $275.88/年）

仓库：https://github.com/inkscape/inkscape · 协议：GPLv2+

画 SVG 图标、Logo、架构图、信息图和封面排版的主力矢量软件。原生就拿 SVG 当保存格式，导出来的矢量代码干干净净。

三、录屏与视频剪辑（2 款，立省约 $360/年）

7. OBS Studio｜替掉 Loom Business（$180/年）和高价商业录屏

仓库：https://github.com/obsproject/obs-studio · 协议：GPLv2+

录屏和直播推流的行业标配。4K 60 帧硬件编码录制、多场景快捷键切换、人像画中画、把麦克风和系统声音分轨录方便后期降噪，零水印、零时长限制。普通人录个教程，录个网课，做个视频，完全可以cover掉。

8. Kdenlive｜替掉 CapCut Pro（$179.99/年）或 Premiere Pro（$275.88/年）

仓库：https://github.com/KDE/kdenlive · 协议：GPLv2+

跨平台多轨非线性剪辑工具，支持代理剪辑（老笔记本剪 4K 素材照样顺）、关键帧动画、音频降噪和本地字幕轨。剪映国际版涨到近 $180/年、满屏付费角标之后，拿它剪口播、教程和长视频清净很多。

不足在于缺少商业软件里现成的网红花字和一键炫酷转场，复杂大工程偶尔有闪退风险。



## 四、下载、局域网互传与多端同步（4 款，立省约 $150+/年）

9. yt-dlp｜替掉各类收费网页视频下载器（约 $30–$45/年）

仓库：https://github.com/yt-dlp/yt-dlp · 协议：The Unlicense

兼容站点最多、修失效解析最快的音视频下载引擎，YouTube、B 站、X 等上千个网站通吃。配合 ffmpeg 直接拉最高画质、单独抽无损音轨、批量下播放列表和双语字幕。
唯一门槛是纯命令行，可以把它交给你的Agent用。

10. AB Download Manager｜替掉 IDM / Folx 等多线程下载器

仓库：https://github.com/amir1376/ab-download-manager · 协议：Apache-2.0

界面非常干净的跨平台多线程下载器，Windows、Linux、Android 和 macOS 全覆盖，带浏览器接管扩展、限速和定时队列。

美中不足是项目社区沉淀还短，遇上极少数防盗链很刁钻的站点，嗅探能力略逊二十年老牌 IDM。

11. LocalSend｜打破苹果和安卓/Windows 壁垒的局域网互传

仓库：https://github.com/localsend/localsend · 协议：Apache-2.0

开源跨平台版 AirDrop。Mac、Windows、iPhone、安卓、Linux 连在同一个 Wi-Fi 下，打开就能满速互传原图、几十 GB 视频和整个文件夹，不走外网、不用登账号，彻底告别微信文件传输助手压画质，也不用为倒腾素材开网盘会员。



12. Syncthing｜替掉 Dropbox Plus（$119.88/年）多设备同步

仓库：https://github.com/syncthing/syncthing · 协议：MPL-2.0

端到端加密的点对点实时同步工具。把台式机、笔记本、手机和 NAS 里的目录绑好，改完文件设备间加密直连同步，没空间上限，零网盘月租。

不过需要有一台设备及时在线，适合那些家里有旧电脑的朋友。

## 五、密码管理与远程控制（2 款，立省约 $335/年）

13. KeePassXC｜替掉 1Password Individual（$35.88/年）

仓库：https://github.com/keepassxreboot/keepassxc · 协议：GPLv2 / GPLv3

口碑最稳的离线密码库，支持 Passkey、TOTP 动态验证码、浏览器插件自动填充和硬件安全密钥解锁。所有密码加密封在一个本地 .kdbx 文件里，

代价是多端同步得自己配 Syncthing 或网盘，手机端另装兼容客户端，跨端自动填充顺滑度比 1Password 差半截。

14. RustDesk｜替掉 TeamViewer Remote Access（$298.80/年）

仓库：https://github.com/rustdesk/rustdesk · 协议：AGPL-3.0

Rust 写的开源远控工具，画面清晰、内存占用低，手机也能直接控电脑。

建议花十分钟在免费云主机（比如 Oracle Always Free）上自建一个私人中继，延迟和画质堪比付费会员。

## 六、本地 AI 三件套：放大、离线转写、自然配音（3 款，立省约 $520/年）

这三款最容易直接省出真金白银。只要你手头是苹果 M 系列 Mac，或者带 6GB–8GB 以上显存独显的 PC，下面三笔云端 AI 月租直接能停掉。

15. Upscayl｜替掉 Topaz Photo AI（约 $199–$204/年）

仓库：https://github.com/upscayl/upscayl · 协议：AGPL-3.0

本地离线 AI 图片超分放大工具，内置 Real-ESRGAN 等多套开源模型，老照片、糊截图、AI 低分草图拖进去一键 4 倍放大，支持整文件夹批处理，隐私照片不出硬盘。

门槛是吃支持 Vulkan 的独显或苹果芯片，老旧纯集显跑起来很煎熬；复杂人像皮肤纹理解析略逊 Topaz 商业模型，但日常封面、截图和素材放大完全够用。

16. Vibe｜替掉 Otter. ai Pro（$99.96/年）与按分钟收费转写

仓库：https://github.com/thewh1teagle/vibe · 协议：MIT

把开源 Whisper 封装得极顺手的跨平台离线转写桌面端。会议录音、访谈或播客拖进去，就能转成带时间戳文字稿，一键导 .srt 字幕，不限时长。

27. Kokoro（82M）｜替掉 ElevenLabs Starter / Creator（$60–$220/年）

仓库：https://github.com/hexgrad/kokoro · 协议：Apache-2.0

这两年开源语音圈里性价比高得离谱的轻量 TTS 模型。仅 8,200 万参数，普通笔记本 CPU 都能飞快生成自然不僵硬的人声配音，支持英语、日语和普通话中文（搭 misaki[zh]），个人和商用都能放心免费用。


缺点是原生偏 Python 命令行和本地 API，不像 ElevenLabs 打开网页点点点就行，建议直接交给Agent用。

（需要音色克隆的话，可以配合 Chatterbox：https://github.com/resemble-ai/chatterbox）。

## 七、一键个性化按照提示词

懒得自己一个个翻 GitHub 找安装包、或者不想手动配 ffmpeg 和包管理器的，可以把下面这段复制给 Antigravity、Claude Code 或 Codex，他会根据你的个人工作流判断哪个对你来说有帮助，并且帮你一键安装好。

```
【提示词开始】
请作为我的本地开源软件选型与安装助手，从下面 17 款 2026 开源清单里，先结合我的个人工作流帮我挑出真正用得上的那几个，经我确认后再帮我一键安装好。

【安全与执行铁律】
1. 严禁一口气全装！先只读识别我的操作系统（macOS / Windows / Linux）和已有包管理器（Homebrew / winget / scoop / apt / Docker），然后用 2 到 3 个简短问题了解我的日常工作流（比如平时主要办公、做内容还是多设备协作，哪些付费软件最肉疼）。
2. 根据我的回答，从下面 17 款白名单里精准挑出最适合我的 3 到 6 款，用大白话逐条告诉我推荐理由和大概能省下哪笔钱，等我回复确认或增删编号后再动手安装。
3. 所有安装严格走官方包管理器源、软件官网或核对过的官方 GitHub Releases（严禁搜索第三方下载站或陌生网盘镜像），执行前简短列出将要跑的命令与官方出处。
4. 绝不覆盖我原有的配置、密码库或个人目录。
5. 每装完一个工具，顺手做一次最小可用性验收（检查版本号、确认 yt-dlp 依赖的 ffmpeg 已就绪、确认应用能正常启动），最后给我一份已装清单和后续更新/卸载命令。

【17 款官方开源白名单】
1. 思源笔记 SiYuan (github.com/siyuan-note/siyuan)
2. LibreOffice (github.com/LibreOffice/core)
3. Stirling-PDF (github.com/Stirling-Tools/Stirling-PDF，优先引导桌面端或 Docker 本地版)
4. GIMP 3.2 (gimp.org / github.com/GNOME/gimp，如用户习惯 PS 可顺带提示 PhotoGIMP 补丁)
5. darktable (github.com/darktable-org/darktable)
6. Inkscape (github.com/inkscape/inkscape)
7. OBS Studio (github.com/obsproject/obs-studio)
8. Kdenlive (github.com/KDE/kdenlive)
9. yt-dlp (github.com/yt-dlp/yt-dlp，同步检查并补齐 ffmpeg)
10. AB Download Manager (github.com/amir1376/ab-download-manager)
11. LocalSend (github.com/localsend/localsend)
12. Syncthing (github.com/syncthing/syncthing)
13. KeePassXC (github.com/keepassxreboot/keepassxc)
14. RustDesk (github.com/rustdesk/rustdesk)
15. Upscayl (github.com/upscayl/upscayl)
16. Vibe 本地 Whisper 转写 (github.com/thewh1teagle/vibe)
17. Kokoro 本地 TTS (github.com/hexgrad/kokoro，建独立 Python 虚拟环境隔离依赖，不污染全局)

现在先检测我的系统和包管理器环境，再问我 2 到 3 个问题了解我的日常工作流。
【提示词结束】
```
