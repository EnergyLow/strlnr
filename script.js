
document.addEventListener("DOMContentLoaded", () => {
    const elements = document.querySelectorAll(
        ".condition, .requirement-row, .step, .contact-card, .hero-card"
    );

    // Появление блоков при прокрутке
    elements.forEach(element => {
        element.classList.add("reveal");
    });

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        elements.forEach(element => observer.observe(element));
    } else {
        elements.forEach(element => element.classList.add("visible"));
    }
});
