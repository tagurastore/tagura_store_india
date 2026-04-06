/**
 * TAGURA Light Luxury Scroll Reveal & Micro-interactions
 * tagura-interactions.js
 *
 * Slower, softer easing. Clean fades. No neon glows.
 */

(function () {
  'use strict';

  /* ─────────────────────────────────────────
     1. Scroll Reveal (Luxury Fade Up)
  ───────────────────────────────────────── */
  function initScrollReveal() {
    const targets = document.querySelectorAll(
      '.resource-list__item, .section-resource-list__header, .media-with-content, .hero__content-wrapper .group-block-content, .collection-links__item, .footer-block'
    );

    if (!targets.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            // Elegant staggered delay
            const delay = Math.min(i * 120, 600);
            entry.target.style.animationDelay = `${delay}ms`;
            entry.target.classList.add('tagura-reveal');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -20px 0px' // Trigger slightly sooner for smoother luxury feel
      }
    );

    targets.forEach((el) => {
      el.style.opacity = '0'; // Hide before reveal
      observer.observe(el);
    });
  }

  /* ─────────────────────────────────────────
     2. Header shrink & blur on scroll
  ───────────────────────────────────────── */
  function initHeaderShrink() {
    const header = document.querySelector('#header-component');
    if (!header) return;

    let ticking = false;
    const THRESHOLD = 60; // Lower threshold to trigger glassmorphism earlier

    function update() {
      if (window.scrollY > THRESHOLD) {
        header.classList.add('tagura-scrolled');
        // If data-sticky-state isn't natively applied fast enough by Shopify
        header.setAttribute('data-sticky-state', 'active'); 
      } else {
        header.classList.remove('tagura-scrolled');
        header.removeAttribute('data-sticky-state');
      }
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
  }

  /* ─────────────────────────────────────────
     3. Parallax Hero Effect (Subtle depth)
  ───────────────────────────────────────── */
  function initHeroParallax() {
    const heroContent = document.querySelector('.hero__content-wrapper');
    if (!heroContent) return;

    // Remove text shadow immediately on load just in case
    if(heroContent.querySelector('h1')) {
       heroContent.querySelector('h1').style.textShadow = 'none';
    }

    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      if (scrolled < 600) {
        // Move content up slightly slower than background scroll
        heroContent.style.transform = `translateY(${scrolled * 0.15}px)`;
        heroContent.style.opacity = 1 - (scrolled / 400);
      }
    }, { passive: true });
  }

  /* ─────────────────────────────────────────
     Init on DOMContentLoaded
  ───────────────────────────────────────── */
  function init() {
    initScrollReveal();
    initHeaderShrink();
    initHeroParallax();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
