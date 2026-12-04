
document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // FAQ ACCORDION
    // =================================

    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(function (item) {

        const question = item.querySelector(".faq-question");
        const toggle = item.querySelector(".faq-toggle");

        question.addEventListener("click", function () {

            const isActive = item.classList.contains("active");

            // Close all FAQs
            faqItems.forEach(function (faq) {
                faq.classList.remove("active");

                const btn = faq.querySelector(".faq-question");
                const icon = faq.querySelector(".faq-toggle");

                btn.setAttribute("aria-expanded", "false");
                icon.textContent = "+";
            });

            // Open selected FAQ
            if (!isActive) {
                item.classList.add("active");
                question.setAttribute("aria-expanded", "true");
                toggle.textContent = "−";
            }

        });

    });


    // =================================
    // SMOOTH SCROLL
    // =================================

    document.querySelectorAll('.test-page a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (targetId === "#") return;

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


    // =================================
    // SCROLL REVEAL ANIMATION
    // =================================

    const revealElements = document.querySelectorAll(
        ".exam-card, .process-card, .why-feature, .faq-item"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(function (element) {

            element.classList.add("reveal-item");
            observer.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("is-visible");
        });

    }

});
