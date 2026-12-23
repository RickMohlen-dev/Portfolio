
// ========================================
// PROJECT SLIDESHOWS
// ========================================

document.querySelectorAll(".project-slideshow").forEach((slideshow) => {

    const slides = slideshow.querySelectorAll(".slide");
    const dots = slideshow.querySelectorAll(".dot");
    const previousButton = slideshow.querySelector(".prev");
    const nextButton = slideshow.querySelector(".next");

    let currentSlide = 0;

    function showSlide(index) {

        currentSlide = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === currentSlide);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentSlide);
        });

    }

    previousButton.addEventListener("click", () => {
        showSlide(currentSlide - 1);
    });

    nextButton.addEventListener("click", () => {
        showSlide(currentSlide + 1);
    });

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            showSlide(index);
        });
    });

});


// ========================================
// SCROLL ANIMATIONS
// ========================================

// Selecteer alle elementen met de class reveal
const revealElements = document.querySelectorAll(".reveal");

// Controleer wanneer elementen zichtbaar worden
const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

// Start de animatiecontrole
revealElements.forEach((element) => {
    observer.observe(element);
});
