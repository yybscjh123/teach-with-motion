"""检查手动放映课件的排练预算。输入为 JSON 停点数组，时间单位为秒。"""
import argparse
import json
import math
import re
from pathlib import Path


def validate(cues, target):
    if not isinstance(cues, list) or not cues:
        raise ValueError("请输入至少一个停点组成的数组")
    if not math.isfinite(target) or target <= 0:
        raise ValueError("目标时长应为正数")
    total = motion = wait = 0
    peaks, problems, tips = [], [], []
    for i, cue in enumerate(cues, 1):
        if not isinstance(cue, dict):
            raise ValueError(f"第 {i} 镜需要一个对象")
        fields = [cue.get(k) for k in ("seconds", "motion", "wait")]
        if not all(type(x) in (float, int) and math.isfinite(x) and x >= 0 for x in fields):
            raise ValueError(f"第 {i} 镜的 seconds、motion 和 wait 都要填写非负秒数")
        secs, move, rest = fields
        say = cue.get("speech")
        if not isinstance(say, str) or secs <= 0:
            raise ValueError(f"第 {i} 镜需正时长和 speech 字符串，纯停顿写空字符串")
        room = round(secs - move - rest, 6)
        units = len(re.findall(r"[\u3400-\u9fff]|[A-Za-z]+|[0-9]", say))
        if room < 0 or (room == 0 and say.strip()):
            problems.append(f"第 {i} 镜没有足够的口播或操作时间")
        elif room and units * 60 > room * 220:
            tips.append(f"第 {i} 镜约 {units * 60 / room:.0f} 字/分钟，请实读后酌减")
        peak = cue.get("peak", "")
        if not isinstance(peak, str):
            raise ValueError(f"第 {i} 镜 peak 应为短名或省略")
        if peak.strip():
            peaks.append((i, peak.strip()))
        print(f"{i:02d}   {total:g} – {total + secs:g} s    口播 {room:g} s    {peak}")
        total += secs
        motion += move
        wait += rest
    if abs(total - target) > 0.05:
        problems.append(f"总长与目标相差 {total - target:+g} 秒")
    if not (2 <= len(peaks) <= 3) or len(set(k for _, k in peaks)) != len(peaks):
        problems.append("请在 2 或 3 个独立的高潮落点各标一个不同的短名")
    if any(b[0] - a[0] == 1 for a, b in zip(peaks, peaks[1:])):
        tips.append("高潮在相邻两镜，请确认有读图或提问的停顿")
    print(f"总长 {total:g} 秒 = 口播 {total-motion-wait:g} + 运镜 {motion:g} + 等待 {wait:g}")
    for msg in tips:
        print("提示 ·", msg)
    for msg in problems:
        print("请修改 ·", msg)
    return not problems


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("file", type=Path)
    parser.add_argument("--target", required=True, type=float, help="计划总秒数")
    args = parser.parse_args()
    try:
        ok = validate(json.loads(args.file.read_text(encoding="utf-8-sig")), args.target)
    except (OSError, ValueError, OverflowError) as err:
        parser.error(str(err))
    raise SystemExit(0 if ok else 1)
