
document.addEventListener("DOMContentLoaded", function () {

    const categoryButtons = document.querySelectorAll(".insights-category");
    const searchInput = document.getElementById("insights-search-input");
    const articleCards = document.querySelectorAll(".insights-article-card");
    const noResults = document.getElementById("insights-no-results");

    let selectedCategory = "all";


    // FILTER ARTICLES
    function filterArticles() {

        const searchText = searchInput.value.toLowerCase().trim();
        let visibleCount = 0;

        articleCards.forEach(function (card) {

            const category = card.dataset.category;
            const cardText = card.textContent.toLowerCase();

            const categoryMatch =
                selectedCategory === "all" ||
                category === selectedCategory;

            const searchMatch = cardText.includes(searchText);

            if (categoryMatch && searchMatch) {
                card.hidden = false;
                visibleCount++;
            } else {
                card.hidden = true;
            }

        });

        noResults.classList.toggle("show", visibleCount === 0);
    }


    // CATEGORY BUTTONS
    categoryButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            categoryButtons.forEach(function (item) {
                item.classList.remove("active");
            });

            button.classList.add("active");

            selectedCategory = button.dataset.filter;

            filterArticles();

        });

    });


    // SEARCH INPUT
    searchInput.addEventListener("input", filterArticles);


    // CLOSE OTHER ARTICLE DETAILS WHEN ONE OPENS
    const readMoreItems = document.querySelectorAll(".insights-read-more");

    readMoreItems.forEach(function (item) {

        item.addEventListener("toggle", function () {

            if (item.open) {

                readMoreItems.forEach(function (otherItem) {
                    if (otherItem !== item) {
                        otherItem.open = false;
                    }
                });

            }

        });

    });


    // SMOOTH SCROLL
    document.querySelectorAll('.insights-page a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");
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
