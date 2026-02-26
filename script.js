// ==========================
// 1️⃣ Smooth Fade-in on Load
// ==========================
document.addEventListener("DOMContentLoaded", function() {
    document.body.style.opacity = "0";
    document.body.style.transition = "opacity 1s ease-in";
    setTimeout(() => {
        document.body.style.opacity = "1";
    }, 200);
});


// ==========================
// 2️⃣ Card Hover Sound Effect
// ==========================
let cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.boxShadow = "0 20px 40px rgba(255,215,0,0.6)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.boxShadow = "0 10px 30px rgba(0,0,0,0.4)";
    });
});


// ==========================
// 3️⃣ Dynamic Time Greeting
// ==========================
function setGreeting() {
    let hour = new Date().getHours();
    let text = "";

    if (hour < 12) text = "Good Morning ☀️";
    else if (hour < 18) text = "Good Afternoon 🌤";
    else text = "Good Evening 🌙";

    let tagline = document.querySelector("header p");
    if (tagline) {
        tagline.innerText = text + " | Luxury Dining Experience";
    }
}

setGreeting();


// ==========================
// 4️⃣ Button Click Animation
// ==========================
let buttons = document.querySelectorAll(".card a");

buttons.forEach(btn => {
    btn.addEventListener("click", function() {
        btn.innerText = "Opening...";
    });
});


// ==========================
// 5️⃣ Scroll Reveal Effect
// ==========================
window.addEventListener("scroll", function() {
    let elements = document.querySelectorAll(".card, .food");

    elements.forEach(el => {
        let position = el.getBoundingClientRect().top;
        let screenHeight = window.innerHeight;

        if (position < screenHeight - 100) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        } else {
            el.style.opacity = "0";
            el.style.transform = "translateY(50px)";
        }

        el.style.transition = "0.6s ease";
    });
});