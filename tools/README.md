# Gallery tools

Two small scripts for adding a batch of photographs to the Department Gallery
without publishing the bad ones.

They are **maintenance tools, not a build step**. The website itself still has
no framework, no npm install and no build — `botany-department/index.html`
opens straight in a browser. These scripts only prepare photographs before you
commit them, and you never have to run them: you can always drop a JPEG into
`botany-department/assets/images/gallery/` and add an entry to `js/gallery.js`
by hand.

## What you need once

```
pip install pillow numpy
```

## The three steps

### 1. Drop the photographs in

Put them all in `tools/_incoming/` — as many as you like, straight off the
camera or the phone. JPEG, PNG, WebP, TIFF and HEIC are all read. Nothing in
this folder is ever committed, and nothing in it is ever deleted or modified.

### 2. Sort the good from the bad

```
python tools/prepare_gallery.py
```

This measures every photograph and writes `tools/review.html`. Open that file
in your browser. You get one card per photograph with a large thumbnail, a
**Keep** tick-box and a **Description** field. Click any photograph to see it full
size.

Photographs that look questionable start **unticked**, with the reason shown:

| Flag | What it means |
|---|---|
| `BLURRY` | Soft or camera-shaken. Group photographs where nobody is in focus land here. |
| `DARK` / `WASHED OUT` | Very under- or over-exposed. Usually an indoor shot with no flash. |
| `FLAT` | Almost no contrast — a grey, muddy image. |
| `SMALL` | Under 1000 px on the long edge, so it will look soft filling the carousel. |
| `DUPLICATE` | Near-identical to an earlier photograph. The burst of six frames a phone takes leaves the first ticked and the rest unticked. |

**A flag is a suggestion, not a verdict.** Tick anything back on when you
disagree — a slightly soft photograph of an important occasion is worth more
than a sharp photograph of nothing. The buttons along the top (*Tick all*,
*Untick all*, *Tick only unflagged*) move quickly through a large batch.

**Check which way up each photograph is.** Photographs sent over WhatsApp lose the
tag that records how the camera was held, so a landscape photograph often arrives on
its side and there is nothing for the software to read. Press **Rotate** on a card
until it looks right — it cycles 90°, 180°, 270° and back — and the photograph is
turned for real when it is published.

**The gallery shows no captions**, so the description is never printed on the
page. It does two things: it names the file, and it becomes the alt text a
screen reader reads aloud. Write what is in the frame — *"Students planting a
sapling in the departmental garden"*. Don't claim a date or an occasion you
aren't sure of.

Your ticks and descriptions are saved in the browser as you go, so you can close
the page and come back to it. When you're done press **Download
selection.json** and move that file into the `tools` folder.

### 3. Add them to the site

```
python tools/apply_gallery.py --dry-run    # see what would happen
python tools/apply_gallery.py              # do it
```

For each ticked photograph this resizes it to at most 1600 px on the long edge,
saves it as JPEG into `botany-department/assets/images/gallery/` under a name
built from its caption, and appends an entry to the `gallery` array in
`botany-department/js/gallery.js`.

Then look at the result before committing:

```
git status
git diff botany-department/js/gallery.js
```

Open `botany-department/index.html` and click through the carousel. If you're
happy, commit; pushing to `main` deploys the site automatically.

## Undoing a run

Nothing is destructive, and your originals in `_incoming/` are never touched.

```
git checkout botany-department/js/gallery.js
git clean -i botany-department/assets/images/gallery/
```

## Worth knowing

- **EXIF is dropped.** Camera and GPS tags in phone photographs are not carried
  into the published files, so a photograph taken on a phone doesn't publish
  the location it was taken at.
- **Rotation is honoured.** Where a camera left an orientation tag it is applied
  automatically. Where there is none — anything that came through WhatsApp — use the
  **Rotate** button on the review page, and the turn is baked into the published file.
- **Nothing is overwritten.** A name already in use gets `-2`, `-3` and so on.
  Running the same selection twice gives you duplicates rather than clobbering
  anything, so check `git status` afterwards.
- **A ticked photograph with no description** is published with the general alt
  text, *"Photograph from the Department of Botany, Bareilly College"*. Nothing
  shows on the page either way, but it is worth filling in properly in
  `js/gallery.js` for anyone using a screen reader.
- **Past about 25 photographs a carousel stops working well**, since a visitor
  has to click through them one at a time to find anything. `apply_gallery.py`
  says so when you cross that line. At that point the Gallery section is better
  as a grid that opens photographs in a lightbox.

## Tuning

The thresholds are named constants at the top of `prepare_gallery.py`:

```python
BLUR_MIN = 60.0          # raise to be fussier about sharpness
DARK_MAX = 55.0
BRIGHT_MIN = 205.0
CONTRAST_MIN = 26.0
LONG_EDGE_MIN = 1000
DUPLICATE_DISTANCE = 8   # raise to catch looser near-duplicates
```

and the output size is at the top of `apply_gallery.py`:

```python
MAX_EDGE = 1600
QUALITY = 82
```
