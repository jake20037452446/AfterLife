
// Wait until the HTML page has loaded
document.addEventListener("DOMContentLoaded", function () {

    // MOBILE NAVIGATION
    const menuToggle = document.querySelector(".menu-toggle");
    const navbar = document.querySelector(".navbar");

    if (menuToggle && navbar) {

        // Open and close navigation
        menuToggle.addEventListener("click", function () {

            navbar.classList.toggle("active");

            const isOpen = navbar.classList.contains("active");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

        });

        // Close menu when a navigation link is clicked
        navbar.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navbar.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation");

            });

        });

        // Close menu with Escape
        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                navbar.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation");

            }

        });

    }


    // CATEGORY DROPDOWN
    const dropdown = document.querySelector(".dropdown");
    const dropdownToggle = document.querySelector(".dropdown-toggle");

    if (dropdown && dropdownToggle) {

        dropdownToggle.addEventListener("click", function () {

            dropdown.classList.toggle("open");

            const isOpen = dropdown.classList.contains("open");

            dropdownToggle.setAttribute("aria-expanded", isOpen);

        });

        // Close dropdown when a category link is clicked
        dropdown.querySelectorAll(".dropdown-menu a").forEach(function (link) {

            link.addEventListener("click", function () {

                dropdown.classList.remove("open");

                dropdownToggle.setAttribute("aria-expanded", "false");

            });

        });

        // Close dropdown when clicking outside
        document.addEventListener("click", function (event) {

            if (!dropdown.contains(event.target)) {

                dropdown.classList.remove("open");

                dropdownToggle.setAttribute("aria-expanded", "false");

            }

        });

        // Close dropdown with Escape
        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                dropdown.classList.remove("open");

                dropdownToggle.setAttribute("aria-expanded", "false");

            }

        });

    }


    // SMOOTH SCROLLING
    const internalLinks = document.querySelectorAll('a[href^="#"]');

    internalLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (targetId === "#") {
                return;
            }

            const targetSection = document.querySelector(targetId);

            if (targetSection) {

                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // SOCIAL MEDIA ICONS
    const socialLinks = document.querySelectorAll(".icon-area a");

    socialLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            if (link.getAttribute("href") === "#") {

                event.preventDefault();

                alert("Social media link coming soon!");

            }

        });

    });

});
