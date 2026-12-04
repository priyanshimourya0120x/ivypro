
// =====================================
// IVYPRO - VISA GUIDANCE PAGE
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    // FAQ ACCORDION
    const faqItems = document.querySelectorAll(".visa-faq-item");

    faqItems.forEach(function (item) {

        const question = item.querySelector(".visa-faq-question");

        question.addEventListener("click", function () {

            const wasActive = item.classList.contains("active");

            // Close all FAQ items
            faqItems.forEach(function (faq) {
                faq.classList.remove("active");
            });

            // Open selected item
            if (!wasActive) {
                item.classList.add("active");
            }

        });

    });


    // SCROLL REVEAL ANIMATION
    const revealElements = document.querySelectorAll(
        ".visa-destination-card, " +
        ".visa-process-card, " +
        ".visa-why-item, " +
        ".visa-intro-content, " +
        ".visa-documents-content"
    );

    revealElements.forEach(function (element) {
        element.classList.add("visa-reveal");
    });

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(function (element) {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });

    }


    // SMOOTH SCROLL FOR INTERNAL LINKS
    document.querySelectorAll('.visa-page a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    });

});
