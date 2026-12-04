/* =========================================================
   IVY PRO - JAVASCRIPT
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* ================= NAVBAR ================= */

    const navbar = document.querySelector(".ivy-navbar");

    function handleNavbar() {

        if (window.scrollY > 40) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

    }

    window.addEventListener("scroll", handleNavbar);

    handleNavbar();


    /* ================= ACTIVE NAVIGATION ================= */

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    function updateActiveLink() {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 180;

            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute("id");
            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            const href = link.getAttribute("href");

            if (href === "#" + currentSection) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", updateActiveLink);


    /* ================= MOBILE NAV ================= */

    navLinks.forEach(link => {

        link.addEventListener("click", function () {

            const navbarMenu = document.querySelector(".navbar-collapse");

            if (
                navbarMenu.classList.contains("show")
            ) {

                const bsCollapse =
                    bootstrap.Collapse.getInstance(navbarMenu);

                if (bsCollapse) {
                    bsCollapse.hide();
                }

            }

        });

    });


    /* ================= COUNTER ANIMATION ================= */

    const counters = document.querySelectorAll(".trust-item strong");

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) {
                    return;
                }

                const counter = entry.target;

                const originalText = counter.innerText;

                const number = parseInt(
                    originalText.replace(/\D/g, "")
                );

                let current = 0;

                const duration = 1200;

                const increment =
                    number / (duration / 20);

                const timer = setInterval(() => {

                    current += increment;

                    if (current >= number) {

                        current = number;

                        clearInterval(timer);

                    }

                    counter.innerText =
                        Math.floor(current) + "+";

                }, 20);

                observer.unobserve(counter);

            });

        },

        {
            threshold: 0.5
        }

    );

    counters.forEach(counter => {
        observer.observe(counter);
    });


    /* ================= SCROLL REVEAL ================= */

    const revealElements = document.querySelectorAll(
        ".program-card, .service-box, .university-card, .why-item, .process-item"
    );

    revealElements.forEach(element => {

        element.style.opacity = "0";

        element.style.transform = "translateY(25px)";

        element.style.transition =
            "opacity 0.6s ease, transform 0.6s ease";

    });


    const revealObserver = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";

                    revealObserver.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.15
        }

    );


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });


    /* ================= MOUSE PARALLAX ================= */

    const heroVisual =
        document.querySelector(".hero-visual");

    const yellowOrb =
        document.querySelector(".yellow-orb");

    const greenOrb =
        document.querySelector(".green-orb");

    if (heroVisual) {

        heroVisual.addEventListener(
            "mousemove",
            function (event) {

                const rect =
                    heroVisual.getBoundingClientRect();

                const x =
                    (event.clientX - rect.left) /
                    rect.width -
                    0.5;

                const y =
                    (event.clientY - rect.top) /
                    rect.height -
                    0.5;

                if (yellowOrb) {

                    yellowOrb.style.transform =
                        `translate(${x * 18}px, ${y * 18}px) rotate(25deg)`;

                }

                if (greenOrb) {

                    greenOrb.style.transform =
                        `translate(${x * -15}px, ${y * -15}px)`;

                }

            }
        );

    }


    /* ================= YEAR ================= */

    const yearElement =
        document.getElementById("year");

    if (yearElement) {

        yearElement.innerText =
            new Date().getFullYear();

    }


    /* ================= SMOOTH SCROLL ================= */

    document.querySelectorAll(
        'a[href^="#"]'
    ).forEach(anchor => {

        anchor.addEventListener(
            "click",
            function (event) {

                const targetId =
                    this.getAttribute("href");

                if (
                    targetId === "#" ||
                    !document.querySelector(targetId)
                ) {
                    return;
                }

                event.preventDefault();

                const target =
                    document.querySelector(targetId);

                const navbarHeight = 90;

                const position =
                    target.offsetTop -
                    navbarHeight;

                window.scrollTo({
                    top: position,
                    behavior: "smooth"
                });

            }
        );

    });

});