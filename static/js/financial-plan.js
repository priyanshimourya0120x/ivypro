
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // FAQ ACCORDION
    // =====================================

    const faqItems = document.querySelectorAll(".fp-faq-item");

    faqItems.forEach(function (item) {

        const button = item.querySelector(".fp-faq-question");
        const icon = button.querySelector("span");

        button.addEventListener("click", function () {

            const isActive = item.classList.contains("active");

            faqItems.forEach(function (faq) {

                faq.classList.remove("active");

                const faqButton = faq.querySelector(".fp-faq-question");
                const faqIcon = faqButton.querySelector("span");

                faqButton.setAttribute("aria-expanded", "false");
                faqIcon.textContent = "+";

            });

            if (!isActive) {

                item.classList.add("active");

                button.setAttribute("aria-expanded", "true");

                icon.textContent = "−";

            }

        });

    });


    // =====================================
    // SMOOTH SCROLL
    // =====================================

    document.querySelectorAll('.financial-page a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const id = link.getAttribute("href");

            const target = document.querySelector(id);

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
    // SCROLL REVEAL
    // =====================================

    const revealElements = document.querySelectorAll(
        ".fp-zigzag, .fp-destination-card, .fp-why-item, .fp-faq-item"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("fp-visible");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(function (element) {

            element.classList.add("fp-reveal");

            observer.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("fp-visible");
        });

    }

});
