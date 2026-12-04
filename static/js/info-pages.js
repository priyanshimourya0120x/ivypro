
document.addEventListener("DOMContentLoaded", function () {

    // CONTACT AND ENQUIRY FORMS
    const forms = document.querySelectorAll(
        "#ivy-contact-form, .ivy-enquiry-form"
    );

    forms.forEach(function (form) {

        form.addEventListener("submit", function (event) {
            event.preventDefault();

            if (!form.reportValidity()) return;

            const data = new FormData(form);

            const name = data.get("name") || "";
            const phone = data.get("phone") || "";
            const email = data.get("email") || "";
            const interest = data.get("interest") || "";
            const message = data.get("message") || "";

            const whatsappMessage =
                "Hello IvyPro Education!\n\n" +
                "Name: " + name + "\n" +
                "Phone: " + phone + "\n" +
                "Email: " + email + "\n" +
                "Interested In: " + interest + "\n" +
                "Message: " + message;

            const whatsappURL =
                "https://wa.me/919250923361?text=" +
                encodeURIComponent(whatsappMessage);

            window.open(whatsappURL, "_blank", "noopener");

            const status = document.getElementById("contact-form-status");

            if (status) {
                status.textContent =
                    "WhatsApp is opening. Please send your enquiry there.";
            }
        });

    });


    // FAQ ACCORDION
    const faqQuestions = document.querySelectorAll(".info-faq-question");

    faqQuestions.forEach(function (button) {

        button.addEventListener("click", function () {

            const currentItem = button.closest(".info-faq-item");
            const wasOpen = currentItem.classList.contains("active");

            document.querySelectorAll(".info-faq-item").forEach(function (item) {
                item.classList.remove("active");

                const symbol = item.querySelector(".info-faq-question span:last-child");
                if (symbol) symbol.textContent = "+";
            });

            if (!wasOpen) {
                currentItem.classList.add("active");

                const symbol = button.querySelector("span:last-child");
                if (symbol) symbol.textContent = "−";
            }

        });

    });

});
