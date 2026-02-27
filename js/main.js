/* ============================================================
   Food Corner — Main JavaScript
   Navbar toggling, scroll effects, reveal animations,
   menu tab filtering
   ============================================================ */

(function () {
  'use strict';

  /* ── 1. DOM Ready helper ──────────────────────────────── */
  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    initNav();
    initScrollReveal();
    initHeroBgLoad();
    initMenuTabs();
    initFormFeedback();
  });

  /* ── 2. Navigation ────────────────────────────────────── */
  function initNav() {
    const nav       = document.querySelector('.site-nav');
    const hamburger = document.querySelector('.hamburger');
    const drawer    = document.querySelector('.nav-drawer');

    if (!nav) return;

    /* Scroll — add .scrolled class */
    function onScroll() {
      if (window.scrollY > 40) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run on load

    /* Hamburger toggle */
    if (hamburger && drawer) {
      hamburger.addEventListener('click', function () {
        const isOpen = hamburger.classList.toggle('open');
        drawer.classList.toggle('open', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
        hamburger.setAttribute('aria-expanded', isOpen);
      });

      /* Close drawer on link click */
      drawer.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          hamburger.classList.remove('open');
          drawer.classList.remove('open');
          document.body.style.overflow = '';
        });
      });

      /* Close on backdrop click */
      drawer.addEventListener('click', function (e) {
        if (e.target === drawer) {
          hamburger.classList.remove('open');
          drawer.classList.remove('open');
          document.body.style.overflow = '';
        }
      });
    }

    /* Mark active nav link */
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a, .nav-drawer a').forEach(function (link) {
      const href = link.getAttribute('href');
      if (href === currentPage || (currentPage === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });
  }

  /* ── 3. Scroll Reveal ─────────────────────────────────── */
  function initScrollReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;

    /* Use IntersectionObserver if available */
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

      els.forEach(function (el) { observer.observe(el); });
    } else {
      /* Fallback: reveal everything immediately */
      els.forEach(function (el) { el.classList.add('visible'); });
    }
  }

  /* ── 4. Hero background gentle load ───────────────────── */
  function initHeroBgLoad() {
    const heroBg = document.querySelector('.hero-bg');
    if (!heroBg) return;
    /* Add loaded class after a short delay for the pan effect */
    requestAnimationFrame(function () {
      setTimeout(function () { heroBg.classList.add('loaded'); }, 100);
    });
  }

  /* ── 5. Menu Tab Filtering ────────────────────────────── */
  function initMenuTabs() {
    const tabs       = document.querySelectorAll('.menu-tab');
    const categories = document.querySelectorAll('.menu-category');
    if (!tabs.length) return;

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const target = tab.dataset.tab;

        /* Update tab active state */
        tabs.forEach(function (t) { t.classList.remove('active'); });
        tab.classList.add('active');

        /* Show matching category */
        categories.forEach(function (cat) {
          if (cat.dataset.category === target) {
            cat.classList.add('active-cat');
          } else {
            cat.classList.remove('active-cat');
          }
        });

        /* Scroll the tab into view on mobile */
        tab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      });
    });
  }

  /* ── 6. Reservation / Contact Form Feedback ───────────── */
  function initFormFeedback() {
    document.querySelectorAll('form.fc-form').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const btn = form.querySelector('[type="submit"]');
        const orig = btn.textContent;
        btn.textContent = '✓ Request Sent!';
        btn.disabled = true;
        btn.style.background = '#27ae60';
        setTimeout(function () {
          btn.textContent = orig;
          btn.disabled = false;
          btn.style.background = '';
          form.reset();
        }, 3000);
      });
    });
  }

})();
