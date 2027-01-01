---
title: "别再让 Claude 和 Codex 徒手搓游戏：20 个游戏开发开源项目"
date: "2026-12-31"
source: "X/Twitter"
author: "路遥 (@JamesDa55049936)"
url: "https://x.com/JamesDa55049936/status/2138417351460864376"
---

# 别再让 Claude 和 Codex 徒手搓游戏：20 个游戏开发开源项目

> 路遥 提醒别再让 Claude 和 Codex 徒手搓游戏——花几十万 Token 从零写的碰撞系统、光影、地图生成，GitHub 上早就有更成熟方案。整理了 20 个游戏开发项目按需组合：画面质感（Postprocessing、LYGIA、00GameDevs VFX、WebGL Fluid Simulation）、自动生成世界（WaveFunctionCollapse、EZ-Tree、Procedural Terrains、Spark）、引擎框架（Three.js、Babylon.js、PlayCanvas、LittleJS、Q1K3），以及音频、物理、输入、相机控制、单文件打包等。

<!-- more -->

别再让 Claude 和 Codex 徒手搓游戏了。

你花几十万 Token 让 AI 从零写出来的碰撞系统、光影效果、地图生成算法，GitHub 上可能早就有更成熟的方案了。

整理了 20 个游戏开发项目，以后 Vibe Coding 做游戏，直接按需组合。

一、先解决游戏画面廉价的问题

① Postprocessing｜电影级辉光、景深、色彩调整 https://github.com/pmndrs/postprocessing

② LYGIA｜水面、光照、材质着色器 https://github.com/patriciogonzalezvivo/lygia

③ 00GameDevs VFX｜爆炸、闪电、魔法特效 https://github.com/00vchannel/00GameDevs-VFX-Library

④ WebGL Fluid Simulation｜实时流体模拟 https://github.com/PavelDoGreat/WebGL-Fluid-Simulation

二、让 AI 自动生成游戏世界

⑤ WaveFunctionCollapse｜程序化生成地图 https://github.com/mxgmn/WaveFunctionCollapse

⑥ EZ-Tree｜自动生成树木和森林 https://github.com/dgreenheck/ez-tree

⑦ Procedural Terrains｜生成山脉和复杂地形 https://github.com/ZyFou/ProceduralTerrains

⑧ Spark｜3D 高斯泼溅真实场景 https://github.com/sparkjsdev/spark

三、选择合适的游戏引擎和框架

⑨ Three.js｜浏览器 3D 游戏 https://github.com/mrdoob/three.js

⑩ Babylon.js｜功能完整的 3D 游戏引擎 https://github.com/BabylonJS/Babylon.js

⑪ PlayCanvas｜跨平台网页游戏 https://github.com/playcanvas/engine

⑫ LittleJS｜2D 像素游戏和横版闯关 https://github.com/KilledByAPixel/LittleJS

⑬ Q1K3｜极简 FPS 游戏源码参考 https://github.com/phoboslab/q1k3

四、提升游戏操作手感和沉浸感

⑭ Rapier｜物理碰撞、重力、刚体模拟 https://github.com/dimforge/rapier

⑮ Camera Controls｜平滑镜头控制 https://github.com/yomotsu/camera-controls

⑯ ZzFX｜生成射击、爆炸、跳跃音效 https://github.com/KilledByAPixel/ZzFX

⑰ Anime.js｜血条、菜单和交互动效 https://github.com/juliangarnier/anime

⑱ nipplejs｜手机虚拟摇杆 https://github.com/yoannmoinet/nipplejs

五、多人联机和游戏发布

⑲ Trystero｜P2P 多人联机 https://github.com/dmotz/trystero

⑳ vite-plugin-singlefile｜打包成单个 HTML 文件 https://github.com/richardtallent/vite-plugin-singlefile

——————

不知道怎么组合的，直接复制下面这段提示词给 Claude Code 或 Codex。

「使用 Three.js + Rapier + Postprocessing + ZzFX，开发一款水上摩托竞速游戏。

要求有动态海浪、漂移水花、真实碰撞、氮气加速、第三人称跟随镜头、AI 对手和计时排行榜。

优先复用成熟的开源库，支持电脑和手机操作。开发完成后自行启动浏览器试玩、截图、检查帧率和碰撞问题，持续优化，最后打包成可以直接分享的网页游戏。」

注意，部分项目有商用授权限制，尤其是 LYGIA，商业发布前记得检查协议。

突然觉得，以后用 AI 做游戏，懂得去 GitHub 找轮子，可能比会写几千字的提示词重要多了。

 https://x.com/0xcarrera/status/2138022361802702867/video/1

[video](https://video.twimg.com/amplify_video/2138021729519763456/vid/avc1/1080x1350/Xu1ISMJ0yfMV7V_J.mp4?tag=29)

## 相关页面

- [[sources/caomaowang1-10-chinese-hit-games-replica-prompts]]
- [[sources/cloudflare-deploy-game-website]]
