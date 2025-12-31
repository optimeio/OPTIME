// Theme Toggle Logic
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const themeIcon = themeToggle.querySelector('i');

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    body.classList.add('light-theme');
    themeIcon.className = 'fas fa-sun';
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-theme');
    const isLight = body.classList.contains('light-theme');

    // Update icon
    themeIcon.className = isLight ? 'fas fa-sun' : 'fas fa-moon';

    // Save preference
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Active navigation link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });

    // Header shadow on scroll
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.07)';
    }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.offsetTop;
            const offsetPosition = elementPosition - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);

        // Show success message
        alert('Thank you for your message! We will get back to you soon.');

        // Reset form
        contactForm.reset();

        // In a real application, you would send this data to a server
        console.log('Form data:', data);
    });
}

// Newsletter Form
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;

        // Show success message
        alert('Thank you for subscribing to our newsletter!');

        // Reset form
        newsletterForm.reset();

        // In a real application, you would send this data to a server
        console.log('Newsletter subscription:', email);
    });
}

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all service cards, solution cards, and portfolio items
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.service-card, .solution-card, .portfolio-item, .stat-item');

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
});

// Counter animation for statistics
const animateCounter = (element, target, duration = 2000) => {
    let start = 0;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + '+';
        }
    }, 16);
};

// Observe stats section for counter animation
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            const numbers = entry.target.querySelectorAll('.stat-number');

            numbers.forEach(num => {
                const target = parseInt(num.textContent);
                animateCounter(num, target);
            });
        }
    });
}, { threshold: 0.5 });

const aboutStats = document.querySelector('.about-stats');
if (aboutStats) {
    statsObserver.observe(aboutStats);
}

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-content');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.4}px)`;
        hero.style.opacity = 1 - (scrolled / 700);
    }
});

// Create Animated Particles/Embers
function createParticles() {
    const container = document.getElementById('particlesContainer');
    if (!container) return;

    const particleCount = 50; // Number of particles

    for (let i = 0; i < particleCount; i++) {
        createParticle(container);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.classList.add('particle');

    // Randomly assign size classes
    const sizeRandom = Math.random();
    if (sizeRandom < 0.3) {
        particle.classList.add('small');
    } else if (sizeRandom > 0.7) {
        particle.classList.add('large');
    }

    // Random horizontal position
    const startX = Math.random() * 100;
    particle.style.left = `${startX}%`;

    // Random start position from bottom
    particle.style.bottom = `-${Math.random() * 100}px`;

    // Random animation duration (slower particles)
    const duration = 8 + Math.random() * 10; // 8-18 seconds
    particle.style.animationDuration = `${duration}s`;

    // Random delay
    const delay = Math.random() * 5;
    particle.style.animationDelay = `${delay}s`;

    // Random horizontal drift
    const drift = (Math.random() - 0.5) * 100; // -50 to 50 pixels
    particle.style.setProperty('--drift', `${drift}px`);

    container.appendChild(particle);

    // Remove and recreate particle after animation completes
    setTimeout(() => {
        particle.remove();
        createParticle(container);
    }, (duration + delay) * 1000);
}

// Initialize particles when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Create particles for hero section
    createParticles();

    // Create particles for about section
    const aboutContainer = document.getElementById('aboutParticlesContainer');
    if (aboutContainer) {
        const aboutParticleCount = 40; // Slightly fewer particles for about section
        for (let i = 0; i < aboutParticleCount; i++) {
            createParticle(aboutContainer);
        }
    }

    // Create particles for solutions section
    const solutionsContainer = document.getElementById('solutionsParticlesContainer');
    if (solutionsContainer) {
        const solutionsParticleCount = 45; // Moderate amount for solutions section
        for (let i = 0; i < solutionsParticleCount; i++) {
            createParticle(solutionsContainer);
        }
    }

    // Create particles for portfolio section
    const portfolioContainer = document.getElementById('portfolioParticlesContainer');
    if (portfolioContainer) {
        const portfolioParticleCount = 50; // Full visual impact for portfolio
        for (let i = 0; i < portfolioParticleCount; i++) {
            createParticle(portfolioContainer);
        }
    }
});

console.log('Optime IT Solutions - Website Loaded Successfully');

