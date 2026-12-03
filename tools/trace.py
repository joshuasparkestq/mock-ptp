#!/usr/bin/env python3
"""Build docs/traceability.md from the front matter of requirement, design and story records.

Standard library only. Run from anywhere: python3 tools/trace.py
"""
import datetime
import pathlib
import re
import subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "docs" / "traceability.md"


def front_matter(path):
    """Read simple YAML front matter: `key: value` and `key: [a, b]` lines."""
    text = path.read_text(encoding="utf-8")
    match = re.match(r"^---\n(.*?)\n---", text, re.S)
    data = {}
    if not match:
        return data
    for line in match.group(1).splitlines():
        if ":" not in line or line.startswith((" ", "\t", "#")):
            continue
        key, value = line.split(":", 1)
        value = value.strip()
        if value.startswith("[") and value.endswith("]"):
            data[key.strip()] = [v.strip() for v in value[1:-1].split(",") if v.strip()]
        else:
            data[key.strip()] = value
    return data


def as_list(value):
    if isinstance(value, list):
        return value
    return [value] if value else []


def load(folder, prefix):
    records = {}
    for path in sorted((ROOT / folder).glob(f"{prefix}-*.md")):
        data = front_matter(path)
        if data.get("id"):
            data["_file"] = path.relative_to(ROOT).as_posix()
            records[data["id"]] = data
    return records


def short_commit():
    try:
        result = subprocess.run(
            ["git", "rev-parse", "--short", "HEAD"],
            cwd=ROOT, capture_output=True, text=True, check=True,
        )
        return result.stdout.strip()
    except (subprocess.CalledProcessError, FileNotFoundError):
        return "uncommitted"


def live(records):
    return {k: v for k, v in records.items() if v.get("status") != "withdrawn"}


def main():
    reqs = load("requirements", "REQ")
    designs = load("design/solution", "SD")
    stories = load("stories", "US")

    # Links can be recorded on either side, so read both directions.
    req_to_sd = {rid: set(as_list(r.get("design"))) for rid, r in reqs.items()}
    for sid, sd in designs.items():
        for rid in as_list(sd.get("requirements")):
            req_to_sd.setdefault(rid, set()).add(sid)

    sd_to_us = {sid: set(as_list(sd.get("stories"))) for sid, sd in designs.items()}
    for uid, us in stories.items():
        for sid in as_list(us.get("design")):
            sd_to_us.setdefault(sid, set()).add(uid)

    lines = [
        "# Traceability matrix",
        "",
        f"Generated from main at commit {short_commit()} on {datetime.date.today().isoformat()}. "
        "Do not edit by hand: run `python3 tools/trace.py`.",
        "",
        "| Requirement | Title | Status | Design | Stories |",
        "| --- | --- | --- | --- | --- |",
    ]
    for rid in sorted(reqs):
        req = reqs[rid]
        sds = sorted(req_to_sd.get(rid, set()))
        uss = sorted({u for s in sds for u in sd_to_us.get(s, set())})
        lines.append(
            f"| {rid} | {req.get('title', '')} | {req.get('status', '')} | "
            f"{', '.join(sds) or 'none'} | {', '.join(uss) or 'none'} |"
        )

    no_design = [r for r in sorted(live(reqs)) if not req_to_sd.get(r)]
    no_stories = [s for s in sorted(live(designs)) if not sd_to_us.get(s)]
    orphan_stories = [u for u in sorted(live(stories)) if not as_list(stories[u].get("design"))]

    lines += ["", "## Gaps", ""]
    lines.append(f"- Requirements with no design record: {', '.join(no_design) or 'none'}")
    lines.append(f"- Design records with no stories: {', '.join(no_stories) or 'none'}")
    lines.append(f"- Stories with no design record: {', '.join(orphan_stories) or 'none'}")
    lines.append("")

    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text("\n".join(lines), encoding="utf-8")
    print(f"Wrote {OUT.relative_to(ROOT)}: {len(reqs)} requirements, "
          f"{len(designs)} design records, {len(stories)} stories.")


if __name__ == "__main__":
    main()
