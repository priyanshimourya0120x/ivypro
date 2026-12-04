document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // FAQ ACCORDION
    // =====================================

    const faqItems = document.querySelectorAll(".summer-faq-item");

    faqItems.forEach(function (item) {

        const question = item.querySelector(".summer-faq-question");

        question.addEventListener("click", function () {

            const isActive = item.classList.contains("active");

            // Close all FAQ items
            faqItems.forEach(function (faq) {
                faq.classList.remove("active");

                const button = faq.querySelector(".summer-faq-question");
                button.setAttribute("aria-expanded", "false");
            });

            // Open clicked FAQ
            if (!isActive) {
                item.classList.add("active");
                question.setAttribute("aria-expanded", "true");
            }

        });

    });


    // =====================================
    // SMOOTH SCROLL
    // =====================================

    const pageLinks = document.querySelectorAll(
        '.summer-page a[href^="#"]'
    );

    pageLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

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


    // =====================================
    // SCROLL REVEAL ANIMATION
    // =====================================

    const revealElements = document.querySelectorAll(
        ".summer-program-card, " +
        ".summer-process-card, " +
        ".summer-benefit-item, " +
        ".summer-intro-heading, " +
        ".summer-intro-text, " +
        ".summer-benefits-content, " +
        ".summer-benefits-visual, " +
        ".summer-faq-intro, " +
        ".summer-faq-list"
    );

    revealElements.forEach(function (element) {
        element.classList.add("summer-reveal");
    });

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("summer-visible");
                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(function (element) {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("summer-visible");
        });

    }


    // =====================================
    // BUTTON CLICK FEEDBACK
    // =====================================

    const enquiryButtons = document.querySelectorAll(
        '.summer-page a[href*="wa.me"]'
    );

    enquiryButtons.forEach(function (button) {
        button.setAttribute("aria-label", "Enquire about summer programs on WhatsApp");
    });


    console.log("IvyPro Summer Programs page loaded successfully.");

});