// Booking System with Modern UI
class LittleLemonBooking {
    constructor() {
        this.form = document.getElementById('bookingForm');
        this.modal = document.getElementById('confirmationModal');
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupDateRestrictions();
        this.setupNavigation();
        this.setupCursor();
        this.setupPreloader();
        this.setupScrollEffects();
        this.setupNewsletter();
    }

    setupEventListeners() {
        if (this.form) {
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));
            
            // Real-time validation
            document.getElementById('fullName')?.addEventListener('input', () => this.validateName());
            document.getElementById('email')?.addEventListener('input', () => this.validateEmail());
            document.getElementById('phone')?.addEventListener('input', () => this.validatePhone());
            document.getElementById('date')?.addEventListener('change', () => this.validateDate());
            document.getElementById('time')?.addEventListener('change', () => this.validateTime());
            document.getElementById('guests')?.addEventListener('input', () => this.validateGuests());
        }
    }

    setupDateRestrictions() {
        const dateInput = document.getElementById('date');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.min = today;
            
            const maxDate = new Date();
            maxDate.setDate(maxDate.getDate() + 60);
            dateInput.max = maxDate.toISOString().split('T')[0];
        }
    }

    setupNavigation() {
        const menuToggle = document.querySelector('.menu-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        if (menuToggle && navMenu) {
            menuToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
            });
        }
        
        // Close menu when clicking on link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu?.classList.remove('active');
            });
        });
        
        // Active link on scroll
        window.addEventListener('scroll', () => {
            const sections = document.querySelectorAll('section');
            const navLinks = document.querySelectorAll('.nav-link');
            
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (pageYOffset >= sectionTop - 200) {
                    current = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });
    }

    setupCursor() {
        const cursor = document.querySelector('.custom-cursor');
        if (cursor) {
            document.addEventListener('mousemove', (e) => {
                cursor.style.left = e.clientX + 'px';
                cursor.style.top = e.clientY + 'px';
            });
            
            document.addEventListener('mouseenter', () => {
                cursor.style.opacity = '1';
            });
            
            document.addEventListener('mouseleave', () => {
                cursor.style.opacity = '0';
            });
            
            // Add hover effect on interactive elements
            const interactiveElements = document.querySelectorAll('a, button, input, select, textarea');
            interactiveElements.forEach(el => {
                el.addEventListener('mouseenter', () => {
                    cursor.classList.add('active');
                });
                el.addEventListener('mouseleave', () => {
                    cursor.classList.remove('active');
                });
            });
        }
    }

    setupPreloader() {
        const preloader = document.querySelector('.preloader');
        if (preloader) {
            window.addEventListener('load', () => {
                setTimeout(() => {
                    preloader.style.opacity = '0';
                    setTimeout(() => {
                        preloader.style.display = 'none';
                    }, 500);
                }, 1000);
            });
        }
    }

    setupScrollEffects() {
        const nav = document.querySelector('.nav');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                nav?.classList.add('scrolled');
            } else {
                nav?.classList.remove('scrolled');
            }
        });
        
        // Animate elements on scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);
        
        document.querySelectorAll('.menu-card, .testimonial-card, .feature').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'all 0.6s ease';
            observer.observe(el);
        });
    }

    setupNewsletter() {
        const newsletterForm = document.getElementById('newsletterForm');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = newsletterForm.querySelector('input').value;
                if (email && this.validateEmailFormat(email)) {
                    alert('Thank you for subscribing to our newsletter!');
                    newsletterForm.reset();
                } else {
                    alert('Please enter a valid email address.');
                }
            });
        }
    }

    validateName() {
        const name = document.getElementById('fullName');
        const error = document.getElementById('nameError');
        const value = name.value.trim();
        
        if (value.length < 2) {
            this.showError(error, 'Name must be at least 2 characters');
            return false;
        }
        if (!/^[a-zA-Z\s]+$/.test(value)) {
            this.showError(error, 'Name can only contain letters');
            return false;
        }
        this.hideError(error);
        return true;
    }

    validateEmailFormat(email = null) {
        const emailInput = email ? { value: email } : document.getElementById('email');
        const error = document.getElementById('emailError');
        const value = email ? email : emailInput.value.trim();
        const emailPattern = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
        
        if (!emailPattern.test(value)) {
            if (error) this.showError(error, 'Please enter a valid email address');
            return false;
        }
        if (error) this.hideError(error);
        return true;
    }

    validateEmail() {
        return this.validateEmailFormat();
    }

    validatePhone() {
        const phone = document.getElementById('phone');
        const error = document.getElementById('phoneError');
        const value = phone.value.trim();
        const phonePattern = /^[\+]?[(]?[0-9]{1,3}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{3,4}[-\s\.]?[0-9]{4}$/;
        
        if (!phonePattern.test(value) || value.replace(/\D/g, '').length < 10) {
            this.showError(error, 'Please enter a valid phone number');
            return false;
        }
        this.hideError(error);
        return true;
    }

    validateDate() {
        const date = document.getElementById('date');
        const error = document.getElementById('dateError');
        const value = date.value;
        
        if (!value) {
            this.showError(error, 'Please select a date');
            return false;
        }
        
        const selectedDate = new Date(value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            this.showError(error, 'Cannot select past dates');
            return false;
        }
        
        this.hideError(error);
        return true;
    }

    validateTime() {
        const time = document.getElementById('time');
        const error = document.getElementById('timeError');
        const value = time.value;
        
        if (!value) {
            this.showError(error, 'Please select a time');
            return false;
        }
        
        this.hideError(error);
        return true;
    }

    validateGuests() {
        const guests = document.getElementById('guests');
        const error = document.getElementById('guestsError');
        const value = parseInt(guests.value);
        
        if (isNaN(value) || value < 1) {
            this.showError(error, 'Minimum 1 guest');
            return false;
        }
        if (value > 20) {
            this.showError(error, 'Maximum 20 guests');
            return false;
        }
        
        this.hideError(error);
        return true;
    }

    showError(element, message) {
        if (element) {
            element.textContent = message;
            element.classList.add('show');
            const input = element.previousElementSibling;
            if (input && input.tagName === 'INPUT') {
                input.style.borderColor = '#EF4444';
            }
        }
    }

    hideError(element) {
        if (element) {
            element.classList.remove('show');
            const input = element.previousElementSibling;
            if (input && input.tagName === 'INPUT') {
                input.style.borderColor = '#E5E7EB';
            }
        }
    }

    validateForm() {
        return this.validateName() && 
               this.validateEmail() && 
               this.validatePhone() && 
               this.validateDate() && 
               this.validateTime() && 
               this.validateGuests();
    }

    handleSubmit(e) {
        e.preventDefault();
        
        if (this.validateForm()) {
            this.saveBooking();
            this.showConfirmation();
            this.resetForm();
        } else {
            this.showFormErrors();
        }
    }

    saveBooking() {
        const booking = {
            id: Date.now(),
            fullName: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            date: document.getElementById('date').value,
            time: document.getElementById('time').value,
            guests: document.getElementById('guests').value,
            occasion: document.getElementById('occasion').value,
            specialRequests: document.getElementById('specialRequests').value,
            createdAt: new Date().toISOString()
        };
        
        let bookings = JSON.parse(localStorage.getItem('littleLemonBookings') || '[]');
        bookings.push(booking);
        localStorage.setItem('littleLemonBookings', JSON.stringify(bookings));
        
        // Animate save
        this.animateSave();
    }

    animateSave() {
        const submitBtn = document.querySelector('.submit-btn');
        if (submitBtn) {
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Saved!';
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
            }, 2000);
        }
    }

    showConfirmation() {
        document.getElementById('confirmName').textContent = document.getElementById('fullName').value;
        document.getElementById('confirmDate').textContent = this.formatDate(document.getElementById('date').value);
        document.getElementById('confirmTime').textContent = this.formatTime(document.getElementById('time').value);
        document.getElementById('confirmGuests').textContent = document.getElementById('guests').value;
        
        this.modal.style.display = 'block';
        
        const closeBtn = document.querySelector('.close');
        if (closeBtn) closeBtn.onclick = () => this.closeModal();
        
        window.onclick = (event) => {
            if (event.target === this.modal) this.closeModal();
        };
        
        setTimeout(() => this.closeModal(), 5000);
    }

    formatDate(dateString) {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    }

    formatTime(timeString) {
        const [hours, minutes] = timeString.split(':');
        const hour = parseInt(hours);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const hour12 = hour % 12 || 12;
        return `${hour12}:${minutes} ${ampm}`;
    }

    closeModal() {
        this.modal.style.display = 'none';
    }

    resetForm() {
        this.form.reset();
        document.querySelectorAll('.error-message').forEach(error => {
            error.classList.remove('show');
        });
        document.querySelectorAll('input, select, textarea').forEach(input => {
            input.style.borderColor = '#E5E7EB';
        });
    }

    showFormErrors() {
        const firstError = document.querySelector('.error-message.show');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
}

// Helper functions for global access
function scrollToBooking() {
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function scrollToMenu() {
    const menuSection = document.getElementById('menu');
    if (menuSection) {
        menuSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function closeModal() {
    const modal = document.getElementById('confirmationModal');
    if (modal) modal.style.display = 'none';
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new LittleLemonBooking();
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Parallax effect for hero image
    window.addEventListener('scroll', () => {
        const heroImage = document.querySelector('.hero-image-wrapper img');
        if (heroImage) {
            const scrolled = window.pageYOffset;
            heroImage.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
});

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { LittleLemonBooking };
}