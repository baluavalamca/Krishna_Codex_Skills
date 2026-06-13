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
    {"name": "NSE Public Issues / IPO", "url": "https://www.nseindia.com/market-data/public-issues-initial-public-offering-ipo", "sections": ["ipo_current", "ipo_forthcoming", "rhp_links"]},
    {"name": "NSE Offer Documents", "url": "https://www.nseindia.com/companies-listing/corporate-filings-offer-documents", "sections": ["rhp", "prospectus", "final_listing_documents"]},
    {"name": "NSE Summary Documents", "url": "https://www.nseindia.com/companies-listing/corporate-filings-summary-documents", "sections": ["basis_of_allotment", "issue_summary", "final_listing_documents"]},
    {"name": "BSE Public Issues", "url": "https://www.bseindia.com/publicissue.html", "sections": ["ipo_current", "ipo_forthcoming", "sme_issues", "mainboard_issues"]},
    {"name": "SEBI Public Issues Filings", "url": "https://www.sebi.gov.in/filings/public-issues.html", "sections": ["drhp", "rhp", "final_offer_documents"]},
    {"name": "KFintech IPO Status", "url": "https://ipostatus.kfintech.com/", "sections": ["allotment_status", "manual_verify_if_js_or_captcha"]},
    {"name": "MUFG Intime / Link Intime", "url": "https://in.mpms.mufg.com/", "sections": ["allotment_status", "manual_verify_if_js_or_captcha"]},
    {"name": "Bigshare", "url": "https://www.bigshareonline.com/", "sections": ["allotment_status", "manual_verify_if_js_or_captcha"]},
    {"name": "Moneycontrol IPO", "url": "https://www.moneycontrol.com/ipo/", "sections": ["ipo_open", "ipo_upcoming", "ipo_closed", "ipo_listed", "subscription", "dates", "registrar_links"], "source_tier": "practical_aggregator"},
    {"name": "Chittorgarh IPO", "url": "https://www.chittorgarh.com/", "sections": ["ipo_calendar", "subscription", "registrar_links", "sme_mainboard_split", "gmp_context"], "source_tier": "practical_aggregator"},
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
