---
title: "AI+教育开源项目清单：从互动课堂到音视频输出，9 个可商用项目"
date: "2026-12-21"
source: "X/Twitter"
author: "超级个体｜柿子 (@yaohui12138)"
url: "https://x.com/yaohui12138/status/2134846833931514353"
coverImage: "../images/yaohui-ai-education-open-source-projects/001.jpg"
---

# AI+教育开源项目清单：从互动课堂到音视频输出，9 个可商用项目

> 柿子翻遍 GitHub 上能用的 AI+教育开源项目，按互动教学 / 科普动画 / 绘本与故事 / 音视频 4 类整理出 9 个可商用项目（OpenMAIC、DeepTutor、VisualLearning Skill、Math-To-Manim、Code2Video、StoryCraft、MoneyPrinterTurbo、open-notebook、CosyVoice 3.0），并给出做科普内容、做教育产品、做教育服务商三种变现切入。

<!-- more -->

AI+教育绝对是未来 1 到 3 年的巨大风口之一！！

里面我看好两个赛道：AI+职业 和 AI+儿童科普

儿童科普这条线我已经在跑了，这几个月把 GitHub 上能用的开源项目翻了个遍

互动课堂、科普动画、绘本生成、辅导系统、视频制作、语音合成都有现成的项目，核心代码允许商用

整理了一份清单分享给大家，按用途分好了类，下面直接上

互动教学

1. OpenMAIC —— AI 互动课堂

GitHub: THU-MAIC/OpenMAIC（4.6 万星）｜MIT 协议

清华团队做的多智能体互动教学平台，12 月还在发新版

给一个知识点或上传一份教材，就能生成一整堂互动课：AI 老师讲解、3D 可视化、模拟实验、知识测验全包，做完还能导出成 PPT 和网页

我试了一下，输入「光的折射原理」，五分钟生成了一堂完整课，连实验模拟都有，比我当年上物理课强多了

变现方向：交互式电子教材、儿童科学课程、教育机构数字化课件

2. DeepTutor —— AI 一对一辅导

GitHub: HKUDS/DeepTutor（6.6 万星）｜Apache 2.0 协议

港大团队做的 AI 辅导系统，还在持续更新

把教材和学习资料灌进去变成专属知识库，智能答疑、学习路径规划、习题生成、错题管理都有，针对不同年级和学科做二次开发空间很大

变现方向：AI 学习助手、智能错题本、教育机构私有化部署

3. VisualLearning Skill —— 可视化教学技能

GitHub: andrewalumkal/VisualLearning.Skill（131 星）｜MIT 协议

这个比较特别，不是独立 App，是装进 AI Agent 的一个 Skill

装上之后 Agent 能把一个知识点做成带旁白、分章节的动画讲解，或者做成能点开看细节的互动网页，做之前还会先核一遍资料来源

星数不高但思路对了，做儿童互动百科和科学启蒙课用得上

科普动画

4. Math-To-Manim —— 数学物理动画生成

GitHub: HarleyCoops/Math-To-Manim（3.1 千星）｜MIT 协议

用 AI 把数学和物理概念直接做成教学动画，底层用的 Manim 就是 3Blue1Brown 那个动画引擎

几何变换、函数图像、物理运动这些，以前要找专业动画师的活，现在 AI 能直接生成

变现方向：数学科普自媒体、儿童数学启蒙视频、教学动画素材库

5. Code2Video —— AI 多智能体教学视频生成

GitHub: showlab/Code2Video（2.5 千星）｜MIT 协议

新加坡国立大学 Show Lab 做的，论文进了 ICML 2026

给它一个知识点，几个 AI agent 自己规划内容、自己写 Manim 动画代码、自己跑通检查，最后输出一整段教学视频，全程不用你写一行代码

适合批量产出科普动画视频，做自媒体内容或帮教育机构做视频

绘本与故事

6. StoryCraft —— AI 儿童绘本生成器

GitHub: cn-vhql/StoryCraft（187 星）｜MIT 协议

面向 3 到 5 岁孩子的绘本生成项目，作者做给自己女儿的

输入故事主题，能生成完整故事加每页配图，中英文双语，8 种画风可选，导出 PDF

7. MoneyPrinterTurbo —— 一键短视频生成

GitHub: harry0703/MoneyPrinterTurbo（14.8 万星）｜MIT 协议

给一个主题或关键词，自动生成带字幕、配音、配乐的高清短视频

做儿童科普短视频、知识动画号的，这个能大幅提产出效率

变现方向：科普短视频矩阵、知识付费内容、教育类自媒体

8. open-notebook —— 开源版 NotebookLM

GitHub: lfnovo/open-notebook（4.2 万星）｜MIT 协议

把学习资料扔进去能整理成结构化笔记，还能自动生成播客

做儿童科普音频、睡前科普故事、百科知识播客都能用

9. CosyVoice 3.0 —— AI 语音合成

GitHub: QwenAudio/CosyVoice（2.5 万星）｜Apache 2.0 协议

阿里通义做的语音合成，能克隆声音，支持 9 种语言、18 种以上中文方言，还能指定情绪和语速

给科普内容配旁白、做有声绘本、做多语言教学音频，这个是底层工具

——

这 9 个项目从互动教学到音视频输出，基本覆盖了做儿童科普内容和产品需要的核心环节

我预期可以选三种变现方式切入：

① 做 AI 科普内容：用上面的项目批量产出儿童科普动画、数学启蒙视频、有声绘本，在短视频和播客平台做矩阵，靠流量和商单变现

② 做 AI 教育产品：把互动课堂、辅导系统、绘本生成器这些项目二次开发成小程序或 App，靠会员订阅变现

③ 做 AI 教育服务商：给幼儿园、学校、教育机构做数字化课件和智能教学系统，接定制开发的活

提一句：上面这些项目协议都允许商用，但毕竟是给孩子看的东西，AI 生成的内容一定要自己过一遍再上线，知识准不准、画面合不合适，这个关必须人来把


![](../images/yaohui-ai-education-open-source-projects/001.jpg)

## 相关页面


