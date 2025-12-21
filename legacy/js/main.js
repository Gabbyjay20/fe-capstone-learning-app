// Mobile menu toggle (accessible)
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

const setMenuOpen = (open) => {
    navLinks.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));

    const srOnly = menuBtn.querySelector(".sr-only");
    if (srOnly) srOnly.textContent = open ? "Close menu" : "Open menu";
};

menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.contains("is-open");
    setMenuOpen(!isOpen);
});

// Close menu when a link is clicked (mobile)
navLinks.addEventListener("click", (e) => {
    const target = e.target;
    if (target instanceof HTMLElement && target.matches("a")) {
        setMenuOpen(false);
    }
});

// Close menu on Escape
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenuOpen(false);
});

// Close menu when clicking outside
document.addEventListener("click", (e) => {
    const isOpen = navLinks.classList.contains("is-open");
    if (!isOpen) return;

    const target = e.target;
    if (!(target instanceof Node)) return;
    if (menuBtn.contains(target) || navLinks.contains(target)) return;

    setMenuOpen(false);
});

// Enrollment form handling
const form = document.getElementById("enroll-form");
const message = document.getElementById("form-message");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Basic client-side validation (since the form uses novalidate)
    if (!form.checkValidity()) {
        message.textContent = "Please complete all fields correctly.";
        message.style.color = "#fca5a5";
        return;
    }

    const course = form.elements.namedItem("course")?.value;
    message.textContent = course
        ? `Enrollment successful for ${course}! We will contact you soon.`
        : "Enrollment successful! We will contact you soon.";
    message.style.color = "#86efac";
    form.reset();
});
