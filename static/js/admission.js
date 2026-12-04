
document.addEventListener("DOMContentLoaded", function () {

    const faqItems = document.querySelectorAll(".ad-faq-item");

    faqItems.forEach(function (item) {

        const question = item.querySelector(".ad-faq-question");
        const icon = question.querySelector("span");

        question.addEventListener("click", function () {

            const isOpen = item.classList.contains("open");

            // Close all FAQ items
            faqItems.forEach(function (otherItem) {
                otherItem.classList.remove("open");

                const otherButton = otherItem.querySelector(".ad-faq-question");
                otherButton.setAttribute("aria-expanded", "false");
                otherButton.querySelector("span").textContent = "+";
            });

            // Open selected item
            if (!isOpen) {
                item.classList.add("open");
                question.setAttribute("aria-expanded", "true");
                icon.textContent = "−";
            }

        });

    });

});
