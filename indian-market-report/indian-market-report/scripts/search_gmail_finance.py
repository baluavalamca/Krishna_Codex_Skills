#!/usr/bin/env python3
"""Generate Gmail search queries for finance report collection."""

from __future__ import annotations

import argparse
import json
from pathlib import Path


QUERY_GROUPS = {
    "broker_research": [
        "(research OR report OR market outlook OR morning note OR technical) newer:{days}d",
        "(Axis Direct OR ICICI Direct OR HDFC Securities OR Kotak Securities OR Motilal Oswal OR Angel One OR Upstox OR Fyers) newer:{days}d",
    ],
    "ipo": ["(IPO OR allotment OR listing OR subscription OR GMP OR RHP OR DRHP) newer:{days}d"],
    "results": ["(Q4 OR Q3 OR results OR earnings OR dividend OR record date) newer:{days}d"],
    "macro": ["(RBI OR inflation OR CPI OR WPI OR GDP OR PMI OR IIP OR bond yield OR rupee OR USDINR) newer:{days}d"],
    "options": ["(option chain OR OI OR PCR OR max pain OR Nifty options OR Bank Nifty options) newer:{days}d"],
}


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--days", type=int, default=3)
    parser.add_argument("--out", required=True)
    args = parser.parse_args()
    queries = {name: [q.format(days=args.days) for q in group] for name, group in QUERY_GROUPS.items()}
    payload = {
        "days": args.days,
        "queries": queries,
        "privacy_rule": "Use Gmail connector results as private research input. Do not expose email provenance unless user asks.",
    }
    Path(args.out).parent.mkdir(parents=True, exist_ok=True)
    Path(args.out).write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

