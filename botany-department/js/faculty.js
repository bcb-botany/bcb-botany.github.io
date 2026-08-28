/* =============================================================
   faculty.js — Faculty data, card rendering, filtering, modal
   Department of Botany, Bareilly College, Bareilly
   -------------------------------------------------------------
   HOW TO UPDATE THIS PAGE
   Edit only the FACULTY array below. Every card and profile on
   the website is generated from it.

   Each entry accepts:
     id             unique number
     name           full name, as printed by the College
     designation    printed on the card, e.g. "Professor"
     category       "professor" | "associate-professor" | "assistant-professor"
     qualification  academic qualifications
     specialization area of specialization
     email          official email address
     phone          contact number
     image          path to the photograph, or "" to show initials instead
     bio            profile / biographical note

   These further fields are all OPTIONAL. Each one renders as its own
   block in the View Profile window, and is skipped entirely when absent,
   so a short entry and a full one both look right:

     education      [ { degree, institution, year, detail } ]
     research       [ "paragraph", ... ]   research interests, in prose
     teaching       [ "paragraph", ... ]   teaching experience and courses
     awards         [ "Award name, awarding body (year)", ... ]
     activities     [ { label, value } ]   publication / activity counts
     publications   [ { year, title, journal, issn, coauthors } ]

   Dr. (Mrs.) Shalini Saxena is filled in from the faculty profile form
   she supplied (received 2026-08-28); her photograph is her own, at full
   resolution. Use her entry as the model when the other members send
   theirs in. Her residential address and landline are on that form but
   are deliberately NOT published here.

   -------------------------------------------------------------
   WHERE THIS DATA CAME FROM

   [1] Department of Botany page, official College website
       https://bcb.ac.in/botany/
       — names, designations, phone numbers, e-mail addresses and the
         six photographs now in assets/images/faculty/.
   [2] Faculty of Science page, official College website
       https://bcb.ac.in/faculty-of-science/
       — "Dr. Alok Kumar Khare — Incharge (Professor), Botany Department".
   [3] Research Supervisors directory, Directorate of Research,
       M.J.P. Rohilkhand University, Bareilly (mjprudor.ac.in)
       — recognition as Ph.D. research supervisor and the supervisor
         IDs quoted in the bios.

   STILL AWAITING OFFICIAL DEPARTMENTAL DATA
   Qualification and specialization are published nowhere in the sources
   above, so they remain in [brackets]. Nothing has been invented.

   Four members are listed by the College as "Shri", with no photograph
   and no contact details; those fields are left bracketed. The University
   supervisor directory [3] lists two of them with a doctorate and with
   contact details the College page does not carry. These are recorded
   here as comments so the Department can reconcile them, rather than
   published on the site as fact:
       Gaurav Kumar      — "Dr.", 9958947893, gauravkumar.bhu@gmail.com
       Vinay Kumar Singh — "Dr.", 9628114215, singh.vinayks@gmail.com
   The same directory also shows different numbers for two members
   (Shalini Saxena 8006865859; Neeraj Pal Malik 7017980402) and a
   rediffmail address for Rajeev Kumar Yadav. The College page has been
   treated as authoritative throughout.
   ============================================================= */

const faculty = [
    {
        id: 1,
        name: "Dr. Alok Kumar Khare",
        designation: "Professor & Incharge",
        category: "professor",
        qualification: "[Qualification]",
        specialization: "[Specialization]",
        email: "dralokkhare@gmail.com",
        phone: "+91 941 219 3273",
        image: "assets/images/faculty/khare.jpg",
        bio: "Professor of Botany and Incharge of the Department of Botany, Bareilly College, Bareilly. Recognised Ph.D. research supervisor in Plant Science under Mahatma Jyotiba Phule Rohilkhand University, Bareilly (supervisor ID 20SUP0186)."
    },
    {
        id: 2,
        name: "Dr. (Mrs.) Asha Rani",
        designation: "Associate Professor",
        category: "associate-professor",
        qualification: "[Qualification]",
        specialization: "[Specialization]",
        email: "asha.alig@gmail.com",
        phone: "+91 941 100 9595",
        image: "assets/images/faculty/asha-rani.jpg",
        bio: "Associate Professor in the Department of Botany, Bareilly College, Bareilly. Recognised Ph.D. research supervisor in Plant Science under Mahatma Jyotiba Phule Rohilkhand University, Bareilly (supervisor ID 21SUP0467)."
    },
    {
        id: 3,
        name: "Dr. Rajeev Kumar Yadav",
        designation: "Assistant Professor",
        category: "assistant-professor",
        qualification: "[Qualification]",
        specialization: "[Specialization]",
        email: "rajeevbotany@yahoo.com",
        phone: "+91 941 260 2716",
        image: "assets/images/faculty/rajeev-yadav.jpg",
        bio: "Assistant Professor in the Department of Botany, Bareilly College, Bareilly. Recognised Ph.D. research supervisor in Plant Science under Mahatma Jyotiba Phule Rohilkhand University, Bareilly (supervisor ID 21SUP0471)."
    },
    {
        id: 4,
        name: "Dr. Neeraj Pal Malik",
        designation: "Assistant Professor",
        category: "assistant-professor",
        qualification: "[Qualification]",
        specialization: "[Specialization]",
        email: "mrjmalik80@gmail.com",
        phone: "+91 975 928 7188",
        image: "assets/images/faculty/neeraj-malik.jpg",
        bio: "Assistant Professor in the Department of Botany, Bareilly College, Bareilly. Recognised Ph.D. research supervisor in Plant Science under Mahatma Jyotiba Phule Rohilkhand University, Bareilly (supervisor ID 21SUP0538)."
    },
    {
        id: 5,
        name: "Dr. Narendra Pal Singh",
        designation: "Assistant Professor",
        category: "assistant-professor",
        qualification: "[Qualification]",
        specialization: "[Specialization]",
        email: "narendrapalsingh529@gmail.com",
        phone: "+91 959 943 5770",
        image: "assets/images/faculty/narendra-singh.jpg",
        bio: "Assistant Professor in the Department of Botany, Bareilly College, Bareilly."
    },
    {
        id: 6,
        name: "Dr. (Mrs.) Shalini Saxena",
        designation: "Assistant Professor",
        category: "assistant-professor",
        qualification: "M.Sc. (Botany), Ph.D., CSIR-NET (JRF)",
        specialization: "Cytogenetics & Molecular Biology",
        email: "2126shalini@gmail.com",
        phone: "+91 9719677151",
        image: "assets/images/faculty/shalini-saxena.jpg",
        bio: "Assistant Professor in the Department of Botany, Bareilly College, Bareilly, since 2004. Recognised Ph.D. research supervisor in Plant Science under Mahatma Jyotiba Phule Rohilkhand University, Bareilly (supervisor ID 22SUP0611).",
        education: [
            {
                degree: "Ph.D.",
                institution: "Bareilly College, Bareilly",
                year: "2006",
                detail: "Thesis: An Evaluation of Cytotoxicity of Some Common Spices on Plant Chromosomes"
            },
            {
                degree: "CSIR–NET (JRF)",
                institution: "Life Sciences",
                year: "2002"
            },
            {
                degree: "M.Sc. (Botany)",
                institution: "Bareilly College, Bareilly",
                year: "2001"
            }
        ],
        research: [
            "My research interest lies in cytogenetics and molecular biology, with a focus on understanding chromosome structure, organization, and behaviour at the cellular level. I am particularly interested in studying gene structure, expression, and regulation, and how these genetic processes influence the growth, development, and adaptation of organisms.",
            "I aim to explore how genetic variations and chromosomal changes occur under different environmental conditions, and how these changes affect overall biological functions. Through integrating cytogenetic techniques with molecular approaches, I seek to contribute to a better understanding of genetic stability, biodiversity, and the role of genes in environmental response and sustainability."
        ],
        teaching: [
            "22 years of undergraduate and 18 years of postgraduate teaching experience in Botany since 2004.",
            "In accordance with NEP guidelines, teaches Phycology, Mycology, Bryology, Genetics, Cytology, Plant Breeding, Plant Physiology, Biochemistry, Plant Taxonomy, Anatomy and Embryology.",
            "Teaching approach emphasises conceptual clarity, practical understanding and interdisciplinary learning, engaging students through updated curricula while fostering critical thinking and scientific aptitude."
        ],
        awards: [
            "Shrimati Bitoli Devi Award, S.R.B.S. Shahjahanpur (2023)"
        ],
        activities: [
            { label: "Papers in international journals", value: 28 },
            { label: "Chapters in edited books", value: 8 },
            { label: "Books & monographs (single author)", value: 2 },
            { label: "Books (co-authored)", value: 3 },
            { label: "Papers presented at seminars", value: 15 },
            { label: "Seminars / conferences attended", value: 33 },
            { label: "Seminars / conferences organised", value: 2 },
            { label: "Workshops organised", value: 2 },
            { label: "Resource lectures delivered", value: 6 },
            { label: "Research projects (ongoing)", value: 1 },
            { label: "Professional body memberships", value: 4 }
        ],
        publications: [
            { year: "2025", title: "Urbanisation and Erosion of Cultural Identity: Challenges and Pathway of Preservation", journal: "International Journal of Innovative Research in Technology", issn: "2349-6002", coauthors: "Tayyaba Khan" },
            { year: "2025", title: "Phytolectins — Wonder Biomolecules for the Benefit of Mankind", journal: "Indian Journal of Advanced Botany", issn: "2582-9475" },
            { year: "2025", title: "Water Security — A Need of the 21st Century", journal: "International Journal of Environmental and Ecology Research", issn: "2664-7117" },
            { year: "2025", title: "Quantitative Analysis of Ethnomedicinal Plants of Bareilly District", journal: "International Journal of Botany Studies", issn: "2455-541X" },
            { year: "2025", title: "Role of Machine Learning in Drug Discovery from Medicinal Plants", journal: "International Journal of Advanced Research in Engineering Technology and Science", issn: "2349-2819" },
            { year: "2024", title: "Purification and Characterization of a Lectin from Cucurbita moschata", journal: "International Journal of Research and Analytical Reviews", issn: "2348-1269" },
            { year: "2023", title: "Cytotoxic and Genotoxic Potential of Some Commonly Used Food Colours", journal: "Journal of Plant Development Sciences", issn: "0974-6382" },
            { year: "2023", title: "A Case Study on Fossil Plants (Exceptional Preservation of Plant Fossils)", journal: "International Journal of Multidisciplinary Research and Innovation", issn: "2583-083X" },
            { year: "2023", title: "Hazardous Effects of Synthetic Food Colours", journal: "Plant Archives", issn: "0972-5210" },
            { year: "2022", title: "Chromosomal Aberrations in Plant Bioassay", journal: "Plant Archives", issn: "0972-5210" },
            { year: "2022", title: "Status of Wetlands in Uttar Pradesh and their Conservation, Management and Restoration Strategies", journal: "International Journal of Ecology and Environmental Sciences", issn: "2664-7125" },
            { year: "2022", title: "The Role of the Molecular Clock in Tracking the Evolutionary History of Viruses", journal: "International Journal of Research and Analytical Reviews", issn: "2348-1269" },
            { year: "2022", title: "Role of Alkaloids in Biological Systems", journal: "IOSR Journal of Pharmacy and Biological Sciences", issn: "2278-3008" },
            { year: "2022", title: "In Vitro Culture of Plants Under Different Conditions", journal: "International Journal of Multidisciplinary Research and Technology", issn: "2582-7358" },
            { year: "2021", title: "In Vitro Micropropagation of Some Ornamental Potted Plants", journal: "International Journal of Multidisciplinary Research and Technology", issn: "2582-7358" },
            { year: "2021", title: "Importance of Plant Growth Promoting Rhizobacteria in Sustainable Vegetable Production", journal: "International Journal of Multidisciplinary Research and Technology", issn: "2582-7358" },
            { year: "2021", title: "Secondary Metabolites in Plants", journal: "International Journal of Multidisciplinary Research and Technology", issn: "2582-7358" },
            { year: "2021", title: "Machine Learning Models for Early Detection of Plant Diseases Using Leaf Image Analysis", journal: "International Journal of Multidisciplinary Research and Technology", issn: "2582-7359" },
            { year: "2020", title: "An Evaluation of Cytotoxic Potential of Trigonella foenum-graecum Using Allium cepa Root Meristem", journal: "Journal of Plant Development Sciences", issn: "0974-6382" },
            { year: "2020", title: "Cultivation and Identification of Pathogens for Plant Disease Diagnosis", journal: "International Journal of Multidisciplinary Research and Technology", issn: "2582-7358" },
            { year: "2020", title: "An Assessment of the Impact of Ground Water Irrigation on Seed Viability of Paddy Crop (Oryza sativa L.)", journal: "Journal of Plant Development Sciences", issn: "0974-6382", coauthors: "Shivi Saxena" },
            { year: "2019", title: "Role of RNA-Based Signalling in Plant Defence Against Viruses", journal: "International Journal of Enhanced Research in Science, Technology and Engineering", issn: "2319-7463" },
            { year: "2019", title: "Fluorescence In Situ Hybridisation (FISH) in Plant Chromosome Mapping: A Review", journal: "International Journal of Enhanced Research in Science, Technology and Engineering", issn: "2319-7463" },
            { year: "2018", title: "Forensic Botany's Contributions and Contemporary Trends in Crime Scene Investigation", journal: "International Journal of Enhanced Research in Science, Technology and Engineering", issn: "2319-7463" },
            { year: "2018", title: "To Combat Food Fraud, Use Plant Physiological Stable Oxygen Isotope Models", journal: "International Journal of Enhanced Research in Science, Technology and Engineering", issn: "2319-7463" },
            { year: "2018", title: "Paleobotanical Evidence for the Evolution of Land Plants: A Statistical and Analytical Study", journal: "International Journal of All Research Education and Scientific Methods", issn: "2455-6211" },
            { year: "2017", title: "Influence of Microplastics on Root Morphology and Rhizosphere Soil Microbiology", journal: "Eduzone Research Journal", issn: "2319-5045" },
            { year: "2006", title: "Studies on the Somatic Chromosomal Lesions of Vicia faba Induced by Curry Leaf Powder", journal: "Advances in Plant Sciences", issn: "0970-3586" }
        ]
    },
    {
        id: 7,
        name: "Shri Sanjay Singh",
        designation: "Assistant Professor",
        category: "assistant-professor",
        qualification: "[Qualification]",
        specialization: "[Specialization]",
        email: "[Official Email]",
        phone: "[Contact Number]",
        image: "",
        bio: "Assistant Professor in the Department of Botany, Bareilly College, Bareilly."
    },
    {
        id: 8,
        name: "Shri Gaurav Kumar",
        designation: "Assistant Professor",
        category: "assistant-professor",
        qualification: "[Qualification]",
        specialization: "[Specialization]",
        email: "[Official Email]",
        phone: "[Contact Number]",
        image: "",
        bio: "Assistant Professor in the Department of Botany, Bareilly College, Bareilly. Recognised Ph.D. research supervisor in Plant Science under Mahatma Jyotiba Phule Rohilkhand University, Bareilly (supervisor ID 23SUP0768)."
    },
    {
        id: 9,
        name: "Shri Ragib Hussain",
        designation: "Assistant Professor",
        category: "assistant-professor",
        qualification: "[Qualification]",
        specialization: "[Specialization]",
        email: "[Official Email]",
        phone: "[Contact Number]",
        image: "",
        bio: "Assistant Professor in the Department of Botany, Bareilly College, Bareilly."
    },
    {
        id: 10,
        name: "Shri Vinay Kumar Singh",
        designation: "Assistant Professor",
        category: "assistant-professor",
        qualification: "[Qualification]",
        specialization: "[Specialization]",
        email: "[Official Email]",
        phone: "[Contact Number]",
        image: "",
        bio: "Assistant Professor in the Department of Botany, Bareilly College, Bareilly. Recognised Ph.D. research supervisor in Plant Science under Mahatma Jyotiba Phule Rohilkhand University, Bareilly (supervisor ID 25SUP0053)."
    }
];

/* ------------------------------------------------------------
   Rendering, filtering and the profile modal
------------------------------------------------------------ */
(() => {
    'use strict';

    const grid    = document.getElementById('facultyGrid');
    const empty   = document.getElementById('facultyEmpty');
    const filters = document.getElementById('facultyFilters');
    const modal   = document.getElementById('facultyModal');
    const panel   = document.getElementById('modalPanel');

    if (!grid) return;

    const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';
    let lastFocused = null;

    /* -- helpers ------------------------------------------- */

    // Escape any value before it is placed in markup.
    const esc = (value = '') => String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

    // Values still wrapped in [brackets] are marked as awaiting official data.
    const isPlaceholder = (value = '') => /^\s*\[.*\]\s*$/.test(String(value));
    const field = (value) => isPlaceholder(value)
        ? `<span class="placeholder">${esc(value)}</span>`
        : esc(value);

    // A real address becomes a mailto: link; a placeholder does not.
    const emailField = (value) => isPlaceholder(value) || !String(value).includes('@')
        ? field(value)
        : `<a href="mailto:${esc(value)}">${esc(value)}</a>`;

    // A real number becomes a tel: link; a placeholder does not.
    const phoneField = (value) => isPlaceholder(value) || !/\d/.test(String(value))
        ? field(value)
        : `<a href="tel:${esc(String(value).replace(/[^\d+]/g, ''))}">${esc(value)}</a>`;

    // Initials shown when the College publishes no photograph. Honorifics
    // ("Dr.", "Shri") and bracketed forms ("(Mrs.)") are skipped.
    const HONORIFIC = /^(dr|prof|shri|smt|mr|mrs|ms|sri)\.?$/i;
    const initials = (name = '') => String(name)
        .replace(/\([^)]*\)/g, ' ')
        .split(/\s+/)
        .filter((word) => word && !HONORIFIC.test(word))
        .slice(0, 2)
        .map((word) => word[0].toUpperCase())
        .join('');

    // If a photograph fails to load, fall back to the initials mark
    // instead of leaving a broken image on the page.
    const watchImage = (img) => {
        if (!img) return;
        const flag = () => {
            const holder = img.closest('[data-media]');
            if (holder) holder.classList.add('is-missing');
        };
        img.addEventListener('error', flag);
        if (img.complete && img.naturalWidth === 0) flag();
    };

    // The College publishes 90x90 portraits, so they are shown as a
    // compact circular mark rather than stretched into a large frame.
    const avatarMarkup = (person, size) => person.image
        ? `<div class="portrait-avatar" data-media>
               <img src="${esc(person.image)}" alt="Photograph of ${esc(person.name)}, ${esc(person.designation)}"
                    width="${size}" height="${size}" loading="lazy" decoding="async">
               <span class="portrait-initials" aria-hidden="true">${esc(initials(person.name))}</span>
           </div>`
        : `<div class="portrait-avatar is-missing" data-media>
               <span class="portrait-initials" aria-hidden="true">${esc(initials(person.name))}</span>
               <span class="visually-hidden">No photograph published for ${esc(person.name)}</span>
           </div>`;

    /* -- optional profile blocks --------------------------- */

    // Each block is emitted only when the member has that field, so a
    // sparse entry simply produces a shorter profile window.
    const block = (title, body) => body
        ? `<section class="profile-block">
               <h3 class="modal-subhead">${esc(title)}</h3>
               ${body}
           </section>`
        : '';

    const paragraphs = (list) => Array.isArray(list) && list.length
        ? list.map((text) => `<p>${esc(text)}</p>`).join('')
        : '';

    const bullets = (list) => Array.isArray(list) && list.length
        ? `<ul class="profile-list">${list.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>`
        : '';

    const educationList = (list) => Array.isArray(list) && list.length
        ? `<ul class="profile-timeline">${list.map((item) => `
               <li>
                   <span class="timeline-year">${esc(item.year)}</span>
                   <span class="timeline-body">
                       <strong>${esc(item.degree)}</strong>
                       ${item.institution ? `<span class="timeline-meta">${esc(item.institution)}</span>` : ''}
                       ${item.detail ? `<span class="timeline-detail">${esc(item.detail)}</span>` : ''}
                   </span>
               </li>`).join('')}</ul>`
        : '';

    const activityGrid = (list) => Array.isArray(list) && list.length
        ? `<dl class="activity-grid">${list.map((item) => `
               <div class="activity-item">
                   <dt>${esc(item.label)}</dt>
                   <dd>${esc(item.value)}</dd>
               </div>`).join('')}</dl>`
        : '';

    const publicationList = (list) => Array.isArray(list) && list.length
        ? `<ol class="publication-list">${list.map((item) => `
               <li>
                   <span class="publication-year">${esc(item.year)}</span>
                   <span class="publication-body">
                       <span class="publication-title">${esc(item.title)}</span>
                       <span class="publication-meta">
                           ${esc(item.journal)}${item.issn ? ` &middot; ISSN ${esc(item.issn)}` : ''}
                           ${item.coauthors ? ` &middot; with ${esc(item.coauthors)}` : ''}
                       </span>
                   </span>
               </li>`).join('')}</ol>`
        : '';

    const extraMarkup = (person) => [
        block('Education', educationList(person.education)),
        block('Research Interests', paragraphs(person.research)),
        block('Teaching', paragraphs(person.teaching)),
        block('Honours & Awards', bullets(person.awards)),
        block('Publications & Academic Activities', activityGrid(person.activities)),
        block(
            `Published Papers${Array.isArray(person.publications) ? ` (${person.publications.length})` : ''}`,
            publicationList(person.publications)
        )
    ].join('');

    /* -- cards --------------------------------------------- */

    const cardMarkup = (person) => `
        <article class="faculty-card" data-category="${esc(person.category)}">
            <div class="faculty-card-head">
                ${avatarMarkup(person, 240)}
            </div>
            <div class="faculty-card-body">
                <h3 class="faculty-card-name">${field(person.name)}</h3>
                <p class="faculty-card-designation">${esc(person.designation)}</p>
                <p class="faculty-card-spec">
                    <span class="label">Specialization</span>
                    ${field(person.specialization)}
                </p>
                <button class="profile-link" type="button" data-profile="${esc(person.id)}"
                        aria-label="View profile of ${esc(person.name)}">
                    View Profile
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"
                         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M5 12h13M13 6l6 6-6 6"/>
                    </svg>
                </button>
            </div>
        </article>`;

    const render = (category = 'all') => {
        const list = category === 'all'
            ? faculty
            : faculty.filter((person) => person.category === category);

        grid.innerHTML = list.map(cardMarkup).join('');
        grid.querySelectorAll('img').forEach(watchImage);

        if (empty) empty.hidden = list.length > 0;
    };

    /* -- filtering ----------------------------------------- */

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

    /* -- profile modal ------------------------------------- */

    const openModal = (person, trigger) => {
        if (!modal || !person) return;
        lastFocused = trigger || document.activeElement;

        const holder = document.getElementById('modalPortrait');
        holder.innerHTML = avatarMarkup(person, 240);
        holder.querySelectorAll('img').forEach(watchImage);

        document.getElementById('modalDesignation').textContent = person.designation;
        document.getElementById('modalName').innerHTML             = field(person.name);
        document.getElementById('modalQualification').innerHTML    = field(person.qualification);
        document.getElementById('modalSpecialization').innerHTML   = field(person.specialization);
        document.getElementById('modalEmail').innerHTML            = emailField(person.email);
        document.getElementById('modalPhone').innerHTML            = phoneField(person.phone);
        document.getElementById('modalBio').innerHTML              = field(person.bio);
        document.getElementById('modalExtra').innerHTML            = extraMarkup(person);

        modal.hidden = false;
        document.body.classList.add('is-locked');
        // Next frame, so the opening transition is applied.
        requestAnimationFrame(() => {
            modal.classList.add('is-open');
            panel.scrollTop = 0;
            panel.focus();
        });
    };

    const closeModal = () => {
        if (!modal || modal.hidden) return;
        modal.classList.remove('is-open');
        document.body.classList.remove('is-locked');

        const finish = () => { modal.hidden = true; };
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        reduced ? finish() : window.setTimeout(finish, 300);

        if (lastFocused && document.contains(lastFocused)) lastFocused.focus();
        lastFocused = null;
    };

    // Keep Tab inside the dialog while it is open.
    const trapFocus = (event) => {
        const items = [...panel.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null);
        if (!items.length) { event.preventDefault(); panel.focus(); return; }

        const first = items[0];
        const last  = items[items.length - 1];
        const active = document.activeElement;

        if (event.shiftKey && (active === first || active === panel)) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && active === last) {
            event.preventDefault();
            first.focus();
        }
    };

    grid.addEventListener('click', (event) => {
        const trigger = event.target.closest('[data-profile]');
        if (!trigger) return;
        const person = faculty.find((item) => String(item.id) === trigger.dataset.profile);
        openModal(person, trigger);
    });

    if (modal) {
        // Close button and backdrop.
        modal.addEventListener('click', (event) => {
            if (event.target.closest('[data-modal-close]')) closeModal();
        });

        document.addEventListener('keydown', (event) => {
            if (modal.hidden) return;
            if (event.key === 'Escape') { event.preventDefault(); closeModal(); }
            if (event.key === 'Tab') trapFocus(event);
        });
    }

    render('all');
})();
