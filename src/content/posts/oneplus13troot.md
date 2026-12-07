---
title: 一加13T-解BL-Root-隐藏环境
published: 2026-12-07
publishedAt: 2026-12-07T01:30:25+08:00
description: '给自己的主力机进行root'
image: ''
tags: [一加13T,解BL,Bootloader,Root,KernelSU,SukiSU,隐藏环境ColorOS,Android,刷机教程]
category: '玩机'
draft: false 
lang: ''
---

# 目录

1. [准备工作](#1-准备工作)
2. [解 BL（Bootloader）](#2-解-blbootloader)
3. [获取官方固件与 init_boot.img](#3-获取官方固件与-init_bootimg)
4. [Root：SukiSU Nova](#4-rootsukisu-nova)
5. [隐藏环境](#5-隐藏环境)
6. [验证](#6-验证)
7. [环境检测](#7-环境检测)

---

## 1. 准备工作

### 电脑环境

- 安装 [platform-tools](https://developer.android.com/studio/releases/platform-tools)（adb / fastboot）。
- 一加/OPPO USB 驱动（或系统自带 WinUSB）。
- 安装[FastbootEnhance](https://github.com/libxzr/FastbootEnhance)。

验证：

```bash
adb version
fastboot --version
adb devices
```

### 手机设置

1. 开启开发者选项，打开“USB 调试”“OEM 解锁”（出厂为ColorOS 16及以上的设备需要“深度测试app”申请解锁）。
2. USB 连接电脑，选择“传输文件”，授权usb调试。

### 需要的文件

| 文件 | 用途 |
|---|---|
| 官方全量包（OFP 或 OTA payload） | 提取 init_boot、救砖、回锁 |
| `SukiSU Nova` | Root 管理器 |
| `月虹一键隐藏模块` | 隐藏Root环境 |

---

## 2. 解 BL（Bootloader）

> 国行出厂为 ColorOS 16及以上的和升级到ColorOS 17要走“深度测试”申请，否则则不需要；国际版/部分版本可直接 fastboot 解锁。解锁会清空数据。

### 申请/打开解锁权限

- 国行：打开“深度测试”App（OPPO 社区/设置内入口），按提示申请解锁资格；通过后按提示进入 fastboot。

### fastboot 解锁

```bash
adb reboot bootloader
fastboot devices
fastboot flashing unlock
```

手机出现确认界面，用音量键选择“UNLOCK”，电源键确认。完成后：

```bash
fastboot reboot
```

### 验证解锁状态

```bash
adb shell getprop ro.boot.verifiedbootstate   # 应为 orange
adb shell getprop ro.boot.flash.locked        # 应为 0
adb shell getprop ro.boot.vbmeta.device_state # 应为 unlocked
```

fastboot 里也可以：

```bash
fastboot getvar unlocked     # yes
fastboot getvar current-slot # a 或 b
```

---

## 3. 获取官方固件与 init_boot.img

### 选择正确的包

- **OFP/MSM 线刷包**：售后/官方工具用，最完整，适合救砖和回锁。
- **OTA 全量包**：`payload.bin` 形式，约 8–9 GB，含 boot/init_boot/dtbo/vbmeta/system/vendor 等，一般不含 persist/userdata。

> 包的安全补丁低于设备实际补丁时，OTA 校验可能拒绝；同 build 或更高最稳。OPPO/一加升级到了C16以上的版本会熔断，别降级会变砖。

### 解出 init_boot

用 FastbootEnhance，payload.bin解包搜索init.boot，勾选允许非完整包导出init.boot。

---

## 4. Root：SukiSU Nova

### 管理器打补丁

1. 安装SukiSU_Nova
2. 打开 SukiSU Nova → 主页 → “安装”/“LKM 模式” → 选择 `init_boot.img` → 生成补丁镜像。
3. 把生成的补丁镜像拉回电脑：

### 刷入补丁镜像

先确认槽位：

```bash
adb shell getprop ro.boot.slot_suffix   # _a 或 _b
```

假设是 `_b`：

```bash
adb reboot bootloader
fastboot devices
fastboot flash init_boot_b kernelsu_patched_xxx.img
fastboot reboot
```

### 验证 Root

打开 SukiSU Nova 后显示工作中则完成Root。

## 5. 隐藏环境

### SukiSU Nova

- 开启隐藏SELinux修改

### 月虹一键隐藏模块

详情见[酷安@月虹](https://www.coolapk.com/feed/74901050?s=MDBkOWRkMzEyYjU0NmU0ZzZiMTY4YTNlega1673)

---

## 6. 验证

### KeyAttestation（看 TEE 真实状态）

安装[KeyAttestation](https://github.com/vvb2060/KeyAttestation)，打开：

- 证书链正常、制造商/型号正确。
- “引导加载程序已锁定” → 隐藏生效。
- “未知根证书”不一定是坏事，取决于 App 的信任库版本。

### Play Integrity API Checker

- 先保证网络能到 Google
- 查看三项：`MEETS_BASIC_INTEGRITY` / `MEETS_DEVICE_INTEGRITY` / `MEETS_STRONG_INTEGRITY`是否全绿。
- `INTERNAL_ERROR (-100)`：请求没通/代理分流/设备未认证，不是判定结果。

### 7. 环境检测

[春秋Native Check](https://mingzun09.github.io/Chunqiu-Detector-Problem-solution/#/)