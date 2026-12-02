/* =========================
   LANGUAGE TOGGLE
========================= */
const languageToggle = document.getElementById("language-toggle");
let currentLanguage = "en";

if (languageToggle) {
    languageToggle.addEventListener("click", function () {
        if (currentLanguage === "en") {
            document.querySelectorAll("[data-en]").forEach(function (element) {
                element.textContent = element.getAttribute("data-mr");
            });
            currentLanguage = "mr";
            languageToggle.textContent = "English";
        } else {
            document.querySelectorAll("[data-en]").forEach(function (element) {
                element.textContent = element.getAttribute("data-en");
            });
            currentLanguage = "en";
            languageToggle.textContent = "मराठी";
        }
    });
}

/* =========================
   DARK MODE
========================= */
const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");
        themeToggle.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
    });
}

/* =========================
   INDEPENDENT AUTO SLIDESHOWS
   Every .slideshow works separately.
========================= */
document.querySelectorAll(".slideshow").forEach(function (slideshow) {
    const slides = slideshow.querySelectorAll(".gallery-slide");
    const previousButton = slideshow.querySelector(".slide-btn.prev");
    const nextButton = slideshow.querySelector(".slide-btn.next");
    const dotsContainer = slideshow.querySelector(".slide-dots");

    if (slides.length === 0) return;

    let currentIndex = 0;
    let timer;

    // Create one dot for each image
    slides.forEach(function (_slide, index) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "slide-dot";
        dot.setAttribute("aria-label", "Show photo " + (index + 1));
        dot.addEventListener("click", function () {
            showSlide(index);
            restartTimer();
        });
        dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll(".slide-dot");

    function showSlide(index) {
        currentIndex = (index + slides.length) % slides.length;

        slides.forEach(function (slide, slideIndex) {
            slide.classList.toggle("active", slideIndex === currentIndex);
        });

        dots.forEach(function (dot, dotIndex) {
            dot.classList.toggle("active", dotIndex === currentIndex);
        });
    }

    function nextSlide() {
        showSlide(currentIndex + 1);
    }

    function previousSlide() {
        showSlide(currentIndex - 1);
    }

    function startTimer() {
        if (slides.length > 1) {
            timer = setInterval(nextSlide, 3500);
        }
    }

    function restartTimer() {
        clearInterval(timer);
        startTimer();
    }

    if (nextButton) {
        nextButton.addEventListener("click", function () {
            nextSlide();
            restartTimer();
        });
    }

    if (previousButton) {
        previousButton.addEventListener("click", function () {
            previousSlide();
            restartTimer();
        });
    }

    showSlide(0);
    startTimer();
});

/* Contact form demo message.
   To actually receive submissions, connect this form to Formspree or another service. */
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        alert("Your form is ready, but it must be connected to a form service to send messages.");
    });
}
