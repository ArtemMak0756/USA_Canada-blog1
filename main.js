const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const header = item.querySelector('.faq-item__header');

    header.addEventListener('click', () => {
        item.classList.toggle('active');
    });
});

// ---------------------------------

const burger = document.querySelector(".header__burger");
const mobileMenu = document.querySelector(".mobile-menu");

burger.addEventListener("click", () => {
    burger.classList.toggle("active");
    mobileMenu.classList.toggle("active");
});

document.querySelectorAll(".mobile-menu a").forEach(link => {
    link.addEventListener("click", () => {
        burger.classList.remove("active");
        mobileMenu.classList.remove("active");
    });
});

// ---------------------------------

document.addEventListener("DOMContentLoaded", () => {
    const popup = document.getElementById("cookiePopup");
    const acceptAll = document.getElementById("cookieAcceptAll");
    const acceptEssential = document.getElementById("cookieAcceptEssential");

    if (!localStorage.getItem("cookiePreference")) {
        setTimeout(() => popup.classList.add("show"), 700);
    }

    acceptAll.addEventListener("click", () => {
        localStorage.setItem("cookiePreference", "all");
        popup.classList.remove("show");
    });

    acceptEssential.addEventListener("click", () => {
        localStorage.setItem("cookiePreference", "essential");
        popup.classList.remove("show");
    });
});


