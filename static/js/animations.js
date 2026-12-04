document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.reveal-up, .reveal-scale');
    if (!('IntersectionObserver' in window)) {
        elements.forEach(el => el.classList.add('is-visible'));
        return;
    }
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: .12 });
    elements.forEach(el => observer.observe(el));
});
