---
title: "把实现“蒸馏成一段 prompt”"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/prompts/distilling-an-implementation-into-a-prompt/"
---

# 把实现“蒸馏成一段 prompt”

> 她把 tibo.dog 的音乐系统蒸馏成一段 prompt 的示例：AudioWorklet 里实时合成的 Game Boy 风格芯片（两个脉冲声部、4-bit 波形声部、噪声声部、两个音效声部）叠在立体声 synthwave 床上；旋律是手写的步进序列模式行、一个 token 一步、按 order list 播放；两 deck 的交叉淡化与 DJ 混音规则（每首至少 16 小节、只在 8 小节乐句起混、重叠 4 小节、按两首歌的相似度选择混音方式）。

## 中文提示词（对照翻译）

```text
http://tibo.dog 的音乐是在 AudioWorklet 里实时合成的。这个芯片是一个 Game Boy 风格的合成器：两个脉冲声部、一个 4-bit 波形声部、一个噪声声部，外加两个音效声部，铺在一层立体声 synthwave 底噪之上——贝斯、pad、鼓、sidechain ducking、乒乓延迟和混响。主线程把游戏事件转成音乐和音效提示，post 给 worklet，由它渲染每一个采样。

旋律是手写的步进序列行，每步一个 token，按顺序表播放。Pulse 1 唱主旋律。Pulse 2 弹琶音——以 60 Hz 循环的和弦，比如 C4:47 代表 C、E、G。波形声部弹对旋律，底噪负责贝斯线和 pad 和弦。每首歌都是 128 BPM，各生态区的歌曲和第一首 boss 曲都是同一段主主题的不同版本。强度靠分层把旋律推进来：主旋律在 0.5 进入，对旋律在 0.85 进入。运行时不会生成或移调任何音符。

音乐在两个唱盘上播放。普通的换歌是一次从小节线开始的两小节交叉淡入。跑起来之后，DJ 像现场 set 那样混歌。每首歌至少保持十六小节，只有遇到八小节乐句才起混，两边唱盘重叠四小节。每首歌被拆成声部（lead、arp、counter、bass、pad），在交换小节上声部在两个唱盘之间对调。DJ 按两首歌有多接近来决定混法。同一主题的两个版本会融合，把两首歌的 lead、arp、pad 叠在一起，同时 bass 和 counter 互换。共用同一小节网格的歌会齐奏，两个 lead 在重叠段同时演奏，伴奏换成对方的歌。其它组合走旋律混音：正在退场的 lead 压在正在进场的伴奏上继续唱。The lift 和 peak 两轨是 DJ 现场版，各自保留自己的 lead，伴奏则按当前生态区的主题版本重建。
```

## 原版英文提示词（逐字）

```text
http://tibo.dog's music is synthesized live in an AudioWorklet. The chip is a Game Boy-style synth with two pulse voices, a 4-bit wave voice, a noise voice and two sound-effect voices, over a stereo synthwave bed: bass, pad, drums, sidechain ducking, ping-pong delay and reverb. The main thread turns game events into music and sound cues and posts them to the worklet, which renders every sample.

Melodies are written by hand as step-sequenced pattern lines, one token per step, played in an order list. Pulse 1 sings the lead. Pulse 2 plays the arp, a chord cycled at 60 Hz, such as C4:47 for C, E and G. The wave voice plays the counter-melody, and the bed carries the bass line and pad chords. Every song runs at 128 BPM, and the biome songs and the first boss song are versions of one main theme. Intensity brings the melody in by layers, with the lead entering at 0.5 and the counter at 0.85. Nothing generates or transposes notes at runtime.

Music plays on two decks. A plain song change is a two-bar crossfade that starts on a bar line. During a run, a DJ mixes songs like a live set. It holds each song for at least sixteen bars, starts a mix only on an eight-bar phrase, and overlaps the decks for four bars. Each song is split into stems (lead, arp, counter, bass, pad), and the stems trade decks on the swap bar. The DJ picks the mix by how closely the two songs match. Two versions of the same theme blend, layering both songs' lead, arp and pad while the bass and counter swap. Songs that share a bar grid duet, with both leads playing across the overlap while the backing changes songs. Any other pair gets a melody mix, which keeps the outgoing lead singing over the incoming backing. The lift and peak tracks are DJ takes. Each keeps its own lead, and its backing is rebuilt to match the current biome's version of the theme.
```

## 适用场景

需要让 agent 复刻一个复杂但规则明确的系统时；也是“把代码写成规格”的写作范例。

## 核心洞察

当你能把系统讲成一段精确的规格，prompt 就接近可执行；蒸馏本身就是理解。

## 完整英文原帖

```text
distilled into a prompt:

http://tibo.dog's music is synthesized live in an AudioWorklet. The chip is a Game Boy-style synth with two pulse voices, a 4-bit wave voice, a noise voice and two sound-effect voices, over a stereo synthwave bed: bass, pad, drums, sidechain ducking, ping-pong delay and reverb. The main thread turns game events into music and sound cues and posts them to the worklet, which renders every sample.

Melodies are written by hand as step-sequenced pattern lines, one token per step, played in an order list. Pulse 1 sings the lead. Pulse 2 plays the arp, a chord cycled at 60 Hz, such as C4:47 for C, E and G. The wave voice plays the counter-melody, and the bed carries the bass line and pad chords. Every song runs at 128 BPM, and the biome songs and the first boss song are versions of one main theme. Intensity brings the melody in by layers, with the lead entering at 0.5 and the counter at 0.85. Nothing generates or transposes notes at runtime.

Music plays on two decks. A plain song change is a two-bar crossfade that starts on a bar line. During a run, a DJ mixes songs like a live set. It holds each song for at least sixteen bars, starts a mix only on an eight-bar phrase, and overlaps the decks for four bars. Each song is split into stems (lead, arp, counter, bass, pad), and the stems trade decks on the swap bar. The DJ picks the mix by how closely the two songs match. Two versions of the same theme blend, layering both songs' lead, arp and pad while the bass and counter swap. Songs that share a bar grid duet, with both leads playing across the overlap while the backing changes songs. Any other pair gets a melody mix, which keeps the outgoing lead singing over the incoming backing. The lift and peak tracks are DJ takes. Each keeps its own lead, and its backing is rebuilt to match the current biome's version of the theme.
```

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖；中文版为对照翻译，非原帖原文 https://x.com/poteto/status/2119313623155888626。
