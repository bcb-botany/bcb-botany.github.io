/* =============================================================
   main.js — Site behaviour
   Department of Botany, Bareilly College, Bareilly
   -------------------------------------------------------------
   Modules
     1. Sticky / compact header
     2. Mobile navigation drawer
     3. Smooth scrolling for in-page links
     4. Active navigation state
     5. Scroll reveal animations
   Faculty and staff behaviour lives in faculty.js and staff.js.
   ============================================================= */

(() => {
    'use strict';

    const prefersReducedMotion = () =>
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const header = document.getElementById('siteHeader');
    const headerHeight = () => (header ? header.offsetHeight : 0);

    /* ---------------------------------------------------------
       1. Sticky header — becomes compact once the page scrolls
    --------------------------------------------------------- */
    const stickyHeader = () => {
        if (!header) return;
        const update = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
        update();
        return update;
    };

    /* ---------------------------------------------------------
       2. Mobile navigation drawer
    --------------------------------------------------------- */
    const mobileNav = () => {
        const toggle = document.getElementById('navToggle');
        const drawer = document.getElementById('mobileNav');
        const scrim  = document.getElementById('navScrim');
        if (!toggle || !drawer || !scrim) return;

        let isOpen = false;

        const open = () => {
            isOpen = true;
            drawer.hidden = false;
            scrim.hidden = false;
            requestAnimationFrame(() => {
                drawer.classList.add('is-open');
                scrim.classList.add('is-open');
            });
            toggle.setAttribute('aria-expanded', 'true');
            toggle.setAttribute('aria-label', 'Close navigation menu');
            document.body.classList.add('is-locked');
            const firstLink = drawer.querySelector('.drawer-link');
            if (firstLink) firstLink.focus();
        };

        const close = ({ restoreFocus = true } = {}) => {
            if (!isOpen) return;
            isOpen = false;
            drawer.classList.remove('is-open');
            scrim.classList.remove('is-open');
            toggle.setAttribute('aria-expanded', 'false');
            toggle.setAttribute('aria-label', 'Open navigation menu');
            document.body.classList.remove('is-locked');

            const hide = () => { drawer.hidden = true; scrim.hidden = true; };
            prefersReducedMotion() ? hide() : window.setTimeout(hide, 380);

            if (restoreFocus) toggle.focus();
        };

        toggle.addEventListener('click', () => (isOpen ? close() : open()));
        scrim.addEventListener('click', () => close());

        drawer.addEventListener('click', (event) => {
            if (event.target.closest('.drawer-link')) close({ restoreFocus: false });
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && isOpen) close();
        });

        // Keep Tab inside the drawer while it is open.
        document.addEventListener('keydown', (event) => {
            if (!isOpen || event.key !== 'Tab') return;
            const items = [toggle, ...drawer.querySelectorAll('a[href], button:not([disabled])')];
            const first = items[0];
            const last  = items[items.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        });

        // Returning to a desktop width closes the drawer.
        window.matchMedia('(min-width: 1025px)').addEventListener('change', (event) => {
            if (event.matches) close({ restoreFocus: false });
        });
    };

    /* ---------------------------------------------------------
       3. Smooth scrolling, offset for the sticky header
    --------------------------------------------------------- */
    const smoothScroll = () => {
        document.addEventListener('click', (event) => {
            const link = event.target.closest('a[href^="#"]');
            if (!link) return;

            const id = link.getAttribute('href');
            if (!id || id === '#') return;

            const target = document.querySelector(id);
            if (!target) return;

            event.preventDefault();

            const top = target.getBoundingClientRect().top + window.scrollY - headerHeight() + 1;
            window.scrollTo({
                top: Math.max(top, 0),
                behavior: prefersReducedMotion() ? 'auto' : 'smooth'
            });

            // Keep the address bar and keyboard focus in step with the jump.
            if (history.replaceState) history.replaceState(null, '', id);
            target.setAttribute('tabindex', '-1');
            target.focus({ preventScroll: true });
        });
    };

    /* ---------------------------------------------------------
       4. Active navigation state
    --------------------------------------------------------- */
    const activeNav = () => {
        const links = [...document.querySelectorAll('.nav-link')];
        if (!links.length) return;

        const sections = links
            .map((link) => ({ link, section: document.querySelector(link.getAttribute('href')) }))
            .filter((entry) => entry.section);

        const update = () => {
            const line = window.scrollY + headerHeight() + 24;
            let current = sections[0];

            sections.forEach((entry) => {
                if (entry.section.offsetTop <= line) current = entry;
            });

            // At the foot of the page the last section is the active one.
            const atBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 4;
            if (atBottom) current = sections[sections.length - 1];

            sections.forEach(({ link }) => {
                const active = link === current.link;
                link.classList.toggle('is-active', active);
                if (active) {
                    link.setAttribute('aria-current', 'true');
                } else {
                    link.removeAttribute('aria-current');
                }
            });
        };

        update();
        return update;
    };

    /* ---------------------------------------------------------
       5. Scroll reveal
    --------------------------------------------------------- */
    const scrollReveal = () => {
        const items = document.querySelectorAll('.reveal');
        if (!items.length) return;

        if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
            items.forEach((item) => item.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            });
        }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });

        items.forEach((item, index) => {
            // A small stagger between siblings, capped so nothing feels slow.
            item.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
            observer.observe(item);
        });
    };

    /* ---------------------------------------------------------
       Boot
    --------------------------------------------------------- */
    const onScrollHandlers = [stickyHeader(), activeNav()].filter(Boolean);

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
            onScrollHandlers.forEach((fn) => fn());
            ticking = false;
        });
    }, { passive: true });

    window.addEventListener('resize', () => {
        onScrollHandlers.forEach((fn) => fn());
    }, { passive: true });

    mobileNav();
    smoothScroll();
    scrollReveal();
})();
