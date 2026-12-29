
document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       CREATE GENTLE FLOATING PARTICLES
    ===================================== */

    const snowLayer = document.getElementById("snowLayer");

    if (
        snowLayer &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
        const particleCount = 28;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement("span");

            particle.classList.add("snow-particle");

            const size = Math.random() * 4 + 2;
            const duration = Math.random() * 14 + 12;
            const delay = Math.random() * 15;
            const horizontalPosition = Math.random() * 100;
            const opacity = Math.random() * 0.35 + 0.15;

            particle.style.width = size + "px";
            particle.style.height = size + "px";
            particle.style.left = horizontalPosition + "%";
            particle.style.opacity = opacity;
            particle.style.animationDuration = duration + "s";
            particle.style.animationDelay = "-" + delay + "s";

            snowLayer.appendChild(particle);
        }
    }


    /* =====================================
       REVEAL SECTIONS AS VISITORS SCROLL
    ===================================== */

    if (
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
        "IntersectionObserver" in window
    ) {
        const elements = document.querySelectorAll(
            "main section, main .program-card, main .service-card, main .gallery-card"
        );

        elements.forEach(function (element) {
            element.classList.add("motion-reveal");
        });

        const observer = new IntersectionObserver(
            function (entries, observer) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12
            }
        );

        elements.forEach(function (element) {
            observer.observe(element);
        });
    }

});
