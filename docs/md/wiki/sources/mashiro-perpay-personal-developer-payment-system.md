---
title: "娜美知识库（@fhwofjow51260）：PerPay 开源个人开发者收款系统——免挂机监听与免商户签约的支付宝自动化方案"
date: "2026-11-28"
source: "X/Twitter"
author: "娜美知识库 (@fhwofjow51260)"
url: "https://x.com/fhwofjow51260/status/2126649234875371568"
coverImage: "../images/mashiro-perpay-personal-developer-payment-system/001.webp"
---

# 娜美知识库（@fhwofjow51260）：PerPay 开源个人开发者收款系统——免挂机监听与免商户签约的支付宝自动化方案

> 科技博主娜美知识库（@fhwofjow51260）推介了由开发者 Mashiro0619 开源的个人收款系统 PerPay（https://github.com/Mashiro0619/PerPay）。该项目直击个人网站与独立开发项目的变现痛点：无需在安卓手机上常驻挂机 App 监听通知，也无需注册公司签约官方商户接口，仅凭静态支付宝个人收款码收银台与自动化查账对账机制，即可实现安全、低门槛、多网站与多账号支持的自动化出单系统，并全面兼容原生 API 与易支付 V1/V2 协议。

<!-- more -->

## 推文原文

个人开发者收款终于有个开源方案了，不用挂机监听，也不用签约商户！

GitHub 上发现一个项目 PerPay，专门为个人开发者打造的支付宝自动收款系统。

做个人网站、独立开发项目的朋友，值得研究！

https://github.com/Mashiro0619/PerPay

---

## PerPay 系统架构与技术实现亮点

### 1. 传统个人收款的痛点与 PerPay 的破局解法

| 维度 | 传统监听挂机方案 (如挂机宝/Xposed) | 官方企业签约方案 | PerPay 创新架构方案 |
| :--- | :--- | :--- | :--- |
| **设备依赖** | 需常备一台 24 小时开机的安卓手机并保持常驻后台 | 仅需服务器 | 纯服务器端运行，**零手机设备依赖** |
| **稳定性** | 易杀后台、断网断电漏单、常被微信/支付宝风控封号 | 高 | 高，基于服务器定时拉取官方账单对账 |
| **资质门槛** | 个人即可 | 必须营业执照、对公账户、每年商户年审费 | **零资质门槛**，仅需普通个人支付宝账号 |
| **资金流向** | 存在跑路或资金池风险（第四方易支付） | 直达对公 | **款项直达个人支付宝账号**，完全去中心化 |

### 2. 核心功能特性
- **静态收款码收银台**：用户发起订单后，通过金额动态偏移或唯一备注匹配，准确锁定订单归属；
- **多网站与多账号矩阵**：支持绑定多个独立业务网站，由系统自动分流轮询多个支付宝账号，防止单账号频繁收款触发风控；
- **生态协议兼容**：除了提供清晰的原生 RESTful API 外，还无缝兼容易支付 V1/V2 规范，各大开源商城（如 Faka、WordPress、Typecho 等）均可一键即插即用接入；
- **全栈容器化交付**：官方提供 amd64 / arm64 多架构 Docker 镜像，支持在甲骨文云、腾讯云或轻量 VPS 上一键 `docker-compose` 部署。

---

## 系统界面配图

![PerPay 移动端收银台界面](../images/mashiro-perpay-personal-developer-payment-system/001.webp)

*图 1：PerPay 简洁高效的移动端个人扫码收银台*

![PerPay 后台管理与对账控制台](../images/mashiro-perpay-personal-developer-payment-system/002.webp)

*图 2：PerPay 多网站接入、通道管理与自动化账单对账后台*

---

## 关联页面与思考

- 独立开发范式：[[patterns/solo-startup]]（一人公司的最小可行产品启动范式）
- 信息差变现：[[patterns/cross-platform-information-arbitrage]]（跨平台信息差中介模型）
- 开源工具赋能：[[sources/solllin-captae-open-source-video-downloader]]（Captae 本地视频下载器与 Agent 接入）\n