// ===== DOM Elements =====
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const floatingBtn = document.getElementById('floatingBtn');

// ===== Set Current Year =====
document.getElementById('currentYear').textContent = new Date().getFullYear();

// ===== Navbar Scroll Effect =====
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
});

// ===== Mobile Menu Toggle =====
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ===== Smooth Scroll Function =====
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
}

// ===== Active Nav Link on Scroll =====
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) link.classList.add('active');
            });
        }
    });
}
window.addEventListener('scroll', updateActiveNavLink);

// ===== Intersection Observer for Scroll Animations =====
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('revealed');
    });
}, observerOptions);

function initScrollAnimations() {
    const scrollElements = document.querySelectorAll(
        '.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .specialty-card, .menu-item, .contact-card'
    );
    scrollElements.forEach(el => observer.observe(el));
}

// ===== Floating Button Animation =====
function animateFloatingButton() {
    floatingBtn.classList.add('pulse');
    setTimeout(() => floatingBtn.classList.remove('pulse'), 2000);
}
setInterval(animateFloatingButton, 5000);

// ===== Parallax Effect =====
function addParallaxEffect() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.spice-circle');
        parallaxElements.forEach((el, i) => {
            const speed = 0.5 + i * 0.2;
            el.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
        });
    });
}

// ===== Ripple Button Effect =====
function addButtonEffects() {
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            const ripple = document.createElement('span');
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255,255,255,0.5);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;

            button.style.position = 'relative';
            button.style.overflow = 'hidden';
            button.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Add ripple CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple { to { transform: scale(4); opacity: 0; } }
    `;
    document.head.appendChild(style);
}

// ===== Menu Item Hover Effects =====
function addMenuItemEffects() {
    document.querySelectorAll('.menu-item').forEach(item => {
        item.addEventListener('mouseenter', () => item.style.transform = 'translateY(-5px) scale(1.02)');
        item.addEventListener('mouseleave', () => item.style.transform = 'translateY(0) scale(1)');
    });
}

// ===== Animate Counters =====
function animateCounters() {
    document.querySelectorAll('.number').forEach(counter => {
        const target = parseInt(counter.textContent.replace(/\D/g, ''), 10);
        if (isNaN(target)) return;
        let current = 0;
        const increment = target / 50;

        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.floor(current) + counter.textContent.replace(/\d/g, '');
                requestAnimationFrame(updateCounter);
            } else counter.textContent = target + counter.textContent.replace(/\d/g, '');
        };

        const statsCard = counter.closest('.stats-card');
        if (statsCard) {
            new IntersectionObserver(entries => {
                if (entries[0].isIntersecting) updateCounter();
            }, { threshold: 0.5 }).observe(statsCard);
        }
    });
}

// ===== Initialize Everything =====
function init() {
    initScrollAnimations();
    addParallaxEffect();
    addButtonEffects();
    addMenuItemEffects();
    animateCounters();
}

// ===== Start on DOM Loaded =====
document.addEventListener('DOMContentLoaded', init);

// ===== Responsive & Accessibility =====
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});
