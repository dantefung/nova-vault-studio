---
title: "雪踏乌云：Orca 保姆级从 0 到 1 教程（万字）"
date: "2026-12-03"
source: "X/Twitter"
author: "雪踏乌云 (@Pluvio9yte)"
url: "https://x.com/Pluvio9yte/status/2128488283781116005"
coverImage: "../images/pluvio-orca-zero-to-one-tutorial/001.jpg"
---

# 雪踏乌云：Orca 保姆级从 0 到 1 教程（万字）

> 万字 Orca 入门教程：安装（需先有 Claude Code/Codex/Antigravity 账号，Node.js 装 CLI 或官网下载，Mac Homebrew）→ 首次四设（聊天打开方式/默认智能体/关 Yolo 改请求批准/关遥测）→ 跑通第一次对话 → 界面五块（最左图标/左侧栏/中间工作区/右侧栏/底部状态栏）、项目 vs 工作区（同文件夹工作区不隔离文件、要隔离用 Git worktree）、工作区板按进度拖拽 → 聊天/终端切换（勿同时开）→ 分屏与浮动工作区 → Markdown 富文本编辑+和 AI 一起改稿（选中段落添加备注）+分享产物链接风险 → 状态通知防休眠。31 张配图。

<!-- more -->

最近关于 Orca、T3、Paseo 这种 agent 编排工具非常火，我结合自己的使用经验，最后整理出来一个适用于所有人从 0 到 1 入手的教程。

Orca 是一个免费开源的桌面软件，把 Claude Code、Codex 这些智能体放进同一个窗口里运行。

这篇我们讲怎么用 Orca，按照从下载到打开、到界面识别、再到使用的顺序，给大家掰开揉碎讲透。

本文所有的顺序都是按照从零开始的视角、使用习惯逐个编写的章节。它写出来的时候是 3 万多字，我现在已经压缩了很多，只保留了必要的部分，如果你不想看某一段，或者感觉整篇篇幅过长的话，直接交给你的 AI，在 Orca 里面开启一个对话框，让它给你总结提炼一下再学习就可以。

我是雪踏乌云，欢迎关注@Pluvio9yte，我在持续分享 AI 类相关干货

## 一、安装

首先要确保有一个 Claude Code、Codex 或 Antigravity 等的账号。 有哪家的账号就装哪家，电脑上有 Node.js 的话，在终端选一条运行：

```bash
# Claude Code
npm i -g @anthropic-ai/claude-code

# Codex
npm i -g @openai/codex
```

装好后在终端输入 claude 或 codex 登录，随便问一句。能正常回答，再装 Orca。

再装 Orca。 去 [orca.dev/download](https://orca.dev/download) 下载：Mac 需要 macOS 13.4 及以上，M 系列选 Apple Silicon，Intel 选 Intel；Windows 大多数选 x64；Linux 想自动更新选 AppImage。Mac 也可以用 Homebrew：

```bash
brew install --cask stablyai/orca/orca
```

## 二、第一次打开，先设四样

这几项首次引导里会问，之后都在「设置 → 代理」里改。界面是英文的话，去「设置 → 外观 → 语言」切换。中文界面里的“代理”就是智能体。

1. 打开方式选「聊天」

![智能体打开方式：新手选「聊天」，不支持聊天界面的会自动开终端](../images/pluvio-orca-zero-to-one-tutorial/002.jpg)

2. 默认智能体选刚装好的那个

![没检测到的话，点「刷新」重新检测](../images/pluvio-orca-zero-to-one-tutorial/003.jpg)

3. 关掉 Yolo 模式，权限选「请求批准」

![权限菜单在「设置 → 代理 → 权限」](../images/pluvio-orca-zero-to-one-tutorial/004.jpg)

全新安装时 Yolo 模式默认打开，智能体改文件、跑命令都不会先问你。新手关掉它，再把权限选成「请求批准」：超出权限的操作会先问你。改完只对新开的对话生效，终端里的智能体仍按它自己的设置走。

4. 不想上传使用数据，关掉遥测

去「设置 → 隐私与遥测」，关掉「共享匿名使用数据」，不影响任何功能。

![① 共享匿名使用数据：关掉就不上传 ② 创建诊断文件：只在本机生成，确认后才发送](../images/pluvio-orca-zero-to-one-tutorial/005.jpg)

## 三、跑通第一次对话

1. 新建一个文件夹，比如 orca-demo，放两三份不重要的文件。第一次别拿重要资料练手。

2. 点「添加项目」→「浏览文件夹」，选中它。

![添加项目的三种方式：① 浏览文件夹 ② 从 URL 克隆 ③ 创建新项目](../images/pluvio-orca-zero-to-one-tutorial/006.png)

3. 提示「不是 Git 仓库」不是报错，点「作为文件夹打开」。

![提示「不是 Git 存储库」时，点「作为文件夹打开」](../images/pluvio-orca-zero-to-one-tutorial/007.png)

4. 在左侧边栏点开这个项目。没有自动出现对话，就点标签栏的「+」选智能体，然后发：

```
帮我看看这个文件夹里有哪些文件，然后给「选题清单.md」再补两个选题。
```

换成你自己的文件就行，最好再加一句“不要修改或删除其他文件”。

![① 发出的任务 ② 它做了什么 ③ 改了哪些文件，点开能看改动 ④ 输入框](../images/pluvio-orca-zero-to-one-tutorial/008.jpg)

它请求权限时，看清楚要做什么再同意。做完后点开回复下面的文件，检查改了哪几行。

## 四、界面、工作区和工作区板

![界面五块：① 最左一列图标 ② 左侧边栏 ③ 中间工作区 ④ 右侧边栏 ⑤ 底部状态栏](../images/pluvio-orca-zero-to-one-tutorial/009.jpg)

1. 最左一列图标：切换「工作区」「任务」「自动化」「Orca 手机端」，最下面是「帮助」和「设置」
2. 左侧边栏：上面是 Bots，下面是项目、工作区和正在跑的智能体
3. 中间：对话、终端、文件、网页都以标签页打开
4. 右侧边栏：「资源管理器」看文件，可以按「名称」或「内容」搜；「代理」里是以前的对话。Git 项目会多出「源代码控制」和「检查项」
5. 底部状态栏：左边是用量和额度重置时间，右边有「防止电脑休眠」

Mac 按 Cmd+B 显示或隐藏左侧，Cmd+L 显示或隐藏右侧。Windows 和 Linux 把 Cmd 换成 Ctrl。

### 工作区

项目是你加进 Orca 的文件夹，工作区是在里面干活的地方，各有各的对话、标签页和布局。点项目名旁边的「+」，填个名字，就新建了一个工作区。 普通文件夹项目也能开多个，它们打开的是同一个文件夹。

![左侧边栏的几层：① 项目组 ② 项目 ③ 工作区 ④ 工作区里的对话](../images/pluvio-orca-zero-to-one-tutorial/010.jpg)

我的内容库是这样分的：

```
内容构建（项目）
├── 视频选题    国内视频和 YouTube
├── x选题       X 长文、公众号和小红书图文
└── 对标参考    拆解对标博主
商单（单独的项目）
```

- 同一个文件夹里的工作区不隔离文件。 两个工作区的智能体同时改同一份文件，照样会冲突。要隔离，用 Git 项目的工作树（第十一节）
- 项目多了：右键项目，选「来自项目的新组」或「移至群组」
- 暂时不用的工作区：右键「休眠」省内存，先确认里面没有任务在跑

### 工作区板

点左侧边栏底部的「工作区板」，所有项目的工作区会按进度排成看板。

![① 打开工作区板 ② 一张卡片就是一个工作区 ③ 已固定区域和四列 ④ 看板设置](../images/pluvio-orca-zero-to-one-tutorial/011.jpg)

![动图：按住卡片，从 In progress 拖到 In review，这个工作区的进度就改了](https://pbs.twimg.com/tweet_video_thumb/HYnlgvhacAAUSCB.jpg)

[video](https://video.twimg.com/tweet_video/HYnlgvhacAAUSCB.mp4)

- 改进度：把卡片拖到另一列。进度是你自己标的，智能体干完不会自动挪
- 固定：拖到顶部的「已固定」区域
- 新建：点某一列顶部的「+」
- 改列名：点右上角齿轮打开「看板设置」，比如改成「选题」「写稿」「待发布」「已发布」

1. 4.287 里看板上的列名显示成英文 Todo、In progress、In review、Done，设置里是中文，指的是同一组列。

## 五、聊天界面和终端

同一个智能体有两种打开方式。日常用聊天界面；要用智能体自带的命令，或者连远程电脑（SSH）时，用终端。

切换：右键对话的标签页，或者点聊天右上角那排小图标，选「在终端中继续」；换回来选「在聊天中继续」。对话内容会带过去。

![上：聊天右上角的「在终端中继续」按钮；下：同一段对话在终端里接着聊](../images/pluvio-orca-zero-to-one-tutorial/012.jpg)

⚠️ 同一个对话，别在聊天界面和终端里同时开着。 先退出终端里的智能体，或者关掉那个终端。

### 聊天输入框

![① 输入 / 列出命令和技能 ② 附加文件 ③ 权限 ④ 模型和思考强度 ⑤ 语音输入](../images/pluvio-orca-zero-to-one-tutorial/013.jpg)

- @：引用文件或文件夹，也可以直接把文件拖进来
- /：列出能用的命令和技能。Claude 和 Codex 可以先发 /plan，让它出方案再动手
- 排队：它干活时你发的新消息会排队，点「立即发送」马上插进去
- 回溯到此处：把对话退回某条消息重新发。它退的是对话，不是文件的撤销键
- 从此回复创建分支：另开一个对话试别的思路
- 语音输入：Mac 按 Cmd+E，Windows 和 Linux 按 Ctrl+E。第一次用，先去「设置 → 语音」准备语音模型

### 终端

- 新建终端标签页：Cmd+T（Windows 和 Linux 是 Ctrl+T）
- 标签页内分屏：Mac 按 Cmd+D 向右、Cmd+Shift+D 向下；Windows 和 Linux 是 Ctrl+Shift+D 和 Alt+Shift+D
- 把文件拖进终端，会自动填上路径
- 常用命令存在「设置 → 快捷命令」里，手机上也能运行

## 六、分屏和浮动工作区

### 分屏

把标签页拖到窗口右边缘，变成左右分屏；拖到下边缘，变成上下分屏。 可以一层套一层，对话、终端、文件、网页都能放在一起。

![把标签页拖到右边缘，左右两栏各开一个；中间的分隔线可以拖动](../images/pluvio-orca-zero-to-one-tutorial/014.jpg)

![动图：先在右边分出一栏，空白的分屏里会列出能打开的东西；再把另一个标签页拖过去，就成了三栏](https://pbs.twimg.com/tweet_video_thumb/HYnlzt-a0AAKmda.jpg)

[video](https://video.twimg.com/tweet_video/HYnlzt-a0AAKmda.mp4)

- 空白的分屏里按 /，可以搜智能体或文件，直接在这里打开
- Mac 按 Cmd+Option+B，在右侧分屏打开一个浏览器
- 每个工作区会记住自己的布局

### 浮动工作区

点窗口右下角的小按钮，或者 Mac 按 Cmd+Option+A（Windows 和 Linux 是 Ctrl+Alt+A），打开一个浮在最上层的小窗口。它不属于任何项目，切到哪个工作区都在。

![① 右下角的浮动工作区按钮 ② 小窗口里的标签页和「+」 ③ 最大化、最小化](../images/pluvio-orca-zero-to-one-tutorial/015.jpg)

![动图：浮动工作区里本来开着一份笔记，再新开一个智能体随手问一句，后面主界面里的对话不受影响](https://pbs.twimg.com/tweet_video_thumb/HYnl7xTasAAhKeY.jpg)

[video](https://video.twimg.com/tweet_video/HYnl7xTasAAhKeY.mp4)

点小窗口里的「+」，可以新建终端、浏览器或 Markdown 笔记。笔记存在 Orca 自己的文件夹里，不会混进项目。在「设置 → 浮动工作区」里，可以改新终端从哪个文件夹开始，也可以关掉它。

## 七、写东西和改稿

打开 .md 文件，右上角切换「富文本编辑器」（默认）、「源码」和「预览」，也可以点「打开侧面预览」。

![① 源码 / 富文本 / 预览切换 ② 侧面预览 ③ 分享为产物；左上是「目录」大纲](../images/pluvio-orca-zero-to-one-tutorial/016.jpg)

- 空行输入 /：插入标题、列表、代码块、提示框、图片和 Mermaid 图表
- 输入 [[：补全工作区里的文件名，插入一个指向它的链接
- 点「目录」：左边出现标题大纲，点一下跳过去
- Cmd+S 保存，Cmd+Shift+V 打开预览（Windows 和 Linux 把 Cmd 换成 Ctrl）

### 和 AI 一起改稿

1. 选中要改的段落，点旁边浮出的添加备注按钮，或者按 Cmd+Shift+A
2. 在「选定的文本」框里写要求，点「添加备注」。可以一段一段加好几条
3. 点右上角的「发送 N 条备注」，选发给哪个对话，或者新开一个智能体
4. 它改完，文件直接更新

![① 选中要改的段落 ② 写下要求，点「添加备注」 ③ 发送备注 ④ 选发给哪个对话或智能体](../images/pluvio-orca-zero-to-one-tutorial/017.jpg)

![动图：选中一句 → 添加备注 → 点「发送 1 条备注」选对话 → 文章里的这一句被改写](https://pbs.twimg.com/tweet_video_thumb/HYnmI0XbgAAuFed.jpg)

[video](https://video.twimg.com/tweet_video/HYnmI0XbgAAuFed.mp4)

- 选中它回复里的某一句，会浮出「添加到聊天」，可以引用着让它接着改
- 输入框是空的时候按 ↑，翻出之前发过的要求

### 分享给别人看

编辑器顶部的「分享为产物」，把当前文件生成一个网页链接。要先登录 Orca 账户，再去「设置 → 产物」打开「允许发布公开产物链接」。

⚠️ 拿到链接的任何人都能看。 没发布的稿子、客户资料、带密钥的文件别用它分享。不需要了，去侧边栏的「产物」页面删掉链接。

## 八、状态、通知和防休眠

![点 ④ 铃铛，对话按状态分组：① 工作中 ② 监控后台任务 ③ 完成](../images/pluvio-orca-zero-to-one-tutorial/018.jpg)

| 图标 | 意思 | 你要做什么 |
| --- | --- | --- |
| 转圈 | 正在干活 | 等着 |
| 琥珀色问号 | 在等你 | **先处理它**：回答问题或确认权限 |
| 绿色对勾或绿点 | 已完成，或暂时没有动静 | 看结果 |
| 红点 | 受阻、中断或失败 | 打开看原因 |
| 灰点 | 空闲 | 不用管 |

- 顶部的铃铛：汇总所有工作区的未读，点一条跳到对应位置
- 聊天界面里任务正常完成，只标未读，没有系统通知和声音；需要你确认时才提醒
- 「设置 → 通知」里可以开关通知、换提示音，打开程序坞角标「Unread count on Dock icon」
- 右键工作区：「静音通知」「标记为未读」

### 防止电脑休眠

电脑一睡眠，智能体就停，手机也连不上。点底部状态栏右边的「防止电脑休眠」：

![① 状态栏的「防止电脑休眠」 ② 开启 / 代理 / 关闭三档](../images/pluvio-orca-zero-to-one-tutorial/019.jpg)

- 代理：只在智能体干活时不睡眠，大多数人选这个
- 开启：始终不睡眠。要跑定时任务、Bot，或者要远程连这台电脑，选这个
- 关闭：按系统设置正常睡眠

MacBook 合上盖子还是会睡眠，这个开关拦不住，跑长任务别合盖。

## 九、手机远程和多台电脑

### 连接手机

1. 手机上安装 Orca（iOS 和 Android 都有）
2. 电脑上打开「设置 → 移动端」→「配对手机」，选连接方式，点「生成二维码」
3. 手机 App 里打开「配对桌面端」，扫码

![① 选连接方式 ② 生成二维码，用手机扫码配对（二维码不要外传）](../images/pluvio-orca-zero-to-one-tutorial/020.jpg)

连接方式有两种：Orca Relay 出门在外也能用，需要登录 Orca；本地连接要手机能连到这台电脑，比如同一个 Wi‑Fi 或都连着 Tailscale。二维码不要发给别人，没用过的 10 分钟后失效。

![① 动态：Bot、正在跑的对话、连着的电脑 ② 使用情况：Claude Code 和 Codex 的额度 ③ 自动化：定时任务的开关和运行记录](../images/pluvio-orca-zero-to-one-tutorial/021.jpg)

手机上可以：看每个智能体的状态、打字或语音回复、发图片和文件、收推送、新建工作区、看改动并提交、运行快捷命令、处理 Bot 的「需要你」，还能看额度用了多少、开关定时任务。

智能体始终跑在电脑上。出门前确认「防止电脑休眠」不是「关闭」。

### 让一台常开的电脑干活

每台电脑上的 Orca 各管各的，项目、对话、Bot 不会跟着账号同步。想让一台常开的电脑（比如 Mac mini）跑任务、笔记本连过去操作，两台都装 Orca 和 Tailscale，登录同一个 Tailscale 账号：

1. 常开的那台：打开「设置 → 远程 Orca 服务器」，在「共享此电脑」里选 Tailscale 地址（一般是 100. 开头），生成访问链接
2. 笔记本：同一个设置页点「添加服务器」，起个名字，粘贴访问链接

![① 共享这台电脑 ② 添加别的电脑上的 Orca](../images/pluvio-orca-zero-to-one-tutorial/022.jpg)

- 常开的那台要装好、登录好智能体，保持开机不睡眠
- 访问链接相当于钥匙，别发给别人，在设置页里可以随时撤销
- 两台的 Orca 一起更新，版本差太多会连不上
- 别把 Orca 的端口直接开放到公网
- 两台电脑用网盘同步同一个文件夹时，别让两边的智能体同时改同一份文件

## 十、Bot 和定时任务

Bot 是一个长期在岗的助手，有名字、职责和记忆，跑在你自己的电脑上，用量算在你的套餐里。

### 创建 Bot

1. 左侧边栏的 Bots 区域点「+」→「新建 bot」→「从空白开始」，也可以「浏览模板」
2. 起名字，选头像，在「它是谁，负责做什么」里写一句话
3. 确认在哪台电脑、用哪个智能体运行，点「创建」

![① 名字 ② 描述它负责什么 ③ 创建](../images/pluvio-orca-zero-to-one-tutorial/023.jpg)

- 第一次聊天，给它一件真实的小任务，它会把职责记下来
- 人设和记忆存在 SOUL.md 和 MEMORY.md 里，可以直接打开改
- 需要你拍板的事，会放进 Bot 主页的「需要你」
- 在任何对话里输入 @，都能把它叫进来
- 用 Claude Code 或 Codex 的 Bot 默认开着「巡视」和「记忆维护」，都消耗用量，用不上就在 Bot 设置里关掉
- 在「连接器」里接入 Slack、GitHub、Linear 后，别人的请求也是在你的电脑上、用你的权限运行的，只加信得过的人

### 定时任务

方法一：直接跟 Bot 说。

```
每个工作日早上 9 点，把昨天对标账号的新内容整理成一份清单，写进选题收件箱。
```

方法二：自己建。 点最左一列的「自动化」→「新建自动化」，选「BOT 或项目」，选「代理」，写「提示词」，在「日程」里选频率和时间，点「创建」。

![① 选 Bot 或项目 ② 选智能体 ③ 写提示词 ④ 设日程和时间](../images/pluvio-orca-zero-to-one-tutorial/024.jpg)

- 建好后先点「立即运行」试一次
- Orca 开着、电脑醒着才会运行，「防止电脑休眠」选「开启」
- 没人看着的任务，不要让它做删除、发布、付款这类收不回的操作

## 十一、工作树和检查改动

这一节只适用于 Git 项目。只用普通文件夹的话，记住“别让两个智能体同时改同一份文件”，跳到第十二节。

### 工作树

工作树给每个任务单独一个文件夹和分支，几个智能体各改各的，不会互相覆盖。

1. 点项目名旁边的「+」，或按 Cmd+N（Windows 和 Linux 是 Ctrl+N）
2. 起名字，选智能体，选从哪个分支开始
3. 创建好后，在里面布置任务

![① 填工作树名称 ② 选智能体 ③ 从哪个分支创建](../images/pluvio-orca-zero-to-one-tutorial/025.jpg)

- 新工作树跑不起来：被 Git 忽略的 .env、node_modules 不会自动带过来。依赖重新装；.env 这类文件，在项目根目录建一个 .worktreeinclude，把文件名写进去，Orca 新建工作树时会复制。密钥文件别提交到 Git
- 删除前：删除工作树会删掉文件夹，通常也删掉对应的分支。先确认改动已经提交，并且合并或推送了

### 检查改动

1. 打开右侧边栏的「源代码控制」（Cmd+Shift+G，Windows 和 Linux 是 Ctrl+Shift+G），点开文件看对比
2. 哪一行有问题，鼠标移上去点「+」写意见，全写完再一次发给智能体
3. 没问题再提交。提交只记在本地，推送才传到 GitHub 等远程仓库

![① 右侧「源代码控制」列出改动的文件 ② 点开看改了哪几行](../images/pluvio-orca-zero-to-one-tutorial/026.jpg)

看不懂代码，也先查三件事：有没有改到不相关的文件，有没有删掉不该删的内容，有没有把密码、密钥写进文件。

## 十二、浏览器注释和找回对话

### 浏览器注释

1. 按 Cmd+Shift+B（Windows 和 Linux 是 Ctrl+Shift+B）新建网页标签页，打开你的网页
2. 点工具栏的「注释」
3. 点选要改的按钮、文字或图片
4. 写下修改意见，发给智能体

![① 打开注释工具 ② 点选网页上的元素，写下要改什么](../images/pluvio-orca-zero-to-one-tutorial/027.jpg)

![动图：点「注释」，鼠标移到哪个元素，哪个就被框出来；点中按钮，写下要改什么，再点「发送」](https://pbs.twimg.com/tweet_video_thumb/HYnm7-PaIAAp9o0.jpg)

[video](https://video.twimg.com/tweet_video/HYnm7-PaIAAp9o0.mp4)

内置浏览器可以导入 Chrome、Edge 的 Cookie。Cookie 相当于登录凭证，智能体也可能用到，不需要就别导入，银行、支付类账号更不要导。

### 找回以前的对话

- 在聊天框输入 /resume，后面可以跟关键词，比如 /resume 封面
- 或者打开右侧边栏的「代理」

![① 输入 /resume，回车打开会话历史](../images/pluvio-orca-zero-to-one-tutorial/028.jpg)

![① 范围：工作区 / 项目 / 全部 ② 搜索 ③ 找到的对话，点开恢复](../images/pluvio-orca-zero-to-one-tutorial/029.jpg)

- 以前在系统终端里跟 Claude Code、Codex 聊过的，也能在这里找到
- 找不到：把范围切到「全部」，再点「刷新会话历史」
- 用 /resume 选中一条，会替换当前聊天。 想保留当前的，选「在新聊天中恢复」或「在新终端中恢复」
- 只能恢复成同一种智能体；Claude 的对话要回到原来的文件夹或工作区里恢复
- 点开一条，可以「复制首次提示」，把以前写的提示词拿来再用

## 十三、两个搭配工具：Cua 和 ego lite

### Cua：让智能体操作电脑上的软件

Cua（CuaDriver）是开源的电脑操作工具，支持 macOS、Windows 和 Linux。智能体用它在后台点按钮、输入文字、选菜单、截图，不占你的鼠标和键盘。Mac 上这样装：

```bash
# 1. 安装
brew install --cask cuadriver

# 2. 打开系统权限：辅助功能和屏幕录制
cua-driver permissions grant

# 3. 给 Claude Code、Codex 等智能体装上配套技能
cua-driver skills install
```

装好后直接跟智能体说要做什么，比如“打开备忘录，新建一条笔记，标题写今天的日期”。

![Cua 在后台打开计算器算题，前台不受影响](../images/pluvio-orca-zero-to-one-tutorial/030.jpg)

输入多行文字时，换行会被当成按回车。多行内容让它先复制到剪贴板，再粘贴。

### ego lite：让智能体用你已登录的浏览器

ego lite 是基于 Chromium 的浏览器，支持 macOS 和 Windows。去 lite.ego.app 下载，第一次打开按引导走，可以导入 Chrome 的数据，并给智能体装好 ego-browser 命令和配套技能。之后跟智能体说“用 ego-browser 打开某个网站，帮我……”就行。

![① 智能体在 ego lite 的任务空间里打开网页、截图，看完就关](../images/pluvio-orca-zero-to-one-tutorial/031.jpg)

智能体在自己的“任务空间”里开标签页，用的是你已有的登录状态，你照常浏览。遇到登录、验证码或两步验证，它会停下来交给你。

### 怎么分工

| 要做的事 | 用什么 |
| --- | --- |
| 做网页时预览、圈出要改的地方 | Orca 内置浏览器的「注释」 |
| 查资料、操作已登录的网站 | ego lite |
| 操作电脑上的软件 | Cua |
| 文件、命令行能直接做的事 | 直接让智能体做，不点界面 |

这两个工具用的是你的真实账号和电脑。 发布、付款、删除这类操作，让它停下来等你确认；别让智能体清理浏览器数据。

## 十四、常用快捷键

所有快捷键都可以在「设置 → 快捷键」里查看和修改。

| 操作 | Mac | Windows / Linux |
| --- | --- | --- |
| 全局搜索（工作区、对话、终端） | `Cmd+K` | `Ctrl+K` |
| 打开当前工作区的文件 | `Cmd+P` | `Ctrl+P` |
| 新建工作区或工作树 | `Cmd+N` | `Ctrl+N` |
| 显示或隐藏左 / 右侧边栏 | `Cmd+B` / `Cmd+L` | `Ctrl+B` / `Ctrl+L` |
| 新建终端 / 浏览器标签页 | `Cmd+T` / `Cmd+Shift+B` | `Ctrl+T` / `Ctrl+Shift+B` |
| 关闭当前标签页 | `Cmd+W` | `Ctrl+W` |
| 打开或收起浮动工作区 | `Cmd+Option+A` | `Ctrl+Alt+A` |
| 添加备注 / 打开 Markdown 预览 | `Cmd+Shift+A` / `Cmd+Shift+V` | `Ctrl+Shift+A` / `Ctrl+Shift+V` |
| 源代码控制 | `Cmd+Shift+G` | `Ctrl+Shift+G` |
| 语音输入 | `Cmd+E` | `Ctrl+E` |
| 它干活时发消息，马上插进去 | `Cmd+Enter` | `Ctrl+Enter` |

很早就装了 Orca 的话，全局搜索可能还是旧快捷键：Mac 是 Cmd+J，Windows 和 Linux 是 Ctrl+Shift+J。

我是雪踏乌云，欢迎关注@Pluvio9yte，我在持续分享 AI 类相关干货

往期精彩：

万字长文如何百分百榨干 ChatGPT Pro，发挥超出 1000 美金价值

🔗[：https://x.com/Pluvio9yte/status/209762717519336662](https://x.com/Pluvio9yte/status/2097627175193366621)1

手把手教你用 Codex + Hypit 复刻抖音爆款视频

🔗[：https://x.com/Pluvio9yte/status/210007081587428573](https://x.com/Pluvio9yte/status/2100070815874285734)4

目前我用下来稳定的 Claude 订阅方案

🔗[：https://x.com/Pluvio9yte/status/211638591087937960](https://x.com/Pluvio9yte/status/2116385910879379608)8

将你的 Personal Agent 打造成自动化赚钱系统

🔗[：https://x.com/Pluvio9yte/status/211997273542638399](https://x.com/Pluvio9yte/status/2119972735426383993)3

开通 Google AI Pro 后，你可能漏掉了这几千块的隐藏福利

🔗[：https://x.com/Pluvio9yte/status/209577966208144217](https://x.com/Pluvio9yte/status/2095779662081442173)3

MiniMax H3 云端部署保姆级教程：一张照片生成数字人口播，实测一条不到 1 元

🔗[：https://x.com/Pluvio9yte/status/212265457710313892](https://x.com/Pluvio9yte/status/2122654577103138927)7

## 相关页面

- [[sources/copperforge-orca-mastery]]
- [[sources/jamesda-orca-ssh-worktree-design-mode-tips]]
- [[sources/qizong007-paseo-vs-herdr-orca-t3code-selection]]
