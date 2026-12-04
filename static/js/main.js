document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', () => {
            const button = form.querySelector('button[type="submit"]');
            if (button) {
                button.dataset.originalText = button.innerHTML;
                button.innerHTML = '<i class="bi bi-hourglass-split"></i> Sending...';
                button.disabled = true;
            }
        });
    });
});
