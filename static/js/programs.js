
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. PROGRAM CATEGORY FILTER
    // =====================================

    const filterButtons = document.querySelectorAll(".pg-filter");
    const programGroups = document.querySelectorAll(".pg-group");

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            // Remove active class from all buttons
            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            // Add active class to clicked button
            button.classList.add("active");

            const selectedCategory = button.dataset.filter;

            // Show or hide program groups
            programGroups.forEach(function (group) {

                const groupCategory = group.dataset.category;

                if (
                    selectedCategory === "all" ||
                    selectedCategory === groupCategory
                ) {
                    group.style.display = "block";

                    // Small animation
                    group.style.animation = "pgFadeIn 0.4s ease";
                } else {
                    group.style.display = "none";
                }

            });

        });

    });


    // =====================================
    // 2. CATEGORY CARD SMOOTH SCROLL
    // =====================================

    const categoryLinks = document.querySelectorAll(
        '.pg-category[href^="#"]'
    );

    categoryLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");
            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                // Show all categories first
                programGroups.forEach(function (group) {
                    group.style.display = "block";
                });

                // Reset filter button
                filterButtons.forEach(function (btn) {
                    btn.classList.remove("active");
                });

                const allButton = document.querySelector(
                    '.pg-filter[data-filter="all"]'
                );

                if (allButton) {
                    allButton.classList.add("active");
                }

                setTimeout(function () {
                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }, 100);
            }

        });

    });


    // =====================================
    // 3. SMOOTH SCROLL FOR EXPLORE BUTTON
    // =====================================

    const exploreButton = document.querySelector(
        '.pg-hero a[href="#all-programs"]'
    );

    if (exploreButton) {

        exploreButton.addEventListener("click", function (event) {

            const target = document.querySelector("#all-programs");

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    }


    // =====================================
    // 4. SCROLL REVEAL ANIMATIONS
    // =====================================

    const revealElements = document.querySelectorAll(
        ".pg-category, .pg-card, .pg-membership, .pg-guidance-box"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("pg-visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(function (element) {

            element.classList.add("pg-reveal");

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("pg-visible");
        });

    }


    // =====================================
    // 5. IMAGE LOADING EFFECT
    // =====================================

    const programImages = document.querySelectorAll(
        ".pg-card img, .pg-main-image, .pg-small-image img"
    );

    programImages.forEach(function (image) {

        image.addEventListener("load", function () {
            image.classList.add("pg-image-loaded");
        });

        if (image.complete && image.naturalWidth > 0) {
            image.classList.add("pg-image-loaded");
        }

    });


    // =====================================
    // 6. CURRENT YEAR (IF FOOTER NEEDS IT)
    // =====================================

    const yearElements = document.querySelectorAll(".pg-current-year");

    yearElements.forEach(function (element) {
        element.textContent = new Date().getFullYear();
    });


});
