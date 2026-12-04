
document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // MOBILE NAVIGATION
    // =========================

    const navToggle = document.getElementById("navToggle");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-menu a");

    if (navToggle && navMenu) {

        navToggle.addEventListener("click", () => {

            navMenu.classList.toggle("show");

            const icon = navToggle.querySelector("i");

            if (icon) {
                icon.classList.toggle("fa-bars");
                icon.classList.toggle("fa-xmark");
            }
        });

        // Close menu after clicking a navigation link
        navLinks.forEach(link => {

            link.addEventListener("click", () => {

                navMenu.classList.remove("show");

                const icon = navToggle.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }
            });

        });
    }

    // =========================
    // DARK / LIGHT MODE
    // =========================

    const themeToggle = document.getElementById("themeToggle");

    if (themeToggle) {

        const themeIcon = themeToggle.querySelector("i");

        const savedTheme = localStorage.getItem("portfolio-theme");

        if (savedTheme === "light") {
            document.body.classList.add("light-theme");

            if (themeIcon) {
                themeIcon.classList.replace("fa-moon", "fa-sun");
            }
        }

        themeToggle.addEventListener("click", () => {

            document.body.classList.toggle("light-theme");

            const isLight = document.body.classList.contains("light-theme");

            if (themeIcon) {
                themeIcon.classList.toggle("fa-sun", isLight);
                themeIcon.classList.toggle("fa-moon", !isLight);
            }

            localStorage.setItem(
                "portfolio-theme",
                isLight ? "light" : "dark"
            );

        });
    }

    // =========================
    // TYPING ANIMATION
    // =========================

    const typingText = document.querySelector(".typing-text");

    if (typingText) {

        const roles = [
            "Web Developer",
            "UI/UX Designer",
            "Laravel Developer",
            "Programmer"
        ];

        let roleIndex = 0;
        let characterIndex = 0;
        let deleting = false;

        function typeEffect() {

            const currentRole = roles[roleIndex];

            if (!deleting) {

                typingText.textContent = currentRole.substring(
                    0,
                    characterIndex + 1
                );

                characterIndex++;

                if (characterIndex === currentRole.length) {
                    deleting = true;
                    setTimeout(typeEffect, 1500);
                    return;
                }

            } else {

                typingText.textContent = currentRole.substring(
                    0,
                    characterIndex - 1
                );

                characterIndex--;

                if (characterIndex === 0) {
                    deleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                }
            }

            setTimeout(typeEffect, deleting ? 50 : 100);
        }

        typeEffect();
    }

    // =========================
    // SCROLL REVEAL ANIMATION
    // =========================

    const revealElements = document.querySelectorAll(
        ".section-heading, .about-content, .skill-card, .project-card, .contact-content"
    );

    if ("IntersectionObserver" in window) {

        revealElements.forEach(element => {
            element.classList.add("reveal");
        });

        const observer = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.15
        });

        revealElements.forEach(element => {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }

    // =========================
    // ACTIVE NAVIGATION
    // =========================

    const sections = document.querySelectorAll("main section");

    function updateActiveNavigation() {

        let currentSection = "home";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 150;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionBottom
            ) {
                currentSection = section.getAttribute("id");
            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === `#${currentSection}`) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", updateActiveNavigation);

    updateActiveNavigation();

    // =========================
    // CONTACT FORM
    // =========================

    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    if (contactForm && formMessage) {

        contactForm.addEventListener("submit", (event) => {

            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const subject = document.getElementById("subject").value.trim();
            const message = document.getElementById("message").value.trim();

            if (!name || !email || !subject || !message) {

                formMessage.textContent = "Please complete all fields.";

                return;
            }

            formMessage.textContent =
                `Thank you, ${name}! Your message is ready.`;

            contactForm.reset();

        });
    }

    // =========================
    // CURRENT YEAR
    // =========================

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});