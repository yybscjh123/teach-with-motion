# 生信课的互动导演 · Teach with Motion

把一页课件、一幅论文图或一段分析流程，编成由教师掌控节奏的互动微课。

## 开始使用

下载并解压仓库，将含有 SKILL.md 的整个目录命名为 `teach-with-motion`，按所用 AI 工具的 Skill 导入方式加载。保留目录结构。

> 我给大二生信学生讲 PCA，想用四分钟讨论两团点分开能说明什么。稍后发图和分组说明，材料发齐后请先给三种讲法。

选中一条故事后，告诉 AI 喜欢的画面和课堂上需要停顿的位置。审阅完整分镜和口播后，再明确确认制作。生成离线 HTML 需要支持编程和文件输出的工具。只使用已脱敏且可分享的材料。

## 两种镜头思路

一张处理记录如何变成 CMap 中的一列？

![The Apple Paradox](references/apple.jpg)

为什么两组不同的信号能得到同一个均值？

![The Vanishing Signal](references/signal.jpg)

## 随附工具

- [放映控制](assets/cue-player.js) 支持逐步前进、回退、暂停与投票。
- [排练计时](scripts/check_timing.py) 核对口播、运镜和等答时间。输入示例见[导演说明](references/direction.md)。

版本 v1.1 · 本仓库收录教学 Skill 和镜头参考图。