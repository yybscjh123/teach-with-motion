<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./.github/art/cover-dark.png">
  <img width="100%" src="./.github/art/cover-light.png" alt="Teach with Motion · 教师掌控节奏的互动微课">
</picture>

**两份报告的平均值都是 6，背后的组成也一样吗？**

先让学生猜，再由老师按键揭晓。Teach with Motion 把课件、论文图或分析流程编成分镜、口播和可手动放映的离线 HTML 微课。

<sub>Turn a figure into a teacher-led lesson. Pause for a prediction, reveal the evidence and rehearse each cue.</sub>

[看分镜](#同一个平均值) · [试跑一分钟排练](#一分钟排练) · [安装与使用](#安装与使用) · [放映控制](assets/cue-player.js) · [反馈](#反馈与贡献)

## 同一个平均值

![甲由 40 和 20 组成，乙由 4 和 56 组成。两边各分成十份后，每份都是 6。](references/signal.jpg)

第一停，遮住来源，请学生预测两份读数。第二停，展开甲的 **40 + 20** 和乙的 **4 + 56**。两边各有 60 个单位，均分成 10 份都得到 6。最后回到开场，问学生还需要什么信息才能判断哪部分贡献更多。

这组数字是构造的教学示例。镜头拆解见[导演说明](references/direction.md)。

## 一分钟排练

在仓库根目录用 Python 3 运行随附的[五段口播与停点](examples/mean.json)，无需联网或安装其他依赖。

```sh
python3 scripts/check_timing.py examples/mean.json --target 60
```

| 口播 | 运镜 | 等答 | 合计 |
| --- | --- | --- | --- |
| 33 秒 | 12 秒 | 15 秒 | 60 秒 |

把示例里的 `wait` 改长，再看相应镜头还剩几秒口播。计时工具检查时长分配、高潮间隔和估计语速，课堂节奏仍需实读确认。

## 从一张卡片到整座数据库

![从单条处理记录拉远到 CMap 矩阵，追踪原始卡片对应的一列](references/apple.jpg)

先读一张处理记录，再拉远看见相邻记录。等相机升到俯视位置，请学生在矩阵里找回最初那一列。两组图片均为镜头参考，下载包中还包含放映控制器和计时工具。

## 安装与使用

[下载仓库](https://github.com/yybscjh123/teach-with-motion/archive/refs/heads/main.zip)，解压后把含有 [SKILL.md](SKILL.md) 的目录命名为 `teach-with-motion`，完整导入支持 Agent Skills 的工具。

> `$teach-with-motion` 我要给大二学生讲 PCA，想用四分钟讨论两团点分开能说明什么。稍后发图和分组说明，材料齐了先给我三种讲法。

选定讲法后标出想停下来提问的位置。核对分镜与口播，确认制作后，由具备编程和文件输出能力的助手生成离线 HTML。使用已脱敏、有权分享的课件和图片。

| 默认按键 | 放映动作 |
| --- | --- |
| 空格、→ | 前进或完成当前镜头 |
| ← | 回退 |
| P | 暂停或继续 |
| R | 回到开头 |

[控制器接入说明](assets/cue-player.js) · [制作指南](references/production.md) · [证据核查](references/evidence.md) · v1.1

## 反馈与贡献

放映问题请注明浏览器、当时的停点和按键顺序。使用自拟数字复现即可，避免提供学生信息和未公开研究材料。 [反馈问题](https://github.com/yybscjh123/teach-with-motion/issues/new/choose) · [本地检查与贡献说明](.github/CONTRIBUTING.md) · [自动检查记录](https://github.com/yybscjh123/teach-with-motion/actions/workflows/checks.yml)
