document.addEventListener('DOMContentLoaded', () => {
    const art = document.querySelector('.hero-art');
    const mainImage = document.querySelector('.hero-image-main');
    const smallImage = document.querySelector('.hero-image-small');
    if (!art || window.innerWidth < 992) return;

    art.addEventListener('mousemove', event => {
        const rect = art.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        if (mainImage) mainImage.style.transform = `rotate(4deg) translate(${x * 8}px, ${y * 8}px)`;
        if (smallImage) smallImage.style.transform = `rotate(-7deg) translate(${x * -12}px, ${y * -12}px)`;
    });

    art.addEventListener('mouseleave', () => {
        if (mainImage) mainImage.style.transform = 'rotate(4deg)';
        if (smallImage) smallImage.style.transform = 'rotate(-7deg)';
    });
});
