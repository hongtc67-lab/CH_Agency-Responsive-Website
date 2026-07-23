const navbar = document.querySelector(".nav");
const menuButton = document.getElementById("bar");
const menuBar = document.getElementById("mobile-menu");
const menuLinks = document.querySelectorAll(".menu-items a");

function closeMobileMenu() {
    menuButton.classList.remove("active");
    menuBar.classList.remove("active");
    menuButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", () => {
    const isOpen = menuBar.classList.toggle("active");

    menuButton.classList.toggle("active", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
});

menuLinks.forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
});

window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 799) {
        closeMobileMenu();
    }
});