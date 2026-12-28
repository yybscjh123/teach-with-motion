# 参与 Teach with Motion

可以用中文或英文提交反馈。先检索[现有问题](https://github.com/yybscjh123/teach-with-motion/issues)，再用[问题表单](https://github.com/yybscjh123/teach-with-motion/issues/new/choose)说明如何复现。建议附上浏览器与系统、停点序号、按键顺序，或一份最短的自拟计时数组。有改进建议也可直接[写下使用场景](https://github.com/yybscjh123/teach-with-motion/issues/new)。

用虚构数字或自绘示意图演示。请勿上传课堂录音、学生信息、未发表数据或未获授权的课件。

## 本地检查

在仓库根目录执行。Python 3 和 Node.js 22+。计时检查使用内置的 60 秒示例，控制器测试使用模拟时钟。

```sh
python3 .github/check_docs.py
python3 scripts/check_timing.py examples/mean.json --target 60
node --test tests/cue-player.test.cjs
```

## 提交改动

从 `main` 新建分支，每次集中解决一个问题。控制器改动请在同一停点检查前进、回退、暂停和减少动态效果。计时规则改动请附一份正常输入与一个应当报错的例子。

请在 Pull Request 中列出实际运行的命令、结果和尚未验证的环境。涉及使用方式时同步更新[项目说明](../README.md)，涉及第三方材料时保留署名和许可。
