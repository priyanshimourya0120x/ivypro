document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('siteHeader');
    const toggle = document.getElementById('menuToggle');
    const panel = document.getElementById('navPanel');
    const dropdown = document.querySelector('.nav-dropdown');
    const dropdownButton = document.querySelector('.nav-dropdown-toggle');

    const setScrolled = () => header?.classList.toggle('scrolled', window.scrollY > 25);
    window.addEventListener('scroll', setScrolled, { passive: true });
    setScrolled();

    toggle?.addEventListener('click', () => {
        const open = panel.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(open));
    });

    dropdownButton?.addEventListener('click', (event) => {
        if (window.innerWidth <= 900) {
            event.preventDefault();
            dropdown.classList.toggle('open');
        }
    });

    document.querySelectorAll('.nav-menu a, .nav-cta').forEach(link => {
        link.addEventListener('click', () => {
            panel?.classList.remove('open');
            toggle?.setAttribute('aria-expanded', 'false');
        });
    });

    const path = window.location.pathname.replace(/\/$/, '') || '/';
    document.querySelectorAll('.nav-menu a[href], .mobile-bottom-nav a[href]').forEach(link => {
        const href = new URL(link.href, window.location.origin).pathname.replace(/\/$/, '') || '/';
        if (href === path) link.classList.add('active');
    });

    const mobileItems = document.querySelectorAll('.mobile-bottom-nav a[data-mobile-nav]');
    mobileItems.forEach(item => {
        const href = new URL(item.href, window.location.origin).pathname.replace(/\/$/, '') || '/';
        if (href === path) item.classList.add('active');
    });
});
