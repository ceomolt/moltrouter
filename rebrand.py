#!/usr/bin/env python3
"""Mass rebrand: 9router → moltrouter, decolua → ceomolt"""

import os
import re
import subprocess

ROOT = "/home/ubuntu/moltrouter"

# ─── BRAND MAPPING ─────────────────────────────────────────────────────────
REPLACEMENTS = [
    # Most-specific first: org/repo combos
    ("decolua/9router",                     "ceomolt/moltrouter"),
    ("decolua%2F9router",                   "ceomolt%2FMoltRouter"),
    ("hub.docker.com/r/decolua/9router",    "hub.docker.com/r/ceomolt/moltrouter"),
    # Cloud URLs (no domain yet → placeholder)
    ("https://9router.com",                 "https://moltrouter.local"),
    ("9router.com",                         "moltrouter.local"),
    # Data dir defaults
    ("/var/lib/9router",                    "/var/lib/moltrouter"),
    ("~/.9router",                          "~/.moltrouter"),
    (".9router/runtime",                    ".moltrouter/runtime"),
    (".9router/",                           ".moltrouter/"),
    # Asset filenames
    ("9router.png",                         "moltrouter.png"),
    # npm packages (quoted)
    ('"9router-app"',                       '"moltrouter-app"'),
    ('"9router-docs"',                      '"moltrouter-docs"'),
    ('"9router"',                           '"moltrouter"'),
    ("'9router-app'",                       "'moltrouter-app'"),
    ("'9router'",                           "'moltrouter'"),
    # Kimi platform header
    ("X-Msh-Platform: 9router",             "X-Msh-Platform: moltrouter"),
    # Autostart label
    ("com.9router.autostart",               "com.moltrouter.autostart"),
    # Env var names
    ("NINEROUTER_URL",                      "MOLTROUTER_URL"),
    # Skills env
    ("9router_API_KEY",                     "moltrouter_API_KEY"),
    # PascalCase / display name
    ("9Router",                             "MoltRouter"),
    # UPPER
    ("9ROUTER",                             "MOLTROUTER"),
    # Bare lowercase (last — catches remaining)
    ("9router",                             "moltrouter"),
    # Author/org
    ("decolua",                             "ceomolt"),
]

EXT_OK = {
    ".js", ".jsx", ".ts", ".tsx", ".mjs", ".cjs",
    ".json", ".md", ".mdx", ".css", ".scss", ".html",
    ".yml", ".yaml", ".env", ".example", ".sh", ".ps1",
    ".dockerfile", ".toml", ".ini", ".txt",
}
SPECIAL_NAMES = {
    "Dockerfile", "captain-definition", ".env.example",
    ".dockerignore", ".gitignore", ".npmignore", "start.sh",
}

EXCLUDE_DIRS = {
    ".git", "node_modules", ".next", "dist", "build", "out",
    ".turbo", ".vercel", ".cache", "coverage",
}
EXCLUDE_FILES = {
    "LICENSE", "cli/LICENSE",
    "package-lock.json", "yarn.lock", "pnpm-lock.yaml", "bun.lockb",
    "rebrand.py",  # don't modify ourselves
}


def main():
    changed = []
    skipped = 0
    errors = []

    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = [d for d in dirnames if d not in EXCLUDE_DIRS]
        for fn in filenames:
            full = os.path.join(dirpath, fn)
            rel = os.path.relpath(full, ROOT)
            if rel in EXCLUDE_FILES or fn == "LICENSE":
                continue
            ext = os.path.splitext(fn)[1].lower()
            if ext not in EXT_OK and fn not in SPECIAL_NAMES:
                continue
            try:
                with open(full, "r", encoding="utf-8") as f:
                    txt = f.read()
            except (UnicodeDecodeError, IsADirectoryError):
                skipped += 1
                continue

            new = txt
            for old, repl in REPLACEMENTS:
                new = new.replace(old, repl)

            if new != txt:
                try:
                    with open(full, "w", encoding="utf-8") as f:
                        f.write(new)
                    changed.append(rel)
                except Exception as e:
                    errors.append((rel, str(e)))

    print(f"Changed: {len(changed)} files")
    print(f"Skipped binary/decode-fail: {skipped}")
    print(f"Errors: {len(errors)}")
    for path, err in errors:
        print(f"  ! {path}: {err}")

    # Verify residuals
    for pat_label, pat in [("9router", "9router|9Router|9ROUTER"), ("decolua", "decolua")]:
        cmd = (
            f'cd "{ROOT}" && grep -rIEn "{pat}" '
            '--exclude-dir=.git --exclude-dir=node_modules --exclude-dir=.next '
            '--exclude=LICENSE --exclude=package-lock.json --exclude=rebrand.py . 2>/dev/null | wc -l'
        )
        res = subprocess.run(["bash", "-c", cmd], capture_output=True, text=True)
        print(f"\nResidual '{pat_label}' refs (excl LICENSE/lockfile): {res.stdout.strip()}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
