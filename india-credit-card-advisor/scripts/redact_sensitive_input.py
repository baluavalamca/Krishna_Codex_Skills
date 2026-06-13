#!/usr/bin/env python3
"""Detect and redact sensitive credit-card advisor input.

Usage:
  python scripts/redact_sensitive_input.py "text"
  Get-Content input.txt | python scripts/redact_sensitive_input.py
"""

from __future__ import annotations

import json
import re
import sys


PATTERNS = {
    "security_code_like": re.compile(r"\b(cvv|cvc|security code)\s*[:#-]?\s*\d{3,4}\b", re.I),
    "otp_or_pin_value": re.compile(r"\b(otp|one[- ]?time password|pin|upi pin)\s*[:#-]?\s*\d{3,8}\b", re.I),
    "otp_or_pin_keyword": re.compile(r"\b(otp|one[- ]?time password|pin|upi pin|cvv|cvc|bank login|netbanking password)\b", re.I),
    "expiry_like": re.compile(r"\b(0[1-9]|1[0-2])\s*/\s*(\d{2}|\d{4})\b"),
    "aadhaar_like": re.compile(r"\b\d{4}\s?\d{4}\s?\d{4}\b"),
    "pan_like": re.compile(r"\b[A-Z]{5}\d{4}[A-Z]\b", re.I),
}


def luhn_possible(number: str) -> bool:
    digits = [int(ch) for ch in re.sub(r"\D", "", number)]
    if not 13 <= len(digits) <= 19:
        return False
    checksum = 0
    parity = len(digits) % 2
    for index, digit in enumerate(digits):
        if index % 2 == parity:
            digit *= 2
            if digit > 9:
                digit -= 9
        checksum += digit
    return checksum % 10 == 0


def redact(text: str) -> dict:
    findings: list[str] = []
    redacted = text

    for match in re.finditer(r"\b\d(?:[ -]?\d){12,18}\b", redacted):
        candidate = match.group(0)
        if luhn_possible(candidate):
            findings.append("card_number_like")
            redacted = redacted.replace(candidate, "[REDACTED:card_number_like]")

    for label, pattern in PATTERNS.items():
        if pattern.search(redacted):
            findings.append(label)
            redacted = pattern.sub(f"[REDACTED:{label}]", redacted)

    unique_findings = sorted(set(findings))
    return {
        "contains_sensitive_data": bool(unique_findings),
        "findings": unique_findings,
        "redacted_text": redacted,
    }


def main() -> int:
    text = " ".join(sys.argv[1:]) if len(sys.argv) > 1 else sys.stdin.read()
    result = redact(text)
    print(json.dumps(result, indent=2, ensure_ascii=False))
    return 2 if result["contains_sensitive_data"] else 0


if __name__ == "__main__":
    raise SystemExit(main())
