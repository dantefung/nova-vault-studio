---
title: "哥飞 2026 年终黑客松，200 多支队伍拿第九：headbopai.video 复盘"
date: "2026-12-15"
source: "X/Twitter"
author: "Quan (@HiQuan4)"
url: "https://x.com/HiQuan4/status/2132703239514796100"
coverImage: "../images/hiquan4-headbop-hackathon-recap/001.jpg"
---

# 哥飞 2026 年终黑客松，200 多支队伍拿第九：headbopai.video 复盘

> 为哥飞黑客松做的 headbopai.video：洗完澡出来发现新词 headbop 搜索量暴涨，当场买域名，16 小时挖词到定稿、发布 39 版，200 多支队伍里拿第九（一等奖 500 美金）。三个关键决策：首屏就是工具（无需照片也能 Try sample photos 直接玩）、图交给 GPT 生成而代码交给 Claude 写、不满意就推倒重来（光首页改了 13 版，从黑舞台换成奶油底贴纸风）。因为评委多是 AI 打分，还专门做了给 AI 看的内容（一览框写清价格/是否注册/支持格式、主词进标题与 H1）。踩的坑：引擎模板权限配置 bug 拖到凌晨 2 点才上线、酒店信号差只能单线程、Claude 额度用完换 Antigravity、新词被 AI 评审当成「别人的产品名」扣了 6 分原创性分。结论：AI 给的第一版只有 60 分，从 60 分到能拿奖靠的是自己的品味。附前十名获奖站名单。（19 图）

<!-- more -->

[headbopai.video](https://headbopai.video/) 是我为这次哥飞黑客松做的站。

从挖到词到定稿 16 个多小时，发布了 39 版，最后在 200 多支队伍里拿了第九。

前 11 名都拿了一等奖及以上，我拿到一等奖，500 美金。

先说一个我也不确定对不对的感受：AI 时代谁都能 oneshot 一个像样的网站，拉开差距的可能是品味。

下面讲这个站怎么做出来的，哪些做对了，哪些没做好。

## 一、挖词：洗个澡的功夫撞上一个新词

哥飞大会一共两天，第一天是嘉宾分享，晚上哥飞讲上站流程，还演示了他的建站引擎。

10 点半散场，黑客松就开始了。

回到酒店快 12 点，我洗澡前让 AI 跑了一遍自动化挖词。

洗完出来一看，headbop 这个词的搜索量高得离谱。

它是 TikTok 上的一种剪辑：几个人的头抠出来排一排，跟着音乐一起点头。

![黄线是 headbop，另外两条是拿来对比的基准词 gpts 和 happy birthday。周六晚上开始拉升，周日冲到 100，把两个基准词远远甩在后面。](../images/hiquan4-headbop-hackathon-recap/002.jpg)

好久没见过这么好的新词了。

更重要的是需求很明确：想做这种视频的人，缺一个不用学剪辑的工具。我当场就去 Spaceship 买了域名。

## 二、16 个小时是怎么花的

![下午 3 点那一个小时发了 7 版，全天最密 (建站引擎发布记录 · v1–v39)](../images/hiquan4-headbop-hackathon-recap/003.jpg)

- 凌晨 1 点到 4 点：先上线再说。引擎配置出了点 bug，折腾了挺久，01:54 才发出第一版，3 点多才勉强能看。睡前把活丢给 AI，凌晨 4 点那版是它自己跑出来的。
- 早上 7 点到 9 点：补功能。被家人叫起来吃早餐，顺手改了手机端、加了点头动作和示例画廊，然后去补觉。
- 中午到傍晚：抠体验。换图、换风格、调交互，下午 3 点那一个小时发了 7 版。18:18 定稿。

![01:54 的第一版，按引擎留存的源码重新渲染。很丑，但先上线。](../images/hiquan4-headbop-hackathon-recap/004.jpg)

## 三、三个关键决策

## 1. 首屏就是工具

这个站的交互，基本是照着哥飞那晚分享的作战过程来的，就三件事：

首屏做沉浸式体验；

引导用户马上动手玩一下，几秒钟就知道站能干嘛；

再给嘉宾评委一点惊喜。

![一打开就是舞台，一排头像已经在点头，右边就是加照片的面板。](../images/hiquan4-headbop-hackathon-recap/005.jpg)

没有照片也能玩：点 Try sample photos，五张搞怪真人脸直接上台；照片在手机上，扫个码就传过来。

门槛越低，用户越快看到效果。

![点 Try sample photos 后，五张搞怪真人脸直接上台，没有照片也能玩](../images/hiquan4-headbop-hackathon-recap/006.jpg)

![手机端扫码打开上传页，照片直接从手机传过来](../images/hiquan4-headbop-hackathon-recap/007.jpg)

至于惊喜，是从我跟 AI 说的一句“可以再花里胡哨一点”开始的。

现在点一下 Tap to drop the beat，音乐响起，彩带炸开。

![Tap to drop the beat：点一下音乐响起、彩带炸开](../images/hiquan4-headbop-hackathon-recap/008.jpg)

![彩带与舞台动效的第二个瞬间](../images/hiquan4-headbop-hackathon-recap/009.jpg)

## 2. 图交给 GPT，代码交给 Claude

第一版的头像和插图，是我让 AI 用 SVG 加样式硬写的，惨不忍睹。

所谓“一排点头的人”，就是三颗圆。

![第一版的头像插图：AI 用 SVG 硬写的三颗圆](../images/hiquan4-headbop-hackathon-recap/010.jpg)

后来我换了分工：跟 Claude Code 讲清楚方案，让它写一批 prompt，我拿去 GPT 生图，再导回网站。

中午半个小时，人头、梗图头像和全站十几张插图全换了。

写代码的 AI 画不好图，那就别让它画。

![之前：SVG 手写的人头，扁平，表情都差不多。](../images/hiquan4-headbop-hackathon-recap/011.png)

![之后：GPT 生成的贴纸头像。](../images/hiquan4-headbop-hackathon-recap/012.jpg)

![之前：SVG 画的梗猫。](../images/hiquan4-headbop-hackathon-recap/013.jpg)

![之后：梗图头像全部用 GPT 重画。](../images/hiquan4-headbop-hackathon-recap/014.png)

## 3. 不满意就推倒重来

光首页就改了 13 版。

我对 UI 和体验比较挑，一个细节不顺眼就想改。

下午两点半，我把整站从黑色舞台换成了奶油底配黑描边的贴纸风，样式基本重做了一遍。

中间试过不少方向，也吐槽了不少：

![黄色放射背景加笑脸占位头像，没留。](../images/hiquan4-headbop-hackathon-recap/015.jpg)

![紫色渐变那版，我的原话：这个渐变也太恶心了。](../images/hiquan4-headbop-hackathon-recap/016.png)

![提示条贴得太近，没有间距。](../images/hiquan4-headbop-hackathon-recap/017.png)

![舞台底下那条频谱：这个好 low。](../images/hiquan4-headbop-hackathon-recap/018.jpg)

最后的样子可以拿示例画廊对比一下：

![早上做的版本。](../images/hiquan4-headbop-hackathon-recap/019.jpg)

![现在的版本。](../images/hiquan4-headbop-hackathon-recap/020.jpg)

四、评委大多是 AI，那就也为 AI 优化

这次基本没有人类评审，大多是 AI 打分。

所以除了做给人看，我也做了几件给 AI 看的事：

- 凌晨就加了一版专门给 ChatGPT 引用的内容：一览框写清价格、要不要注册、支持什么格式，再加一张跟 AI 视频生成器的对比表。
- 下午把主词 head bop animation 放进标题、H1 和描述。
- 最后三版只调关键词：Head Bop AI 放进描述、H1 和小标题，又把出现次数从 17 次压到 15 次，避免堆砌。

## 五、互评里看到的通病

我上次参加黑客松还是去年 6 月。

这次多了一个环节：提交完自己的站，还要和 AI 一起去评其他群友的站。

看下来，新群友最常见的问题是内容堆砌、样式太少，页面密密麻麻，看得人密集恐惧症都要犯了。

大多数人对自己的站没有“一定要好看”的执念。

其实只要调调间距、加一点样式，就会好看很多，第一眼就舒服。

## 六、没做好的地方

- 上线比预想慢。由于我当晚凌晨 48 分才买哥飞引擎模板，模板权限配置出了 bug，第一版拖到半夜 2 点。
- 网不好加上只能单线程。开会的酒店信号很差，只能跑到大堂，开一个对话慢慢改。我习惯边改边想、同时开好几个工作树进行改动，这一点困扰了我整个下午。
- Claude 额度用完了。下午 3 点半之后，后面 12 版是换 Antigravity 发的。好在引擎不挑 AI，换一个接上就能继续。
- 新词反而被扣了分。我以为新词爆发会加分，结果评审 AI 认为 headbop 是“别人的产品名或游戏名”，原创性扣了 6 分。前十里有一半都被这么扣过，做同一个词的 headbop.online 也扣了 3 分。规则是 AI 定的，它怎么理解你的词，你说了不算。世事难料。

## 最后，品味要自己攒

回头翻了一下，关于这个站的对话几乎都在这儿了。

从这些对话看，我用 AI 跟大家没什么两样，就是日常沟通：哪里不对，想要什么，直接说。

不一样的是，我自己知道什么好看、什么不好看。

就算用哥飞的引擎，AI 给你的第一版也只有 60 分，因为它的品味很中庸。

从 60 分到能拿奖，靠的是你自己的 taste，而这个没法让 AI 给你，只能自己慢慢攒。

也要说清楚：这个词不一定能赚到钱。热词来得快，去得也快。

拿奖和长期赚钱是两回事。

但黑客松比赛不一样，评委要看几百个站，你得让人一眼记住你，得有自己的特点。

建议大家去看看这次前 10 名的获奖网站。

有好几个我是真心爱得不行，那种审美是我现在做不出来的。

平时多看别人设计得好的网站，审美经验就是这么一点点攒出来的。

1. [JoinMyBingo](https://joinmybingo.com/)
2. [Gridfinity STL：免费在线 3D 打印模块化收纳生成器](https://gridfinitystl.com/)
3. [GTA6 相关需求站](https://vodkagta.com/)
4. [绞碎 2026 不如意](https://shredtheyear.com/)
5. [Block Puzzle Torture · 方块酷刑](https://puzzletorture.com/)
6. [Third Option Theory](https://thirdoptiontheory.fun/)
7. [Headbop.online](https://headbop.online/)
8. [Silver Palace simulator](https://silverpalacedex.com/)
9. [Headbop AI（我的）](https://headbopai.video/)
10. [PetThisCat：一只隔着屏幕也能摸的猫](https://petthiscat.com/)

这次线下，很多知识真的是温故而知新，感谢哥飞。

## 相关页面

- [[sources/waterxig-gfs-mcp-setup-v1-v15-sop]]
- [[sources/guojifanbill-sunday-keyword-research-second-watch]]
- [[sources/chainepic-seo-keywords-hunt]]
