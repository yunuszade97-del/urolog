/**
 * Urologist Website - JavaScript
 * Handles navigation, form validation, and interactive elements
 */

document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initSmoothScroll();
    initHeaderScroll();
    initFormValidation();
    initModal();
    initMapHeight();
    initScrollAnimations();
});

/**
 * Scroll Animations for Mobile
 */
function initScrollAnimations() {
    // Only run on mobile/tablet
    if (window.innerWidth > 1024) return;

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2 // Trigger when 20% of the card is visible
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            } else {
                // Optional: remove class to re-animate when scrolling back up
                entry.target.classList.remove('visible');
            }
        });
    }, observerOptions);

    const cards = document.querySelectorAll('.qualification-card');
    cards.forEach(card => observer.observe(card));
}

/**
 * Sync Map Height with Form
 */
function initMapHeight() {
    const formCard = document.querySelector('.form-card');
    const contactLeft = document.querySelector('.contact__left');
    const map = document.querySelector('.contact__map-compact');
    const infoCompact = document.querySelector('.contact__info-compact');

    if (!formCard || !contactLeft || !map) return;

    function syncHeight() {
        // Only sync on desktop (when grid has 2 columns)
        if (window.innerWidth >= 768) {
            const formHeight = formCard.offsetHeight;
            const infoHeight = infoCompact ? infoCompact.offsetHeight : 0;
            const gap = 16; // spacing between elements
            const mapHeight = formHeight - infoHeight - gap;

            map.style.height = mapHeight + 'px';
            map.style.minHeight = mapHeight + 'px';
            contactLeft.style.height = formHeight + 'px';
        } else {
            map.style.height = 'auto';
            map.style.minHeight = '200px';
            contactLeft.style.height = 'auto';
        }
    }

    // Run on load and with delay to ensure all content is rendered
    syncHeight();
    setTimeout(syncHeight, 100);
    setTimeout(syncHeight, 500);
    window.addEventListener('load', syncHeight);
    window.addEventListener('resize', syncHeight);
}

/**
 * Mobile Navigation
 */
function initMobileNav() {
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');

    if (!burger || !nav) return;

    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        nav.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const navLinks = nav.querySelectorAll('.nav__link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            nav.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!nav.contains(e.target) && !burger.contains(e.target)) {
            burger.classList.remove('active');
            nav.classList.remove('active');
        }
    });
}

/**
 * Smooth Scroll for Navigation Links
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            if (href === '#' || href === '#privacy-policy') return;

            e.preventDefault();

            const target = document.querySelector(href);
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Header Scroll Effect
 */
function initHeaderScroll() {
    const header = document.getElementById('header');
    if (!header) return;

    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
}

/**
 * Form Validation
 */
function initFormValidation() {
    const form = document.getElementById('appointmentForm');
    if (!form) return;

    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    const emailInput = document.getElementById('email');
    const privacyCheckbox = document.getElementById('privacy');
    const formSuccess = document.getElementById('formSuccess');

    // Error elements
    const nameError = document.getElementById('nameError');
    const phoneError = document.getElementById('phoneError');
    const emailError = document.getElementById('emailError');
    const privacyError = document.getElementById('privacyError');

    // Real-time validation
    nameInput.addEventListener('blur', () => validateName());
    phoneInput.addEventListener('blur', () => validatePhone());
    emailInput.addEventListener('blur', () => validateEmail());

    // Phone input mask
    phoneInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');

        if (value.length > 0) {
            if (value[0] === '8') {
                value = '7' + value.slice(1);
            }
            if (value[0] !== '7') {
                value = '7' + value;
            }
        }

        let formatted = '';
        if (value.length > 0) formatted = '+' + value[0];
        if (value.length > 1) formatted += ' (' + value.slice(1, 4);
        if (value.length > 4) formatted += ') ' + value.slice(4, 7);
        if (value.length > 7) formatted += '-' + value.slice(7, 9);
        if (value.length > 9) formatted += '-' + value.slice(9, 11);

        e.target.value = formatted;
    });

    // Form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Validate all fields
        const isNameValid = validateName();
        const isPhoneValid = validatePhone();
        const isEmailValid = validateEmail();
        const isPrivacyValid = validatePrivacy();

        if (isNameValid && isPhoneValid && isEmailValid && isPrivacyValid) {
            // Success - in real app, send data to server
            console.log('Form submitted:', {
                name: nameInput.value,
                phone: phoneInput.value,
                email: emailInput.value,
                message: document.getElementById('message').value
            });

            // Show success message
            formSuccess.classList.add('show');
            form.reset();

            // Hide success message after 5 seconds
            setTimeout(() => {
                formSuccess.classList.remove('show');
            }, 5000);
        }
    });

    function validateName() {
        const value = nameInput.value.trim();

        if (!value) {
            showError(nameInput, nameError, 'Пожалуйста, введите ваше имя');
            return false;
        }

        if (value.length < 2) {
            showError(nameInput, nameError, 'Имя должно содержать минимум 2 символа');
            return false;
        }

        clearError(nameInput, nameError);
        return true;
    }

    function validatePhone() {
        const value = phoneInput.value.replace(/\D/g, '');

        if (!value) {
            showError(phoneInput, phoneError, 'Пожалуйста, введите номер телефона');
            return false;
        }

        if (value.length < 11) {
            showError(phoneInput, phoneError, 'Введите корректный номер телефона');
            return false;
        }

        clearError(phoneInput, phoneError);
        return true;
    }

    function validateEmail() {
        const value = emailInput.value.trim();

        // Email is optional
        if (!value) {
            clearError(emailInput, emailError);
            return true;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showError(emailInput, emailError, 'Введите корректный email адрес');
            return false;
        }

        clearError(emailInput, emailError);
        return true;
    }

    function validatePrivacy() {
        if (!privacyCheckbox.checked) {
            privacyError.textContent = 'Необходимо согласие с политикой конфиденциальности';
            return false;
        }

        privacyError.textContent = '';
        return true;
    }

    function showError(input, errorElement, message) {
        input.classList.add('error');
        errorElement.textContent = message;
    }

    function clearError(input, errorElement) {
        input.classList.remove('error');
        errorElement.textContent = '';
    }
}

/**
 * Privacy Policy Modal
 */
function initModal() {
    const modal = document.getElementById('privacyModal');
    const modalClose = document.getElementById('modalClose');
    const privacyLinks = document.querySelectorAll('a[href="#privacy-policy"]');

    if (!modal) return;

    // Open modal
    privacyLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    // Close modal
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    // Close on overlay click
    modal.querySelector('.modal__overlay').addEventListener('click', closeModal);

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}
