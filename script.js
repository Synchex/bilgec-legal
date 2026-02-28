/**
 * Language Toggle — TR / EN
 * Uses data-tr and data-en attributes on elements.
 */

(function () {
    'use strict';

    const LANG_KEY = 'preferred-lang';
    let currentLang = localStorage.getItem(LANG_KEY) || 'tr';

    const toggleBtn = document.getElementById('lang-toggle');
    const translatableElements = document.querySelectorAll('[data-tr][data-en]');

    function applyLanguage(lang) {
        currentLang = lang;
        localStorage.setItem(LANG_KEY, lang);

        // Update button text (show the OTHER language as option)
        toggleBtn.textContent = lang === 'tr' ? 'EN' : 'TR';

        // Update html lang attribute
        document.documentElement.lang = lang === 'tr' ? 'tr' : 'en';

        // Update all translatable elements
        translatableElements.forEach(function (el) {
            const text = el.getAttribute('data-' + lang);
            if (text) {
                el.textContent = text;
            }
        });
    }

    // Toggle handler
    toggleBtn.addEventListener('click', function () {
        applyLanguage(currentLang === 'tr' ? 'en' : 'tr');
    });

    // Apply saved language on load
    applyLanguage(currentLang);

    // Smooth scroll for anchor links (already handled by CSS, but polyfill for older Safari)
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
})();
