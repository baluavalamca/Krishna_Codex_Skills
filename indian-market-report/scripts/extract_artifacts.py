#!/usr/bin/env python3
"""Extract downloadable artifacts from fetched Telegram data."""

from __future__ import annotations

import argparse
import json
import re
import urllib.request
from pathlib import Path


DOC_RE = re.compile(r"\.(pdf|docx|xlsx|pptx)(?:\?|$)", re.I)


def download(url: str, target: Path) -> bool:
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=40) as response:
            target.write_bytes(response.read())
        return True
    except Exception:
        return False


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", required=True)
    parser.add_argument("--out-dir", required=True)
    parser.add_argument("--manifest", required=True)
    args = parser.parse_args()

    data = json.loads(Path(args.input).read_text(encoding="utf-8"))
    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    extracted = []
    unread_images = 0

    for channel, payload in data.get("channels", {}).items():
        for post in payload.get("posts", []):
            post_key = post["post"].replace("/", "_")
            if post.get("image_url"):
                suffix = Path(post["image_url"].split("?", 1)[0]).suffix or ".jpg"
                target = out_dir / f"{post_key}{suffix}"
                status = "downloaded" if download(post["image_url"], target) else "download_failed"
                unread_images += 1
                extracted.append(
                    {
                        "channel": channel,
                        "post": post["post"],
                        "url": post["url"],
                        "artifact_type": "image",
                        "source_url": post["image_url"],
                        "path": str(target) if target.exists() else "",
                        "text": "",
                        "status": status,
                        "confidence": "low",
                        "notes": "Image downloaded; OCR/image understanding required before using as high-confidence evidence.",
                    }
                )
            for link in post.get("links", []):
                if DOC_RE.search(link):
                    suffix = Path(link.split("?", 1)[0]).suffix
                    target = out_dir / f"{post_key}_{len(extracted)}{suffix}"
                    status = "downloaded" if download(link, target) else "download_failed"
                    extracted.append(
                        {
                            "channel": channel,
                            "post": post["post"],
                            "url": post["url"],
                            "artifact_type": suffix.lstrip(".").lower(),
                            "source_url": link,
                            "path": str(target) if target.exists() else "",
                            "text": "",
                            "status": status,
                            "confidence": "medium" if status == "downloaded" else "low",
                            "notes": "Use document/PDF tools to extract text before final report.",
                        }
                    )
    manifest = {
        "input": args.input,
        "artifact_count": len(extracted),
        "unread_image_count": unread_images,
        "artifacts": extracted,
    }
    Path(args.manifest).parent.mkdir(parents=True, exist_ok=True)
    Path(args.manifest).write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

