/* =============================================================
   staff.js — Non-teaching staff data, rendering and filtering
   Department of Botany, Bareilly College, Bareilly
   -------------------------------------------------------------
   HOW TO UPDATE THIS PAGE
   Edit only the STAFF array below.

   Each entry accepts:
     id           unique number
     name         full name
     designation  e.g. "Lab Attendant"
     category     "laboratory-staff" | "lab-attendants" | "other-employees"
     image        path to the photograph, e.g. "assets/images/staff/name.jpg"
                  (portrait, ideally 400x400px or larger)

   -------------------------------------------------------------
   THE ARRAY IS DELIBERATELY EMPTY

   The College publishes no non-teaching, laboratory or Class-IV staff
   roster for the Department of Botany. https://bcb.ac.in/botany/ lists
   the ten teaching members only, and no other official source carries a
   departmental staff list. Rather than show invented rows, the section
   states plainly that the list has not yet been published.

   Add the real entries in this shape once the Department supplies them:

       {
           id: 1,
           name: "Full Name",
           designation: "Laboratory Assistant",
           category: "laboratory-staff",
           image: "assets/images/staff/full-name.jpg"
       }
   ============================================================= */

const staff = [];

/* ------------------------------------------------------------
   Rendering and filtering
------------------------------------------------------------ */
(() => {
    'use strict';

    const grid    = document.getElementById('staffGrid');
    const empty   = document.getElementById('staffEmpty');
    const filters = document.getElementById('staffFilters');

    if (!grid) return;

    const esc = (value = '') => String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

    const isPlaceholder = (value = '') => /^\s*\[.*\]\s*$/.test(String(value));
    const field = (value) => isPlaceholder(value)
        ? `<span class="placeholder">${esc(value)}</span>`
        : esc(value);

    // Initials are used behind the photograph; a placeholder name has none.
    const initials = (name = '') => {
        const letters = String(name).replace(/[^A-Za-z\s.]/g, ' ')
            .split(/\s+/)
            .filter(Boolean)
            .map((word) => word[0])
            .join('')
            .toUpperCase();
        return letters.slice(0, 2) || '—';
    };

    const watchImage = (img) => {
        if (!img) return;
        const flag = () => {
            const holder = img.closest('[data-media]');
            if (holder) holder.classList.add('is-missing');
        };
        img.addEventListener('error', flag);
        if (img.complete && img.naturalWidth === 0) flag();
    };

    const cardMarkup = (person) => `
        <article class="staff-card" data-category="${esc(person.category)}">
            <div class="staff-avatar media" data-media>
                <img src="${esc(person.image)}" alt="Photograph of ${esc(person.name)}, ${esc(person.designation)}"
                     width="132" height="132" loading="lazy" decoding="async">
                <div class="media-fallback" aria-hidden="true">
                    <span class="media-fallback-label">${esc(initials(person.name))}</span>
                </div>
            </div>
            <div class="staff-card-body">
                <h3 class="staff-name">${field(person.name)}</h3>
                <p class="staff-designation">${field(person.designation)}</p>
            </div>
        </article>`;

    const render = (category = 'all') => {
        const list = category === 'all'
            ? staff
            : staff.filter((person) => person.category === category);

        grid.innerHTML = list.map(cardMarkup).join('');
        grid.querySelectorAll('img').forEach(watchImage);

        if (empty) empty.hidden = list.length > 0;
    };

    if (filters) {
        filters.addEventListener('click', (event) => {
            const button = event.target.closest('.filter');
            if (!button) return;

            filters.querySelectorAll('.filter').forEach((btn) => {
                const active = btn === button;
                btn.classList.toggle('is-active', active);
                btn.setAttribute('aria-pressed', String(active));
            });

            render(button.dataset.filter);
        });
    }

    render('all');
})();
