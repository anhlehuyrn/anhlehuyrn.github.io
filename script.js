/**
 * Le Huyen Anh — Academic Portfolio Interactions
 * Zero-dependency vanilla JS for graceful image fallbacks,
 * mobile navigation drawer, and active section scroll-spy.
 */

(function () {
  'use strict';

  /* 1. Graceful Image Fallbacks
     Automatically activates styled fallback cards when placeholder
     images in assets/ are not yet present. */
  const fallbackImages = document.querySelectorAll('[data-fallback-img]');

  fallbackImages.forEach((img) => {
    const container = img.closest('[data-fallback-container]');
    if (!container) return;

    const markFallback = () => {
      container.classList.remove('is-loaded');
      container.classList.add('is-fallback');
    };

    const markLoaded = () => {
      container.classList.remove('is-fallback');
      container.classList.add('is-loaded');
    };

    img.addEventListener('error', markFallback);
    img.addEventListener('load', () => {
      if (img.naturalWidth === 0) {
        markFallback();
      } else {
        markLoaded();
      }
    });

    // Handle images that already finished loading or failing before script ran
    if (img.complete) {
      if (img.naturalWidth > 0) {
        markLoaded();
      } else {
        markFallback();
      }
    }
  });

  /* 2. Mobile Navigation Drawer */
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  if (menuToggle && mobileDrawer) {
    const closeDrawer = () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileDrawer.hidden = true;
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      mobileDrawer.hidden = isOpen;
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeDrawer();
      }
    });
  }

  /* 3. Active Navigation Scroll-Spy */
  const navLinks = Array.from(document.querySelectorAll('.nav-links .nav-link'));
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute('href');
      return id && id.startsWith('#') ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length > 0) {
    const setActive = (id) => {
      navLinks.forEach((link) => {
        const matches = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('is-active', matches);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-28% 0px -60% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));
  }
})();
