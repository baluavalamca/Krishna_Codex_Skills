#!/usr/bin/env python3
"""Resolve and initialize runtime user-data storage for the advisor skill.

This keeps personal user state out of the reusable skill package.
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path
from shutil import copyfile


CONFIG_REL = Path("data/runtime-config.json")
TEMPLATE_MAP = {
    "profile_file": Path("data/templates/user-profile.template.json"),
    "wallet_file": Path("data/templates/user-card-wallet.template.json"),
    "spend_file": Path("data/templates/user-spend-profile.template.json"),
}
OPTIONAL_EMPTY_FILES = {
    "recommendation_history_file": {"user_id": "local_user", "recommendations": []},
}


def load_config(skill_root: Path) -> dict:
    config_path = skill_root / CONFIG_REL
    return json.loads(config_path.read_text(encoding="utf-8"))


def runtime_root(config: dict) -> Path:
    return Path(config["user_data_root"]).expanduser()


def init_runtime(skill_root: Path) -> list[Path]:
    config = load_config(skill_root)
    root = runtime_root(config)
    root.mkdir(parents=True, exist_ok=True)
    created: list[Path] = []

    for config_key, template_rel in TEMPLATE_MAP.items():
        target = root / config[config_key]
        if not target.exists():
            copyfile(skill_root / template_rel, target)
            created.append(target)

    preference_log = root / config["preference_log_file"]
    if not preference_log.exists():
        preference_log.write_text(
            "# User Preference Log\n\nStore only safe local preference notes.\n",
            encoding="utf-8",
        )
        created.append(preference_log)

    for config_key, payload in OPTIONAL_EMPTY_FILES.items():
        target = root / config[config_key]
        if not target.exists():
            target.write_text(json.dumps(payload, indent=2), encoding="utf-8")
            created.append(target)

    return created


def status(skill_root: Path) -> dict:
    config = load_config(skill_root)
    root = runtime_root(config)
    files = {
        key: str(root / value)
        for key, value in config.items()
        if key.endswith("_file")
    }
    return {
        "skill_root": str(skill_root),
        "runtime_root": str(root),
        "runtime_root_exists": root.exists(),
        "files": {
            key: {
                "path": path,
                "exists": Path(path).exists(),
            }
            for key, path in files.items()
        },
        "auto_save_safe_user_facts_when_consented": config.get(
            "auto_save_safe_user_facts_when_consented"
        ),
    }


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("command", choices=["init", "status"])
    parser.add_argument("--skill-root", default=".")
    args = parser.parse_args()

    skill_root = Path(args.skill_root).resolve()
    if args.command == "init":
        created = init_runtime(skill_root)
        print(json.dumps({"created": [str(path) for path in created]}, indent=2))
    else:
        print(json.dumps(status(skill_root), indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
