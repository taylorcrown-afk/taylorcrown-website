// ============================================
// Taylor Crown — Website Scripts
// ============================================

(function () {
    'use strict';

    // ---- Rotating hero text ----
    const rotateEl = document.getElementById('hero-rotate');
    const phrases = [
        'grow smarter',
        'win with operators',
        'lead their category',
        'drive commercial excellence',
        'build lasting partnerships'
    ];
    let phraseIndex = 0;

    function rotatePhrase() {
        rotateEl.classList.add('fade-out');
        setTimeout(() => {
            phraseIndex = (phraseIndex + 1) % phrases.length;
            rotateEl.textContent = phrases[phraseIndex];
            rotateEl.classList.remove('fade-out');
        }, 400);
    }

    setInterval(rotatePhrase, 3000);

    // ---- Sticky nav styling ----
    const nav = document.getElementById('nav');

    function onScroll() {
        if (window.scrollY > 40) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });

    // ---- Mobile nav toggle ----
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');

    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        navToggle.classList.toggle('active');
    });

    // Close mobile nav on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            navToggle.classList.remove('active');
        });
    });

    // ---- Scroll-reveal animations ----
    const animateElements = document.querySelectorAll(
        '.section-label, .section-title, .section-intro, ' +
        '.expertise-card, .insight-card, .about-text-col, ' +
        '.about-image-frame, .speaking-text, .speaking-cta-card, ' +
        '.contact-info, .contact-form'
    );

    animateElements.forEach(el => el.classList.add('fade-up'));

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    animateElements.forEach(el => observer.observe(el));

    // ---- Contact form (basic handler) ----
    const form = document.getElementById('contact-form');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = form.querySelector('#name').value.trim();
        const email = form.querySelector('#email').value.trim();
        const message = form.querySelector('#message').value.trim();

        if (!name || !email || !message) return;

        // For now, open a mailto link as a fallback
        const subject = encodeURIComponent('Website Inquiry from ' + name);
        const body = encodeURIComponent(
            'Name: ' + name + '\nEmail: ' + email + '\n\n' + message
        );
        window.location.href = 'mailto:taylor@taylorcrown.com?subject=' + subject + '&body=' + body;

        // Visual feedback
        const btn = form.querySelector('button[type="submit"]');
        btn.textContent = 'Message Sent!';
        btn.style.background = 'var(--color-accent)';
        setTimeout(() => {
            btn.textContent = 'Send Message';
            btn.style.background = '';
            form.reset();
        }, 3000);
    });

    // ---- Smooth scroll for anchor links ----
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const offset = 80; // nav height
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

})();
