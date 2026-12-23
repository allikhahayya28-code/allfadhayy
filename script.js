// =================================
// ALLIKHA PORTFOLIO
// JAVASCRIPT VERSION 5.1
// =================================


// =================================
// SMART NAVBAR
// =================================

const navLinks = document.querySelectorAll(".navbar ul a");

const sections = document.querySelectorAll(
    "section[id], header[id]"
);

// Klik navbar
navLinks.forEach(link => {
    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });
});

// Active navbar saat scroll
const sectionObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const currentId = entry.target.getAttribute("id");

            navLinks.forEach(link => {

                link.classList.remove("active");

                if (link.getAttribute("href") === `#${currentId}`) {
                    link.classList.add("active");
                }

            });

        }

    });

}, {
    rootMargin: "-35% 0px -55% 0px"
});

sections.forEach(section => {
    sectionObserver.observe(section);
});


// =================================
// LANGUAGE SWITCHER EN / ID
// =================================

const englishBtn = document.getElementById("englishBtn");
const indonesiaBtn = document.getElementById("indonesiaBtn");

const translations = {

    en: {
        ".greeting": 'PORTFOLIO <span>•</span> 2026',
        ".home-content h1": 'Hi, I\'m <span>Allikha Fadhya Hayya</span>',
        ".home-content > p:not(.greeting)": "A Computer Science student passionate about technology, programming, and networking. Constantly learning, exploring new ideas, and turning knowledge into meaningful projects.",
        ".hero-buttons .btn:not(.btn-outline)": "Explore My Work ↗",
        ".hero-buttons .btn-outline": "Get In Touch",
        ".hero-note": '<span>✦</span> Designed to create. Built to grow.',

        ".about-image-label": "COMPUTER SCIENCE STUDENT",
        ".about-content .section-label": "GET TO KNOW ME",
        ".about-content h2": 'About <span>Me</span>',
        ".about-content > p:nth-of-type(2)": "Hello! My name is Allikha Fadhya Hayya. I am a Computer Science student at Universitas Djuanda with a background in Computer and Network Engineering.",
        ".about-content > p:nth-of-type(3)": "I have an interest in programming, web development, and computer networking. I enjoy exploring new technologies, learning new skills, and creating meaningful digital projects.",

        ".about-info > div:nth-child(1) h4": "EDUCATION",
        ".about-info > div:nth-child(1) p": "Universitas Djuanda",
        ".about-info > div:nth-child(2) h4": "MAJOR",
        ".about-info > div:nth-child(2) p": "Computer Science",
        ".about-info > div:nth-child(3) h4": "BACKGROUND",
        ".about-info > div:nth-child(3) p": "Computer & Network Engineering",
        ".about-info > div:nth-child(4) h4": "INTEREST",
        ".about-info > div:nth-child(4) p": "Programming & Networking",

        ".skills-container .section-label": "WHAT I CAN DO",
        ".skills-container h2": 'My <span>Skills</span>',
        ".skills-description": "Technologies and tools that I have learned and explored throughout my journey in Computer Science.",

        ".skill-card:nth-child(1) h3": "Programming",
        ".skill-card:nth-child(1) > p": "Building and developing digital applications.",

        ".skill-card:nth-child(2) h3": "Networking",
        ".skill-card:nth-child(2) > p": "Computer networking and infrastructure.",

        ".skill-card:nth-child(3) h3": "Tools & Platforms",
        ".skill-card:nth-child(3) > p": "Tools used for development and technical projects.",

        ".skill-card:nth-child(4) h3": "Productivity & Creative Tools",
        ".skill-card:nth-child(4) > p": "Tools for productivity, document management, and creative design.",

        ".projects-content .section-label": "MY RECENT WORK",
        ".projects-content h2": 'My <span>Projects</span>',
        ".projects-description": "Some projects I have worked on while learning programming and web development.",
        ".project-card > p": "A Java-based application designed to manage income, expenses, and financial reports.",
        ".project-link": "View Source Code ↗",

        ".experience-content .section-label": "MY JOURNEY",
        ".experience-content h2": 'Certificates & <span>Experience</span>',
        ".experience-description": "My certifications and practical experiences in technology and networking.",

        ".experience-card:nth-child(1) p": "MikroTik Certified Network Associate. Certification in computer networking and MikroTik fundamentals.",
        ".experience-card:nth-child(2) p": "Cisco Certified Network Associate. Networking knowledge and network infrastructure fundamentals.",
        ".experience-card:nth-child(3) p": "Practical experience in network configuration, troubleshooting, and computer network monitoring.",
        ".experience-card:nth-child(4) p": "Practical experience in the manufacturing industry and production processes.",

        ".experience-card:nth-child(1) .experience-tag": "Certification",
        ".experience-card:nth-child(2) .experience-tag": "Certification",
        ".experience-card:nth-child(3) .experience-tag": "Internship",
        ".experience-card:nth-child(4) .experience-tag": "Internship",

        ".contact-content .section-label": "LET'S CONNECT",
        ".contact-content h2": 'Contact <span>Me</span>',
        ".contact-content > p:not(.section-label)": "Feel free to connect with me and explore opportunities to learn and grow together.",
        ".footer p:first-child": "© 2026 Allikha Fadhya Hayya. All Rights Reserved.",
        ".footer p:last-child": "Made with passion and curiosity."
    },


    id: {
        ".greeting": 'PORTOFOLIO <span>•</span> 2026',
        ".home-content h1": 'Hai, saya <span>Allikha Fadhya Hayya</span>',
        ".home-content > p:not(.greeting)": "Mahasiswa Ilmu Komputer yang memiliki minat pada teknologi, pemrograman, dan jaringan komputer. Terus belajar, mengeksplorasi ide baru, dan mengembangkan pengetahuan menjadi proyek yang bermanfaat.",
        ".hero-buttons .btn:not(.btn-outline)": "Lihat Karya Saya ↗",
        ".hero-buttons .btn-outline": "Hubungi Saya",
        ".hero-note": '<span>✦</span> Dirancang untuk berkarya. Dibangun untuk berkembang.',

        ".about-image-label": "MAHASISWA ILMU KOMPUTER",
        ".about-content .section-label": "KENALI SAYA LEBIH DEKAT",
        ".about-content h2": 'Tentang <span>Saya</span>',
        ".about-content > p:nth-of-type(2)": "Halo! Nama saya Allikha Fadhya Hayya. Saya adalah mahasiswa Ilmu Komputer di Universitas Djuanda dengan latar belakang Teknik Komputer dan Jaringan.",
        ".about-content > p:nth-of-type(3)": "Saya memiliki ketertarikan pada pemrograman, pengembangan web, dan jaringan komputer. Saya senang mengeksplorasi teknologi baru, mempelajari keterampilan baru, serta membuat proyek digital yang bermanfaat.",

        ".about-info > div:nth-child(1) h4": "PENDIDIKAN",
        ".about-info > div:nth-child(1) p": "Universitas Djuanda",
        ".about-info > div:nth-child(2) h4": "JURUSAN",
        ".about-info > div:nth-child(2) p": "Ilmu Komputer",
        ".about-info > div:nth-child(3) h4": "LATAR BELAKANG",
        ".about-info > div:nth-child(3) p": "Teknik Komputer & Jaringan",
        ".about-info > div:nth-child(4) h4": "MINAT",
        ".about-info > div:nth-child(4) p": "Pemrograman & Jaringan",

        ".skills-container .section-label": "KEMAMPUAN SAYA",
        ".skills-container h2": 'Keahlian <span>Saya</span>',
        ".skills-description": "Teknologi dan perangkat yang telah saya pelajari dan eksplorasi selama perjalanan saya di bidang Ilmu Komputer.",

        ".skill-card:nth-child(1) h3": "Pemrograman",
        ".skill-card:nth-child(1) > p": "Membangun dan mengembangkan aplikasi digital.",

        ".skill-card:nth-child(2) h3": "Jaringan",
        ".skill-card:nth-child(2) > p": "Jaringan komputer dan infrastrukturnya.",

        ".skill-card:nth-child(3) h3": "Tools & Platform",
        ".skill-card:nth-child(3) > p": "Perangkat yang digunakan untuk pengembangan dan proyek teknis.",

        ".skill-card:nth-child(4) h3": "Produktivitas & Kreativitas",
        ".skill-card:nth-child(4) > p": "Aplikasi untuk produktivitas, pengelolaan dokumen, dan desain kreatif.",

        ".projects-content .section-label": "KARYA TERBARU SAYA",
        ".projects-content h2": 'Proyek <span>Saya</span>',
        ".projects-description": "Beberapa proyek yang telah saya kerjakan selama mempelajari pemrograman dan pengembangan web.",
        ".project-card > p": "Aplikasi berbasis Java yang dirancang untuk mengelola pemasukan, pengeluaran, dan laporan keuangan.",
        ".project-link": "Lihat Kode Sumber ↗",

        ".experience-content .section-label": "PERJALANAN SAYA",
        ".experience-content h2": 'Sertifikat & <span>Pengalaman</span>',
        ".experience-description": "Sertifikasi dan pengalaman praktik saya di bidang teknologi dan jaringan komputer.",

        ".experience-card:nth-child(1) p": "MikroTik Certified Network Associate. Sertifikasi di bidang jaringan komputer dan dasar-dasar MikroTik.",
        ".experience-card:nth-child(2) p": "Cisco Certified Network Associate. Pengetahuan jaringan dan dasar-dasar infrastruktur jaringan.",
        ".experience-card:nth-child(3) p": "Pengalaman praktik dalam konfigurasi jaringan, pemecahan masalah, dan pemantauan jaringan komputer.",
        ".experience-card:nth-child(4) p": "Pengalaman praktik di industri manufaktur dan proses produksi.",

        ".experience-card:nth-child(1) .experience-tag": "Sertifikasi",
        ".experience-card:nth-child(2) .experience-tag": "Sertifikasi",
        ".experience-card:nth-child(3) .experience-tag": "Magang",
        ".experience-card:nth-child(4) .experience-tag": "Magang",

        ".contact-content .section-label": "MARI TERHUBUNG",
        ".contact-content h2": 'Hubungi <span>Saya</span>',
        ".contact-content > p:not(.section-label)": "Jangan ragu untuk terhubung dengan saya dan menjajaki peluang untuk belajar serta berkembang bersama.",        ".contact-links a:first-child": "Kirim Email",

        ".footer p:first-child": "© 2026 Allikha Fadhya Hayya. Hak Cipta Dilindungi.",
        ".footer p:last-child": "Dibuat dengan semangat dan rasa ingin tahu."
    }

};


// =================================
// NAVBAR TRANSLATION
// =================================

const navTranslations = {
    en: ["Home", "About", "Skills", "Projects", "Experience", "Contact"],
    id: ["Beranda", "Tentang", "Keahlian", "Proyek", "Pengalaman", "Kontak"]
};


// =================================
// TYPING ANIMATION WORDS
// =================================

const typingWords = {
    en: [
        "Computer Science Student",
        "Web Developer",
        "IT Enthusiast",
        "Programmer"
    ],

    id: [
        "Mahasiswa Ilmu Komputer",
        "Pengembang Web",
        "Penggemar Teknologi IT",
        "Programmer"
    ]
};

const typingElement = document.getElementById("typing");

let currentLanguage = "en";
let words = typingWords.en;
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;


// =================================
// CHANGE LANGUAGE FUNCTION
// =================================

function changeLanguage(language) {

    currentLanguage = language;

    // Terjemahkan teks website
    Object.entries(translations[language]).forEach(([selector, content]) => {

        const element = document.querySelector(selector);

        if (element) {
            element.innerHTML = content;
        }

    });


    // Terjemahkan navbar
    document.querySelectorAll(".navbar ul a").forEach(link => {
    link.textContent = link.getAttribute(
        language === "en" ? "data-en" : "data-id"
    );
});


    // Ubah awalan typing animation
    const typingText = document.querySelector(".typing-text");

    if (typingText) {

        const prefixNode = Array.from(typingText.childNodes).find(
            node => node.nodeType === Node.TEXT_NODE && node.textContent.trim()
        );

        if (prefixNode) {
            prefixNode.textContent =
                language === "en" ? "I'm a " : "Saya seorang ";
        }

    }


    // Reset typing animation
    words = typingWords[language];
    wordIndex = 0;
    charIndex = 0;
    isDeleting = false;

    if (typingElement) {
        typingElement.textContent = "";
    }


    // Tombol bahasa aktif
    englishBtn?.classList.toggle("active", language === "en");
    indonesiaBtn?.classList.toggle("active", language === "id");


    // Bahasa dokumen
    document.documentElement.lang = language;

}


// =================================
// LANGUAGE BUTTON EVENTS
// =================================

englishBtn?.addEventListener("click", () => changeLanguage("en"));

indonesiaBtn?.addEventListener("click", () => changeLanguage("id"));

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

function typeEffect() {

    if (!typingElement) return;

    const currentWord = typingWords[currentLanguage][wordIndex];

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
        wordIndex = (wordIndex + 1) % typingWords[currentLanguage].length;
        typingSpeed = 500;

    }

    setTimeout(typeEffect, typingSpeed);

}

if (typingElement) {
    typeEffect();
}

// =================================
// DARK MODE TOGGLE + LOCAL STORAGE
// =================================

const darkModeToggle = document.getElementById("darkModeToggle");
const themeSetting = document.getElementById("themeSetting");

// Ambil tema tersimpan
const savedTheme = localStorage.getItem("darkMode") === "true";

function updateDarkMode(isDark) {

    document.body.classList.toggle("dark-mode", isDark);

    if (darkModeToggle) {
        darkModeToggle.textContent = isDark ? "☀️" : "🌙";
    }

    if (themeSetting) {
        themeSetting.checked = isDark;
    }

    // Simpan pilihan tema
    localStorage.setItem("darkMode", isDark);

}

// Tombol Dark Mode di Navbar
if (darkModeToggle) {

    darkModeToggle.addEventListener("click", function () {

        const isDark = !document.body.classList.contains("dark-mode");

        updateDarkMode(isDark);

    });

}

// Checkbox Dark Mode di Settings
if (themeSetting) {

    themeSetting.addEventListener("change", function () {
        updateDarkMode(this.checked);
    });

}

// Terapkan tema tersimpan saat website dibuka
updateDarkMode(savedTheme);

// =================================
// ABOUT WEBSITE MODAL
// =================================

const aboutMenu = document.querySelector('[data-menu="about"]');
const aboutModal = document.getElementById("aboutModal");

if (aboutMenu && aboutModal) {

    aboutMenu.addEventListener("click", function () {

        aboutModal.classList.add("show");
        moreDropdown.classList.remove("show");

    });
    // =================================
// CHANGELOG MODAL
// =================================

const changelogMenu = document.querySelector('[data-menu="changelog"]');
const changelogModal = document.getElementById("changelogModal");

if (changelogMenu && changelogModal) {

    changelogMenu.addEventListener("click", function () {

        changelogModal.classList.add("show");
        moreDropdown.classList.remove("show");

    });

    document.querySelectorAll('[data-close="changelogModal"]').forEach(button => {

        button.addEventListener("click", function () {
            changelogModal.classList.remove("show");
        });

    });

    changelogModal.addEventListener("click", function (event) {

        if (event.target === changelogModal) {
            changelogModal.classList.remove("show");
        }

    });

}
        // =================================
// KEYBOARD SHORTCUTS MODAL
// =================================

const shortcutsMenu = document.querySelector('[data-menu="shortcuts"]');
const shortcutsModal = document.getElementById("shortcutsModal");

if (shortcutsMenu && shortcutsModal) {

    // Buka popup
    shortcutsMenu.addEventListener("click", function () {

        shortcutsModal.classList.add("show");
        moreDropdown.classList.remove("show");

    });

    // Tombol close
    document.querySelectorAll('[data-close="shortcutsModal"]').forEach(button => {

        button.addEventListener("click", function () {
            shortcutsModal.classList.remove("show");
        });

    });

    // Klik area luar popup
    shortcutsModal.addEventListener("click", function (event) {

        if (event.target === shortcutsModal) {
            shortcutsModal.classList.remove("show");
        }

    });

    // Tutup dengan Escape
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            shortcutsModal.classList.remove("show");
        }

    });

}

    // Tombol close
    document.querySelectorAll('[data-close="aboutModal"]').forEach(button => {

        button.addEventListener("click", function () {
            aboutModal.classList.remove("show");
        });

    });

    // Klik area luar popup
    aboutModal.addEventListener("click", function (event) {

        if (event.target === aboutModal) {
            aboutModal.classList.remove("show");
        }

    });

    // Tutup dengan Escape
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            aboutModal.classList.remove("show");
        }

    });

}

// =================================
// BACK TO TOP BUTTON
// =================================

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

    });

    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// =================================
// SCROLL PROGRESS BAR
// =================================

const scrollProgress = document.getElementById("scrollProgress");

window.addEventListener("scroll", () => {

    const scrollTop = window.scrollY;

    const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const scrollPercent = docHeight > 0
        ? (scrollTop / docHeight) * 100
        : 0;

    if (scrollProgress) {
        scrollProgress.style.width = scrollPercent + "%";
    }

});
// ================================
// WELCOME ANIMATION
// ================================

window.addEventListener("load", function () {
    const welcomeScreen = document.getElementById("welcome-screen");

    setTimeout(function () {
        welcomeScreen.classList.add("hide");

        setTimeout(function () {
            welcomeScreen.style.display = "none";
        }, 800);

    }, 1000);
});

// =================================
// LIVE DATE & TIME
// =================================

function updateClock() {

    const clock = document.getElementById("liveClock");
    const date = document.getElementById("liveDate");

    const now = new Date();

    // Jam sesuai perangkat pengunjung
    if (clock) {
        clock.textContent = now.toLocaleTimeString("en-GB");
    }

    // Hari dan tanggal otomatis
    if (date) {
        date.textContent = now.toLocaleDateString("en-GB", {
            weekday: "long",
            day: "2-digit",
            month: "short",
            year: "numeric"
        }).toUpperCase();
    }
}

updateClock();
setInterval(updateClock, 1000);
// =================================
// MORE MENU TOGGLE
// =================================

const moreMenuBtn = document.getElementById("moreMenuBtn");
const moreDropdown = document.getElementById("moreDropdown");

if (moreMenuBtn && moreDropdown) {

    // Buka dan tutup dropdown
    moreMenuBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        moreDropdown.classList.toggle("show");
    });

    // Tutup saat klik di luar menu
    document.addEventListener("click", function (event) {

        if (!event.target.closest(".more-menu")) {
            moreDropdown.classList.remove("show");
        }

    });

    // Tutup dengan tombol Escape
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            moreDropdown.classList.remove("show");
        }

    });

}
// =================================
// SETTINGS MODAL
// =================================

const settingsMenu = document.querySelector('[data-menu="settings"]');
const settingsModal = document.getElementById("settingsModal");

if (settingsMenu && settingsModal) {

    // Buka popup Settings
    settingsMenu.addEventListener("click", function () {

        settingsModal.classList.add("show");
        moreDropdown.classList.remove("show");

    });

    // Tombol close
    document.querySelectorAll('[data-close="settingsModal"]').forEach(button => {

        button.addEventListener("click", function () {
            settingsModal.classList.remove("show");
        });

    });

    // Klik area luar popup
    settingsModal.addEventListener("click", function (event) {

        if (event.target === settingsModal) {
            settingsModal.classList.remove("show");
        }

    });

    // Tutup dengan Escape
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            settingsModal.classList.remove("show");
        }

    });

}
// =================================
// FONT SIZE SETTINGS
// =================================

const fontSizeSetting = document.getElementById("fontSizeSetting");

// Ambil pengaturan yang tersimpan
const savedFontSize = localStorage.getItem("fontSize") || "normal";

function applyFontSize(size) {

    document.body.classList.remove(
        "font-small",
        "font-large"
    );

    if (size === "small") {
        document.body.classList.add("font-small");
    }

    if (size === "large") {
        document.body.classList.add("font-large");
    }

    if (fontSizeSetting) {
        fontSizeSetting.value = size;
    }

}

// Terapkan pengaturan saat website dibuka
applyFontSize(savedFontSize);

// Simpan perubahan pilihan
if (fontSizeSetting) {

    fontSizeSetting.addEventListener("change", function () {

        localStorage.setItem("fontSize", this.value);

        applyFontSize(this.value);

    });

}

// =================================
// ANIMATION SETTINGS + LOCAL STORAGE
// =================================

const animationSetting = document.getElementById("animationSetting");

// Ambil pengaturan tersimpan
const savedAnimations = localStorage.getItem("animations") !== "false";

function applyAnimationSettings(isEnabled) {

    document.body.classList.toggle(
        "reduce-animations",
        !isEnabled
    );

    if (animationSetting) {
        animationSetting.checked = isEnabled;
    }

    // Simpan pilihan pengunjung
    localStorage.setItem("animations", isEnabled);

}

// Terapkan pengaturan saat website dibuka
applyAnimationSettings(savedAnimations);

// Simpan saat checkbox berubah
if (animationSetting) {

    animationSetting.addEventListener("change", function () {
        applyAnimationSettings(this.checked);
    });

}
// =================================
// RESET ALL SETTINGS
// =================================

const resetSettingsBtn = document.getElementById("resetSettingsBtn");

if (resetSettingsBtn) {

    resetSettingsBtn.addEventListener("click", function () {

        // Konfirmasi reset
        const confirmReset = confirm(
            "Are you sure you want to reset all settings?"
        );

        if (!confirmReset) return;

        // Hapus semua preferensi
        localStorage.removeItem("fontSize");
        localStorage.removeItem("darkMode");
        localStorage.removeItem("animations");

        // Kembalikan ke pengaturan awal
        applyFontSize("normal");
        updateDarkMode(false);
        applyAnimationSettings(true);

        // Tutup popup Settings
        settingsModal.classList.remove("show");

    });

}
// =================================
// EASTER EGG MODAL
// =================================

const easterEggMenu = document.querySelector('[data-menu="easteregg"]');
const easterEggModal = document.getElementById("easterEggModal");
const secretSurpriseBtn = document.getElementById("secretSurpriseBtn");

if (easterEggMenu && easterEggModal) {

    // Buka Easter Egg
    easterEggMenu.addEventListener("click", function () {

        easterEggModal.classList.add("show");
        moreDropdown.classList.remove("show");

    });

    // Tutup popup
    document.querySelectorAll('[data-close="easterEggModal"]').forEach(button => {

        button.addEventListener("click", function () {
            easterEggModal.classList.remove("show");
        });

    });

    // Klik area luar popup
    easterEggModal.addEventListener("click", function (event) {

        if (event.target === easterEggModal) {
            easterEggModal.classList.remove("show");
        }

    });

}

// Tombol kejutan
if (secretSurpriseBtn) {

    secretSurpriseBtn.addEventListener("click", function () {

        this.textContent = "You are the surprise! ✨";

        this.disabled = true;

    });

}
// SECRET CODE CHALLENGE
const secretCodeInput = document.getElementById("secretCodeInput");
const unlockSecretBtn = document.getElementById("unlockSecretBtn");
const secretHint = document.getElementById("secretHint");
const secretUnlocked = document.getElementById("secretUnlocked");

function checkSecretCode() {
    const enteredCode = secretCodeInput.value.trim().toUpperCase();

    if (enteredCode === "ALLIKHA28") {
        secretUnlocked.classList.add("show");
        secretHint.textContent = "Correct code! The secret is yours. ✨";
        unlockSecretBtn.textContent = "Unlocked ✓";
        unlockSecretBtn.disabled = true;
        secretCodeInput.disabled = true;
    } else {
        secretHint.textContent = "Incorrect code. Try again! ✨";
        secretCodeInput.value = "";
    }
}

unlockSecretBtn.addEventListener("click", checkSecretCode);

secretCodeInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        checkSecretCode();
    }
});