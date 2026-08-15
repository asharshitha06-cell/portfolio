// console.log("Portfolio loaded successfully!");
// Portfolio loaded
console.log("Harshitha A S Portfolio Loaded");


// Smooth reveal animation
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }

        });

    },
    {
        threshold: 0.15
    }
);

sections.forEach((section) => {
    observer.observe(section);
});


// Current year in footer
const footerText = document.querySelector("footer p");

if (footerText) {

    const year = new Date().getFullYear();

    footerText.innerHTML =
        `© ${year} Harshitha A S. All Rights Reserved.`;
}