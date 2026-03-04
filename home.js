// --- 1. HERO SLIDER LOGIC ---
let slideIndex = 0;
const slides = document.getElementsByClassName("slide");

function showSlide(index) {
    // Handle wrap-around
    if (index >= slides.length) slideIndex = 0;
    else if (index < 0) slideIndex = slides.length - 1;
    else slideIndex = index;
    
    // Hide all
    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove("active");
    }
    // Show current
    slides[slideIndex].classList.add("active");
}

function moveSlide(n) {
    showSlide(slideIndex + n);
}

// Auto slide every 5 seconds
setInterval(() => {
    moveSlide(1);
}, 5000);

// --- 2. VALENTINE'S COUNTDOWN TIMER (FEB 20, 2026) ---
function startTimer() {
    const endDate = new Date("Feb 20, 2026 23:59:59").getTime();
    const timerElement = document.getElementById("timer");

    // Run immediately to avoid 1s delay
    updateTimer(endDate, timerElement);

    const interval = setInterval(function() {
        if (!updateTimer(endDate, timerElement)) {
            clearInterval(interval);
        }
    }, 1000);
}

function updateTimer(endDate, element) {
    const now = new Date().getTime();
    const distance = endDate - now;

    if (distance < 0) {
        if(element) element.innerHTML = "EXPIRED";
        return false;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    if(element) {
        element.innerHTML = `${days}d : ${hours}h : ${minutes}m : ${seconds}s`;
    }
    return true;
}

// --- 3. REDIRECT SIMULATION & CART LOGIC ---
document.addEventListener("DOMContentLoaded", () => {
    startTimer();
    
    // Select all product cards
    const cards = document.querySelectorAll('.card');
    cards.forEach((card) => {
        card.style.cursor = "pointer";
        card.addEventListener('click', (e) => {
            // Prevent triggering if clicked on a button specifically (like "Add Bundle")
            if (e.target.tagName === 'BUTTON') return;

            const productName = card.querySelector('h3') ? card.querySelector('h3').innerText : "Item";
            console.log(`Navigating to: ${productName}`);
            // alert(`Redirecting to product page for: ${productName}`);
        });
    });

    // Add to Cart Buttons
    const buttons = document.querySelectorAll('button');
    buttons.forEach(btn => {
        btn.addEventListener('click', function() {
            if(this.innerText.includes("Add")) {
                alert("Added to Valentine's Cart! 💝");
            }
        });
    });
});

/////////////////////////////////////////////////////////////////////////////////////////////////

