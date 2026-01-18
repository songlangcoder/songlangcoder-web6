// ============================================
// NAVIGATION
// ============================================
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
if (navLinks.length > 0) {
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu) navMenu.classList.remove('active');
            if (navToggle) navToggle.classList.remove('active');
        });
    });
}

// Set active nav link based on current page
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(link => {
        link.classList.remove('active');
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// Call on page load
setActiveNavLink();

// ============================================
// SCROLL ANIMATIONS
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
            scrollObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Initialize scroll animations
document.addEventListener('DOMContentLoaded', () => {
    // Add fade-in-up to sections
    const sections = document.querySelectorAll('.services-intro, .about, .testimonials, .contact-map-section');
    sections.forEach((section, index) => {
        section.classList.add('fade-in-up');
        scrollObserver.observe(section);
    });
    
    // Add scale-in to service cards
    const serviceCards = document.querySelectorAll('.service-intro-card');
    serviceCards.forEach(card => {
        card.classList.add('scale-in');
        scrollObserver.observe(card);
    });
    
    // Add fade-in to contact items
    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
        item.classList.add('fade-in-left');
        scrollObserver.observe(item);
    });
});

// ============================================
// PARTICLES ANIMATION
// ============================================
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

createParticles();

// ============================================
// ANIMATE ON SCROLL (AOS)
// ============================================
const aosObserverOptions = {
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

// Observe all elements with data-aos attribute
document.querySelectorAll('[data-aos]').forEach(el => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    
    if (el.dataset.aos === 'fade-up') {
        el.style.transform = 'translateY(30px)';
    } else if (el.dataset.aos === 'fade-right') {
        el.style.transform = 'translateX(-30px)';
    } else if (el.dataset.aos === 'fade-left') {
        el.style.transform = 'translateX(30px)';
    }
    
    observer.observe(el);
}, aosObserverOptions);

// ============================================
// GALLERY FILTER & IMAGES INITIALIZATION
// ============================================
let galleryItems = [];
let allGalleryImages = [];
let currentImageIndex = 0;

// Gallery images array - all available images
const galleryImages = [
    'w1.png', 'w2.png', 'w3.png', 'w4.png', 'w5.png', 'w6.png', 'w7.png', 'w8.png', 'w9.png', 'w10.png',
    'w11.png', 'w12.jpg', 'w13.png', 'w14.png', 'w15.png', 'w16.png', 'w17.png', 'w18.png', 'w19.jpg', 'w20.png',
    'w21.jpg', 'w22.png', 'w23.png', 'w24.png', 'w25.png', 'w26.jpg', 'w27.png'
];

function initializeGallery() {
    galleryItems = document.querySelectorAll('.gallery-item');
    allGalleryImages = [];
    let imageIndexCounter = 0;

    if (galleryItems.length === 0) {
        console.log('No gallery items found');
        return;
    }

    // Initialize gallery images
    galleryItems.forEach((item, index) => {
        const category = item.getAttribute('data-category');
        const imageDiv = item.querySelector('.gallery-image');
        
        if (!imageDiv) {
            console.log('No gallery-image div found for item', index);
            return;
        }
        
        // Check if image already exists
        let img = imageDiv.querySelector('img');
        let imageSrc = '';
        
        if (!img) {
            // Create new img element
            img = document.createElement('img');
            
            // Get next available image (cycle through all images)
            imageSrc = galleryImages[imageIndexCounter % galleryImages.length];
            imageIndexCounter++;
            
            img.src = imageSrc;
            img.alt = `Glossy Nails - ${category} ${index + 1}`;
            img.style.width = '100%';
            img.style.height = '100%';
            img.style.objectFit = 'cover';
            img.style.display = 'block';
            img.loading = 'lazy';
            
            // Get overlay element
            const overlay = imageDiv.querySelector('.gallery-overlay');
            
            // Insert image before overlay if overlay exists
            if (overlay && imageDiv.contains(overlay)) {
                imageDiv.insertBefore(img, overlay);
            } else {
                // If no overlay or overlay not found, prepend to imageDiv
                imageDiv.insertBefore(img, imageDiv.firstChild);
            }
            
            console.log(`Added image ${imageSrc} to gallery item ${index}`);
        } else {
            // Image already exists, get the full src
            imageSrc = img.src;
        }
        
        // Store image source for lightbox (use full URL)
        allGalleryImages.push(imageSrc);
        
        // Add click event listener if not already added
        if (!item.hasAttribute('data-gallery-initialized')) {
            item.setAttribute('data-gallery-initialized', 'true');
            
            // Store index in data attribute for easy access
            item.setAttribute('data-gallery-index', index);
            
            // Function to open lightbox
            const openLightboxHandler = function(e) {
                e.preventDefault();
                e.stopPropagation();
                const itemIndex = parseInt(item.getAttribute('data-gallery-index') || index);
                console.log('Gallery item clicked:', itemIndex);
                openLightbox(itemIndex);
                return false;
            };
            
            // Add click event to the item (use capture phase to ensure it fires)
            item.addEventListener('click', openLightboxHandler, { capture: true, passive: false });
            
            // Also add to image for better click area
            if (img) {
                img.style.pointerEvents = 'auto';
                img.style.cursor = 'pointer';
                img.addEventListener('click', openLightboxHandler, { capture: true, passive: false });
            }
            
            // Also add to overlay
            const overlay = item.querySelector('.gallery-overlay');
            if (overlay) {
                overlay.addEventListener('click', openLightboxHandler, { capture: true, passive: false });
            }
        }
    });

    // Filter buttons removed - no longer needed
}

// ============================================
// GALLERY LIGHTBOX
// ============================================
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

function openLightbox(index) {
    console.log('openLightbox called with index:', index);
    if (!lightbox || !lightboxImage) {
        console.error('Lightbox elements not found!');
        return;
    }
    
    // Ensure index is valid
    if (index < 0 || (allGalleryImages.length > 0 && index >= allGalleryImages.length)) {
        console.error('Invalid index:', index, 'Total images:', allGalleryImages.length);
        return;
    }
    
    currentImageIndex = index;
    const item = galleryItems[index];
    
    if (item) {
        const img = item.querySelector('img');
        if (img && img.src) {
            lightboxImage.src = img.src;
            lightboxImage.alt = img.alt || `Gallery image ${index + 1}`;
            console.log('Using image from item:', img.src);
        } else if (allGalleryImages[index]) {
            lightboxImage.src = allGalleryImages[index];
            console.log('Using image from array:', allGalleryImages[index]);
        }
    } else if (allGalleryImages[index]) {
        lightboxImage.src = allGalleryImages[index];
        console.log('Using image from array (no item):', allGalleryImages[index]);
    } else {
        console.error('No image found for index:', index);
        return;
    }
    
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
    console.log('Lightbox opened successfully');
}

function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function showNextImage() {
    if (allGalleryImages.length === 0) {
        console.error('No gallery images available');
        return;
    }
    currentImageIndex = (currentImageIndex + 1) % allGalleryImages.length;
    console.log('Next image - index:', currentImageIndex, 'src:', allGalleryImages[currentImageIndex]);
    
    if (allGalleryImages[currentImageIndex]) {
        lightboxImage.src = allGalleryImages[currentImageIndex];
        lightboxImage.alt = `Gallery image ${currentImageIndex + 1}`;
    } else {
        // Fallback: try to get from gallery item
        const item = galleryItems[currentImageIndex];
        if (item) {
            const img = item.querySelector('img');
            if (img && img.src) {
                lightboxImage.src = img.src;
                lightboxImage.alt = img.alt || `Gallery image ${currentImageIndex + 1}`;
            }
        }
    }
}

function showPrevImage() {
    if (allGalleryImages.length === 0) {
        console.error('No gallery images available');
        return;
    }
    currentImageIndex = (currentImageIndex - 1 + allGalleryImages.length) % allGalleryImages.length;
    console.log('Prev image - index:', currentImageIndex, 'src:', allGalleryImages[currentImageIndex]);
    
    if (allGalleryImages[currentImageIndex]) {
        lightboxImage.src = allGalleryImages[currentImageIndex];
        lightboxImage.alt = `Gallery image ${currentImageIndex + 1}`;
    } else {
        // Fallback: try to get from gallery item
        const item = galleryItems[currentImageIndex];
        if (item) {
            const img = item.querySelector('img');
            if (img && img.src) {
                lightboxImage.src = img.src;
                lightboxImage.alt = img.alt || `Gallery image ${currentImageIndex + 1}`;
            }
        }
    }
}

// Initialize lightbox event listeners
if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
}
if (lightboxNext) {
    lightboxNext.addEventListener('click', showNextImage);
}
if (lightboxPrev) {
    lightboxPrev.addEventListener('click', showPrevImage);
}

if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (lightbox.classList.contains('active')) {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') showNextImage();
            if (e.key === 'ArrowLeft') showPrevImage();
        }
    });
}

// ============================================
// TESTIMONIALS SLIDER
// ============================================
const testimonialTrack = document.getElementById('testimonialTrack');
const testimonialCards = document.querySelectorAll('.testimonial-card');
const prevTestimonial = document.getElementById('prevTestimonial');
const nextTestimonial = document.getElementById('nextTestimonial');
const testimonialDots = document.getElementById('testimonialDots');

let currentTestimonial = 0;

// Create dots
testimonialCards.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.className = 'dot';
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToTestimonial(index));
    testimonialDots.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function updateTestimonialSlider() {
    testimonialTrack.style.transform = `translateX(-${currentTestimonial * 100}%)`;
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentTestimonial);
    });
}

function goToTestimonial(index) {
    currentTestimonial = index;
    updateTestimonialSlider();
}

function nextTestimonialSlide() {
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    updateTestimonialSlider();
}

function prevTestimonialSlide() {
    currentTestimonial = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
    updateTestimonialSlider();
}

prevTestimonial.addEventListener('click', prevTestimonialSlide);
nextTestimonial.addEventListener('click', nextTestimonialSlide);

// Auto-play testimonials
setInterval(nextTestimonialSlide, 5000);

// ============================================
// COUNTER ANIMATION
// ============================================
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = formatNumber(target);
            clearInterval(timer);
        } else {
            element.textContent = formatNumber(Math.floor(start));
        }
    }, 16);
}

function formatNumber(num) {
    if (num >= 1000) {
        return (num / 1000).toFixed(0) + 'K+';
    }
    return num.toString();
}

const statNumbers = document.querySelectorAll('.stat-number');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            const target = parseInt(entry.target.getAttribute('data-target'));
            animateCounter(entry.target, target);
            entry.target.classList.add('animated');
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(stat => {
    statsObserver.observe(stat);
});

// ============================================
// BACK TO TOP BUTTON
// ============================================
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================
// CONTACT FORM
// ============================================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        service: document.getElementById('service').value,
        message: document.getElementById('message').value
    };
    
    // Show success message
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;
    
    submitButton.innerHTML = '<i class="fas fa-check"></i> Sent!';
    submitButton.style.background = 'linear-gradient(135deg, #4caf50 0%, #45a049 100%)';
    
    // Reset form
    setTimeout(() => {
        contactForm.reset();
        submitButton.innerHTML = originalText;
        submitButton.style.background = '';
        
        // Show notification
        showNotification('Thank you! We will contact you as soon as possible.');
    }, 2000);
    
    // In a real application, you would send this data to a server
    console.log('Form submitted:', formData);
});

// ============================================
// NOTIFICATION SYSTEM
// ============================================
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #d4af37 0%, #c9a961 100%);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(212, 175, 55, 0.3);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add notification animations to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// PARALLAX EFFECT
// ============================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ============================================
// SERVICE CARDS HOVER EFFECT
// ============================================
const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ============================================
// LOADING ANIMATION
// ============================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ============================================
// CURSOR EFFECT (Optional - for desktop)
// ============================================
if (window.innerWidth > 768) {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
        width: 20px;
        height: 20px;
        border: 2px solid #d4af37;
        border-radius: 50%;
        position: fixed;
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.1s ease;
        display: none;
    `;
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.display = 'block';
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
    });
    
    document.querySelectorAll('a, button, .gallery-item').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.5)';
            cursor.style.background = 'rgba(212, 175, 55, 0.2)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursor.style.background = 'transparent';
        });
    });
}

// ============================================
// SCROLL PROGRESS INDICATOR
// ============================================
const progressBar = document.createElement('div');
progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    background: linear-gradient(90deg, #d4af37, #c9a961);
    z-index: 10000;
    transition: width 0.1s ease;
    width: 0%;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    progressBar.style.width = scrolled + '%';
});

// ============================================
// TYPING EFFECT FOR HERO TITLE (Optional)
// ============================================
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// ============================================
// BOOKING MODAL
// ============================================
const bookingModal = document.getElementById('bookingModal');
const openBookingModal = document.getElementById('openBookingModal');
const openBookingModalBtn = document.getElementById('openBookingModalBtn');
const closeBookingModal = document.getElementById('closeBookingModal');
const bookingFormModal = document.getElementById('bookingFormModal');

// Open booking modal
function openBookingModalFunc() {
    if (bookingModal) {
        bookingModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Set minimum date to today
        const today = new Date().toISOString().split('T')[0];
        const dateInput = document.getElementById('booking-date-modal');
        if (dateInput) {
            dateInput.setAttribute('min', today);
        }
    }
}

// Close booking modal
function closeBookingModalFunc() {
    if (bookingModal) {
        bookingModal.classList.remove('active');
        document.body.style.overflow = '';
        
        // Reset form
        if (bookingFormModal) {
            bookingFormModal.reset();
        }
    }
}

// Event listeners
if (openBookingModal) {
    openBookingModal.addEventListener('click', (e) => {
        e.preventDefault();
        openBookingModalFunc();
    });
}

if (openBookingModalBtn) {
    openBookingModalBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openBookingModalFunc();
    });
}

// Floating booking button
const openBookingModalBtnFloat = document.getElementById('openBookingModalBtnFloat');
if (openBookingModalBtnFloat) {
    openBookingModalBtnFloat.addEventListener('click', (e) => {
        e.preventDefault();
        openBookingModalFunc();
    });
}

const openBookingModalBtnContact = document.getElementById('openBookingModalBtnContact');
if (openBookingModalBtnContact) {
    openBookingModalBtnContact.addEventListener('click', (e) => {
        e.preventDefault();
        openBookingModalFunc();
    });
}

if (closeBookingModal) {
    closeBookingModal.addEventListener('click', closeBookingModalFunc);
}

// Close modal when clicking overlay
if (bookingModal) {
    bookingModal.addEventListener('click', (e) => {
        if (e.target.classList.contains('booking-modal-overlay')) {
            closeBookingModalFunc();
        }
    });
}

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && bookingModal && bookingModal.classList.contains('active')) {
        closeBookingModalFunc();
    }
});

// Booking form submission
if (bookingFormModal) {
    bookingFormModal.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('booking-name-modal').value,
            phone: document.getElementById('booking-phone-modal').value,
            email: document.getElementById('booking-email-modal').value,
            date: document.getElementById('booking-date-modal').value,
            time: document.getElementById('booking-time-modal').value,
            service: document.getElementById('booking-service-modal').value,
            technician: document.getElementById('booking-technician-modal').value,
            notes: document.getElementById('booking-notes-modal').value
        };
        
        const submitButton = this.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        submitButton.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            submitButton.innerHTML = '<i class="fas fa-check"></i> Booking Successful!';
            submitButton.style.background = 'linear-gradient(135deg, #4caf50 0%, #45a049 100%)';
            
            // Show success message
            showNotification('Thank you for booking! We have sent a confirmation email to ' + formData.email + '. Please check your email.');
            
            // Reset form and close modal
            setTimeout(() => {
                this.reset();
                submitButton.innerHTML = originalText;
                submitButton.style.background = '';
                submitButton.disabled = false;
                closeBookingModalFunc();
            }, 2000);
        }, 2000);
        
        console.log('Booking submitted:', formData);
    });
}

// Global function to open gallery lightbox (called from onclick)
function openGalleryLightbox(index, imageSrc) {
    console.log('openGalleryLightbox called:', index, imageSrc);
    if (!lightbox || !lightboxImage) {
        console.error('Lightbox not found!');
        return;
    }
    
    // Ensure allGalleryImages array is populated
    const items = document.querySelectorAll('.gallery-item');
    if (allGalleryImages.length === 0 || allGalleryImages.length < items.length) {
        items.forEach((item, idx) => {
            const img = item.querySelector('img');
            if (img && img.src) {
                allGalleryImages[idx] = img.src;
            } else {
                // Get from onclick attribute if available
                const onclickAttr = item.getAttribute('onclick');
                if (onclickAttr) {
                    const match = onclickAttr.match(/openGalleryLightbox\((\d+),\s*['"]([^'"]+)['"]\)/);
                    if (match) {
                        allGalleryImages[idx] = match[2];
                    }
                }
            }
        });
    }
    
    // Update allGalleryImages array if needed
    if (!allGalleryImages[index]) {
        allGalleryImages[index] = imageSrc;
    }
    
    currentImageIndex = index;
    lightboxImage.src = imageSrc;
    lightboxImage.alt = `Gallery image ${index + 1}`;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
    console.log('Lightbox opened with image:', imageSrc);
    console.log('Total images in array:', allGalleryImages.length);
    console.log('Current index:', currentImageIndex);
}

// ============================================
// TOUCH GESTURES FOR MOBILE
// ============================================
let touchStartX = 0;
let touchEndX = 0;
let touchStartY = 0;
let touchEndY = 0;

// Swipe detection for lightbox
if (lightbox) {
    lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    lightbox.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        touchEndY = e.changedTouches[0].screenY;
        handleLightboxSwipe();
    }, { passive: true });
}

function handleLightboxSwipe() {
    if (!lightbox || !lightbox.classList.contains('active')) return;
    
    const deltaX = touchEndX - touchStartX;
    const deltaY = touchEndY - touchStartY;
    const minSwipeDistance = 50;
    
    // Check if horizontal swipe is more significant than vertical
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > minSwipeDistance) {
        if (deltaX > 0) {
            // Swipe right - previous image
            showPrevImage();
        } else {
            // Swipe left - next image
            showNextImage();
        }
    }
}

// Prevent body scroll when menu is open on mobile
const preventBodyScroll = (prevent) => {
    if (prevent) {
        document.body.style.overflow = 'hidden';
        document.body.style.position = 'fixed';
        document.body.style.width = '100%';
    } else {
        document.body.style.overflow = '';
        document.body.style.position = '';
        document.body.style.width = '';
    }
};

// Update mobile menu toggle to prevent scroll
if (navToggle && navMenu) {
    const originalToggleHandler = () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
        preventBodyScroll(navMenu.classList.contains('active'));
    };
    
    navToggle.addEventListener('click', originalToggleHandler);
}

// ============================================
// SERVICE WORKER REGISTRATION (PWA)
// ============================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js')
            .then((registration) => {
                console.log('ServiceWorker registration successful:', registration.scope);
                
                // Check for updates
                registration.addEventListener('updatefound', () => {
                    const newWorker = registration.installing;
                    newWorker.addEventListener('statechange', () => {
                        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                            // New service worker available
                            console.log('New service worker available');
                        }
                    });
                });
            })
            .catch((error) => {
                console.log('ServiceWorker registration failed:', error);
            });
    });
}

// ============================================
// INSTALL PROMPT FOR PWA
// ============================================
let deferredPrompt;
const installButton = document.createElement('button');
installButton.innerHTML = '<i class="fas fa-download"></i> Cài đặt App';
installButton.className = 'btn btn-primary';
installButton.id = 'installPWA';
installButton.style.cssText = `
    position: fixed;
    bottom: 100px;
    right: 20px;
    z-index: 998;
    display: none;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
`;

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installButton.style.display = 'flex';
    document.body.appendChild(installButton);
});

installButton.addEventListener('click', () => {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then((choiceResult) => {
            if (choiceResult.outcome === 'accepted') {
                console.log('User accepted the install prompt');
            }
            deferredPrompt = null;
            installButton.style.display = 'none';
        });
    }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Initialize gallery
    initializeGallery();
    console.log('Glossy Nails website loaded successfully!');
    console.log('Gallery items found:', document.querySelectorAll('.gallery-item').length);
    
    // Also initialize on window load to ensure images are loaded
    window.addEventListener('load', () => {
        // Re-initialize gallery to ensure all images are properly set up
        const items = document.querySelectorAll('.gallery-item');
        items.forEach((item, index) => {
            if (!item.hasAttribute('data-gallery-initialized')) {
                const img = item.querySelector('img');
                if (img && img.src) {
                    allGalleryImages[index] = img.src;
                    item.setAttribute('data-gallery-initialized', 'true');
                }
            }
        });
    });
});

