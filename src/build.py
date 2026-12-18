"""Build both entry pages from public, already indexed media and editable sources."""
import argparse
import base64
import hashlib
import json
from pathlib import Path

SRC = Path(__file__).resolve().parent


def read(name):
    return (SRC / name).read_text(encoding="utf-8")


def compact(value):
    # JSON is inlined in <script> elements. Escape any HTML closing tags.
    return json.dumps(value, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")


def check_size(path, expected):
    if path.stat().st_size != expected:
        raise ValueError(f"Media length mismatch: {path}")


def stream_index(site, data, media):
    """Split timestamps for early preloading from decoder and cache metadata."""
    streams = {}
    lead = {}
    for key, config in media["streams"].items():
        song = data["s"][key]
        a, b = song["a"], song["b"]
        stream = {k: v for k, v in config.items() if k != "patch"}
        stream.update(a=a, b=b)
        streams[key] = stream
        groups = []
        lead[key] = [a, b, groups]
        if "patch" in config:
            stream["patch"] = config["patch"]
            stream["blocks"] = []
            for j, group in enumerate(config["blocks"]):
                times = []
                for k, (video, audio, length) in enumerate(group):
                    check_size(site / "quick" / key / f"{j}-{k}.mp4", length)
                    millis = round(audio * 1000)
                    if millis / 1000 != max(video, audio):
                        raise ValueError(f"Unaligned cut {key}/{j}-{k}")
                    times.append(millis)
                    stream["blocks"].append([video, length + stream["init"]])
                groups.append(times)
        else:
            # The opening example and its continuation straddle two original blocks.
            paths = []
            for n, block in enumerate(config["blocks"]):
                slot = block[3] if len(block) > 3 else n
                path = {"start": "opening.mp4", "follow": "follow.mp4"}.get(
                    slot, f"stream/{key}/{slot}.mp4"
                )
                if len(block) > 4:
                    start, end = block[4]
                    if end > (site / path).stat().st_size or start >= end:
                        raise ValueError(f"Invalid byte range in {path}")
                else:
                    check_size(site / path, block[2])
                paths.append(path)
                groups.append([round(block[1] * 1000)])
            lead[key].append(paths)
    return streams, lead


def lesson_cues(lessons):
    result = []
    for lesson in lessons:
        links = lesson[3]
        first_clip = next(link[:3] for link in links if link[0] > 0)
        result.append([first_clip] + [v[:3] if v[0] > 0 else first_clip for v in links])
    return result


def render(site):
    data = json.loads(read("data/research.json"))
    media = json.loads(read("data/media.json"))
    streams, lead = stream_index(site, data, media)
    secondary = {"rows", "f", "rk", "guide"}
    detail = compact({k: v for k, v in data.items() if k in secondary})
    initial = {k: v for k, v in data.items() if k not in secondary}
    initial["rows"] = {}
    digest = hashlib.sha256(detail.encode("utf-8")).hexdigest()[:12]
    library = f"library-{digest}.json"

    css = "".join(read(f"css/{name}.css") for name in ("base", "cloud", "space"))
    # Preserve the original line breaks between the published script sections.
    js = "".join(read(f"js/{name}.js") for name in (
        "state", "cloud-play", "listen", "cloud-cases"
    ))
    js += "\n" + read("js/tabs.js") + "\n\n" + read("js/cloud-reels.js")
    js += "\n\n\n" + read("js/cloud-prefetch.js") + "\n\n" + read("js/share-boot.js")
    cache = read("js/cloud-cache.js") + "\n" + read("js/share-priority.js")
    shell = read("shell.html")
    for marker, value in {
        "EARLY_LEAD": read("js/share-lead.js") + "\n",
        "CLOUD_CACHE": cache,
        "CACHE_ID": media["cacheId"],
        "LEAD_TRACKS": compact(lead),
        "LESSON_TIMES": compact(lesson_cues(data["l"])),
        "MOTION_DATA": compact(streams),
        "STREAM_HEADERS": compact(media["headers"]),
        "INLINE_STYLES": css,
    }.items():
        shell = shell.replace(f"__{marker}__", value)

    # lab.js remains readable separately. The HTML embeds it with the current hash.
    player = js.replace("__DETAIL_PATH__", library)
    body = "<script>const D=" + compact(initial) + ";\n" + player + "\n</script>\n"
    share = shell.replace("__ENTRY_MODE__", "false").replace("__START_PLAYER__", body)
    intro = base64.b64encode((site / "opening.mp4").read_bytes()).decode("ascii")
    body += "<script>introReady(()=>Uint8Array.from(atob('" + intro + "'),x=>x.charCodeAt(0)).buffer)</script>\n"
    home = shell.replace("__ENTRY_MODE__", "true").replace("__START_PLAYER__", body)
    return {"index.html": home, "play/index.html": share, "style.css": css,
            "lab.js": js, library: detail}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--site", type=Path, default=SRC.parent / "site",
                        help="Directory containing the published media files")
    parser.add_argument("--check", action="store_true", help="Compare bytes without writing")
    args = parser.parse_args()
    outputs = render(args.site)
    mismatch = []
    for name, text in outputs.items():
        target = args.site / name
        # Match the original published bytes on every platform.
        content = text.replace("\n", "\r\n").encode("utf-8")
        if args.check:
            if not target.is_file() or target.read_bytes() != content:
                mismatch.append(name)
        else:
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(content)
    if mismatch:
        parser.error("Missing or stale: " + ", ".join(mismatch))
    print("Verified" if args.check else "Built", ", ".join(outputs))


if __name__ == "__main__":
    main()
