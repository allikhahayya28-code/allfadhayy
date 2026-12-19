// =================================
// ALLIKHA PORTFOLIO
// JAVASCRIPT VERSION 2.0
// =================================


// MENU NAVBAR AKTIF SAAT DIKLIK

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
// ANIMASI SCROLL REVEAL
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


// MENJALANKAN ANIMASI SAAT ELEMEN MUNCUL

revealElements.forEach(element => {

    revealObserver.observe(element);

});