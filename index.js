const menuBtn  = document.getElementById("menu-btn");
const menuIcon = document.querySelector(".menu-icon");
const navbar   = document.querySelector(".nav");
const backDrop = document.querySelector(".menu-backdrop");
const navLinks = document.querySelectorAll(".nav a");

const menuImage   = "files/menu.png";
const cancelImage = "files/cancle.png";

// Width (px) at which the hamburger menu is replaced by the normal nav bar.
// Must match the (max-width: 992px) media query in index.css
const MENU_BREAKPOINT = 992;

function openMenu() {
    navbar.classList.add("active");
    backDrop.classList.add("active");
    menuIcon.src = cancelImage;
    menuBtn.setAttribute("aria-label", "Close navigation menu");
    menuBtn.setAttribute("aria-expanded", "true");
}

function closeMenu() {
    navbar.classList.remove("active");
    backDrop.classList.remove("active");
    menuIcon.src = menuImage;
    menuBtn.setAttribute("aria-label", "Open navigation menu");
    menuBtn.setAttribute("aria-expanded", "false");
}

// Click the button: open if closed, close if open
menuBtn.addEventListener("click", () => {
    if (navbar.classList.contains("active")) {
        closeMenu();
    } else {
        openMenu();
    }
});

// Click the dark area outside the menu: close
backDrop.addEventListener("click", closeMenu);

// Press Escape: close
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
});

// Click a link: highlight it and close the menu
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.forEach(l => l.classList.remove("current"));
        link.classList.add("current");
        closeMenu();
    });
});

// If the screen becomes wide, reset the menu
window.addEventListener("resize", () => {
    if (window.innerWidth > MENU_BREAKPOINT) {
        closeMenu();
    }
});

// Highlight the nav link of the section currently on screen while scrolling
const sections = document.querySelectorAll("section[id]");
if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(l => {
                    l.classList.toggle("current", l.getAttribute("href") === "#" + entry.target.id);
                });
            }
        });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(s => observer.observe(s));
}