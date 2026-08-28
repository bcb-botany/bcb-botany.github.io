#!/usr/bin/env python3
"""
apply_gallery.py - step 2 of adding photographs to the Department Gallery.

Reads the selection.json produced by the review page, resizes the chosen
photographs into botany-department/assets/images/gallery/, and appends one
entry per photograph to the gallery array in botany-department/js/gallery.js.

    python tools/apply_gallery.py                 # normal run
    python tools/apply_gallery.py --dry-run       # show what would happen
    python tools/apply_gallery.py --selection path/to/selection.json

The selection file is looked for in this order:
    1. whatever --selection names
    2. tools/selection.json
    3. the newest selection*.json in your Downloads folder

The gallery shows no captions, so the description you type is used for two
things only: it names the file, and it becomes the alt text a screen reader
reads aloud.

Photographs are resized to at most 1600px on the long edge and saved as JPEG.
That is a large enough image for the carousel on any screen and keeps the page
light. EXIF is not copied across, so camera and GPS tags in phone photographs
do not end up published on the site.

Nothing is overwritten: a name already in use gets -2, -3 and so on. Run it
twice on the same selection and you will get duplicates, so check `git status`
afterwards - `git checkout` will undo everything if a run goes wrong.
"""

import argparse
import glob
import json
import io as _io
import os
import re
import sys

try:
    from PIL import Image, ImageOps
except ImportError:                                          # pragma: no cover
    sys.exit("This tool needs Pillow:  pip install pillow")

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
INCOMING = os.path.join(HERE, "_incoming")
GALLERY_DIR = os.path.join(ROOT, "botany-department", "assets", "images", "gallery")
GALLERY_JS = os.path.join(ROOT, "botany-department", "js", "gallery.js")

# Clockwise degrees -> the exact transpose that achieves it.
TURNS = {90: Image.ROTATE_270, 180: Image.ROTATE_180, 270: Image.ROTATE_90}

MAX_EDGE = 1600
QUALITY = 82
CAROUSEL_COMFORTABLE = 25       # past this a carousel stops being browsable

# Used when a photograph is published without a description of its own.
NEUTRAL_ALT = "Photograph from the Department of Botany, Bareilly College."

STOPWORDS = {
    "a", "an", "the", "of", "in", "on", "at", "to", "and", "with", "for",
    "from", "by", "its", "their", "his", "her", "as",
}


def find_selection(explicit):
    if explicit:
        if not os.path.isfile(explicit):
            sys.exit("No such selection file: %s" % explicit)
        return explicit

    local = os.path.join(HERE, "selection.json")
    if os.path.isfile(local):
        return local

    downloads = os.path.join(os.path.expanduser("~"), "Downloads")
    hits = sorted(glob.glob(os.path.join(downloads, "selection*.json")),
                  key=os.path.getmtime, reverse=True)
    if hits:
        return hits[0]

    sys.exit(
        "Could not find selection.json.\n\n"
        "Looked in:\n  %s\n  %s\n\n"
        "Run prepare_gallery.py, tick your photographs in tools/review.html,\n"
        "press 'Download selection.json', and put that file in the tools folder."
        % (local, downloads)
    )


def slugify(caption, fallback):
    """A short, readable file name built from the caption."""
    words = re.findall(r"[A-Za-z0-9]+", caption.lower())
    words = [w for w in words if w not in STOPWORDS] or words
    slug = "-".join(words[:5])
    if not slug:
        slug = re.sub(r"[^a-z0-9]+", "-", os.path.splitext(fallback)[0].lower()).strip("-")
    return slug or "photograph"


def unique_path(directory, slug):
    candidate = os.path.join(directory, slug + ".jpg")
    n = 2
    while os.path.exists(candidate):
        candidate = os.path.join(directory, "%s-%d.jpg" % (slug, n))
        n += 1
    return candidate


def js_string(value):
    """Escape a Python string so it is safe inside a double-quoted JS literal."""
    return (value.replace("\\", "\\\\")
                 .replace('"', '\\"')
                 .replace("\n", " ")
                 .replace("\r", " "))


def read_gallery_js():
    with _io.open(GALLERY_JS, encoding="utf-8") as fh:
        return fh.read()


def existing_ids(source):
    return [int(m) for m in re.findall(r"^\s{8}id:\s*(\d+),\s*$", source, re.M)]


def entry_block(entry_id, rel_path, alt):
    return (
        "    {\n"
        "        id: %d,\n"
        '        image: "%s",\n'
        '        alt: "%s"\n'
        "    }"
    ) % (entry_id, js_string(rel_path), js_string(alt))


def main():
    ap = argparse.ArgumentParser(description="Add reviewed photographs to the gallery.")
    ap.add_argument("--selection", help="path to selection.json")
    ap.add_argument("--dry-run", action="store_true",
                    help="report what would change without writing anything")
    args = ap.parse_args()

    selection_path = find_selection(args.selection)
    with _io.open(selection_path, encoding="utf-8") as fh:
        chosen = json.load(fh).get("photographs", [])

    if not chosen:
        sys.exit("The selection file lists no photographs.")

    print("Selection : %s" % selection_path)
    print("Chosen    : %d photograph(s)\n" % len(chosen))

    source = read_gallery_js()
    ids = existing_ids(source)
    next_id = (max(ids) + 1) if ids else 1
    already = len(ids)

    if not os.path.isdir(GALLERY_DIR):
        os.makedirs(GALLERY_DIR)

    blocks, written = [], []
    for item in chosen:
        src = os.path.join(INCOMING, item["file"])
        if not os.path.isfile(src):
            print("  ! missing from _incoming, skipped: %s" % item["file"])
            continue

        # The description names the file and is what a screen reader reads.
        # Nothing prints it on the page: the photographs carry no captions.
        described = (item.get("caption") or "").strip()
        alt = described or NEUTRAL_ALT
        slug = slugify(described, item["file"])
        out = unique_path(GALLERY_DIR, slug)
        rel = "assets/images/gallery/" + os.path.basename(out)

        img = Image.open(src)
        img = ImageOps.exif_transpose(img)
        if img.mode != "RGB":
            img = img.convert("RGB")

        # Turn it the way the review page was showing it. A photograph that
        # arrived without an orientation tag - anything sent over WhatsApp -
        # can only be put right by eye, so this is where that decision lands.
        turn = int(item.get("rotate") or 0) % 360
        if turn:
            img = img.transpose(TURNS[turn])

        before = img.size
        img.thumbnail((MAX_EDGE, MAX_EDGE), Image.LANCZOS)

        if not args.dry_run:
            img.save(out, "JPEG", quality=QUALITY, optimize=True, progressive=True)

        if args.dry_run:
            note = "  (not written)"
        else:
            note = "  %5.0f KB" % (os.path.getsize(out) / 1024)
        print("  %-46s %sx%s -> %sx%s%s%s"
              % (os.path.basename(out), before[0], before[1],
                 img.size[0], img.size[1],
                 ("  turned %d" % turn) if turn else "", note))

        blocks.append(entry_block(next_id, rel, alt))
        written.append(out)
        next_id += 1

    if not blocks:
        sys.exit("\nNothing to add.")

    # Splice the new entries in ahead of the array's closing bracket.
    closer = "\n];\n"
    if source.count(closer) != 1:
        sys.exit("Could not find the end of the gallery array in gallery.js - "
                 "add the entries by hand rather than risk mangling the file.")

    addition = ",\n" + ",\n".join(blocks)
    updated = source.replace(closer, addition + closer)

    if not args.dry_run:
        with _io.open(GALLERY_JS, "w", encoding="utf-8", newline="") as fh:
            fh.write(updated)
        # keep the file's CRLF line endings
        data = open(GALLERY_JS, "rb").read().replace(b"\r\n", b"\n").replace(b"\n", b"\r\n")
        open(GALLERY_JS, "wb").write(data)

    total = already + len(blocks)
    undescribed = sum(1 for b in blocks if NEUTRAL_ALT in b)

    print("\n%s%d photograph(s) added - the gallery now holds %d."
          % ("[dry run] " if args.dry_run else "", len(blocks), total))

    if undescribed:
        print("\n%d photograph(s) went in without a description, so they carry the\n"
              "general one. Nothing shows on the page either way - the gallery has no\n"
              "captions - but a screen reader reads the alt text, so it is worth\n"
              "filling in later in js/gallery.js." % undescribed)

    if total > CAROUSEL_COMFORTABLE:
        print("\nNote: %d slides is a lot for a carousel - a visitor has to click "
              "through them one at a time to find anything. Past about %d it is "
              "worth switching the section to a grid that opens photographs in a "
              "lightbox. Ask Claude to make that change." % (total, CAROUSEL_COMFORTABLE))

    if args.dry_run:
        print("\nDry run - nothing was written.")
    else:
        print("\nCheck it with:  git status  and  git diff botany-department/js/gallery.js")
        print("Undo it all with:  git checkout botany-department/js/gallery.js")
        if written:
            print("                   git clean -i botany-department/assets/images/gallery/")


if __name__ == "__main__":
    main()
