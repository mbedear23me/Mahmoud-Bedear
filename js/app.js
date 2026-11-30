
/* =========================
   1. DOM Elements
========================= */

const languageBtn = document.getElementById("languageBtn");
const languageIcon = document.getElementById("languageIcon");

const themeBtn = document.getElementById("themeBtn");
const themeIcon = document.getElementById("themeIcon");

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

const currentYear = document.getElementById("currentYear");

// Profile Images
const profileImageEn = document.querySelector(".profile-image-en");
const profileImageAr = document.querySelector(".profile-image-ar");

// Chatbot Elements
const chatToggle = document.getElementById("chatToggle");
const chatClose = document.getElementById("chatClose");
const chatWindow = document.getElementById("chatWindow");

const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

let currentChatLanguage = "en";


/* =========================
   2. Profile Image System
========================= */

function updateProfileImage(language) {

    if (profileImageEn) {
        profileImageEn.style.display =
            language === "en" ? "" : "none";
    }

    if (profileImageAr) {
        profileImageAr.style.display =
            language === "ar" ? "" : "none";
    }

}


/* =========================
   3. Language System
========================= */

function changeLanguage(language) {

    if (!translations[language]) {
        console.error("Language not found:", language);
        return;
    }

    document.documentElement.lang = language;

    document.documentElement.dir =
        language === "ar" ? "rtl" : "ltr";

    // Update all translated text
    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.getAttribute("data-i18n");

        if (translations[language][key] !== undefined) {
            element.textContent = translations[language][key];
        }

    });

    // Update placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {

        const key = element.getAttribute("data-i18n-placeholder");

        if (translations[language][key] !== undefined) {
            element.placeholder = translations[language][key];
        }

    });

    // Update language button
    if (languageIcon) {
        languageIcon.textContent =
            language === "en" ? "ع" : "EN";
    }

    // Update profile image
    updateProfileImage(language);

    // Save selected language
    localStorage.setItem("preferredLanguage", language);

    // Update chatbot language
    updateChatLanguage(language);

}


/* =========================
   4. Language Button
========================= */

if (languageBtn) {

    languageBtn.addEventListener("click", () => {

        const currentLanguage = document.documentElement.lang;

        const newLanguage =
            currentLanguage === "en" ? "ar" : "en";

        changeLanguage(newLanguage);

    });

}


/* =========================
   5. Theme System
========================= */

function changeTheme(theme) {

    const isLight = theme === "light";

    document.body.classList.toggle("light-mode", isLight);

    if (themeIcon) {
        themeIcon.textContent = isLight ? "☾" : "☀";
    }

    localStorage.setItem("preferredTheme", theme);

}


if (themeBtn) {

    themeBtn.addEventListener("click", () => {

        const isLight =
            document.body.classList.contains("light-mode");

        changeTheme(isLight ? "dark" : "light");

    });

}


/* =========================
   6. Mobile Navigation
========================= */

if (menuBtn && navbar) {

    menuBtn.addEventListener("click", () => {

        navbar.classList.toggle("active");

    });

    navbar.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {
            navbar.classList.remove("active");
        });

    });

}


/* =========================
   7. Chatbot
========================= */

if (chatToggle && chatWindow) {

    chatToggle.addEventListener("click", () => {

        chatWindow.hidden = !chatWindow.hidden;

    });

}

if (chatClose && chatWindow) {

    chatClose.addEventListener("click", () => {

        chatWindow.hidden = true;

    });

}


function updateChatLanguage(language) {

    currentChatLanguage = language;

    const welcomeMessage =
        translations[language]["chat.welcome"];

    if (!chatMessages) return;

    const firstMessage =
        chatMessages.querySelector(".bot-message");

    if (firstMessage && chatMessages.children.length === 1) {

        firstMessage.textContent = welcomeMessage;

    }

}


function addChatMessage(message, sender) {

    if (!chatMessages) return;

    const messageElement = document.createElement("div");

    messageElement.className =
        sender === "user" ? "user-message" : "bot-message";

    messageElement.textContent = message;

    chatMessages.appendChild(messageElement);

    chatMessages.scrollTop = chatMessages.scrollHeight;

}


function getBotResponse(message) {

    const normalizedMessage =
        message.toLowerCase().trim();

    const languageData =
        chatbotData[currentChatLanguage];

    for (const item of languageData) {

        const found = item.keywords.some(keyword =>
            normalizedMessage.includes(keyword.toLowerCase())
        );

        if (found) {
            return item.answer;
        }

    }

    return chatbotData.fallback[currentChatLanguage];

}


if (chatForm && chatInput) {

    chatForm.addEventListener("submit", event => {

        event.preventDefault();

        const message = chatInput.value.trim();

        if (!message) return;

        addChatMessage(message, "user");

        const response = getBotResponse(message);

        addChatMessage(response, "bot");

        chatInput.value = "";

        chatInput.focus();

    });

}


/* =========================
   8. Initialize Website
========================= */

function initializeWebsite() {

    const savedLanguage =
        localStorage.getItem("preferredLanguage") || "en";

    const savedTheme =
        localStorage.getItem("preferredTheme") || "dark";

    // Set language and profile image
    changeLanguage(savedLanguage);

    // Set theme
    changeTheme(savedTheme);

    // Update copyright year
    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    console.log("Portfolio website loaded successfully!");

}


// Start website
initializeWebsite();
