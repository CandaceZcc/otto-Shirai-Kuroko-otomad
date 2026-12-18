"""用公开 MP3 试听版在《浮夸》中定位短素材，比较正向与反向匹配。"""

import argparse
import csv
import math
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy.signal import fftconvolve, resample_poly

RATE = 8000
DEFAULT_SITE = Path(__file__).resolve().parents[1] / "site"


def read_sample(site, sample):
    audio, rate = sf.read(site / "samples" / f"{sample}.mp3", always_2d=True)
    divisor = math.gcd(RATE, rate)
    return resample_poly(audio.mean(axis=1), RATE // divisor, rate // divisor)


def locate(recording, energy, clip):
    """计算整段素材在每个起点的归一化互相关，保留系数的符号。"""
    n = len(clip)
    if not 0 < n <= len(recording):
        raise ValueError("素材长度必须大于零且不能超过参照录音")
    centered = clip - clip.mean()
    norm = np.linalg.norm(centered)
    if not norm:
        raise ValueError("素材没有可比的波形变化")
    scale = norm * np.sqrt(np.maximum(energy[n:] - energy[:-n], 0))
    scores = fftconvolve(recording, centered[::-1], mode="valid")
    scores[scale < 1e-8] = 0
    scores /= np.maximum(scale, 1e-8)
    peak = int(np.argmax(np.abs(scores)))
    return peak / RATE, scores[peak]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--site", type=Path, default=DEFAULT_SITE)
    parser.add_argument("ids", type=int, nargs="*", help="素材编号，省略时复查表 22 全部条目")
    args = parser.parse_args()
    with (args.site / "files" / "table-22.csv").open(encoding="utf-8-sig", newline="") as f:
        reference = {int(row["本机ID"]): row for row in csv.DictReader(f)}
    ids = args.ids or list(reference)
    for sample in ids:
        if sample not in reference:
            parser.error(f"素材 {sample} 未列入表 22")
    recording = read_sample(args.site, 30)
    energy = np.r_[0.0, np.cumsum(recording ** 2)]
    matches = 0
    print("编号\t正向 r\t反向 r\t较强方向\t起秒\t与表 22 起点差（毫秒）\t文件名")
    for sample in ids:
        row = reference[sample]
        clip = read_sample(args.site, sample)
        forward = locate(recording, energy, clip)
        reverse = locate(recording, energy, clip[::-1])
        if abs(reverse[1]) > abs(forward[1]):
            direction, start = "倒放", reverse[0]
        else:
            direction, start = "正唱", forward[0]
        offset = 1000 * (start - float(row["30正唱起秒"]))
        matches += direction == row["方向"]
        print(sample, f"{forward[1]:.4f}", f"{reverse[1]:.4f}", direction,
              f"{start:.5f}", f"{offset:+.2f}", row["文件名"], sep="\t")
    print(f"与表 22 方向相同　{matches} / {len(ids)}")


if __name__ == "__main__":
    main()
