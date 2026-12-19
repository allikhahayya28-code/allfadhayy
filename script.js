// =================================
// ALLIKHA PORTFOLIO
// JAVASCRIPT VERSION 3.0
// =================================


// MENU NAVBAR AKTIF

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});


// =================================
// SCROLL REVEAL ANIMATION
// =================================

const revealElements = document.querySelectorAll(".fade-up");

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


// =================================
// TYPING ANIMATION
// =================================

const typingElement = document.getElementById("typing");

const words = [
    "Computer Science Student",
    "Web Developer",
    "IT Enthusiast",
    "Programmer"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingElement.textContent = currentWord.substring(0, charIndex);

    let typingSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentWord.length) {

        typingSpeed = 1500;
        isDeleting = true;

    } else if (isDeleting && charIndex === 0) {

        isDeleting = false;

        wordIndex++;

        if (wordIndex >= words.length) {
            wordIndex = 0;
        }

        typingSpeed = 500;

    }

    setTimeout(typeEffect, typingSpeed);

}

typeEffect();
// =================================
// BACK TO TOP BUTTON
// =================================

// =================================
// DARK MODE TOGGLE
// =================================

const darkModeToggle = document.getElementById("darkModeToggle");

// Mengaktifkan dark mode saat tombol diklik

darkModeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    // Mengganti ikon tombol

    if (document.body.classList.contains("dark-mode")) {

        darkModeToggle.textContent = "☀️";

    } else {

        darkModeToggle.textContent = "🌙";

    }

});
const backToTop = document.getElementById("backToTop");

// Menampilkan tombol saat scroll ke bawah

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});


// Kembali ke bagian paling atas

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    '.about, .skills, .projects, .experience, .contact'
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    element.classList.add('reveal');
    revealObserver.observe(element);
});
// BACK TO TOP BUTTON

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});