---
title: "在 Omarchy 中更新 Antigravity IDE 遇到的问题"
description: "记录在 Omarchy 中更新 Antigravity IDE 遇到的问题以及解决方法。"
author: "Jimmy Xu"
date: 2026-11-27
tags:
  - "Omarchy"
  - "Error"
---
## 遇到问题

在更新 Omarchy 的过程中，提示报错

```bash
Update AUR packages :: 
正在搜索 AUR 更新... -> 找不到 AUR 包 openssl-3 (required by: antigravity-ide) 
-> 标记为过时的 AUR 软件包: android-studio antigravity-ide 
:: 2 软件包 将被升级/安装。 
2 aur/antigravity-ide 2.7.0-1 -> 2.8.0-1 [1d23h] 
1 aur/jdk17-temurin 17.0.21.u9-1 -> 17.0.21.1.u2-1 [6d11h] 
==> 要排除的包: (示例: "1 2 3", "1-3", "^4" 或软件库名称) 
-> 排除软件包可能会导致不完整的升级并破坏系统 
==> 
-> could not find all required packages: openssl-3 Something went wrong during the update! 
Please review the output above carefully, correct the error, and retry the update. 
If you need assistance, get help from the community at https://omarchy.org/discord
```

## 分析问题

无法找到 openssl-3 这个必要的包。

因为 Arch Linux 官方仓库和 AUR 里根本没有名为 openssl-3 的软件包。默认的 openssl 包本身就是 3.x 版本，只是不用 openssl-3 命名。

确认在系统里已经装好了等效的 openssl

```bash
pacman -Qi openssl
```

## 解决问题

在本地构建 antigravity-ide 时把 PKGBUILD 里的 openssl-3 改成 openssl 即可。

1. 拉取最新的 AUR 构建文件

```bash
rm -rf /tmp/antigravity-ide && cd /tmp && yay -G antigravity-ide && cd antigravity-ide
```

验证：终端提示克隆完成，当前路径位于 /tmp/antigravity-ide。

2. 将依赖中的 openssl-3 替换为 openssl

```bash
sed -i 's/openssl-3/openssl/g' PKGBUILD
```

验证：运行 grep depends PKGBUILD，确认输出中显示的是 'openssl' 而不是 'openssl-3'。

3. 本地打包并安装

```bash
makepkg -si && rm -rf /tmp/antigravity-ide
```

验证：编译与安装无报错结束，启动 Antigravity IDE 即可正常使用
