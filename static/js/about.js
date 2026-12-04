
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // SCROLL REVEAL ANIMATION
    // =====================================

    const revealElements = document.querySelectorAll(
        ".ivy-story-content, " +
        ".ivy-story-visual, " +
        ".ivy-heading-center, " +
        ".ivy-feature-card, " +
        ".ivy-purpose-card, " +
        ".ivy-journey-item, " +
        ".ivy-careers-image, " +
        ".ivy-careers-content"
    );

    revealElements.forEach(function (element) {
        element.classList.add("ivy-reveal");
    });

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            function (entries, observerInstance) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("ivy-visible");

                        observerInstance.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealElements.forEach(function (element) {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("ivy-visible");
        });

    }


    // =====================================
    // SMOOTH INTERNAL PAGE SCROLLING
    // =====================================

    const internalLinks = document.querySelectorAll(
        '.ivy-about a[href^="#"]'
    );

    internalLinks.forEach(function (link) {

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


    // =====================================
    // HERO IMAGE LOAD EFFECT
    // =====================================

    const heroImage = document.querySelector(
        ".ivy-hero-main-image img"
    );

    if (heroImage) {

        heroImage.addEventListener("load", function () {
            heroImage.classList.add("image-loaded");
        });

    }

});
