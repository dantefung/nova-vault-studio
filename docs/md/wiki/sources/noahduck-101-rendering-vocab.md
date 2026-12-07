---
title: "noahduck：101 个游戏电影画面术语——你叫不出名字 AI 就做不出来"
date: "2026-12-06"
source: "X/Twitter"
author: "@noahduck283"
url: "https://x.com/noahduck283/status/2129552703886086530"
coverImage: "../images/noahduck-101-rendering-vocab/001.jpg"
---

# noahduck：101 个游戏电影画面术语——你叫不出名字 AI 就做不出来

> 核心观点：别对 AI 喊「高级一点/有质感一点/像大作一点」，它听不懂；给术语才行。列 101 个游戏电影里常见画面的真名，按光/影/材质/反射/镜头/动画等分类，每条一句「画面现象=术语」：基于物理的渲染 PBR、线性色彩空间、HDR、全局光照/多次反弹 GI、路径追踪、光照探针、IBL、面光源、IES profiles、光源聚类、焦散、阴影贴图/级联/虚拟、软阴影 PCF/PCSS、接触阴影、SSAO/GTAO、阴影痤疮、彼得潘悬浮、GGX、清漆层、绒面光泽、各向异性、次表面散射、薄膜干涉、菲涅尔、POM、置换细分、三平面贴图、防平铺、贴花、磨损遮罩、SSR、光线追踪反射、平面反射、反射探针盒体投影等。4 张配图。

<!-- more -->

你叫不出名字的画面，AI 就做不出来

别再对着 AI 喊高级一点、有质感一点、像大作一点了，它听不懂

101 个你在游戏和电影里早就见过的画面，右边全是它们的真名 👇

光

金属像金属、木头像木头，换个光源也不穿帮 = 基于物理的渲染（PBR）

贴图颜色明明对，一打光却又脏又暗 = 线性色彩空间（Linear color space）

太阳和路灯亮到刺眼，却没糊成一片死白 = 高动态范围渲染（HDR rendering）

阳光打在红墙上，把旁边白地板染红一点 = 全局光照（Global illumination）

光从窗外照进来，在屋里弹几下把暗处带亮 = 多次反弹全局光照（Multi-bounce GI）

像实拍照片一样真，噪点慢慢收干净 = 路径追踪（Path tracing）

角色走进树荫，身上的受光跟着暗下来 = 光照探针（Light probes）

金属球表面映出整片天空和环境光 = 基于图像的光照（IBL）

灯管和窗户一整片发光，影子边缘很柔 = 面光源（Area lights）

射灯打在墙上那块带形状的光斑 = 配光文件（IES profiles）

夜市几百盏灯同时亮着还不掉帧 = 光源聚类（Clustered lighting）

屏幕、岩浆、霓虹灯自己就能发光 = 自发光表面（Emissive surfaces）

阳光透过水面，泳池底晃动的那片光网 = 焦散（Caustics）

正午发白刺眼、黄昏慢慢泛橙的太阳 = 基于物理的太阳与天空（Physically based sun and sky）

影

物体被光照到，在地上投出影子 = 阴影贴图（Shadow maps）

脚边影子锐利，远处影子也不糊成马赛克 = 级联阴影贴图（Cascaded shadow maps）

一片树叶、一根铁丝都能投出清晰影子 = 虚拟阴影贴图（Virtual shadow maps）

影子离脚越远越虚，边缘慢慢散开 = 软阴影（PCF / PCSS）

鞋底、杯底紧贴地面那一小圈黑影 = 接触阴影（Contact shadows）

墙角、桌面缝隙自然暗下去那一圈 = 环境光遮蔽（SSAO / GTAO）

迎光面上莫名爬满一条条黑斑纹 = 阴影痤疮（Shadow acne）

脚和影子脱开一截，人像飘在半空 = 彼得潘悬浮（Peter-panning）

缝隙深处不该亮，却莫名在反光 = 高光遮蔽（Specular occlusion）

角色脚下那团跟着走的柔和软影 = 胶囊阴影（Capsule shadows）

材质

金属高光中心很亮，边缘拖出柔和长尾 = 微表面模型（GGX）

跑车车漆最外面那层透亮硬壳 = 清漆层（Clearcoat）

天鹅绒和水蜜桃边缘那圈细绒柔光 = 绒面光泽（Sheen）

拉丝不锈钢和头发上那条拉长的高光 = 各向异性（Anisotropy）

逆光时耳朵透出的红、玉石和蜡烛的通透 = 次表面散射（Subsurface scattering）

透光的纱帘和能隐约见影的磨砂玻璃 = 半透明和透射（Translucency / Transmission）

肥皂泡和地面油膜上流动的彩虹色 = 薄膜干涉（Thin-film interference）

水面斜着看全是倒影，低头直看能见底 = 菲涅尔（Fresnel）

同一块铁有的地方锃亮、有的地方磨砂 = 粗糙度金属度工作流（Roughness / Metalness workflow）

平平一块面，打上光却看出凹凸纹路 = 法线贴图（Normal mapping）

砖缝看着真陷下去，斜着看还互相遮挡 = 视差遮蔽贴图（Parallax occlusion mapping）

石墙边缘的石头轮廓真的凸出来 = 置换和曲面细分（Displacement / Tessellation）

镜头怼到脸前还有细纹，不糊成大色块 = 细节贴图（Detail maps）

陡峭悬崖侧面的岩石贴图不被拉成面条 = 三平面贴图（Triplanar mapping）

一大片草地铺开，看不出贴图在重复拼砖 = 防平铺（Anti-tiling / Texture bombing）

墙上的弹孔、地上的脚印和干涸水渍 = 贴花（Decals）

机甲边角磨掉漆、螺丝缝里积满灰 = 磨损遮罩（Wear masks）

雨后柏油路变深反光，低洼处积起水洼 = 湿润和水洼（Wetness / Puddles）

屋顶和石头朝上的面自然积起一层雪 = 积雪（Snow accumulation）

走到哪贴图都一样清楚，不一块糊一块清 = 纹素密度（Texel density）

石头和树皮逼真得像真从野外搬来的 = 摄影测量材质（Photogrammetry materials）

反射

地板映出倒影，镜头一低头它就从边缘消失 = 屏幕空间反射（SSR）

镜子和车窗里能照出镜头背后的东西 = 光线追踪反射（Ray-traced reflections）

平静湖面像镜子一样映出完整倒影 = 平面反射（Planar reflections）

室内金属映出的房间，换角度位置也对得上 = 反射探针盒体投影（Box projection）

磨砂地面上的倒影是糊开的一片 = 光泽反射（Glossy reflections）

空气和水

天空从头顶深蓝自然过渡到地平线浅白 = 大气散射（Atmospheric scattering）

远处的山一层比一层淡、一层比一层发蓝 = 空气透视（Aerial perspective）

阳光穿过树缝和教堂窗格，切出一道道光柱 = 丁达尔光柱（God rays）

车灯和手电筒在雾里照出实打实的光锥 = 体积雾（Volumetric fog）

飞机能一头扎进去、有厚薄明暗的真云 = 体积云（Volumetric clouds）

只贴着山谷和湖面低处漫开的那层雾 = 高度雾（Height fog）

斜落的雨丝和砸在地上溅起的小水花 = 雨（Rain streaks / Splashes）

海浪起伏有大有小，看半天找不到重复 = 快速傅里叶变换海洋（FFT ocean）

浪尖翻起和拍在礁石岸边那圈白沫 = 泡沫和白浪（Foam / Whitecaps）

浪退下去后，沙滩上那条深色反光湿带 = 岸边湿润（Shoreline wetness）

潜进水里越深越蓝越暗，红光先消失 = 水下散射和吸收（Underwater scattering / Absorption）

隔着水波和玻璃看后面的东西是歪的 = 折射（Refraction）

镜头

高光不死白、暗部不死黑，整体一下像电影 = 色调映射（Tone mapping，ACES / AgX）

走出山洞瞬间晃白一片，一两秒后慢慢看清 = 眼睛适应（Eye adaptation）

整部片子统一裹着一层电影色调 = 调色和查找表（Color grading / LUT）

暖灯室内整体偏黄、阴天户外整体偏蓝 = 白平衡（White balance）

人物对焦锐利，背景虚成一团团圆光斑 = 景深和散景（Depth of field / Bokeh）

快速甩镜头和挥刀时拉出的动态拖影 = 运动模糊（Motion blur）

路灯、霓虹和刀光周围晕开那圈光 = 泛光（Bloom）

镜头直对太阳时斜着排开一串彩色光圈 = 镜头光晕（Lens flare）

画面四周边缘微微错开的红蓝重边 = 色差（Chromatic aberration）

画面四个角微微暗下去一圈 = 暗角（Vignette）

整张画面铺着一层细密噪点，透着胶片味 = 胶片颗粒（Film grain）

广角镜头边缘的墙线和柱子微微发弯 = 镜头畸变（Lens distortion）

电影里霓虹和亮边外头那圈发红的柔光 = 胶片光渗（Halation）

画面毛病

斜着的电线和屋檐边缘一排狗牙小楼梯 = 抗锯齿（MSAA / SMAA / FXAA）

镜头一动，远处的细栏杆和树叶就乱闪 = 时间抗锯齿（TAA）

移动的物体后面跟着半透明残影 = 重影（Ghosting）

远处草地和地砖闪成一片噪点雪花 = 多级渐远纹理（Mipmaps）

顺着马路斜看过去，前方地面糊成一条 = 各向异性过滤（Anisotropic filtering）

金属边缘的亮点一粒一粒像噪点乱闪 = 高光抗锯齿（Specular antialiasing）

天空和暗部渐变出现一圈圈断层色阶 = 蓝噪声抖动（Blue noise dithering）

低分辨率跑出来，画面却像原生高清 = 时间超分辨率（Temporal upscaling）

光追画面的满屏麻点被瞬间抹干净 = 降噪（Denoising）

细节

铁丝网和树叶的边缘利落，不毛糙锯齿 = 透明度转覆盖率（Alpha to coverage）

好几层玻璃和烟雾叠在一起，前后不穿帮 = 顺序无关透明（Order-independent transparency）

头发一根根分明，还能透光 = 发丝渲染（Hair strands）

披风和裙摆跟着转身跑动自然甩起来 = 布料模拟（Cloth simulation）

皱眉、抿嘴、微抬嘴角这些细腻表情 = 混合形状（Blend shapes）

桌子、机甲棱角上那条细细的反光亮边 = 倒角边（Beveled edges）

镜头怼得再近，山石雕像都丝滑没折角 = 虚拟化几何（Virtualized geometry）

轮胎和拱门的外轮廓真圆，没有折线 = 剪影细节（Silhouette detail）

自然

树叶逆着太阳透出的那层嫩绿 = 树叶透光（Foliage translucency）

风吹过来，树干慢晃、树枝中摆、树叶快抖 = 三层风动画（Wind animation）

一根根立在地上、风一吹整片倒的草 = 草叶（Grass blades）

漫山石头和野花撒得自然，不像人手摆的 = 程序化散布（Procedural scattering）

雪线以上不长树，河边自动长满芦苇 = 生物群系规则（Biomes）

一整片森林里，每棵树的枝杈都长不一样 = 树木生长模型（L-systems）

林子树根底下自然铺满的那层枯枝落叶 = 落叶层（Leaf litter）

大石头像从泥土里长出来，底座看不见硬接缝 = 地形混合（Terrain blending）

山坡上被雨水常年冲出来的一道道沟壑 = 侵蚀（Erosion）

下次想要哪种画面，直接翻到那一行，把右边的词丢给 AI 就行 📌

learn new words. you can only ask for what you can imagine

• coyote time

• hitstop

• impact frame

• perceived latency

• optimistic UI

• graceful degradation

• progressive disclosure

• information scent

• liveness

• deadlock freedom

• linearizability

• vacuously true

![](../images/noahduck-101-rendering-vocab/001.jpg)

![](../images/noahduck-101-rendering-vocab/002.jpg)

![](../images/noahduck-101-rendering-vocab/003.jpg)

![](../images/noahduck-101-rendering-vocab/004.jpg)

## 相关页面

- [[sources/jace-spidoodle-uiux-vocabulary-list]]
- [[concepts/twelve-design-words]]
