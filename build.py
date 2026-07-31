#!/usr/bin/env python3
"""Assemble the Minro prototype into one self-contained HTML file.

  python3 build.py            ->  minro.html

Sources:
  src/app.css     design system
  src/body.html   markup (dc template syntax: sc-for / sc-if / {{ }})
  src/app.js      logic (class Component extends DCLogic)
  vendor/         fonts (base64 data URIs), React, dc-runtime, lucide

Everything is inlined, so the output opens offline from the filesystem.
"""

import pathlib

ROOT = pathlib.Path(__file__).parent
OUT = ROOT / "minro.html"


def read(rel: str) -> str:
    return (ROOT / rel).read_text(encoding="utf-8")


def main() -> None:
    html = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Minro — product map</title>
<style>
{read("vendor/fonts.css")}
</style>
<style>
{read("src/app.css")}
</style>
<script>
{read("vendor/react.js")}
</script>
<script>
{read("vendor/dc-runtime.js")}
</script>
<script>
{read("vendor/lucide.js")}
</script>
</head>
<body>
<x-dc>
{read("src/body.html")}
</x-dc>
<script type="text/x-dc" data-dc-script="">
{read("src/app.js")}
</script>
</body>
</html>
"""
    OUT.write_text(html, encoding="utf-8")
    print(f"wrote {OUT} ({len(html) / 1024:.0f} KB)")


if __name__ == "__main__":
    main()
