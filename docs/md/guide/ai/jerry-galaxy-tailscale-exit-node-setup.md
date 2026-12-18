---
title: "用 Tailscale + 家庭 Exit Node 统一多设备代理出口"
author: "Jerry Xiong (@Jerry_Galaxy)"
date: "2026-12-17"
source: "X (Twitter)"
url: "https://x.com/Jerry_Galaxy/status/2133508839815492079"
tags: ["网络","代理","tailscale","exit-node","效率"]
---

# 用 Tailscale + 家庭 Exit Node 统一多设备代理出口

> **作者**：Jerry Xiong (@Jerry_Galaxy)  
> **原文链接**：https://x.com/Jerry_Galaxy/status/2133508839815492079  
> **发布日期**：2026-12-17  
> **摘要**：2027之前你应该掌握的一个重要技能，卸载手机上的小火箭和Clash，卸载笔记本上的代理客户端，所有设备安装tailscale组成私网，将你家里闲置PC/Mac盘活成你所有设备的网络出口，只在家里PC/Mac一个地方配置代理客户端V2rayN/Clash，一个地方维护分流策略，其他设备唯一要做的就是启动tailscale官方客户端并设置家里机器为唯一的Exit Node。

你将得到什么？手机和笔记本续航大幅增加，手机和笔记本不用维护分流规则，你全部设备随时上外网并访问家里服务，所有设备出口IP统一，这是下一代多设备上网方案。如果你还在为每一台设备都安装代理客户端并维护规则，我不想跟你讲话。

---

2027之前你应该掌握的一个重要技能，卸载手机上的小火箭和Clash，卸载笔记本上的代理客户端，所有设备安装tailscale组成私网，将你家里闲置PC/Mac盘活成你所有设备的网络出口，只在家里PC/Mac一个地方配置代理客户端V2rayN/Clash，一个地方维护分流策略，其他设备唯一要做的就是启动tailscale官方客户端并设置家里机器为唯一的Exit Node。

你将得到什么？手机和笔记本续航大幅增加，手机和笔记本不用维护分流规则，你全部设备随时上外网并访问家里服务，所有设备出口IP统一，这是下一代多设备上网方案。如果你还在为每一台设备都安装代理客户端并维护规则，我不想跟你讲话。

![image](https://pbs.twimg.com/media/HZu-bdWbsAAAMY4.jpg?name=orig)
