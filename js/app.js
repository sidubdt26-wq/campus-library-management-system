
// Campus Library - Main Application

document.addEventListener("DOMContentLoaded", function () {

    // Highlight the selected navigation item
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.forEach(function (item) {
                item.classList.remove("active");
            });

            link.classList.add("active");

        });

    });

});
