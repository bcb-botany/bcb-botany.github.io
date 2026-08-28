/* =============================================================
   gallery.js — Photograph data and the gallery carousel
   Department of Botany, Bareilly College, Bareilly
   -------------------------------------------------------------
   HOW TO UPDATE THIS SECTION
   Edit only the GALLERY array below. The carousel, the counter
   and the thumbnail strip are all generated from it.

   Each entry accepts:
     id        unique number
     image     path to the photograph, relative to index.html
     alt       what the photograph shows. Nothing prints it on the
               page - the photographs are shown without captions -
               but a screen reader reads it aloud, and it appears
               if the file ever fails to load. Write it as a plain
               description of what is in the frame.

   To add a photograph:
     1. Save it into assets/images/gallery/ as a JPEG. Anything up
        to about 1600px on its long edge is plenty; the eight
        supplied photographs were resized to that and are 55–490 KB
        each, so the whole gallery costs under 2 MB and every image
        after the first is loaded lazily.
     2. Add one entry to the array. Order in the array is the order
        in the carousel.

   Photographs of mixed shape are fine. Each one is fitted inside
   the stage rather than cropped to it, so a tall photograph is
   shown whole against the dark ground instead of losing its top
   and bottom.

   -------------------------------------------------------------
   WHERE THIS DATA CAME FROM

   The photographs were supplied by the Department on 2026-08-28.
   They are shown without captions. The alt text describes only
   what each photograph plainly shows - no date, event name or
   person has been attached to any of them, because none was
   supplied with the images. Where the Department has not said
   what a photograph records, its alt text is the general one
   below rather than a guess.
   ============================================================= */

const gallery = [
    {
        id: 1,
        image: "assets/images/gallery/department-gathering.jpg",
        alt: "A large group of faculty, staff and guests standing outside the Department of Botany building, beneath its signboard and arched brick facade."
    },
    {
        id: 2,
        image: "assets/images/gallery/faculty-lawn.jpg",
        alt: "Nine members of the departmental faculty standing in a line on the lawn, in front of the red brick Botany block and its garden beds."
    },
    {
        id: 3,
        image: "assets/images/gallery/felicitation-garden.jpg",
        alt: "Seven members of the Department standing together in the garden, two of them holding bouquets, with a flowering tree behind them."
    },
    {
        id: 4,
        image: "assets/images/gallery/tree-plantation-students.jpg",
        alt: "Five students kneeling around a newly planted sapling in the departmental garden while a member of the faculty looks on."
    },
    {
        id: 5,
        image: "assets/images/gallery/sapling-plantation.jpg",
        alt: "Three people kneeling on the ground, firming the soil around a freshly planted sapling on the College campus."
    },
    {
        id: 6,
        image: "assets/images/gallery/examination-hall.jpg",
        alt: "Four members of the Department seated at a bench in the examination hall while students write at the rows of desks behind them."
    },
    {
        id: 7,
        image: "assets/images/gallery/faculty-group-archive.jpg",
        alt: "An older group photograph of sixteen members of the Department, seated and standing in two rows on the lawn before the College building."
    },
    {
        id: 8,
        image: "assets/images/gallery/college-clock-tower.jpg",
        alt: "The red brick clock tower of Bareilly College rising above the trees of the campus against a bright sky."
    },
    {
        id: 9,
        image: "assets/images/gallery/whatsapp-image-2026-08-28-at-9-49-17-pm.jpg",
        alt: "Photograph from the Department of Botany, Bareilly College."
    },
    {
        id: 10,
        image: "assets/images/gallery/whatsapp-image-2026-08-28-at-9-49-18-pm-1.jpg",
        alt: "Photograph from the Department of Botany, Bareilly College."
    },
    {
        id: 11,
        image: "assets/images/gallery/whatsapp-image-2026-08-28-at-9-49-19-pm-1.jpg",
        alt: "Photograph from the Department of Botany, Bareilly College."
    },
    {
        id: 12,
        image: "assets/images/gallery/whatsapp-image-2026-08-28-at-9-49-19-pm-2.jpg",
        alt: "Photograph from the Department of Botany, Bareilly College."
    },
    {
        id: 13,
        image: "assets/images/gallery/whatsapp-image-2026-08-28-at-9-49-19-pm.jpg",
        alt: "Photograph from the Department of Botany, Bareilly College."
    },
    {
        id: 14,
        image: "assets/images/gallery/whatsapp-image-2026-08-28-at-9-49-22-pm-2.jpg",
        alt: "Photograph from the Department of Botany, Bareilly College."
    },
    {
        id: 15,
        image: "assets/images/gallery/whatsapp-image-2026-08-28-at-9-49-23-pm-2.jpg",
        alt: "Photograph from the Department of Botany, Bareilly College."
    },
    {
        id: 16,
        image: "assets/images/gallery/whatsapp-image-2026-08-28-at-9-49-23-pm.jpg",
        alt: "Photograph from the Department of Botany, Bareilly College."
    },
    {
        id: 17,
        image: "assets/images/gallery/whatsapp-image-2026-08-28-at-9-49-25-pm-1.jpg",
        alt: "Photograph from the Department of Botany, Bareilly College."
    },
    {
        id: 18,
        image: "assets/images/gallery/whatsapp-image-2026-08-28-at-9-49-25-pm.jpg",
        alt: "Photograph from the Department of Botany, Bareilly College."
    },
    {
        id: 19,
        image: "assets/images/gallery/whatsapp-image-2026-08-28-at-9-49-26-pm-1.jpg",
        alt: "Photograph from the Department of Botany, Bareilly College."
    },
    {
        id: 20,
        image: "assets/images/gallery/whatsapp-image-2026-08-28-at-9-49-29-pm-1.jpg",
        alt: "Photograph from the Department of Botany, Bareilly College."
    },
    {
        id: 21,
        image: "assets/images/gallery/whatsapp-image-2026-08-28-at-9-49-31-pm.jpg",
        alt: "Photograph from the Department of Botany, Bareilly College."
    },
    {
        id: 22,
        image: "assets/images/gallery/whatsapp-image-2026-08-28-at-9-49-33-pm.jpg",
        alt: "Photograph from the Department of Botany, Bareilly College."
    },
    {
        id: 23,
        image: "assets/images/gallery/whatsapp-image-2026-08-28-at-9-49-35-pm-1.jpg",
        alt: "Photograph from the Department of Botany, Bareilly College."
    },
    {
        id: 24,
        image: "assets/images/gallery/whatsapp-image-2026-08-28-at-9-49-35-pm.jpg",
        alt: "Photograph from the Department of Botany, Bareilly College."
    },
    {
        id: 25,
        image: "assets/images/gallery/whatsapp-image-2026-08-28-at-9-49-37-pm-2.jpg",
        alt: "Photograph from the Department of Botany, Bareilly College."
    },
    {
        id: 26,
        image: "assets/images/gallery/whatsapp-image-2026-08-28-at-9-49-37-pm.jpg",
        alt: "Photograph from the Department of Botany, Bareilly College."
    },
    {
        id: 27,
        image: "assets/images/gallery/whatsapp-image-2026-08-28-at-9-49-39-pm-2.jpg",
        alt: "Photograph from the Department of Botany, Bareilly College."
    },
    {
        id: 28,
        image: "assets/images/gallery/whatsapp-image-2026-08-28-at-9-49-45-pm-1.jpg",
        alt: "Photograph from the Department of Botany, Bareilly College."
    },
    {
        id: 29,
        image: "assets/images/gallery/whatsapp-image-2026-08-28-at-9-49-47-pm-1.jpg",
        alt: "Photograph from the Department of Botany, Bareilly College."
    },
    {
        id: 30,
        image: "assets/images/gallery/whatsapp-image-2026-08-28-at-9-49-48-pm.jpg",
        alt: "Photograph from the Department of Botany, Bareilly College."
    }
];

/* ------------------------------------------------------------
   The carousel
------------------------------------------------------------ */
(() => {
    'use strict';

    const root    = document.getElementById('galleryCarousel');
    const stage   = document.getElementById('galleryStage');
    const thumbs  = document.getElementById('galleryThumbs');
    const count   = document.getElementById('galleryCount');
    const empty   = document.getElementById('galleryEmpty');
    const prev    = document.getElementById('galleryPrev');
    const next    = document.getElementById('galleryNext');

    if (!root || !stage) return;

    // Escape any value before it is placed in markup.
    const esc = (value = '') => String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

    // With no photographs the whole carousel is removed and a plain
    // notice is shown, rather than leaving an empty black stage.
    if (!gallery.length) {
        root.hidden = true;
        if (thumbs) thumbs.hidden = true;
        if (count) count.hidden = true;
        if (empty) empty.hidden = false;
        return;
    }

    const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* -- build ---------------------------------------------- */

    // The first photograph loads eagerly because it is visible at
    // once; the rest wait until the visitor asks for them.
    stage.innerHTML = gallery.map((item, i) => `
        <figure class="gallery-slide${i === 0 ? ' is-active' : ''}" data-slide="${i}"
                ${i === 0 ? '' : 'aria-hidden="true"'}>
            <img src="${esc(item.image)}" alt="${esc(item.alt)}"
                 loading="${i === 0 ? 'eager' : 'lazy'}" decoding="async">
        </figure>`).join('');

    thumbs.innerHTML = gallery.map((item, i) => `
        <button class="gallery-thumb${i === 0 ? ' is-active' : ''}" type="button"
                data-thumb="${i}" ${i === 0 ? 'aria-current="true"' : ''}
                aria-label="Show photograph ${i + 1} of ${gallery.length}">
            <img src="${esc(item.image)}" alt="" loading="lazy" decoding="async">
        </button>`).join('');

    const slides = [...stage.querySelectorAll('.gallery-slide')];
    const tabs   = [...thumbs.querySelectorAll('.gallery-thumb')];

    // If a photograph is missing the slide says so instead of
    // showing a broken image on the page.
    slides.forEach((slide) => {
        const img = slide.querySelector('img');
        const flag = () => slide.classList.add('is-missing');
        img.addEventListener('error', flag);
        if (img.complete && img.naturalWidth === 0) flag();
    });

    /* -- state ---------------------------------------------- */

    let current = 0;

    // scrollThumb is off for the very first call: the thumbnail strip
    // is far down the page on load, and scrolling it into view would
    // drag the whole page down to the gallery before the visitor has
    // read anything.
    const show = (index, scrollThumb = true) => {
        const total = gallery.length;
        const target = ((index % total) + total) % total;   // wraps both ways
        if (target === current && stage.dataset.ready) return;

        slides.forEach((slide, i) => {
            const active = i === target;
            slide.classList.toggle('is-active', active);
            if (active) slide.removeAttribute('aria-hidden');
            else slide.setAttribute('aria-hidden', 'true');
        });

        tabs.forEach((tab, i) => {
            const active = i === target;
            tab.classList.toggle('is-active', active);
            if (active) tab.setAttribute('aria-current', 'true');
            else tab.removeAttribute('aria-current');
        });

        count.textContent = `${target + 1} / ${total}`;

        // Keep the active thumbnail in view on narrow screens.
        if (scrollThumb) {
            tabs[target].scrollIntoView({
                behavior: reduced() ? 'auto' : 'smooth',
                block: 'nearest',
                inline: 'nearest'
            });
        }

        current = target;
        stage.dataset.ready = 'true';
    };

    /* -- controls ------------------------------------------- */

    if (prev) prev.addEventListener('click', () => show(current - 1));
    if (next) next.addEventListener('click', () => show(current + 1));

    thumbs.addEventListener('click', (event) => {
        const tab = event.target.closest('[data-thumb]');
        if (tab) show(Number(tab.dataset.thumb));
    });

    // Arrow keys step through the photographs once the carousel
    // itself, or anything inside it, has focus.
    root.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft')  { event.preventDefault(); show(current - 1); }
        if (event.key === 'ArrowRight') { event.preventDefault(); show(current + 1); }
    });

    // Swipe on touch and pen. A short drag is ignored so that a tap
    // or a slow vertical scroll does not change the photograph.
    const SWIPE = 45;
    let startX = null;

    stage.addEventListener('pointerdown', (event) => { startX = event.clientX; });
    stage.addEventListener('pointerup', (event) => {
        if (startX === null) return;
        const dx = event.clientX - startX;
        startX = null;
        if (Math.abs(dx) < SWIPE) return;
        show(dx < 0 ? current + 1 : current - 1);
    });
    stage.addEventListener('pointercancel', () => { startX = null; });

    show(0, false);
})();

/* -------------------------------------------------------------
   Torch Bearers

   The twelve portraits below were supplied by the Department on
   2026-08-28 with no names attached, so every name is bracketed and
   shows on the site as awaiting information. Fill the names in here
   and the brackets and their styling disappear on their own.

   Each entry accepts:
     id      unique number
     image   path to the portrait, relative to index.html
     name    the member's name, as the Department writes it
     alt     description for screen readers, used when the
             photograph cannot be loaded
------------------------------------------------------------- */

const torchBearers = [
    {
        id: 1,
        image: "assets/images/torch-bearers/torch-bearer-01.jpg",
        name: "[Name to be provided]",
        alt: "Portrait of a retired member of the faculty of the Department of Botany."
    },
    {
        id: 2,
        image: "assets/images/torch-bearers/torch-bearer-02.jpg",
        name: "[Name to be provided]",
        alt: "Portrait of a retired member of the faculty of the Department of Botany."
    },
    {
        id: 3,
        image: "assets/images/torch-bearers/torch-bearer-03.jpg",
        name: "[Name to be provided]",
        alt: "Portrait of a retired member of the faculty of the Department of Botany."
    },
    {
        id: 4,
        image: "assets/images/torch-bearers/torch-bearer-04.jpg",
        name: "[Name to be provided]",
        alt: "Portrait of a retired member of the faculty of the Department of Botany."
    },
    {
        id: 5,
        image: "assets/images/torch-bearers/torch-bearer-05.jpg",
        name: "[Name to be provided]",
        alt: "Portrait of a retired member of the faculty of the Department of Botany."
    },
    {
        id: 6,
        image: "assets/images/torch-bearers/torch-bearer-06.jpg",
        name: "[Name to be provided]",
        alt: "Portrait of a retired member of the faculty of the Department of Botany."
    },
    {
        id: 7,
        image: "assets/images/torch-bearers/torch-bearer-07.jpg",
        name: "[Name to be provided]",
        alt: "Portrait of a retired member of the faculty of the Department of Botany."
    },
    {
        id: 8,
        image: "assets/images/torch-bearers/torch-bearer-08.jpg",
        name: "[Name to be provided]",
        alt: "Portrait of a retired member of the faculty of the Department of Botany."
    },
    {
        id: 9,
        image: "assets/images/torch-bearers/torch-bearer-09.jpg",
        name: "[Name to be provided]",
        alt: "Portrait of a retired member of the faculty of the Department of Botany."
    },
    {
        id: 10,
        image: "assets/images/torch-bearers/torch-bearer-10.jpg",
        name: "[Name to be provided]",
        alt: "Portrait of a retired member of the faculty of the Department of Botany."
    },
    {
        id: 11,
        image: "assets/images/torch-bearers/torch-bearer-11.jpg",
        name: "[Name to be provided]",
        alt: "Portrait of a retired member of the faculty of the Department of Botany."
    },
    {
        id: 12,
        image: "assets/images/torch-bearers/torch-bearer-12.jpg",
        name: "[Name to be provided]",
        alt: "Portrait of a retired member of the faculty of the Department of Botany."
    }
];

/* ------------------------------------------------------------
   The Torch Bearers grid
------------------------------------------------------------ */
(() => {
    'use strict';

    const grid = document.getElementById('torchBearersGrid');
    if (!grid) return;

    const esc = (value = '') => String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

    // A name still wrapped in [brackets] is shown as awaiting official
    // data, the same as the bracketed fields on the faculty cards.
    const isPlaceholder = (value = '') => /^\s*\[.*\]\s*$/.test(String(value));
    const field = (value) => isPlaceholder(value)
        ? `<span class="placeholder">${esc(value)}</span>`
        : esc(value);

    grid.innerHTML = torchBearers.map((person) => `
        <figure class="torch-bearer-card">
            <div class="torch-bearer-portrait" data-media>
                <img src="${esc(person.image)}" alt="${esc(person.alt)}"
                     width="240" height="240" loading="lazy" decoding="async">
            </div>
            <figcaption class="torch-bearer-name">${field(person.name)}</figcaption>
        </figure>`).join('');

    // A portrait that fails to load leaves a plain frame rather than a
    // broken image icon.
    grid.querySelectorAll('img').forEach((img) => {
        const flag = () => img.closest('[data-media]').classList.add('is-missing');
        img.addEventListener('error', flag);
        if (img.complete && img.naturalWidth === 0) flag();
    });
})();
