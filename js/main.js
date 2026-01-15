/**
 * Mesh Radio Workshop - Main JavaScript
 * Waterbear Field School
 */

(function() {
    'use strict';

    // --------------------------------------------------------------------------
    // Mobile Navigation Toggle
    // --------------------------------------------------------------------------
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            // Update aria-expanded for accessibility
            const isExpanded = navMenu.classList.contains('active');
            navToggle.setAttribute('aria-expanded', isExpanded);
        });

        // Close menu when clicking a link
        navMenu.querySelectorAll('a').forEach(function(link) {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!navToggle.contains(event.target) && !navMenu.contains(event.target)) {
                navMenu.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // --------------------------------------------------------------------------
    // Smooth Scroll for Anchor Links
    // --------------------------------------------------------------------------
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            // Skip if it's just "#" or a placeholder link
            if (href === '#' || href.includes('placeholder')) {
                e.preventDefault();
                return;
            }

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const navHeight = document.querySelector('.nav').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --------------------------------------------------------------------------
    // Newsletter Form Handling
    // --------------------------------------------------------------------------
    const newsletterForm = document.querySelector('.newsletter-form');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            const action = this.getAttribute('action');

            // If it's a placeholder action, prevent submission and show message
            if (action.includes('placeholder')) {
                e.preventDefault();
                alert('Newsletter signup is not yet configured. Please update the form action in index.html with your Formspree endpoint or preferred form handler.');
                return;
            }

            // Otherwise, let the form submit normally
            // You can add additional validation here if needed
        });
    }

    // --------------------------------------------------------------------------
    // Placeholder Link Handler
    // --------------------------------------------------------------------------
    document.querySelectorAll('a[href*="placeholder"]').forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const linkType = this.getAttribute('href').replace('#placeholder-', '').replace(/-/g, ' ');
            console.log('Placeholder link clicked:', linkType);
            // Optionally show a message
            // alert('This link needs to be configured. Type: ' + linkType);
        });
    });

    // --------------------------------------------------------------------------
    // Navigation Background on Scroll
    // --------------------------------------------------------------------------
    const nav = document.querySelector('.nav');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        // Add shadow when scrolled
        if (currentScroll > 10) {
            nav.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        } else {
            nav.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
        }

        lastScroll = currentScroll;
    });

    // --------------------------------------------------------------------------
    // Intersection Observer for Animations (Optional Enhancement)
    // --------------------------------------------------------------------------
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        // Observe elements that should animate on scroll
        document.querySelectorAll('.kit-card, .application-card, .benefit, .resource-link').forEach(function(el) {
            observer.observe(el);
        });
    }

    // --------------------------------------------------------------------------
    // Console Message for Developers
    // --------------------------------------------------------------------------
    console.log('%cMesh Radio Workshop', 'font-size: 20px; font-weight: bold; color: #2d5a27;');
    console.log('%cWaterbear Field School', 'font-size: 14px; color: #666;');
    console.log('Looking to contribute? Check out our GitHub repositories!');

})();
