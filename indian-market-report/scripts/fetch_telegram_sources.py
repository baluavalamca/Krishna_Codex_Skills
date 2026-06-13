#!/usr/bin/env python3
"""Fetch public Telegram preview posts for Indian market reports."""

from __future__ import annotations

import argparse
import datetime as dt
import html
import json
import re
import sys
import time
import urllib.request
from pathlib import Path


DEFAULT_CHANNELS = [
    "daytradertelugu",
    "moneycontrolcom",
    "ndtvprofitnews",
    "livemint",
    "bsindiaofficial",
    "fyersofficial",
    "investyadnya",
    "indextradingnitin",
    "moneypurseadv",
    "KotakNeo",
    "TheOfficialUpstox",
    "Official_AngelOne",
    "zerodhain",
    "OfficialHDFCsecurities",
    "growwhq",
    "stockedgeapp",
    "cnbc_tv18",
    "HinduBusinessLine",
    "Bloomberg",
    "motilaloswalofficial",
    "ICICIdirectofficial",
    "ZerodhaPulse",
]


def parse_date(value: str) -> dt.date:
    return dt.date.fromisoformat(value)


def ist_window(day: dt.date) -> tuple[dt.datetime, dt.datetime]:
    start_ist = dt.datetime.combine(day, dt.time.min, dt.timezone(dt.timedelta(hours=5, minutes=30)))
    end_ist = start_ist + dt.timedelta(days=1)
    return start_ist.astimezone(dt.timezone.utc), end_ist.astimezone(dt.timezone.utc)


def fetch_url(url: str) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=30) as response:
        return response.read().decode("utf-8", errors="replace")


def clean_text(raw: str) -> str:
    raw = re.sub(r"<br\s*/?>", "\n", raw, flags=re.I)
    raw = re.sub(
        r'<a [^>]*href="([^"]+)"[^>]*>(.*?)</a>',
        lambda m: f"{html.unescape(strip_tags(m.group(2)))} ({html.unescape(m.group(1))})",
        raw,
        flags=re.S | re.I,
    )
    return html.unescape(strip_tags(raw)).strip()


def strip_tags(raw: str) -> str:
    return re.sub(r"<[^>]+>", "", raw)


def parse_posts(source: str) -> list[dict]:
    blocks = re.findall(
        r'(?s)<div class="tgme_widget_message_wrap.*?(?=<div class="tgme_widget_message_wrap|</section>)',
        source,
    )
    posts: list[dict] = []
    for block in blocks:
        post_match = re.search(r'data-post="([^"]+)"', block)
        dt_match = re.search(r'datetime="([^"]+)"', block)
        if not post_match or not dt_match:
            continue
        text_match = re.search(r'(?s)<div class="tgme_widget_message_text[^>]*>(.*?)</div>', block)
        photo_match = re.search(r"background-image:url\('([^']+)'\)", block)
        hrefs = [html.unescape(x) for x in re.findall(r'href="([^"]+)"', block)]
        post_id = post_match.group(1)
        msg_id = int(post_id.rsplit("/", 1)[-1])
        posts.append(
            {
                "post": post_id,
                "msg_id": msg_id,
                "url": f"https://t.me/{post_id}",
                "datetime_utc": dt_match.group(1),
                "text": clean_text(text_match.group(1)) if text_match else "",
                "image_url": photo_match.group(1) if photo_match and photo_match.group(1).startswith("http") else "",
                "links": sorted(set(hrefs)),
            }
        )
    return posts


def fetch_channel(handle: str, start: dt.datetime, end: dt.datetime, pages: int, delay: float) -> dict:
    seen: set[str] = set()
    posts: list[dict] = []
    before: int | None = None
    status = "ok"
    for page in range(pages):
        url = f"https://t.me/s/{handle}" + (f"?before={before}" if before else "")
        try:
            parsed = parse_posts(fetch_url(url))
        except Exception as exc:  # noqa: BLE001
            status = f"fetch_error:{type(exc).__name__}:{exc}"
            break
        if not parsed:
            status = "no_public_posts_or_invalid_handle" if page == 0 else status
            break
        for post in parsed:
            if post["post"] not in seen:
                seen.add(post["post"])
                posts.append(post)
        oldest = min(dt.datetime.fromisoformat(p["datetime_utc"].replace("Z", "+00:00")) for p in parsed)
        before = min(p["msg_id"] for p in parsed)
        if oldest < start:
            break
        time.sleep(delay)
    window_posts = []
    for post in posts:
        when = dt.datetime.fromisoformat(post["datetime_utc"].replace("Z", "+00:00"))
        if start <= when < end:
            window_posts.append(post)
    window_posts.sort(key=lambda p: p["datetime_utc"])
    return {
        "handle": handle,
        "status": status,
        "count": len(window_posts),
        "image_only_count": sum(1 for p in window_posts if p.get("image_url") and not p.get("text")),
        "posts": window_posts,
    }


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--date", required=True, help="Asia/Kolkata report date, YYYY-MM-DD")
    parser.add_argument("--channels", nargs="*", default=DEFAULT_CHANNELS)
    parser.add_argument("--pages", type=int, default=20)
    parser.add_argument("--delay", type=float, default=0.2)
    parser.add_argument("--out", required=True)
    args = parser.parse_args()

    day = parse_date(args.date)
    start, end = ist_window(day)
    result = {
        "report_date": args.date,
        "timezone": "Asia/Kolkata",
        "window_utc": {"start": start.isoformat(), "end": end.isoformat()},
        "generated_at_utc": dt.datetime.now(dt.timezone.utc).isoformat(),
        "channels": {},
    }
    for handle in args.channels:
        result["channels"][handle] = fetch_channel(handle, start, end, args.pages, args.delay)
        print(handle, result["channels"][handle]["status"], result["channels"][handle]["count"], file=sys.stderr)
    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

