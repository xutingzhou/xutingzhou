---
title: "React Datepicker 设置中文"
description: "在 React 项目中使用 react-datepicker 并设置为中文显示。"
author: "Jimmy Xu"
date: 2023-08-10
tags:
  - "React"
---
[React Datepicker](https://reactdatepicker.com/)

```typescript
import DatePicker, { registerLocale } from "react-datepicker";
import zhCN from "date-fns/locale/zh-CN"; // the locale you want
registerLocale("zhCN", zhCN);

<DatePicker
    dateFormat="yyyy-MM-dd"
    locale="zhCN"
    ...
/>
```
