// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Hero dots carousel functionality
    const dots = document.querySelectorAll('.dot');
    const heroContent = document.querySelector('.hero-content');
    let currentSlide = 0;
    
    // Sample content for different slides
    const slideContent = [
        {
            label: "Startup 3",
            title: "Forget About Code",
            description: "Startup Framework gives you complete freedom over your creative process — you don't have to think about any technical aspects. There are no limits and absolutely no coding."
        },
        {
            label: "Innovation",
            title: "Build Something Amazing",
            description: "Create stunning websites and applications without writing a single line of code. Our framework handles all the technical complexity for you."
        },
        {
            label: "Creativity",
            title: "Express Your Vision",
            description: "Focus on what matters most - your creative ideas. Let our powerful tools handle the implementation while you concentrate on design."
        },
        {
            label: "Simplicity",
            title: "Simple Yet Powerful",
            description: "Experience the perfect balance of simplicity and functionality. Create professional results with an intuitive, user-friendly interface."
        }
    ];

    // Update slide content
    function updateSlideContent(index) {
        const content = slideContent[index];
        const label = heroContent.querySelector('.hero-label');
        const title = heroContent.querySelector('h1');
        const description = heroContent.querySelector('.hero-description');

        // Add fade animation
        heroContent.style.opacity = '0.7';
        
        setTimeout(() => {
            label.textContent = content.label;
            title.textContent = content.title;
            description.textContent = content.description;
            heroContent.style.opacity = '1';
        }, 200);
    }

    // Dot click handlers
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            // Remove active class from all dots
            dots.forEach(d => d.classList.remove('active'));
            // Add active class to clicked dot
            this.classList.add('active');
            // Update content
            currentSlide = index;
            updateSlideContent(currentSlide);
        });
    });

    // Hero navigation arrows
    const prevArrow = document.querySelector('.nav-prev');
    const nextArrow = document.querySelector('.nav-next');

    prevArrow.addEventListener('click', function() {
        currentSlide = currentSlide === 0 ? dots.length - 1 : currentSlide - 1;
        dots.forEach(d => d.classList.remove('active'));
        dots[currentSlide].classList.add('active');
        updateSlideContent(currentSlide);
    });

    nextArrow.addEventListener('click', function() {
        currentSlide = currentSlide === dots.length - 1 ? 0 : currentSlide + 1;
        dots.forEach(d => d.classList.remove('active'));
        dots[currentSlide].classList.add('active');
        updateSlideContent(currentSlide);
    });

    // Auto-play carousel
    setInterval(() => {
        currentSlide = currentSlide === dots.length - 1 ? 0 : currentSlide + 1;
        dots.forEach(d => d.classList.remove('active'));
        dots[currentSlide].classList.add('active');
        updateSlideContent(currentSlide);
    }, 5000);

    // Form tab switching
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all tabs
            tabButtons.forEach(tab => tab.classList.remove('active'));
            // Add active class to clicked tab
            this.classList.add('active');
            
            // You can add different form content switching logic here
            const formType = this.textContent.toLowerCase();
            console.log(`Switched to ${formType} form`);
        });
    });

    // Form submission handlers
    const signupForm = document.querySelector('.signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            const password = this.querySelector('input[type="password"]').value;
            
            // Basic validation
            if (!email || !password) {
                alert('Please fill in all fields');
                return;
            }
            
            // Simulate form submission
            const submitBtn = this.querySelector('.form-submit-btn');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Creating Account...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                alert('Account created successfully!');
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                this.reset();
            }, 2000);
        });
    }

    // Contact form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(this);
            const submitBtn = this.querySelector('.contact-submit-btn');
            const originalText = submitBtn.textContent;
            
            // Basic validation
            const requiredFields = this.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    field.style.borderColor = '#ef4444';
                    isValid = false;
                } else {
                    field.style.borderColor = '#e5e7eb';
                }
            });
            
            if (!isValid) {
                alert('Please fill in all required fields');
                return;
            }
            
            // Simulate form submission
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                alert('Message sent successfully!');
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                this.reset();
            }, 2000);
        });
    }

    // Pricing card hover effects
    const pricingCards = document.querySelectorAll('.pricing-card');
    pricingCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (!this.classList.contains('featured')) {
                this.style.transform = 'translateY(-10px) scale(1.02)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (!this.classList.contains('featured')) {
                this.style.transform = 'translateY(0) scale(1)';
            }
        });
    });

    // Testimonial cards animation
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const testimonialObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    testimonialCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        testimonialObserver.observe(card);
    });

    // Showcase items hover effects
    const showcaseItems = document.querySelectorAll('.showcase-item');
    showcaseItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });

    // Team member hover effects
    const teamMembers = document.querySelectorAll('.team-member');
    teamMembers.forEach(member => {
        member.addEventListener('mouseenter', function() {
            const avatar = this.querySelector('.member-avatar');
            avatar.style.transform = 'scale(1.1)';
            avatar.style.transition = 'transform 0.3s ease';
        });
        
        member.addEventListener('mouseleave', function() {
            const avatar = this.querySelector('.member-avatar');
            avatar.style.transform = 'scale(1)';
        });
    });

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            navbar.style.background = 'rgba(118, 75, 162, 0.5)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(118, 75, 162, 0.4)';
            navbar.style.boxShadow = 'none';
        }

        // Hide/show navbar on scroll
        if (currentScrollY > lastScrollY && currentScrollY > 200) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollY = currentScrollY;
    });

    // Button click effects
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255, 255, 255, 0.3)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.pointerEvents = 'none';
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Add CSS for ripple animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .fade-in {
            animation: fadeIn 0.6s ease-in;
        }
        
        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);

    // Section animations on scroll
    const sections = document.querySelectorAll('section');
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // Play button functionality
    const playButton = document.querySelector('.play-btn');
    if (playButton) {
        playButton.addEventListener('click', function() {
            // Simulate video play
            alert('Video player would open here!');
        });
    }

    // Social media links
    const socialLinks = document.querySelectorAll('.social-links a, .footer-social a');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.textContent.trim();
            console.log(`Opening ${platform} profile`);
            // In a real application, you would open the actual social media links
        });
    });

    // Custom checkbox functionality
    const customCheckboxes = document.querySelectorAll('.checkbox input[type="checkbox"]');
    customCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const checkmark = this.parentNode.querySelector('.checkmark');
            if (this.checked) {
                checkmark.innerHTML = '✓';
                checkmark.style.background = '#10d9c4';
                checkmark.style.color = 'white';
            } else {
                checkmark.innerHTML = '';
                checkmark.style.background = 'transparent';
            }
        });
    });

    // Parallax scrolling effect for hero section
    // window.addEventListener('scroll', () => {
    //     const scrolled = window.pageYOffset;
    //     const hero = document.querySelector('.hero');
    //     if (hero) {
    //         const rate = scrolled * -0.5;
    //         hero.style.transform = `translateY(${rate}px)`;
    //     }
    // });

    // Form field focus effects
    const formInputs = document.querySelectorAll('input, textarea, select');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentNode.style.transform = 'scale(1.02)';
            this.parentNode.style.transition = 'transform 0.2s ease';
        });
        
        input.addEventListener('blur', function() {
            this.parentNode.style.transform = 'scale(1)';
        });
    });

    // Loading animation for buttons
    function addLoadingState(button, duration = 2000) {
        const originalText = button.textContent;
        const loadingTexts = ['●', '●●', '●●●'];
        let currentIndex = 0;
        
        button.disabled = true;
        
        const loadingInterval = setInterval(() => {
            button.textContent = loadingTexts[currentIndex];
            currentIndex = (currentIndex + 1) % loadingTexts.length;
        }, 200);
        
        setTimeout(() => {
            clearInterval(loadingInterval);
            button.textContent = originalText;
            button.disabled = false;
        }, duration);
    }

    // Initialize any additional interactive elements
    console.log('Startup website loaded successfully!');
});