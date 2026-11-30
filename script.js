document.addEventListener("DOMContentLoaded", function () {

    // Get Theme Button
    const themeBtn = document.getElementById("theme-btn");

    // Get Copyright Year
    const yearElement = document.getElementById("year");


    // Automatically Update Year
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // Dark Mode / Light Mode
    if (themeBtn) {

        themeBtn.addEventListener("click", function () {

            // Toggle Dark Mode
            const isDarkMode = document.body.classList.toggle("dark-mode");

            // Change Button Icon
            if (isDarkMode) {
                themeBtn.textContent = "☀️";
                themeBtn.setAttribute("aria-label", "Switch to light mode");
            } else {
                themeBtn.textContent = "🌙";
                themeBtn.setAttribute("aria-label", "Switch to dark mode");
            }

        });

    }

});
