#!/usr/bin/env python3
"""
ZONE GROUP ELEVATORS - single-file build
----------------------------------------
Folds the whole site into one self-contained .html: the stylesheet, the
three scripts and every illustration as a base64 data URI. Useful for
previewing, emailing to a client, or opening straight off a USB stick.

    python3 tools/build-single-file.py

The multi-file version in the repo root stays the source of truth - edit
that, then re-run this. Nothing here changes behaviour; it only moves
the same bytes inline.
"""

import base64
import os
import re

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
OUT = os.path.join(ROOT, "zone-group-elevators.html")


def read(name):
    with open(os.path.join(ROOT, name), encoding="utf-8") as fh:
        return fh.read()


def data_uri(path):
    with open(path, "rb") as fh:
        return "data:image/svg+xml;base64," + base64.b64encode(fh.read()).decode("ascii")


def main():
    html = read("index.html")
    css = read("style.css")
    content = read("content.js")
    script = read("script.js")
    motion = read("motion.js")

    # Illustrations are referenced by path in content.js; swap each for
    # its own bytes so the file has no external dependencies.
    images_dir = os.path.join(ROOT, "images")
    swapped = 0
    for name in sorted(os.listdir(images_dir)):
        if not name.endswith(".svg"):
            continue
        ref = "images/" + name
        if ref in content:
            content = content.replace('"' + ref + '"', '"' + data_uri(os.path.join(images_dir, name)) + '"')
            swapped += 1

    # <link rel=stylesheet> -> <style>. The Google Fonts link stays: the
    # page needs the network for Fraunces, Outfit and DM Mono either way,
    # and falls back to Georgia / system sans without it.
    html = html.replace(
        '<link rel="stylesheet" href="style.css">',
        "<style>\n" + css + "\n</style>",
    )

    for src, code in (("content.js", content), ("script.js", script), ("motion.js", motion)):
        html = html.replace(
            '<script src="%s"></script>' % src,
            "<script>\n" + code + "\n</script>",
        )

    # ZONE GROUP language (SQ / EN) and group navigation layer: zg/ and
    # i18n/ are folded in as well, so the one-file version keeps the
    # language switch and the company menu. English illustrations listed
    # in i18n/en.js are inlined the same way as the originals above.
    def safe(code):
        # "</script>" inside a comment or string would end the inline block.
        return code.replace("</script>", "<\\/script>")

    en_dict = read(os.path.join("i18n", "en.js"))
    for folder in ("images", os.path.join("images", "en")):
        full = os.path.join(ROOT, folder)
        if not os.path.isdir(full):
            continue
        for name in sorted(os.listdir(full)):
            if name.endswith(".svg"):
                ref = folder.replace(os.sep, "/") + "/" + name
                en_dict = en_dict.replace('"' + ref + '"', '"' + data_uri(os.path.join(full, name)) + '"')
    html = html.replace(
        '<link rel="stylesheet" href="zg/zg.css">',
        "<style>\n" + read(os.path.join("zg", "zg.css")) + "\n</style>",
    )
    for src, code in (("zg/zg-i18n.js", read(os.path.join("zg", "zg-i18n.js"))), ("i18n/en.js", en_dict)):
        html = html.replace(
            '<script src="%s"></script>' % src,
            "<script>\n" + safe(code) + "\n</script>",
        )
    html = re.sub(
        r'<script src="zg/zg-nav\.js"([^>]*)></script>',
        lambda m: "<script" + m.group(1) + ">\n" + safe(read(os.path.join("zg", "zg-nav.js"))) + "\n</script>",
        html,
    )

    # A stray </script> inside a JS string would close the block early.
    assert "</script>" not in content.replace("<script>", ""), "escape needed"

    banner = (
        "<!-- Built by tools/build-single-file.py from the multi-file source.\n"
        "     Edit index.html / style.css / content.js, then re-run the script. -->\n"
    )
    html = html.replace("<!DOCTYPE html>", "<!DOCTYPE html>\n" + banner, 1)

    with open(OUT, "w", encoding="utf-8") as fh:
        fh.write(html)

    markup = re.sub(r"(<script[^>]*>).*?(</script>)", r"\1\2", html, flags=re.S)
    left = re.findall(r'src="(?!data:)[^"]+\.js"|href="(?:zg/)?[a-z-]+\.css"', markup)
    print("wrote %s (%.0f kB), %d images inlined" % (
        os.path.basename(OUT), len(html.encode("utf-8")) / 1024, swapped))
    print("unresolved local references:", left or "none")


if __name__ == "__main__":
    main()
