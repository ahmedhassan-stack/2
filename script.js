(function() {
    'use strict';

    // ──────────────────────────────────────
    //  Utility: Get current page name
    // ──────────────────────────────────────
    function getCurrentPage() {
        const path = window.location.pathname.split('/').pop() || 'index.html';
        return path;
    }

    // ──────────────────────────────────────
    //  Render site header (mobile & desktop)
    // ──────────────────────────────────────
    function renderHeader() {
        const headerEl = document.getElementById('header');
        if (!headerEl) return;

        const currentPage = getCurrentPage();
        const pages = [
            { href: 'index.html', label: 'الرئيسية' },
            { href: 'services.html', label: 'الخدمات' },
            { href: 'about.html', label: 'من نحن' },
            { href: 'gallery.html', label: 'معرض الأعمال' },
            { href: 'contact.html', label: 'تواصل معنا' }
        ];

        const linksHTML = pages.map(p => `
            <a href="${p.href}" class="${currentPage === p.href ? 'active' : ''}">${p.label}</a>
        `).join('');

        headerEl.innerHTML = `
            <div class="header-inner">
                <a href="index.html" class="logo">نقل <span>الأحلام</span></a>
                <button class="menu-toggle" id="menuToggle" aria-label="القائمة" aria-expanded="false">
                    <span></span><span></span><span></span>
                </button>
                <nav class="nav-links" id="navLinks">${linksHTML}</nav>
            </div>
        `;

        initMobileMenu();
    }

    function initMobileMenu() {
        const toggle = document.getElementById('menuToggle');
        const nav = document.getElementById('navLinks');
        if (!toggle || !nav) return;

        function closeMenu() {
            nav.classList.remove('active');
            toggle.setAttribute('aria-expanded', 'false');
        }

        function openMenu() {
            nav.classList.add('active');
            toggle.setAttribute('aria-expanded', 'true');
        }

        toggle.addEventListener('click', (e) => {
            e.stopPropagation();
            nav.classList.contains('active') ? closeMenu() : openMenu();
        });

        // Close when clicking outside header
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.site-header')) {
                closeMenu();
            }
        });

        // Close when a nav link is clicked
        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMenu);
        });
    }

    // ──────────────────────────────────────
    //  Render site footer
    // ──────────────────────────────────────
    function renderFooter() {
        const footerEl = document.getElementById('footer');
        if (!footerEl) return;

        footerEl.innerHTML = `
            <div class="footer-inner">
                <div class="footer-col">
                    <h4>نقل الأحلام</h4>
                    <p>شركة رائدة في نقل الأثاث في الرياض. نقدم خدمات النقل والتغليف والتخزين بأعلى معايير الجودة منذ عام 2008.</p>
                </div>
                <div class="footer-col">
                    <h4>روابط سريعة</h4>
                    <a href="index.html">الرئيسية</a>
                    <a href="services.html">الخدمات</a>
                    <a href="about.html">من نحن</a>
                    <a href="gallery.html">المعرض</a>
                    <a href="contact.html">تواصل معنا</a>
                </div>
                <div class="footer-col">
                    <h4>تواصل معنا</h4>
                    <p>الرياض - حي الملقا</p>
                    <p>9200 12345</p>
                    <p>info@naql-alahlam.sa</p>
                </div>
            </div>
            <div class="footer-bottom">
                © ${new Date().getFullYear()} نقل الأحلام - جميع الحقوق محفوظة
            </div>
        `;
    }

    // ──────────────────────────────────────
    //  Smooth scroll for internal anchors
    // ──────────────────────────────────────
    function initSmoothScroll() {
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a[href^="#"]');
            if (!link) return;
            const href = link.getAttribute('href');
            if (href === '#' || href === '#!') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // ──────────────────────────────────────
    //  Reveal animations on scroll
    // ──────────────────────────────────────
    function initRevealAnimations() {
        const elements = document.querySelectorAll('.reveal');
        if (elements.length === 0) return;

        // Fallback for browsers without IntersectionObserver
        if (!('IntersectionObserver' in window)) {
            elements.forEach(el => el.classList.add('revealed'));
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -40px 0px'
        });

        elements.forEach(el => observer.observe(el));
    }

    // ──────────────────────────────────────
    //  Prevent real form submission (demo)
    // ──────────────────────────────────────
    function initForms() {
        document.querySelectorAll('form').forEach(form => {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                // Simple feedback (you can replace with a modal later)
                alert('شكراً لتواصلك! سيتم الرد عليك قريباً. (هذا نموذج تجريبي)');
            });
        });
    }

    // ──────────────────────────────────────
    //  Active nav link by scroll (index page)
    //  Optional: highlights section in view
    // ──────────────────────────────────────
    function initScrollSpy() {
        // Only on homepage (where sections have IDs matching the links)
        if (getCurrentPage() !== 'index.html') return;

        const sections = document.querySelectorAll('section[id]');
        if (sections.length === 0) return;

        const navLinks = document.querySelectorAll('.nav-links a');
        if (navLinks.length === 0) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        const href = link.getAttribute('href');
                        // Remove active from all, add to matching
                        link.classList.remove('active');
                        if (href === `index.html#${id}` || href === `#${id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }, {
            threshold: 0.3,
            rootMargin: '-70px 0px -20% 0px'
        });

        sections.forEach(section => observer.observe(section));
    }

    // ──────────────────────────────────────
    //  Bootstrap everything
    // ──────────────────────────────────────
    function init() {
        renderHeader();
        renderFooter();
        initSmoothScroll();
        initRevealAnimations();
        initForms();
        initScrollSpy();
    }

    // Run after DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();