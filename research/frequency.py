"""从逐句听辨表重算投稿覆盖、听辨段数和年度分布。"""

import argparse
import csv
from collections import Counter, defaultdict
from pathlib import Path

DEFAULT_SITE = Path(__file__).resolve().parents[1] / "site"


def load(site, number):
    with (site / "files" / f"table-{number:02}.csv").open(
        encoding="utf-8-sig", newline=""
    ) as f:
        return list(csv.DictReader(f))


def check(label, actual, expected):
    if actual != expected:
        raise SystemExit(f"核对失败　{label}　重算 {actual}，表中 {expected}")


def coverage(cues):
    return len({post for post, start in cues}), len(cues)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--site", type=Path, default=DEFAULT_SITE)
    parser.add_argument("--top", type=int, default=10, help="输出前几组")
    args = parser.parse_args()
    files = load(args.site, 30)
    groups = load(args.site, 29)
    years = {r["编号"]: r["年份"] for r in load(args.site, 2) if r["计数"] == "主榜"}
    family = {r["本机ID"]: r["所属词组"] for r in files}
    by_file = defaultdict(set)
    by_group = defaultdict(set)
    main_cues, attributed = set(), set()

    for row in load(args.site, 28):
        if row["主榜范围"] != "主榜":
            continue
        cue = row["编号"], float(row["起秒"])
        main_cues.add(cue)
        # 《青花瓷》此处多次静音，8506 只供对照原句。
        if cue == ("80", 59.52):
            continue
        for sample in row["本机ID"].split():
            if sample not in family:
                raise SystemExit(f"找不到素材 {sample} 的分组，位置 {cue}")
            by_file[sample].add(cue)
            by_group[family[sample]].add(cue)
            attributed.add(cue)

    check("主榜投稿", {post for post, start in main_cues}, set(years))
    check("素材编号", set(by_file), set(family))
    for row in files:
        key = row["本机ID"]
        check(key, coverage(by_file[key]), (int(row["涉及投稿数"]), int(row["听辨段数"])))

    names = [r["原句或同词组"] for r in groups]
    rank = sorted(by_group, key=lambda g: (-coverage(by_group[g])[0], -len(by_group[g]), g))
    check("分组及排序", rank, names)
    for row in groups:
        group = row["原句或同词组"]
        check(group, coverage(by_group[group]), (int(row["涉及投稿数"]), int(row["涉及听辨段"])))
        members = {k for k, v in family.items() if v == group}
        check(group, members, set(row["候选素材ID"].split()))

    annual = load(args.site, 12)
    check("年度表分组", [r["原句或同词组"] for r in annual], rank)
    for row in annual:
        group = row["原句或同词组"]
        posts = {post for post, start in by_group[group]}
        counts = Counter(years[post] for post in posts)
        for year in set(years.values()):
            check(f"{group} {year}", counts[year], int(row[year]))
        check(f"{group} 合计", len(posts), int(row["合计"]))

    print(f"核对通过　{len(years)} 条主榜投稿，{len(main_cues)} 个主榜听辨段，"
          f"其中 {len(attributed)} 段有计入统计的候选素材")
    print(f"共 {len(by_file)} 个文件，{len(rank)} 个词组")
    print("覆盖投稿\t涉及听辨段\t原句或同词组")
    for name in rank[:max(0, args.top)]:
        print(*coverage(by_group[name]), name, sep="\t")


if __name__ == "__main__":
    main()
