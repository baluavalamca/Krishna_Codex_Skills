#!/usr/bin/env python3
"""Create a refresh plan for official card and offer sources.

The script does not scrape by default. It identifies stale or missing local data
and lists the official URLs that should be checked before giving advice.
"""

from __future__ import annotations

import argparse
import json
from datetime import date, datetime
from pathlib import Path


CARD_FRESH_DAYS = 7
OFFER_FRESH_DAYS = 3


def parse_date(value: str | None) -> date | None:
    if not value:
        return None
    try:
        return datetime.strptime(value, "%Y-%m-%d").date()
    except ValueError:
        return None


def days_old(value: str | None, today: date) -> int | None:
    parsed = parse_date(value)
    if parsed is None:
        return None
    return (today - parsed).days


def load_json(root: Path, rel: str) -> dict:
    return json.loads((root / rel).read_text(encoding="utf-8"))


def build_plan(root: Path, today: date) -> dict:
    registry = load_json(root, "data/issuer-source-registry.json")
    card_master = load_json(root, "data/credit-card-master.json")
    offer_master = load_json(root, "data/offer-master.json")

    card_age = days_old(card_master.get("last_updated_on"), today)
    offer_age = days_old(offer_master.get("last_updated_on"), today)

    needs_card_refresh = card_age is None or card_age > CARD_FRESH_DAYS or not card_master.get("cards")
    needs_offer_refresh = offer_age is None or offer_age > OFFER_FRESH_DAYS or not offer_master.get("offers")

    sources: list[dict] = []
    for issuer in registry.get("issuers", []):
        if needs_card_refresh:
            for key in ["card_pages", "mitc_pages", "fees_pages", "reward_terms_pages"]:
                for url in issuer.get(key, []):
                    sources.append(
                        {
                            "issuer_name": issuer.get("issuer_name"),
                            "source_kind": key,
                            "url": url,
                            "reason": "card_data_stale_or_empty",
                        }
                    )
        if needs_offer_refresh:
            for url in issuer.get("offer_pages", []):
                sources.append(
                    {
                        "issuer_name": issuer.get("issuer_name"),
                        "source_kind": "offer_pages",
                        "url": url,
                        "reason": "offer_data_stale_or_empty",
                    }
                )

    return {
        "today": today.isoformat(),
        "card_master_last_updated_on": card_master.get("last_updated_on"),
        "offer_master_last_updated_on": offer_master.get("last_updated_on"),
        "needs_card_refresh": needs_card_refresh,
        "needs_offer_refresh": needs_offer_refresh,
        "official_sources_to_check": sources,
    }


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--skill-root", default=".")
    parser.add_argument("--today", default=date.today().isoformat())
    args = parser.parse_args()

    today = parse_date(args.today)
    if today is None:
        raise SystemExit("--today must use YYYY-MM-DD")

    plan = build_plan(Path(args.skill_root).resolve(), today)
    print(json.dumps(plan, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
