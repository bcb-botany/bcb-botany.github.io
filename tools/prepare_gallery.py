#!/usr/bin/env python3
"""
prepare_gallery.py - step 1 of adding photographs to the Department Gallery.

Reads every image in tools/_incoming/, measures it, and writes a review page
at tools/review.html. Open that page in a browser, tick the photographs worth
keeping, type a caption for each, and press "Download selection.json".
Then run apply_gallery.py.

Nothing in this script touches the website. It only looks at the incoming
photographs and writes the review page.

    python tools/prepare_gallery.py

What gets measured, and why a photograph is flagged:

  BLURRY        The variance of a Laplacian over the image is low, which is
                what a soft or camera-shaken photograph looks like. Group
                photographs where nobody is in focus score low here.
  DARK / FLAT   The average brightness is very low or very high, or there is
                almost no contrast. Usually an indoor shot with no flash.
  SMALL         Fewer than 1000 pixels on the long edge. It will look soft
                once it fills the carousel stage.
  DUPLICATE     Perceptually near-identical to an earlier photograph - the
                burst of six almost-identical frames a phone takes. The first
                of the group is kept ticked, the rest are unticked.

A flag is a suggestion, not a verdict: the checkbox is simply pre-unticked and
you can tick it back on. Nothing is deleted, ever.
"""

import base64
import io as _io
import json
import os
import sys

try:
    import numpy as np
    from PIL import Image, ImageOps
except ImportError:                                          # pragma: no cover
    sys.exit("This tool needs Pillow and numpy:  pip install pillow numpy")

HERE = os.path.dirname(os.path.abspath(__file__))
INCOMING = os.path.join(HERE, "_incoming")
REVIEW = os.path.join(HERE, "review.html")

EXTENSIONS = (".jpg", ".jpeg", ".png", ".webp", ".bmp", ".tif", ".tiff", ".heic")

# Thresholds. Raise BLUR_MIN to be fussier about sharpness.
BLUR_MIN = 60.0        # Laplacian variance below this is called blurry
DARK_MAX = 55.0        # mean brightness (0-255) below this is called dark
BRIGHT_MIN = 205.0     # ... and above this, washed out
CONTRAST_MIN = 26.0    # standard deviation below this is called flat
LONG_EDGE_MIN = 1000   # pixels
DUPLICATE_DISTANCE = 8 # Hamming distance between 64-bit hashes
THUMB = 460            # width of the thumbnails embedded in the review page


def load(path):
    """Open an image, honour its rotation tag, and drop to RGB."""
    img = Image.open(path)
    img = ImageOps.exif_transpose(img)
    return img.convert("RGB") if img.mode != "RGB" else img


def sharpness(gray):
    """Variance of a 3x3 Laplacian - the standard cheap blur measure."""
    a = np.asarray(gray, dtype=np.float64)
    lap = (
        -4.0 * a[1:-1, 1:-1]
        + a[:-2, 1:-1] + a[2:, 1:-1]
        + a[1:-1, :-2] + a[1:-1, 2:]
    )
    return float(lap.var())


def dhash(gray, size=8):
    """64-bit difference hash, for spotting near-identical frames."""
    small = gray.resize((size + 1, size), Image.LANCZOS)
    a = np.asarray(small, dtype=np.int16)
    bits = a[:, 1:] > a[:, :-1]
    out = 0
    for bit in bits.flatten():
        out = (out << 1) | int(bit)
    return out


def hamming(a, b):
    return bin(a ^ b).count("1")


def thumb_data_uri(img):
    """A small JPEG of the image, inlined so review.html is one portable file."""
    t = img.copy()
    t.thumbnail((THUMB, THUMB), Image.LANCZOS)
    buf = _io.BytesIO()
    t.save(buf, "JPEG", quality=72, optimize=True)
    return "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode("ascii")


def examine(path):
    img = load(path)
    w, h = img.size

    # Measure on a reduced copy: the numbers are stable and it is much faster.
    work = img.copy()
    work.thumbnail((900, 900), Image.LANCZOS)
    gray = work.convert("L")
    arr = np.asarray(gray, dtype=np.float64)

    return {
        "file": os.path.basename(path),
        "width": w,
        "height": h,
        "megapixels": round(w * h / 1e6, 1),
        "sharpness": round(sharpness(gray), 1),
        "brightness": round(float(arr.mean()), 1),
        "contrast": round(float(arr.std()), 1),
        "hash": dhash(gray),
        "thumb": thumb_data_uri(img),
        "bytes": os.path.getsize(path),
    }


def flag(item):
    """Return the list of reasons this photograph is questionable."""
    reasons = []
    if item["sharpness"] < BLUR_MIN:
        reasons.append("BLURRY")
    if item["brightness"] < DARK_MAX:
        reasons.append("DARK")
    elif item["brightness"] > BRIGHT_MIN:
        reasons.append("WASHED OUT")
    if item["contrast"] < CONTRAST_MIN:
        reasons.append("FLAT")
    if max(item["width"], item["height"]) < LONG_EDGE_MIN:
        reasons.append("SMALL")
    return reasons


def main():
    if not os.path.isdir(INCOMING):
        os.makedirs(INCOMING)
        sys.exit(
            "Created %s\n\nPut the photographs in there and run this again."
            % INCOMING
        )

    paths = sorted(
        os.path.join(INCOMING, n)
        for n in os.listdir(INCOMING)
        if n.lower().endswith(EXTENSIONS)
    )
    if not paths:
        sys.exit("No images found in %s" % INCOMING)

    print("Examining %d photograph(s)..." % len(paths))
    items = []
    for i, p in enumerate(paths, 1):
        try:
            item = examine(p)
        except Exception as exc:                             # unreadable file
            print("  ! skipped %s (%s)" % (os.path.basename(p), exc))
            continue
        item["flags"] = flag(item)
        items.append(item)
        print("  %2d/%d  %s" % (i, len(paths), item["file"]))

    # Near-duplicates: first of each group stays ticked, the rest do not.
    for i, item in enumerate(items):
        item["duplicate_of"] = None
        for earlier in items[:i]:
            if earlier["duplicate_of"] is None and \
                    hamming(item["hash"], earlier["hash"]) <= DUPLICATE_DISTANCE:
                item["duplicate_of"] = earlier["file"]
                item["flags"] = item["flags"] + ["DUPLICATE"]
                break

    for item in items:
        item["keep"] = not item["flags"]
        item.pop("hash")

    flagged = sum(1 for i in items if i["flags"])
    write_review(items)

    print("\n%d photograph(s) examined, %d flagged, %d pre-ticked."
          % (len(items), flagged, len(items) - flagged))
    print("\nNext:")
    print("  1. Open  %s  in your browser" % REVIEW)
    print("  2. Tick the keepers and describe each one")
    print("  3. Press 'Download selection.json'")
    print("  4. Run:  python tools/apply_gallery.py")


def write_review(items):
    payload = json.dumps(items).replace("</", "<\\/")
    html = REVIEW_TEMPLATE.replace("__DATA__", payload)
    with _io.open(REVIEW, "w", encoding="utf-8") as fh:
        fh.write(html)


REVIEW_TEMPLATE = r"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Gallery review - Department of Botany</title>
<style>
  :root {
    --primary:#1B4332; --accent:#B08D57; --bg:#F8F7F2; --surface:#fff;
    --border:#E5E3DC; --muted:#667085; --warn:#8a5a00; --warn-bg:#FDF4E3;
  }
  *,*::before,*::after{box-sizing:border-box}
  body{margin:0;background:var(--bg);color:#1C1C1C;
       font:16px/1.6 "Inter",-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif}
  header{position:sticky;top:0;z-index:5;background:var(--primary);color:#fff;
         padding:14px 24px;display:flex;gap:18px;align-items:center;flex-wrap:wrap;
         box-shadow:0 2px 12px rgba(0,0,0,.18)}
  header h1{font-size:1.05rem;margin:0;font-weight:600;letter-spacing:.02em}
  header .count{margin-left:auto;font-variant-numeric:tabular-nums;opacity:.9;font-size:.9rem}
  button{font:inherit;cursor:pointer;border-radius:4px;padding:8px 14px;border:1px solid transparent}
  .primary{background:var(--accent);color:#1C1C1C;font-weight:600}
  .ghost{background:transparent;color:#fff;border-color:rgba(255,255,255,.45)}
  .wrap{max-width:1500px;margin:0 auto;padding:24px}
  .hint{background:var(--surface);border:1px solid var(--border);border-radius:6px;
        padding:16px 20px;margin-bottom:24px;font-size:.92rem;color:var(--muted)}
  .hint b{color:#1C1C1C}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(330px,1fr));gap:20px}
  .card{background:var(--surface);border:1px solid var(--border);border-radius:6px;
        overflow:hidden;display:flex;flex-direction:column}
  .card.dropped{opacity:.5}
  .card.dupe{border-color:var(--accent)}
  .shot{background:#081C15;aspect-ratio:4/3;display:grid;place-items:center;cursor:zoom-in}
  .shot img{max-width:100%;max-height:100%;display:block}
  .body{padding:12px 14px;display:flex;flex-direction:column;gap:9px;flex:1}
  .row{display:flex;align-items:center;gap:9px}
  .name{font-size:.8rem;color:var(--muted);word-break:break-all;flex:1}
  .idx{font-weight:600;font-size:.82rem}
  label.keep{display:flex;align-items:center;gap:7px;font-weight:600;font-size:.9rem;cursor:pointer}
  label.keep input{width:18px;height:18px;accent-color:var(--primary);cursor:pointer}
  .tools{display:flex;align-items:center;gap:8px}
  .rot{background:#fff;border:1px solid var(--border);border-radius:4px;
       padding:5px 10px;font-size:.8rem;display:inline-flex;align-items:center;gap:6px}
  .rot:hover{border-color:var(--primary);color:var(--primary)}
  .rot b{font-variant-numeric:tabular-nums;color:var(--muted);font-weight:600}
  .flags{display:flex;flex-wrap:wrap;gap:5px}
  .flag{background:var(--warn-bg);color:var(--warn);border:1px solid #E8D9B5;
        border-radius:3px;padding:1px 7px;font-size:.72rem;font-weight:600;letter-spacing:.03em}
  .stats{font-size:.74rem;color:var(--muted);font-variant-numeric:tabular-nums}
  input[type=text]{width:100%;padding:8px 10px;border:1px solid var(--border);
                   border-radius:4px;font:inherit;font-size:.88rem}
  input[type=text]:focus{outline:2px solid var(--accent);outline-offset:-1px}
  input.missing{border-color:#c0392b;background:#fdf0ee}
  .lab{font-size:.72rem;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);
       margin-bottom:3px;display:block}
  dialog{border:0;padding:0;background:transparent;max-width:96vw;max-height:96vh}
  dialog::backdrop{background:rgba(8,28,21,.9)}
  dialog img{max-width:96vw;max-height:96vh;display:block}
  .done{padding:40px;text-align:center;color:var(--muted)}
</style>
</head>
<body>

<header>
  <h1>Gallery review</h1>
  <button class="ghost" id="all">Tick all</button>
  <button class="ghost" id="none">Untick all</button>
  <button class="ghost" id="unflagged">Tick only unflagged</button>
  <span class="count" id="count"></span>
  <button class="primary" id="save">Download selection.json</button>
</header>

<div class="wrap">
  <p class="hint">
    <b>Tick what is worth publishing, and describe each ticked photograph.</b>
    Flagged photographs start unticked - a flag is a suggestion, not a verdict, so tick one
    back on whenever you disagree. Click any photograph to see it full size.
    <b>Check which way up each one is</b> - photographs
    that arrive over WhatsApp often lose the tag that says how the camera was held, so a
    landscape photograph can come through on its side. Press <b>Rotate</b> until it looks
    right; the photograph is turned for real when it is published.
    The gallery shows no captions, so the description is not printed on the page - it names
    the file and is what a screen reader reads aloud. Write what is in the frame:
    <i>"Students planting a sapling in the departmental garden"</i>. Your ticks and
    descriptions are remembered in this browser, so you can close the page and come back.
    When you are done press <b>Download selection.json</b>, put that file in the
    <code>tools</code> folder, and run <code>python tools/apply_gallery.py</code>.
  </p>
  <div class="grid" id="grid"></div>
</div>

<dialog id="big"><img alt=""></dialog>

<script>
const ITEMS = __DATA__;
const KEY = 'bcb-gallery-review';

// Ticks and captions survive a page reload.
let saved = {};
try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { saved = {}; }

ITEMS.forEach(it => {
  const s = saved[it.file];
  if (s) { it.keep = !!s.keep; it.caption = s.caption || ''; it.rot = s.rot || 0; }
  else   { it.caption = ''; it.rot = 0; }
});

const grid = document.getElementById('grid');
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')
                          .replace(/>/g,'&gt;').replace(/"/g,'&quot;');

grid.innerHTML = ITEMS.map((it, i) => `
  <div class="card ${it.keep ? '' : 'dropped'} ${it.duplicate_of ? 'dupe' : ''}" data-card="${i}">
    <div class="shot" data-zoom="${i}"><img src="${it.thumb}" alt=""></div>
    <div class="body">
      <div class="row">
        <span class="idx">#${String(i + 1).padStart(2, '0')}</span>
        <span class="name">${esc(it.file)}</span>
      </div>
      <div class="tools">
        <label class="keep">
          <input type="checkbox" data-keep="${i}" ${it.keep ? 'checked' : ''}> Keep
        </label>
        <button type="button" class="rot" data-rot="${i}">Rotate <b data-rotlabel="${i}"></b></button>
      </div>
      ${it.flags.length ? `<div class="flags">${it.flags.map(f => `<span class="flag">${esc(f)}</span>`).join('')}</div>` : ''}
      ${it.duplicate_of ? `<div class="stats">near-duplicate of ${esc(it.duplicate_of)}</div>` : ''}
      <div class="stats">
        ${it.width}&times;${it.height} &middot; ${it.megapixels} MP &middot;
        sharpness ${it.sharpness} &middot; brightness ${it.brightness} &middot;
        ${(it.bytes / 1048576).toFixed(1)} MB
      </div>
      <div>
        <span class="lab">Description</span>
        <input type="text" data-caption="${i}" value="${esc(it.caption)}"
               placeholder="What the photograph shows">
      </div>
    </div>
  </div>`).join('');

const persist = () => {
  const out = {};
  ITEMS.forEach(it => { out[it.file] = { keep: it.keep, caption: it.caption, rot: it.rot }; });
  try { localStorage.setItem(KEY, JSON.stringify(out)); } catch (e) {}
};

// Turning the preview. The thumbnail is redrawn on a canvas from the
// untouched original each time, so repeated turns never soften it.
const ORIGINAL = ITEMS.map(it => it.thumb);

const redraw = (i) => {
  const item = ITEMS[i];
  const target = grid.querySelector(`[data-card="${i}"] .shot img`);
  if (!item.rot) { target.src = ORIGINAL[i]; return; }
  const img = new Image();
  img.onload = () => {
    const swap = (item.rot === 90 || item.rot === 270);
    const c = document.createElement('canvas');
    c.width  = swap ? img.height : img.width;
    c.height = swap ? img.width  : img.height;
    const g = c.getContext('2d');
    g.translate(c.width / 2, c.height / 2);
    g.rotate(item.rot * Math.PI / 180);
    g.drawImage(img, -img.width / 2, -img.height / 2);
    target.src = c.toDataURL('image/jpeg', 0.72);
  };
  img.src = ORIGINAL[i];
};

const refresh = () => {
  ITEMS.forEach((it, i) => {
    const card = grid.querySelector(`[data-card="${i}"]`);
    card.classList.toggle('dropped', !it.keep);
    const box = card.querySelector('[data-caption]');
    box.classList.toggle('missing', it.keep && !it.caption.trim());
    card.querySelector(`[data-rotlabel="${i}"]`).textContent = it.rot ? it.rot + '\u00B0' : '';
  });
  const kept = ITEMS.filter(i => i.keep).length;
  const missing = ITEMS.filter(i => i.keep && !i.caption.trim()).length;
  document.getElementById('count').textContent =
    `${kept} of ${ITEMS.length} ticked` +
    (missing ? ` - ${missing} still ${missing === 1 ? 'needs' : 'need'} a description` : '');
  persist();
};

grid.addEventListener('change', e => {
  const k = e.target.dataset.keep;
  if (k !== undefined) { ITEMS[+k].keep = e.target.checked; refresh(); }
});
grid.addEventListener('input', e => {
  const c = e.target.dataset.caption;
  if (c !== undefined) { ITEMS[+c].caption = e.target.value; refresh(); }
});

grid.addEventListener('click', e => {
  const r = e.target.closest('[data-rot]');
  if (!r) return;
  const i = +r.dataset.rot;
  ITEMS[i].rot = (ITEMS[i].rot + 90) % 360;
  redraw(i);
  refresh();
});

const big = document.getElementById('big');
grid.addEventListener('click', e => {
  const z = e.target.closest('[data-zoom]');
  if (!z) return;
  // show whatever the card is showing, turns included
  big.querySelector('img').src = grid.querySelector(`[data-card="${+z.dataset.zoom}"] .shot img`).src;
  big.showModal();
});
big.addEventListener('click', () => big.close());

const setAll = fn => {
  ITEMS.forEach((it, i) => {
    it.keep = fn(it);
    grid.querySelector(`[data-keep="${i}"]`).checked = it.keep;
  });
  refresh();
};
document.getElementById('all').onclick       = () => setAll(() => true);
document.getElementById('none').onclick      = () => setAll(() => false);
document.getElementById('unflagged').onclick = () => setAll(it => !it.flags.length);

document.getElementById('save').onclick = () => {
  const kept = ITEMS.filter(i => i.keep);
  if (!kept.length) { alert('Nothing is ticked yet.'); return; }
  const missing = kept.filter(i => !i.caption.trim());
  if (missing.length && !confirm(
        missing.length + ' ticked photograph(s) have no description.\n\n' +
        'Nothing shows on the page either way, but a screen reader will only get a ' +
        'general description of them. Download anyway?')) return;

  const blob = new Blob([JSON.stringify({
    generated: new Date().toISOString(),
    photographs: kept.map(i => ({ file: i.file, caption: i.caption.trim(), rotate: i.rot || 0 }))
  }, null, 2)], { type: 'application/json' });

  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'selection.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
};

refresh();
</script>
</body>
</html>
"""


if __name__ == "__main__":
    main()
