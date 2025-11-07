// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Toast Notification System
function showToast(message, type = 'info') {
    const toastContainer = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: '✅',
        error: '❌',
        info: 'ℹ️'
    };
    
    toast.innerHTML = `
        <span class="toast-icon">${icons[type] || icons.info}</span>
        <span class="toast-message">${message}</span>
        <button class="toast-close" onclick="this.parentElement.remove()">×</button>
    `;
    
    toastContainer.appendChild(toast);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (toast.parentElement) {
            toast.style.animation = 'slideIn 0.3s ease-out reverse';
            setTimeout(() => toast.remove(), 300);
        }
    }, 5000);
}

// Form Validation
function validatePhone(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

function validateFormField(field, validator) {
    const value = field.value.trim();
    const formGroup = field.closest('.form-group');
    let errorElement = formGroup.querySelector('.form-error');
    
    if (!errorElement) {
        errorElement = document.createElement('span');
        errorElement.className = 'form-error';
        formGroup.appendChild(errorElement);
    }
    
    if (!value) {
        field.classList.add('error');
        field.classList.remove('success');
        errorElement.textContent = 'هذا الحقل مطلوب';
        errorElement.classList.add('show');
        return false;
    }
    
    if (validator && !validator(value)) {
        field.classList.add('error');
        field.classList.remove('success');
        errorElement.textContent = 'يرجى إدخال قيمة صحيحة';
        errorElement.classList.add('show');
        return false;
    }
    
    field.classList.remove('error');
    field.classList.add('success');
    errorElement.classList.remove('show');
    return true;
}

// Real-time form validation
document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    const pickupInput = document.getElementById('pickup');
    const destinationInput = document.getElementById('destination');
    
    if (nameInput) {
        nameInput.addEventListener('blur', () => {
            validateFormField(nameInput, (val) => val.length >= 2);
        });
    }
    
    if (phoneInput) {
        phoneInput.addEventListener('blur', () => {
            validateFormField(phoneInput, validatePhone);
        });
    }
    
    if (pickupInput) {
        pickupInput.addEventListener('blur', () => {
            validateFormField(pickupInput, (val) => val.length >= 3);
        });
    }
    
    if (destinationInput) {
        destinationInput.addEventListener('blur', () => {
            validateFormField(destinationInput, (val) => val.length >= 3);
        });
    }
});

// Form Submission
const bookingForm = document.getElementById('bookingForm');

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Validate all fields
    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    const pickupInput = document.getElementById('pickup');
    const destinationInput = document.getElementById('destination');
    const datetimeInput = document.getElementById('datetime');
    
    const isValidName = validateFormField(nameInput, (val) => val.length >= 2);
    const isValidPhone = validateFormField(phoneInput, validatePhone);
    const isValidPickup = validateFormField(pickupInput, (val) => val.length >= 3);
    const isValidDestination = validateFormField(destinationInput, (val) => val.length >= 3);
    
    if (!isValidName || !isValidPhone || !isValidPickup || !isValidDestination) {
        showToast('يرجى ملء جميع الحقول المطلوبة بشكل صحيح', 'error');
        return;
    }
    
    // Get form data
    const formData = {
        name: nameInput.value.trim(),
        phone: phoneInput.value.trim(),
        pickup: pickupInput.value.trim(),
        destination: destinationInput.value.trim(),
        datetime: datetimeInput.value,
        message: document.getElementById('message').value.trim()
    };
    
        // Show loading state
        const submitButton = bookingForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'جاري المعالجة...';
        submitButton.disabled = true;
    
    // Simulate form processing (in real app, this would be an API call)
    setTimeout(() => {
        // Create WhatsApp message
        const message = `Hi! I'd like to book a taxi ride:\n\n` +
                        `Name: ${formData.name}\n` +
                        `Phone: ${formData.phone}\n` +
                        `Pickup: ${formData.pickup}\n` +
                        `Destination: ${formData.destination}\n` +
                        `Date & Time: ${formData.datetime}\n` +
                        `Notes: ${formData.message || 'None'}`;
        
        // Create WhatsApp link (you can replace the number with your actual WhatsApp number)
        const whatsappNumber = '1234567890'; // Replace with your actual number
        const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
        
        // Show success message
        showToast('تم إرسال طلب الحجز! جاري فتح واتساب...', 'success');
        
        // Reset button
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        
        // Open WhatsApp after a short delay
        setTimeout(() => {
            window.open(whatsappLink, '_blank');
        }, 1000);
        
        // Reset form
        bookingForm.reset();
        
        // Clear validation styles
        document.querySelectorAll('.form-group input, .form-group textarea').forEach(field => {
            field.classList.remove('error', 'success');
        });
        document.querySelectorAll('.form-error').forEach(error => {
            error.classList.remove('show');
        });
    }, 1000);
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    }
});

// Set minimum date for datetime input to today
const datetimeInput = document.getElementById('datetime');
const today = new Date().toISOString().slice(0, 16);
datetimeInput.min = today;

// Animate stats on scroll
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const finalValue = stat.textContent;
                const isPercentage = finalValue.includes('%');
                const numericValue = parseInt(finalValue.replace(/\D/g, ''));
                
                animateValue(stat, 0, numericValue, 2000, isPercentage);
            });
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

const statsSection = document.querySelector('.about-stats');
if (statsSection) {
    observer.observe(statsSection);
}

function animateValue(element, start, end, duration, isPercentage) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const currentValue = Math.floor(progress * (end - start) + start);
        element.textContent = currentValue + (isPercentage ? '%' : '+');
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Active Navigation Link Highlighting
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
    
    // Show/hide scroll to top button
    const scrollToTopBtn = document.getElementById('scrollToTop');
    if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add('show');
    } else {
        scrollToTopBtn.classList.remove('show');
    }
});

// Scroll to Top Functionality
document.getElementById('scrollToTop').addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// FAQ Accordion Functionality
document.addEventListener('DOMContentLoaded', () => {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all FAQ items
            faqItems.forEach(faqItem => {
                faqItem.classList.remove('active');
            });
            
            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
});

// Scroll Animation for Elements
const scrollObserverOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, scrollObserverOptions);

// Apply scroll animation to cards and sections
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.service-card, .testimonial-card, .pricing-card, .gallery-item, .faq-item');
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        scrollObserver.observe(element);
    });
});

// Smooth reveal animation for trust badges
document.addEventListener('DOMContentLoaded', () => {
    const badgeItems = document.querySelectorAll('.badge-item');
    const badgeObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'scale(1)';
                }, index * 100);
            }
        });
    }, { threshold: 0.5 });
    
    badgeItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.8)';
        item.style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
        badgeObserver.observe(item);
    });
});

