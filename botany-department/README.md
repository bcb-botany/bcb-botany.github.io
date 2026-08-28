# Department of Botany — Bareilly College, Bareilly

Official-style static website for the Department of Botany, Bareilly College, Bareilly.

Built with **HTML5, CSS3 and vanilla JavaScript only**. There is no framework, no npm
install, no bundler and no build step. Open `index.html` in a browser and the site runs.

---

## 1. Running the site

**Locally** — double-click `index.html`, or open it from the browser's *File → Open* dialog.
Everything works from the `file://` protocol, including the faculty filters and profile modal.

**On a server** — upload the whole `botany-department` folder to any static host
(college server, cPanel `public_html`, GitHub Pages, Netlify, Vercel, etc.).
No configuration is required.

---

## 2. Project structure

```text
botany-department/
├── index.html            All page content and markup
├── css/
│   └── style.css         Complete stylesheet (design tokens at the top)
├── js/
│   ├── faculty.js        Faculty DATA + cards, filtering, profile modal
│   ├── staff.js          Staff DATA + cards, filtering
│   └── main.js           Header, mobile menu, smooth scroll, scroll reveal
├── assets/
│   ├── images/
│   │   ├── college/      Emblem / logo
│   │   ├── faculty/      Faculty photographs
│   │   ├── staff/        Staff photographs
│   │   └── department/   Department and laboratory photographs
│   └── icons/            Favicon
└── README.md
```

---

## 3. What is real and what is still missing

The faculty list is **real data**, taken from the official Bareilly College website
and reproduced without alteration. Nothing on the site has been invented.

### Filled in from official sources

| Source | What was taken from it |
|---|---|
| [`bcb.ac.in/botany`](https://bcb.ac.in/botany/) | All ten faculty names, designations, phone numbers, e-mail addresses, and the six published photographs |
| [`bcb.ac.in/faculty-of-science`](https://bcb.ac.in/faculty-of-science/) | Dr. Alok Kumar Khare as Incharge (Professor) of the Botany Department |
| [`bcb.ac.in/bachelor-of-science`](https://bcb.ac.in/bachelor-of-science/) and College M.Sc. Botany enrolment / cut-off notices | Programmes: B.Sc., M.Sc. |
| [`mjprudor.ac.in`](https://mjprudor.ac.in/) — Research Supervisors directory, M.J.P. Rohilkhand University | Seven faculty recognised as Ph.D. research supervisors, and the supervisor IDs quoted in the profile notes |
| [`bcb.ac.in/contact-us`](https://bcb.ac.in/contact-us/) | Postal address, College office phone and e-mail, office hours |
| Faculty profile form supplied by Dr. (Mrs.) Shalini Saxena (received 2026-08-28) | Her qualifications, specialization, education, research interests, teaching experience, award, activity counts, 28 published papers, and her full-resolution photograph |

### Still awaiting official departmental data

Everything below is written in square brackets, shown in italics with a soft gold
underline, and has **not** been guessed at:

| Where | What |
|---|---|
| `index.html` — Hero, About | Department introduction, description, academic focus, teaching, laboratory learning, research |
| `index.html` — Department at a glance | Established year, number of laboratories |
| `index.html` — Head of Department | Qualification, specialization, message from the Head |
| `index.html` — Facilities | Description of each facility (or remove cards that do not apply) |
| `index.html` — Highlights | Number of laboratories |
| `index.html` — Contact | Map / location |
| `js/faculty.js` | `qualification` and `specialization` for every member **except Dr. (Mrs.) Shalini Saxena**; contact details for the four listed as "Shri" |
| `js/staff.js` | The whole `staff` array — see below |

### Two points to reconcile with the Department

1. **Four members have no photograph and no contact details.** The College lists
   Sanjay Singh, Gaurav Kumar, Ragib Hussain and Vinay Kumar Singh as "Shri", with a
   generic icon in place of a portrait. Their cards show a monogram instead. The
   University supervisor directory lists two of them with a doctorate and with contact
   details the College page does not carry; those are recorded as comments at the top
   of `js/faculty.js` rather than published as fact.
2. **Some contact details disagree between the two sources.** Where they do, the
   College page has been treated as authoritative. The alternatives are listed in the
   same comment block.

### About the photographs

The College publishes its faculty portraits at **90 x 90 pixels** — that is the original
file size, confirmed against the site's own media API, not a thumbnail of something
larger. They have therefore been centre-cropped square, resampled to 240 x 240 and
displayed as a **circular portrait mark** rather than stretched into a large rectangular
frame, where the low resolution would be obvious. If the Department can supply
higher-resolution photographs, drop them into `assets/images/faculty/` over the existing
files and they will simply look sharper — no code change is needed.

Dr. (Mrs.) Shalini Saxena supplied her own photograph, so `shalini-saxena.jpg` is a
full-resolution 480 × 480 crop and is visibly sharper than the rest. That is what every
portrait should look like once the other members send theirs in.

---

## 4. Updating faculty

Open `js/faculty.js` and edit the `faculty` array at the top. Everything on the page is
generated from it.

```javascript
{
    id: 1,
    name: "Dr. Alok Kumar Khare",
    designation: "Professor & Incharge",
    category: "professor",                 // professor | associate-professor | assistant-professor
    qualification: "M.Sc., Ph.D.",
    specialization: "Plant Physiology",
    email: "dralokkhare@gmail.com",
    phone: "+91 941 219 3273",
    image: "assets/images/faculty/khare.jpg",   // "" shows the member's initials instead
    bio: "Profile text shown in the View Profile window."
}
```

- `category` must be one of the three values above — it drives the filter buttons.
- An `email` containing `@` automatically becomes a clickable `mailto:` link, and a
  `phone` containing digits becomes a `tel:` link.
- An empty `image` shows a monogram of the member's initials, which is what the four
  members without a published photograph currently get. Honorifics are skipped, so
  "Shri Vinay Kumar Singh" becomes **VK**.
- Text left in `[brackets]` is automatically styled as awaiting-information.

### Full profiles

An entry may also carry any of these **optional** fields. Each renders as its own block
in the View Profile window and is skipped entirely when absent, so a short entry and a
full one both look right:

```javascript
education:    [ { degree, institution, year, detail } ],
research:     [ "paragraph", ... ],          // research interests, in prose
teaching:     [ "paragraph", ... ],          // teaching experience and courses
awards:       [ "Award name, awarding body (year)", ... ],
activities:   [ { label, value } ],          // publication / activity counts
publications: [ { year, title, journal, issn, coauthors } ]
```

`js/faculty.js` entry 6, **Dr. (Mrs.) Shalini Saxena**, is filled in from the faculty
profile form she supplied and is the working example — copy its shape when the other
members return theirs. Write plain characters in these strings (`&`, `—`, `'`), not HTML
entities: the renderer escapes everything, so an entity would show as literal text.

Her form also carries a residential address and a landline. Those are **deliberately not
published**; only the mobile number the College already lists is on the site.

## 5. Updating staff

`js/staff.js` ships with an **empty** `staff` array, so the Department Staff section
shows a notice instead of rows. This is deliberate: the College publishes no
non-teaching, laboratory or Class-IV staff roster for the Department, and no rows were
invented to fill the space. Add the real entries to the array and the grid, the filters
and the counts all start working again — `category` must be `laboratory-staff`,
`lab-attendants` or `other-employees`. The expected shape is documented at the top of
the file.

## 6. Adding photographs

Place files in the matching folder and point the entry's `image` at them:

| Image | Folder | Suggested size |
|---|---|---|
| Faculty portrait | `assets/images/faculty/` | square, 240 × 240 px or larger |
| Staff portrait | `assets/images/staff/` | 400 × 400 px |
| Department / hero photograph | `assets/images/department/` | 1600 × 1200 px (4:3) |
| College emblem | `assets/images/college/` | square, SVG or PNG |

Use `.webp` where possible, otherwise optimised `.jpg`. Keep files under ~300 KB.
Faculty portraits are shown as a circle, so square images crop best.
If a faculty photograph is missing or its path is wrong, the card falls back to the
member's initials rather than a broken image, so the layout never breaks.

To replace the hero illustration with a real photograph, change the `src` of the image
inside `<figure class="hero-figure">` in `index.html`.

---

## 7. Changing the colours or typography

All design tokens are CSS variables at the top of `css/style.css`:

```css
:root {
    --primary: #1B4332;      /* deep forest green */
    --primary-dark: #081C15;
    --accent: #B08D57;       /* muted gold */
    --background: #F8F7F2;
    --surface: #FFFFFF;
    --text: #1C1C1C;
    --muted: #667085;
    --border: #E5E3DC;
}
```

Typography: *Playfair Display* (serif headings) and *Inter* (interface text), loaded from
Google Fonts. If the college server has no internet access, download both families into
`assets/fonts/`, add `@font-face` rules and remove the Google Fonts `<link>` from
`index.html`. The site already falls back to Georgia / system sans-serif if the fonts
do not load.

---

## 8. Features

- Sticky header that becomes compact on scroll, with an active-section indicator
- Animated mobile navigation drawer (focus-trapped, closes on Escape)
- Smooth scrolling with correct sticky-header offset
- Faculty filtering by designation, staff filtering by category
- Accessible faculty profile modal — close button, Escape key, click outside, focus return
- Scroll-reveal animations via `IntersectionObserver`
- Full support for `prefers-reduced-motion: reduce`
- Responsive from 375 px to 1440 px and beyond, with no horizontal scrolling
- Semantic HTML, one `<h1>`, ARIA labels, visible focus states, lazy-loaded images
- Print stylesheet, so the page prints as a clean departmental handout

## 9. Browser support

Current versions of Chrome, Edge, Firefox and Safari.

---

© 2026 Bareilly College, Bareilly — Department of Botany.
