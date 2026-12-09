---
title: "从零设计一个 Agent Sandbox：怎么防止子进程“往外跑”？"
date: "2026-12-08"
source: "X/Twitter"
author: "纳米AI (@antiAIvo)"
url: "https://x.com/antiAIvo/status/2130265137064083708"
coverImage: "../images/antiaivo-agent-sandbox-process-escape/001.jpg"
---

# 从零设计一个 Agent Sandbox：怎么防止子进程“往外跑”？

> 纳米 AI：Agent Sandbox 设计第一步——防止子进程逃逸；从超时误区、进程组/树、资源回收与隔离边界讲起（1 图）。

<!-- more -->

## 一、 为什么从“进程”开始讲？

在上一篇列完 6 项功能清单后，我一直在想怎么把这个系列写得不那么抽象。

引用推文：纳米 AI (@antiAIvo)

https://t.co/nRWhMJv1HN

https://x.com/antiAIvo/status/2129537267987632378

说实话，沙箱是一个很反直觉的东西。平时不管是在学校学操作系统，还是在公司写业务代码，大家接触的都是“怎么让程序跑起来”；很少有人一上来就去想“怎么把一个不可信的程序关在系统里”。

它特别像《火影》里带土的写轮眼（神威空间）：宿主机就是带土所处的真实世界，沙箱是在这个世界里开辟出来的虚拟空间。这片空间虽然是虚拟的，但它依然寄托在宿主机这个真实世界之上。 只要边界上留了一条缝，里面跑的程序就能穿透出来影响外面。

所以，我们不空谈整个“异空间”怎么造，而是先把第一条最容易漏的缝堵上：

沙箱首先第一件事，就是防止你跑起来的程序“往外跑”——先从进程这个角度入手。

## 二、 一个最容易踩的坑：以为加了超时就安全了

假设我们要写一个给 AI 用的命令执行器。为了防止 AI 跑个死循环把机器卡死，最直觉的写法就是：拉起一条命令，设一个超时时间（比如 2 秒），到点还没跑完就把它杀掉。

在 Node.js 里，有一个标准库函数叫 spawn()（来自 node:child_process），用它可以从当前程序里拉起一个新的子进程去执行外部命令。下面是一段大多数人第一反应会写出来的代码（先看问题版）：

```typescript
import { spawn } from 'node:child_process'

// 启动一个 shell，在后台跑一个 100 秒的任务（& 代表丢到后台执行）
const child = spawn('sh', ['-c', 'sleep 100 &'])

setTimeout(() => {
  console.log('超时了，准备杀掉进程:', child.pid)
  child.kill('SIGKILL')
}, 2000)
```

这段代码看起来天衣无缝：2 秒一到，child.kill('SIGKILL') 把进程强杀，程序结束。

但如果你在终端里紧接着敲一句 ps aux | grep sleep 查一下，就会发现一个很吓人的现象：

sh 确实被杀掉了，但那个 sleep 100 依然在宿主机后台活得好好的。

如果 AI 在里面启动的不是 sleep 100，而是一个死循环计算脚本、或者一个一直占着端口的后台服务，你的程序早就报错退出了，但那个进程已经脱离了你的控制，留在宿主机里继续吃 CPU 和内存。

发生了什么？这就是面试常考的“孤儿进程”

这里发生的事情，其实正好对应操作系统面试里常问的一对概念：孤儿进程（Orphan Process） 和 僵尸进程（Zombie Process）。

- 孤儿进程（上面例子发生的情况）：父进程先死了，子进程还活着。在上面的代码里，child.kill() 只杀掉了最外层的 sh 外壳；里面的 sleep 100 没了父进程，会被操作系统（Linux 下的 init/PID 1 或 macOS 下的 launchd）直接“收养”。它不仅没死，还彻底脱离了你原本程序的控制范围。
- 僵尸进程（正好相反）：子进程已经死了，但父进程还在运行，却没有去读取子进程的退出状态（wait/waitpid），导致进程表里还占着一个已经死掉的坑位。

所以，沙箱防“进程往外跑”，第一步本质上就是在防 AI 故意或无意地制造孤儿进程逃出管控。

## 三、 怎么关住整棵进程树？3 个最小动作

既然只杀最外层的 child.pid 不管用，那怎么才能把 sh 和它下面派生出来的所有“子孙进程”一锅端？

答案是利用操作系统的进程组（Process Group）。只要让拉起的子进程单独成组，以后它里面不管生出多少个孙子进程，默认都会继承同一个组号（PGID）。杀的时候按组号杀，就能连根拔起。

把刚才那段最小代码改 3 个地方，就能把进程树彻底关住：

```typescript
import { spawn } from 'node:child_process'

const child = spawn('sh', ['-c', 'sleep 100 &'], {
  // 1. 单独成组：POSIX（macOS / Linux）下让子进程成为独立进程组的组长
  detached: process.platform !== 'win32',
})

setTimeout(() => {
  const pid = child.pid
  if (!pid) return

  // 2. 按组强杀：传入负数 -pid，表示把信号发给整个进程组，而不是单个进程
  try {
    process.kill(-pid, 'SIGTERM')
  } catch {
    // 进程组可能已经提前退出，忽略 ESRCH 等竞争错误
  }

  // 3. 信号升级：先礼后兵，给 500ms 宽限期清理现场，还不退直接 SIGKILL 秒杀
  setTimeout(() => {
    try {
      process.kill(-pid, 'SIGKILL')
    } catch {
      // 同上，整个组都退出了就什么都不用做
    }
  }, 500)
}, 2000)
```

这里有 3 个关键细节：

1. detached: true：在 POSIX 系统（macOS / Linux）下，开启这个选项后，子进程会创建一个新的会话和进程组，自己的 pid 就是这个新组的组长编号（pgid）。之后它派生出的任何孙子进程，都会自动归到这个组里。
2. process.kill(-pid, sig)：在 process.kill() 里传正数 pid 是杀单个进程；传负数 -pid，操作系统就会把信号广播给这整个进程组里的所有成员。
3. SIGTERM -> SIGKILL 升级：先发 SIGTERM 是“礼貌通知退出”，让正常程序有机会保存现场或关掉句柄；但如果遇到死扛着不退的流氓脚本，等一小段宽限期（比如 500ms）后必须补一发 SIGKILL，由内核直接强行终止。

## 四、 对照 DeepSeek Harness 源码：工业级框架还补了哪些细节？

上面 20 行代码已经把核心原理跑通了，但放到真实的生产级 Agent 框架里，还有很多边界坑要处理。我们来看 DeepSeek Harness 的底层包 dsh-subprocess-local（位于 packages/subprocess/subprocess-local/src/spawn.ts）是怎么落地的。

1. 跨平台处理：Windows 没有 POSIX 进程组

在 spawn.ts 里可以看到，创建进程时明确区分了平台：

```typescript
detached: platform !== 'win32',
```

因为 Windows 不支持 POSIX 的 -pid 进程组强杀，所以 spawn.ts 里单独封装了一个 taskkillProcessTree(pid)，直接调用 Windows 自带的树形强杀命令：

```typescript
spawnSync('taskkill', ['/PID', String(pid), '/T', '/F'], { stdio: 'ignore' })
```

其中 /T 代表终止整棵进程树（包括所有子进程），/F 代表强制终止。

2. 组长先死，不代表组里全死了

这是一个非常容易忽略的坑。

在 spawn.ts 的终止逻辑里，发出 SIGTERM 并设好 graceTimer（宽限期过后发 SIGKILL）之后，源码里有一段专门的注释：

graceTimer deliberately NOT cleared: the SIGKILL escalation must be able to reach tree survivors after the direct child settles.

意思是：就算最外层那个直接子进程（sh）已经先退出了，cleanup() 里也故意不去清除 SIGKILL 的定时器。

因为组长死了，不代表组里的孙子进程全都死了。只要定时器还留着，宽限期一到，killGroup(pid, 'SIGKILL') 依然能扫一遍整个进程组，把偷偷活下来的漏网之鱼清干净。

3. 管道被孙子进程占住怎么办？

还有一个隐蔽的卡死点：就算 sh 退出了，如果里面派生的孙子进程继承了标准输出管道（stdout / stderr）一直不关，Node.js 的 close 事件就不会触发，外部的 await 就会永远卡在那里。

spawn.ts 里的处理方式是：当主进程触发 exit 事件后，同样启动一个受 graceMs 限制的 pipeDrainTimer，超时后强制销毁流并结算结果，绝对不让一个失控的后台进程把整个 Agent 主循环拖死。

## 五、 小结与下一步

到这里，我们把沙箱的第一扇门关上了：

- 问题：直接用 spawn() 加超时杀 pid，会让后台子任务逃逸成孤儿进程。
- 解法：detached: true 独立成组 + kill(-pid) 按组发信号 + SIGTERM 到 SIGKILL 升级（并保留升级定时器兜底）。

现在，进程本身是“往外跑”不掉了。

但紧接着一个更现实的问题就摆在眼前：就算进程老老实实被关在组里，只要它在里面执行一句 env（查看系统环境变量），你宿主机里的 DEEPSEEK_API_KEY、云服务密钥和各种 Token 还是会被它一眼看光。

下一篇（EP.03），我们就来看怎么把宿主机的环境变量和密钥挡在沙箱外面。

## 相关页面


