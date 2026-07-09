// --- PAGE PRELOADER ENGINE ---
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    
    // Smoothly fade out the preloader element
    preloader.style.opacity = '0';
    preloader.style.visibility = 'hidden';
    
    // Reactivate view scrolling constraints once complete
    document.body.classList.remove('loading');
});

// Smooth Dark/Light Theme Switching Engine
const toggleBtn = document.getElementById('theme-toggle');
toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
});

// Entrance Scroll Detection System (Intersection Observer)
const itemsToReveal = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.15 });

itemsToReveal.forEach(item => observer.observe(item));

// Mobile Hamburger Menu Toggle Engine
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.querySelector('.nav');
const navLinks = document.querySelectorAll('.nav ul a');

// Toggle open/close state on click
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('menu-open');
});

// Close the menu automatically when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('menu-open');
    });
});

// --- CONTACT FORM MODAL VALIDATION SYSTEM ---
const contactForm = document.getElementById('contactForm');
const popupModal = document.getElementById('popupModal');
const closeModalBtn = document.getElementById('closeModalBtn');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevents layout reloads
    
    // Triggers custom UI notification popover
    popupModal.classList.add('show');
    
    // Resets entry criteria safely
    contactForm.reset();
});

// Dismiss modal interaction handler
closeModalBtn.addEventListener('click', () => {
    popupModal.classList.remove('show');
});

// Close modal if user clicks anywhere outside of the container content
window.addEventListener('click', (e) => {
    if (e.target === popupModal) {
        popupModal.classList.remove('show');
    }
});