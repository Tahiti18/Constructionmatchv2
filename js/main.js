// ===== CONSTRUCTION MATCH - COMPREHENSIVE JAVASCRIPT FUNCTIONALITY =====

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeLanguageToggle();
    initializeNavigation();
    initializeFAQ();
    initializeTestimonialCarousel();
    initializeLegalToggles();
    initializeNewsletterForm();
    initializeSmoothScrolling();
    initializeAnimations();
    initializeVideoPlaceholder();
});

// ===== LANGUAGE TOGGLE FUNCTIONALITY =====
function initializeLanguageToggle() {
    const langButtons = document.querySelectorAll('.lang-btn');
    const englishElements = document.querySelectorAll('.en');
    const spanishElements = document.querySelectorAll('.es');
    
    // Set default language to English
    let currentLanguage = 'en';
    
    langButtons.forEach(button => {
        button.addEventListener('click', function() {
            const selectedLang = this.getAttribute('data-lang');
            
            if (selectedLang !== currentLanguage) {
                currentLanguage = selectedLang;
                
                // Update button states
                langButtons.forEach(btn => btn.classList.remove('active'));
                document.querySelectorAll(`[data-lang="${selectedLang}"]`).forEach(btn => {
                    btn.classList.add('active');
                });
                
                // Toggle language content
                if (selectedLang === 'en') {
                    englishElements.forEach(el => el.classList.remove('hidden'));
                    spanishElements.forEach(el => el.classList.add('hidden'));
                } else {
                    englishElements.forEach(el => el.classList.add('hidden'));
                    spanishElements.forEach(el => el.classList.remove('hidden'));
                }
                
                // Store language preference
                localStorage.setItem('constructionMatchLanguage', selectedLang);
            }
        });
    });
    
    // Load saved language preference
    const savedLanguage = localStorage.getItem('constructionMatchLanguage');
    if (savedLanguage && savedLanguage !== 'en') {
        document.querySelector(`[data-lang="${savedLanguage}"]`).click();
    }
}

// ===== NAVIGATION FUNCTIONALITY =====
function initializeNavigation() {
    const header = document.querySelector('.header');
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    // Sticky navigation on scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Mobile navigation toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }
    
    // Dropdown functionality
    const dropdowns = document.querySelectorAll('.nav-dropdown');
    dropdowns.forEach(dropdown => {
        const btn = dropdown.querySelector('.nav-dropdown-btn');
        const content = dropdown.querySelector('.nav-dropdown-content');
        
        if (btn && content) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                content.classList.toggle('show');
            });
            
            // Close dropdown when clicking outside
            document.addEventListener('click', function(e) {
                if (!dropdown.contains(e.target)) {
                    content.classList.remove('show');
                }
            });
        }
    });
}

// ===== FAQ FUNCTIONALITY =====
function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        if (question && answer) {
            question.addEventListener('click', function() {
                const isActive = item.classList.contains('active');
                
                // Close all other FAQ items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });
                
                // Toggle current item
                if (isActive) {
                    item.classList.remove('active');
                } else {
                    item.classList.add('active');
                }
            });
        }
    });
}

// ===== TESTIMONIAL CAROUSEL FUNCTIONALITY =====
function initializeTestimonialCarousel() {
    const testimonialItems = document.querySelectorAll('.testimonial-item');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    
    if (testimonialItems.length === 0 || dots.length === 0) return;
    
    // Function to show specific slide
    function showSlide(index) {
        // Hide all testimonials
        testimonialItems.forEach(item => item.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        // Show current testimonial
        if (testimonialItems[index]) {
            testimonialItems[index].classList.add('active');
        }
        if (dots[index]) {
            dots[index].classList.add('active');
        }
        
        currentSlide = index;
    }
    
    // Add click events to dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            showSlide(index);
        });
    });
    
    // Auto-advance carousel every 8 seconds
    setInterval(function() {
        const nextSlide = (currentSlide + 1) % testimonialItems.length;
        showSlide(nextSlide);
    }, 8000);
    
    // Initialize first slide
    showSlide(0);
}

// ===== LEGAL TOGGLES FUNCTIONALITY =====
function initializeLegalToggles() {
    const legalItems = document.querySelectorAll('.legal-item');
    
    legalItems.forEach(item => {
        const toggle = item.querySelector('.legal-toggle');
        const content = item.querySelector('.legal-content');
        
        if (toggle && content) {
            toggle.addEventListener('click', function() {
                const isActive = item.classList.contains('active');
                
                // Close all other legal items
                legalItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });
                
                // Toggle current item
                if (isActive) {
                    item.classList.remove('active');
                } else {
                    item.classList.add('active');
                }
            });
        }
    });
}

// ===== NEWSLETTER FORM FUNCTIONALITY =====
function initializeNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const submitBtn = this.querySelector('button[type="submit"]');
            
            if (emailInput && submitBtn) {
                const email = emailInput.value.trim();
                
                if (email && isValidEmail(email)) {
                    // Simulate form submission
                    submitBtn.textContent = 'Subscribing...';
                    submitBtn.disabled = true;
                    
                    setTimeout(function() {
                        submitBtn.textContent = 'Subscribed!';
                        submitBtn.style.background = '#10b981';
                        emailInput.value = '';
                        
                        setTimeout(function() {
                            submitBtn.textContent = 'Subscribe';
                            submitBtn.disabled = false;
                            submitBtn.style.background = '';
                        }, 3000);
                    }, 1500);
                } else {
                    showFormError(emailInput, 'Please enter a valid email address');
                }
            }
        });
    }
}

// ===== EMAIL VALIDATION =====
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ===== FORM ERROR DISPLAY =====
function showFormError(input, message) {
    input.style.borderColor = '#ef4444';
    input.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.1)';
    
    // Remove existing error message
    const existingError = input.parentNode.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Add error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.color = '#ef4444';
    errorDiv.style.fontSize = '0.9rem';
    errorDiv.style.marginTop = '0.5rem';
    errorDiv.textContent = message;
    input.parentNode.appendChild(errorDiv);
    
    // Clear error after 5 seconds
    setTimeout(function() {
        input.style.borderColor = '';
        input.style.boxShadow = '';
        if (errorDiv.parentNode) {
            errorDiv.remove();
        }
    }, 5000);
}

// ===== SMOOTH SCROLLING =====
function initializeSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#' || href === '#top') {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                return;
            }
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== SCROLL ANIMATIONS =====
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll(`
        .step-item,
        .benefit-item,
        .resource-item,
        .feature-item,
        .grant-item,
        .community-stat,
        .initiative-item,
        .partner-item,
        .timeline-item
    `);
    
    animateElements.forEach(el => {
        el.classList.add('animate-element');
        observer.observe(el);
    });
}

// ===== VIDEO PLACEHOLDER FUNCTIONALITY =====
function initializeVideoPlaceholder() {
    const playButton = document.querySelector('.play-button');
    const videoContainer = document.querySelector('.video-container');
    
    if (playButton && videoContainer) {
        playButton.addEventListener('click', function() {
            // Create a placeholder message for video
            const message = document.createElement('div');
            message.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: rgba(0, 0, 0, 0.8);
                color: white;
                padding: 2rem;
                border-radius: 12px;
                text-align: center;
                font-family: 'Playfair Display', serif;
                font-size: 1.2rem;
                z-index: 1000;
            `;
            message.innerHTML = `
                <p>Video placeholder ready!</p>
                <p style="font-size: 1rem; opacity: 0.8; margin-top: 1rem;">
                    Your 30-second Veo3/Sora video will play here
                </p>
                <button onclick="this.parentElement.remove()" style="
                    background: #ff6b35;
                    color: white;
                    border: none;
                    padding: 0.5rem 1rem;
                    border-radius: 6px;
                    margin-top: 1rem;
                    cursor: pointer;
                    font-family: 'Playfair Display', serif;
                ">Close</button>
            `;
            
            videoContainer.style.position = 'relative';
            videoContainer.appendChild(message);
        });
    }
}

// ===== UTILITY FUNCTIONS =====

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ===== PERFORMANCE OPTIMIZATIONS =====

// Optimize scroll events
const optimizedScrollHandler = throttle(function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}, 16);

window.addEventListener('scroll', optimizedScrollHandler);

// ===== CSS ANIMATIONS =====

// Add CSS for animations
const animationStyles = document.createElement('style');
animationStyles.textContent = `
    .animate-element {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }
    
    .animate-element.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .header.scrolled {
        background: rgba(44, 90, 160, 0.98);
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    }
    
    .nav-menu.active {
        display: flex !important;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: rgba(44, 90, 160, 0.98);
        backdrop-filter: blur(10px);
        padding: 2rem;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    }
    
    .nav-toggle.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }
    
    .nav-toggle.active span:nth-child(2) {
        opacity: 0;
    }
    
    .nav-toggle.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
    }
    
    .nav-dropdown-content.show {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
    }
    
    @media (max-width: 768px) {
        .nav-menu {
            display: none;
        }
        
        .nav-toggle {
            display: flex !important;
        }
    }
`;

document.head.appendChild(animationStyles);

// ===== ACCESSIBILITY ENHANCEMENTS =====

// Keyboard navigation for interactive elements
document.addEventListener('keydown', function(e) {
    // FAQ keyboard navigation
    if (e.target.classList.contains('faq-question') && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        e.target.click();
    }
    
    // Legal toggles keyboard navigation
    if (e.target.classList.contains('legal-toggle') && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        e.target.click();
    }
    
    // Language toggle keyboard navigation
    if (e.target.classList.contains('lang-btn') && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        e.target.click();
    }
});

// Focus management for better accessibility
const focusableElements = document.querySelectorAll(`
    button,
    [href],
    input,
    select,
    textarea,
    [tabindex]:not([tabindex="-1"])
`);

focusableElements.forEach(element => {
    element.addEventListener('focus', function() {
        this.style.outline = '2px solid #ff6b35';
        this.style.outlineOffset = '2px';
    });
    
    element.addEventListener('blur', function() {
        this.style.outline = '';
        this.style.outlineOffset = '';
    });
});

// ===== CONSOLE WELCOME MESSAGE =====
console.log(`
🚀 Construction Match - Enhanced Website Loaded Successfully!

Features Active:
✅ Bilingual Support (EN/ES)
✅ Smooth Scrolling Navigation
✅ Interactive FAQ & Legal Sections
✅ Testimonial Carousel
✅ Newsletter Form Validation
✅ Mobile-Responsive Navigation
✅ Scroll Animations
✅ Accessibility Enhancements
✅ Performance Optimizations

Built with Playfair Display typography and California construction focus.
`);

// ===== ERROR HANDLING =====
window.addEventListener('error', function(e) {
    console.error('Construction Match Error:', e.error);
});

// ===== SERVICE WORKER REGISTRATION =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed');
            });
    });
}

