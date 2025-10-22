// Carousel functionality
document.addEventListener('DOMContentLoaded', function() {
    const carousels = document.querySelectorAll('.projects-carousel');

    carousels.forEach(carousel => {
        const grid = carousel.querySelector('.projects-grid');
        const prevBtn = carousel.querySelector('.carousel-btn.prev');
        const nextBtn = carousel.querySelector('.carousel-btn.next');

        if (!grid || !prevBtn || !nextBtn) return;

        let scrollAmount = 0;
        const scrollStep = 320; // Width of one card plus gap

        // Update button visibility based on scroll position
        function updateButtons() {
            const maxScroll = grid.scrollWidth - grid.clientWidth;

            if (scrollAmount <= 0) {
                prevBtn.style.opacity = '0.5';
                prevBtn.style.cursor = 'default';
            } else {
                prevBtn.style.opacity = '1';
                prevBtn.style.cursor = 'pointer';
            }

            if (scrollAmount >= maxScroll) {
                nextBtn.style.opacity = '0.5';
                nextBtn.style.cursor = 'default';
            } else {
                nextBtn.style.opacity = '1';
                nextBtn.style.cursor = 'pointer';
            }
        }

        prevBtn.addEventListener('click', () => {
            scrollAmount = Math.max(0, scrollAmount - scrollStep);
            grid.scrollTo({
                left: scrollAmount,
                behavior: 'smooth'
            });
            setTimeout(updateButtons, 300);
        });

        nextBtn.addEventListener('click', () => {
            const maxScroll = grid.scrollWidth - grid.clientWidth;
            scrollAmount = Math.min(maxScroll, scrollAmount + scrollStep);
            grid.scrollTo({
                left: scrollAmount,
                behavior: 'smooth'
            });
            setTimeout(updateButtons, 300);
        });

        // Update buttons on page load
        updateButtons();

        // Update buttons on window resize
        window.addEventListener('resize', updateButtons);
    });
});

// Search input animation
const searchInput = document.querySelector('.search-input');
if (searchInput) {
    searchInput.addEventListener('focus', function() {
        this.parentElement.classList.add('active');
    });

    searchInput.addEventListener('blur', function() {
        this.parentElement.classList.remove('active');
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Project card animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Initialize animation for project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(card);
});

// Category card hover effect enhancement
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        const icon = this.querySelector('i');
        if (icon) {
            icon.style.transform = 'scale(1.2) rotateY(360deg)';
            icon.style.transition = 'transform 0.5s ease';
        }
    });

    card.addEventListener('mouseleave', function() {
        const icon = this.querySelector('i');
        if (icon) {
            icon.style.transform = 'scale(1) rotateY(0deg)';
        }
    });
});

// Progress bar animation
const animateProgressBars = () => {
    const progressBars = document.querySelectorAll('.progress-fill');
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
            bar.style.width = width;
        }, 100);
    });
};

// Observe progress bars
const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressFill = entry.target.querySelector('.progress-fill');
            if (progressFill) {
                const width = progressFill.style.width;
                progressFill.style.width = '0%';
                setTimeout(() => {
                    progressFill.style.width = width;
                }, 200);
            }
            progressObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.progress-bar').forEach(bar => {
    progressObserver.observe(bar);
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > lastScroll && currentScroll > 100) {
        navbar.style.transform = 'translateY(-100%)';
    } else {
        navbar.style.transform = 'translateY(0)';
    }

    navbar.style.transition = 'transform 0.3s ease';
    lastScroll = currentScroll;
});

// Add loading state for project images
document.querySelectorAll('.project-image img').forEach(img => {
    img.addEventListener('load', function() {
        this.style.opacity = '0.3';
    });

    img.addEventListener('error', function() {
        this.style.display = 'none';
    });
});

// Mobile menu toggle (for future implementation)
const createMobileMenu = () => {
    const nav = document.querySelector('.navbar');
    const navLinks = document.querySelector('.nav-links');

    if (window.innerWidth <= 768) {
        // Mobile menu functionality can be added here
        console.log('Mobile view detected');
    }
};

window.addEventListener('resize', createMobileMenu);
createMobileMenu();
