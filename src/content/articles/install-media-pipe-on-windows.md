---
title: "在 Windows 上安装 MediaPipe"
description: "本文介绍如何在 Windows 系统上安装 MediaPipe 库，以便进行计算机视觉和机器学习相关的开发工作。"
author: "Jimmy Xu"
date: 2023-08-11
tags:
  - "Tips"
---
## 安装指南

[官方指南](https://google.github.io/mediapipe/getting_started/install.html)

## 注意步骤

### 第三步

```shell
Install Pip and installing NumPy with Pip
```

### 第六步 Set Bazel variables

```shell
#If installed Microsoft Visual Studio 2019 Professional

BAZEL_VS=C:\Program Files (x86)\Microsoft Visual Studio\2019\Professional
BAZEL_VC=C:\Program Files (x86)\Microsoft Visual Studio\2019\Professional\VC
find BAZEL_VC_FULL_VERSION on path C:\Program Files (x86)\Microsoft Visual Studio\2019\Professional\VC\Tools\MSVC
find BAZEL_WINSDK_FULL_VERSION on path C:\Program Files (x86)\Windows Kits\10\Include
```

## 遇到的问题

### can not open “windows.h”: No such file or directory

Install windows 10 sdk and rename Windows.h to windows.h

Path of "Windows.h" is C:\\Program Files (x86)\\Windows Kits\\10\\Include\\10.0.19041.0\\um

### building with VPN

build with --batch tag

https://github.com/bazelbuild/bazel/issues/3602
