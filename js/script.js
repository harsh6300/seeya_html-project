document.addEventListener('DOMContentLoaded', function() {
    // Loading animation
    window.addEventListener('load', function() {
        const loader = document.querySelector('.loader-container');
        loader.classList.add('hidden');
    });
    
    // Cart functionality
    let cartCount = 0;
    const cartBadge = document.querySelector('.cart-badge');
    
    // Add to cart buttons
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            cartCount++;
            cartBadge.textContent = cartCount;
            
            // Show notification
            showNotification('Product added to cart!');
            
            // Add animation to cart badge
            cartBadge.style.animation = 'none';
            setTimeout(() => {
                cartBadge.style.animation = 'bounce 0.5s ease';
            }, 10);
        });
    });
    
    // Quantity buttons on product details page
    const decreaseBtn = document.getElementById('decreaseQty');
    const increaseBtn = document.getElementById('increaseQty');
    const quantityInput = document.getElementById('quantity');
    
    if (decreaseBtn && increaseBtn && quantityInput) {
        decreaseBtn.addEventListener('click', function() {
            let value = parseInt(quantityInput.value);
            if (value > 1) {
                value--;
                quantityInput.value = value;
                animateButton(decreaseBtn);
            }
        });
        
        increaseBtn.addEventListener('click', function() {
            let value = parseInt(quantityInput.value);
            value++;
            quantityInput.value = value;
            animateButton(increaseBtn);
        });
    }
    
    // Header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Form validation
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            let isValid = true;
            
            // Validate first name
            const firstName = document.getElementById('firstName');
            const firstNameError = document.getElementById('firstNameError');
            if (firstName.value.trim() === '') {
                firstNameError.style.display = 'block';
                shakeElement(firstName);
                isValid = false;
            } else {
                firstNameError.style.display = 'none';
            }
            
            // Validate last name
            const lastName = document.getElementById('lastName');
            const lastNameError = document.getElementById('lastNameError');
            if (lastName.value.trim() === '') {
                lastNameError.style.display = 'block';
                shakeElement(lastName);
                isValid = false;
            } else {
                lastNameError.style.display = 'none';
            }
            
            // Validate email
            const email = document.getElementById('email');
            const emailError = document.getElementById('emailError');
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email.value)) {
                emailError.style.display = 'block';
                shakeElement(email);
                isValid = false;
            } else {
                emailError.style.display = 'none';
            }
            
            // Validate password
            const password = document.getElementById('password');
            const passwordError = document.getElementById('passwordError');
            if (password.value.length < 8) {
                passwordError.style.display = 'block';
                shakeElement(password);
                isValid = false;
            } else {
                passwordError.style.display = 'none';
            }
            
            // Validate confirm password
            const confirmPassword = document.getElementById('confirmPassword');
            const confirmPasswordError = document.getElementById('confirmPasswordError');
            if (confirmPassword.value !== password.value) {
                confirmPasswordError.style.display = 'block';
                shakeElement(confirmPassword);
                isValid = false;
            } else {
                confirmPasswordError.style.display = 'none';
            }
            
            // Validate phone
            const phone = document.getElementById('phone');
            const phoneError = document.getElementById('phoneError');
            const phonePattern = /^[\d\s\-\+\(\)]+$/;
            if (!phonePattern.test(phone.value) || phone.value.trim() === '') {
                phoneError.style.display = 'block';
                shakeElement(phone);
                isValid = false;
            } else {
                phoneError.style.display = 'none';
            }
            
            // Validate address
            const address = document.getElementById('address');
            const addressError = document.getElementById('addressError');
            if (address.value.trim() === '') {
                addressError.style.display = 'block';
                shakeElement(address);
                isValid = false;
            } else {
                addressError.style.display = 'none';
            }
            
            // Validate terms checkbox
            const termsCheck = document.getElementById('termsCheck');
            const termsError = document.getElementById('termsError');
            if (!termsCheck.checked) {
                termsError.style.display = 'block';
                shakeElement(termsCheck.parentElement);
                isValid = false;
            } else {
                termsError.style.display = 'none';
            }
            
            if (isValid) {
                // Form is valid, show success message
                showNotification('Registration successful! Welcome to SeeYa.');
                registerForm.reset();
                // Redirect to login page after a delay
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 2000);
            }
        });
    }
    
    // Login form validation
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            let isValid = true;
            
            // Validate email
            const email = document.getElementById('email');
            const emailError = document.getElementById('emailError');
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email.value)) {
                emailError.style.display = 'block';
                shakeElement(email);
                isValid = false;
            } else {
                emailError.style.display = 'none';
            }
            
            // Validate password
            const password = document.getElementById('password');
            const passwordError = document.getElementById('passwordError');
            if (password.value.trim() === '') {
                passwordError.style.display = 'block';
                shakeElement(password);
                isValid = false;
            } else {
                passwordError.style.display = 'none';
            }
            
            if (isValid) {
                // Form is valid, show success message
                showNotification('Login successful! Welcome back to SeeYa.');
                loginForm.reset();
                // Redirect to home page after a delay
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 2000);
            }
        });
    }
    
    // Contact form validation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            let isValid = true;
            
            // Validate first name
            const firstName = document.getElementById('firstName');
            const firstNameError = document.getElementById('firstNameError');
            if (firstName.value.trim() === '') {
                firstNameError.style.display = 'block';
                shakeElement(firstName);
                isValid = false;
            } else {
                firstNameError.style.display = 'none';
            }
            
            // Validate last name
            const lastName = document.getElementById('lastName');
            const lastNameError = document.getElementById('lastNameError');
            if (lastName.value.trim() === '') {
                lastNameError.style.display = 'block';
                shakeElement(lastName);
                isValid = false;
            } else {
                lastNameError.style.display = 'none';
            }
            
            // Validate email
            const email = document.getElementById('email');
            const emailError = document.getElementById('emailError');
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email.value)) {
                emailError.style.display = 'block';
                shakeElement(email);
                isValid = false;
            } else {
                emailError.style.display = 'none';
            }
            
            // Validate subject
            const subject = document.getElementById('subject');
            const subjectError = document.getElementById('subjectError');
            if (subject.value.trim() === '') {
                subjectError.style.display = 'block';
                shakeElement(subject);
                isValid = false;
            } else {
                subjectError.style.display = 'none';
            }
            
            // Validate message
            const message = document.getElementById('message');
            const messageError = document.getElementById('messageError');
            if (message.value.trim() === '') {
                messageError.style.display = 'block';
                shakeElement(message);
                isValid = false;
            } else {
                messageError.style.display = 'none';
            }
            
            if (isValid) {
                // Form is valid, show success message
                showNotification('Thank you for your message! We will get back to you soon.');
                contactForm.reset();
            }
        });
    }
    
    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            if (emailInput.value.trim() !== '') {
                showNotification('Thank you for subscribing to our newsletter!');
                emailInput.value = '';
            }
        });
    }
    
    // Footer newsletter form
    const footerNewsletterForm = document.querySelector('.footer form');
    if (footerNewsletterForm) {
        footerNewsletterForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const emailInput = footerNewsletterForm.querySelector('input[type="email"]');
            if (emailInput.value.trim() !== '') {
                showNotification('Thank you for subscribing to our newsletter!');
                emailInput.value = '';
            }
        });
    }
    
    // Product gallery thumbnails
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainImage = document.querySelector('.product-image-container img');
    
    if (thumbnails && mainImage) {
        thumbnails.forEach(thumbnail => {
            thumbnail.addEventListener('click', function() {
                // Remove active class from all thumbnails
                thumbnails.forEach(t => t.classList.remove('active'));
                // Add active class to clicked thumbnail
                this.classList.add('active');
                // Change main image src
                mainImage.src = this.src;
            });
        });
    }
    
    // Fade in animation on scroll
    const fadeElements = document.querySelectorAll('.fade-in');
    
    function checkFade() {
        fadeElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementBottom = element.getBoundingClientRect().bottom;
            
            if (elementTop < window.innerHeight && elementBottom > 0) {
                element.classList.add('visible');
            }
        });
    }
    
    // Check on load and scroll
    checkFade();
    window.addEventListener('scroll', checkFade);
    
    // Notification function
    function showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification alert alert-success alert-dismissible fade show position-fixed';
        notification.style.top = '20px';
        notification.style.right = '20px';
        notification.style.zIndex = '9999';
        notification.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        `;
        
        // Add to body
        document.body.appendChild(notification);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
    
    // Shake animation for form validation
    function shakeElement(element) {
        element.classList.add('shake');
        setTimeout(() => {
            element.classList.remove('shake');
        }, 500);
    }
    
    // Button animation
    function animateButton(button) {
        button.classList.add('animate');
        setTimeout(() => {
            button.classList.remove('animate');
        }, 300);
    }
    
    // Add shake animation to CSS
    const style = document.createElement('style');
    style.textContent = `
        .shake {
            animation: shake 0.5s ease-in-out;
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        
        .animate {
            animation: buttonPress 0.3s ease;
        }
        
        @keyframes buttonPress {
            0% { transform: scale(1); }
            50% { transform: scale(0.95); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(style);
});