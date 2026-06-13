#!/usr/bin/env python3
"""Create an official-source collection checklist for a report window."""

from __future__ import annotations

import argparse
import datetime as dt
import json
from pathlib import Path


SOURCES = [
    {"name": "NSE India", "url": "https://www.nseindia.com/", "sections": ["indices", "holidays", "option_chain", "corporate_announcements"]},
    {"name": "BSE India", "url": "https://www.bseindia.com/", "sections": ["filings", "announcements", "corporate_actions", "holidays"]},
    {"name": "SEBI", "url": "https://www.sebi.gov.in/", "sections": ["circulars", "ipo", "research_analyst_rules"]},
    {"name": "RBI", "url": "https://www.rbi.org.in/", "sections": ["policy", "rates", "macro", "exchange_rates"]},
]


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--date", required=True)
    parser.add_argument("--out", required=True)
    args = parser.parse_args()
    payload = {
        "report_date": args.date,
        "generated_at_utc": dt.datetime.now(dt.timezone.utc).isoformat(),
        "status": "checklist",
        "note": "Use official/public tools or browser fetches to populate these authoritative sections. Telegram/news cannot override these sources.",
        "sources": SOURCES,
    }
    Path(args.out).parent.mkdir(parents=True, exist_ok=True)
    Path(args.out).write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

