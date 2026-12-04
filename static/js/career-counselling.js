/* =========================================
   IVYPRO - CAREER COUNSELLING PAGE JS
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // FAQ ACCORDION
    const faqItems = document.querySelectorAll(
        ".career-faq-item"
    );

    faqItems.forEach(function (item) {

        const question = item.querySelector(
            ".career-faq-question"
        );

        question.addEventListener("click", function () {

            const isOpen = item.classList.contains("active");

            // Close all FAQ items
            faqItems.forEach(function (faq) {

                faq.classList.remove("active");

                const button = faq.querySelector(
                    ".career-faq-question"
                );

                button.setAttribute("aria-expanded", "false");

            });

            // Open clicked FAQ if it was previously closed
            if (!isOpen) {

                item.classList.add("active");

                question.setAttribute(
                    "aria-expanded",
                    "true"
                );

            }

        });

    });


    // SMOOTH SCROLL
    document.querySelectorAll(
        '.career-page a[href^="#"]'
    ).forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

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