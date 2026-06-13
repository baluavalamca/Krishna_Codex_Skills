#!/usr/bin/env python3
"""Convert collected source posts into structured market cells."""

from __future__ import annotations

import argparse
import datetime as dt
import json
import re
from pathlib import Path


SECTION_KEYWORDS = [
    ("options_data", ["option", "oi", "pcr", "max pain", "call", "put", "expiry"]),
    ("ipo_allotment_listing_tracker", ["ipo", "allotment", "listing", "sebi nod", "drhp", "rhp"]),
    ("exchange_filings_corporate_announcements", ["board", "dividend", "record date", "fund raising", "order", "acquisition", "nclt", "filing"]),
    ("metals_commodities", ["crude", "gold", "silver", "steel", "aluminium", "alumina", "nalco", "copper", "commodity"]),
    ("currency_rates_macro", ["rupee", "dollar", "usd", "forex", "yield", "inflation", "rbi", "cpi", "wpi", "gdp", "pmi"]),
    ("results_tracker", ["q1", "q2", "q3", "q4", "profit", "revenue", "ebitda", "margin", "results"]),
    ("fii_dii_flows", ["fii", "dii", "foreign investor", "domestic investor"]),
    ("global_markets", ["us market", "s&p", "nasdaq", "dow", "iran", "trump", "china", "brent", "global"]),
]

POSITIVE = ["surge", "jump", "gain", "rise", "up", "profit", "strong", "beats", "order", "approval", "growth", "rall"]
NEGATIVE = ["fall", "down", "loss", "weak", "miss", "slump", "tension", "war", "sell", "decline", "risk", "cuts"]
HIGH_IMPACT = ["nifty", "sensex", "bank nifty", "rbi", "sebi", "fii", "dii", "crude", "war", "results", "ipo", "sbi", "reliance", "hdfc"]


def classify_section(text: str) -> str:
    lower = text.lower()
    for section, words in SECTION_KEYWORDS:
        if any(word in lower for word in words):
            return section
    return "major_news_priority_board"


def classify_sentiment(text: str) -> str:
    lower = text.lower()
    pos = sum(word in lower for word in POSITIVE)
    neg = sum(word in lower for word in NEGATIVE)
    if pos and neg:
        return "mixed"
    if pos:
        return "positive"
    if neg:
        return "negative"
    return "neutral"


def impact(text: str) -> str:
    lower = text.lower()
    if any(word in lower for word in HIGH_IMPACT):
        return "high"
    if len(text) > 220:
        return "medium"
    return "low"


def action_label(sentiment: str, confidence: str, source_quality: str) -> str:
    if confidence == "low":
        return "verify"
    if sentiment == "negative":
        return "avoid"
    if sentiment == "positive" and source_quality in {"official_broker", "reputable_news", "official_authority"}:
        return "consider"
    if sentiment == "mixed":
        return "wait"
    return "watch"


def summarize(text: str) -> str:
    text = re.sub(r"\s+", " ", text).strip()
    if len(text) <= 180:
        return text
    return text[:177].rsplit(" ", 1)[0] + "..."


def source_quality(channel: str) -> str:
    reputable = {"moneycontrolcom", "ndtvprofitnews", "livemint", "bsindiaofficial", "cnbc_tv18", "HinduBusinessLine", "Bloomberg"}
    brokers = {"fyersofficial", "KotakNeo", "TheOfficialUpstox", "Official_AngelOne", "zerodhain", "OfficialHDFCsecurities", "growwhq", "motilaloswalofficial", "ICICIdirectofficial"}
    if channel in reputable:
        return "reputable_news"
    if channel in brokers:
        return "official_broker"
    return "support"


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--telegram-json", required=True)
    parser.add_argument("--out", required=True)
    args = parser.parse_args()

    data = json.loads(Path(args.telegram_json).read_text(encoding="utf-8"))
    channels = data.get("channels") if isinstance(data.get("channels"), dict) else data
    cells = []
    for channel, payload in channels.items():
        if not isinstance(payload, dict) or "posts" not in payload:
            continue
        quality = source_quality(channel)
        for post in payload.get("posts", []):
            text = post.get("text", "").strip()
            if not text:
                text = "[image-only post; extraction required]"
                confidence = "low"
            else:
                confidence = "medium" if quality == "support" else "high"
            sentiment = classify_sentiment(text)
            cell = {
                "section": classify_section(text),
                "headline": summarize(text).split(" | ")[0][:110],
                "one_line_summary": summarize(text),
                "details": text,
                "sentiment": sentiment,
                "market_impact": impact(text),
                "action_label": action_label(sentiment, confidence, quality),
                "freshness": "requested-window",
                "confidence": confidence,
                "source_quality": quality,
                "source_links": [post.get("url", "")],
                "tickers": [],
                "sector": "",
                "evidence_notes": f"Telegram source: {channel}; timestamp UTC: {post.get('datetime_utc', '')}",
            }
            cells.append(cell)
    report = {
        "report_date": data.get("report_date"),
        "timezone": data.get("timezone", "Asia/Kolkata"),
        "generated_at_utc": dt.datetime.now(dt.timezone.utc).isoformat(),
        "cells": cells,
        "source_coverage": {
            channel: {
                "status": payload.get("status"),
                "count": payload.get("count"),
                "image_only_count": payload.get("image_only_count"),
            }
            for channel, payload in channels.items()
            if isinstance(payload, dict)
        },
    }
    Path(args.out).parent.mkdir(parents=True, exist_ok=True)
    Path(args.out).write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
