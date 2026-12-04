
document.addEventListener("DOMContentLoaded", function () {

    // FAQ ACCORDION
    const faqItems = document.querySelectorAll(".sv-faq-item");

    faqItems.forEach(function (item) {

        const question = item.querySelector(".sv-faq-question");
        const icon = question.querySelector("span");

        question.addEventListener("click", function () {

            const isOpen = item.classList.contains("active");

            faqItems.forEach(function (otherItem) {
                otherItem.classList.remove("active");

                const otherButton = otherItem.querySelector(".sv-faq-question");
                const otherIcon = otherButton.querySelector("span");

                otherButton.setAttribute("aria-expanded", "false");
                otherIcon.textContent = "+";
            });

            if (!isOpen) {
                item.classList.add("active");
                question.setAttribute("aria-expanded", "true");
                icon.textContent = "−";
            }

        });

    });


    // SMOOTH SCROLL FOR SERVICE LINKS
    document.querySelectorAll('.services-page a[href^="#"]').forEach(function (link) {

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
