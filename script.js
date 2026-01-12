// Skinnly Website - Main JavaScript File

// Document Ready
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initLoadingScreen();
    initMobileMenu();
    initStickyHeader();
    initTabs();
    initFAQ();
    initTestimonialSlider();
    initCart();
    initWhatsApp();
    initAnimations();
    loadProducts();
    loadTestimonials();
    
    // Remove loading screen after everything is loaded
    window.addEventListener('load', function() {
        setTimeout(() => {
            document.getElementById('loadingScreen').style.opacity = '0';
            document.getElementById('loadingScreen').style.visibility = 'hidden';
        }, 500);
    });
});

// Loading Screen
function initLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    
    // Show loading screen
    loadingScreen.style.display = 'flex';
    
    // Hide on page load
    window.addEventListener('load', function() {
        setTimeout(() => {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }, 800);
    });
}

// Mobile Menu Toggle
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.innerHTML = navMenu.classList.contains('active') ? 
                '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
        });
        
        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-item a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });
    }
}

// Sticky Header
function initStickyHeader() {
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Tabs Functionality
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    if (tabButtons.length > 0) {
        // Set up tab content for skin and products tabs
        const skinTabContent = `
            <div class="solution-content">
                <div class="solution-info">
                    <h3>Advanced Skin Treatments</h3>
                    <p>Personalized solutions for various skin conditions including:</p>
                    <ul class="solution-list">
                        <li><i class="fas fa-check-circle"></i> Acne & Acne Scars</li>
                        <li><i class="fas fa-check-circle"></i> Pigmentation & Dark Spots</li>
                        <li><i class="fas fa-check-circle"></i> Anti-Aging & Wrinkles</li>
                        <li><i class="fas fa-check-circle"></i> Rosacea & Redness</li>
                        <li><i class="fas fa-check-circle"></i> Eczema & Psoriasis</li>
                    </ul>
                    <a href="pages/skin.html" class="btn-primary">Explore Skin Solutions</a>
                </div>
                <div class="solution-image">
                    <img src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Skin Treatment">
                </div>
            </div>
        `;
        
        const productsTabContent = `
            <div class="solution-content">
                <div class="solution-info">
                    <h3>Premium Wellness Products</h3>
                    <p>Science-backed formulations for hair, skin, and overall wellness:</p>
                    <ul class="solution-list">
                        <li><i class="fas fa-check-circle"></i> Customized Hair Growth Serums</li>
                        <li><i class="fas fa-check-circle"></i> Personalized Skin Care Kits</li>
                        <li><i class="fas fa-check-circle"></i> Nutraceuticals & Supplements</li>
                        <li><i class="fas fa-check-circle"></i> Medicated Shampoos & Conditioners</li>
                        <li><i class="fas fa-check-circle"></i> Topical Solutions & Creams</li>
                    </ul>
                    <a href="pages/products.html" class="btn-primary">Shop All Products</a>
                </div>
                <div class="solution-image">
                    <img src="https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Skinnly Products">
                </div>
            </div>
        `;
        
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                
                // Update active button
                tabButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Update active tab pane
                tabPanes.forEach(pane => {
                    pane.classList.remove('active');
                    if (pane.id === `${tabId}-tab`) {
                        pane.classList.add('active');
                        
                        // Load content if needed
                        if (tabId === 'skin' && pane.innerHTML.trim() === '') {
                            pane.innerHTML = skinTabContent;
                        } else if (tabId === 'products' && pane.innerHTML.trim() === '') {
                            pane.innerHTML = productsTabContent;
                        }
                    }
                });
            });
        });
    }
}

// FAQ Accordion
function initFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            const isActive = faqItem.classList.contains('active');
            
            // Close all other FAQs
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });
            
            // Toggle current FAQ
            if (!isActive) {
                faqItem.classList.add('active');
            }
        });
    });
}

// Testimonial Slider
function initTestimonialSlider() {
    const track = document.getElementById('testimonialTrack');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    
    if (track && prevBtn && nextBtn) {
        let currentSlide = 0;
        const testimonials = track.querySelectorAll('.testimonial-card');
        const totalSlides = testimonials.length;
        
        function updateSlider() {
            const slideWidth = testimonials[0].offsetWidth;
            track.style.transform = `translateX(-${currentSlide * slideWidth}px)`;
        }
        
        prevBtn.addEventListener('click', function() {
            currentSlide = (currentSlide > 0) ? currentSlide - 1 : totalSlides - 1;
            updateSlider();
        });
        
        nextBtn.addEventListener('click', function() {
            currentSlide = (currentSlide < totalSlides - 1) ? currentSlide + 1 : 0;
            updateSlider();
        });
        
        // Handle window resize
        window.addEventListener('resize', updateSlider);
    }
}

// Shopping Cart Functionality
function initCart() {
    const cartIcon = document.getElementById('cartIcon');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    const closeCart = document.getElementById('closeCart');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const emptyCart = document.getElementById('emptyCart');
    const cartBody = document.getElementById('cartBody');
    const cartTotal = document.getElementById('cartTotal');
    const cartCount = document.querySelector('.cart-count');
    
    let cart = JSON.parse(localStorage.getItem('skinnlyCart')) || [];
    
    // Update cart display
    function updateCartDisplay() {
        // Update cart count
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        
        // Update cart items
        cartBody.innerHTML = '';
        
        if (cart.length === 0) {
            emptyCart.style.display = 'block';
            cartTotal.textContent = '₹0';
        } else {
            emptyCart.style.display = 'none';
            
            let totalPrice = 0;
            
            cart.forEach((item, index) => {
                const itemTotal = item.price * item.quantity;
                totalPrice += itemTotal;
                
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                cartItem.innerHTML = `
                    <div class="cart-item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-info">
                        <div class="cart-item-title">${item.name}</div>
                        <div class="cart-item-price">₹${item.price}</div>
                        <div class="cart-item-actions">
                            <button class="quantity-btn decrease" data-index="${index}">-</button>
                            <span class="cart-item-quantity">${item.quantity}</span>
                            <button class="quantity-btn increase" data-index="${index}">+</button>
                            <button class="remove-item" data-index="${index}">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                `;
                
                cartBody.appendChild(cartItem);
            });
            
            cartTotal.textContent = `₹${totalPrice}`;
            
            // Add event listeners to quantity buttons
            document.querySelectorAll('.quantity-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const index = parseInt(this.getAttribute('data-index'));
                    const isIncrease = this.classList.contains('increase');
                    
                    if (isIncrease) {
                        cart[index].quantity++;
                    } else if (cart[index].quantity > 1) {
                        cart[index].quantity--;
                    }
                    
                    saveCart();
                    updateCartDisplay();
                });
            });
            
            // Add event listeners to remove buttons
            document.querySelectorAll('.remove-item').forEach(btn => {
                btn.addEventListener('click', function() {
                    const index = parseInt(this.getAttribute('data-index'));
                    cart.splice(index, 1);
                    saveCart();
                    updateCartDisplay();
                });
            });
        }
        
        // Save to localStorage
        localStorage.setItem('skinnlyCart', JSON.stringify(cart));
    }
    
    // Save cart to localStorage
    function saveCart() {
        localStorage.setItem('skinnlyCart', JSON.stringify(cart));
    }
    
    // Add to cart function (called from product cards)
    window.addToCart = function(productId, productName, productPrice, productImage) {
        // Check if product already in cart
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                id: productId,
                name: productName,
                price: productPrice,
                image: productImage,
                quantity: 1
            });
        }
        
        saveCart();
        updateCartDisplay();
        
        // Show cart sidebar
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
        
        // Show notification
        showNotification(`${productName} added to cart!`);
    };
    
    // Toggle cart sidebar
    if (cartIcon && cartSidebar && cartOverlay && closeCart) {
        cartIcon.addEventListener('click', function() {
            cartSidebar.classList.add('active');
            cartOverlay.classList.add('active');
        });
        
        closeCart.addEventListener('click', function() {
            cartSidebar.classList.remove('active');
            cartOverlay.classList.remove('active');
        });
        
        cartOverlay.addEventListener('click', function() {
            cartSidebar.classList.remove('active');
            this.classList.remove('active');
        });
    }
    
    // Checkout button
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length === 0) {
                showNotification('Your cart is empty!', 'error');
                return;
            }
            
            // Redirect to checkout page
            window.location.href = 'pages/products.html?checkout=true';
        });
    }
    
    // Initialize cart display
    updateCartDisplay();
}

// WhatsApp Functionality
function initWhatsApp() {
    const whatsappFloat = document.getElementById('whatsappFloat');
    const whatsappPopup = document.getElementById('whatsappPopup');
    const closePopup = document.getElementById('closePopup');
    
    if (whatsappFloat && whatsappPopup) {
        let popupVisible = false;
        
        whatsappFloat.addEventListener('click', function() {
            popupVisible = !popupVisible;
            
            if (popupVisible) {
                whatsappPopup.classList.add('active');
            } else {
                whatsappPopup.classList.remove('active');
            }
        });
        
        if (closePopup) {
            closePopup.addEventListener('click', function() {
                whatsappPopup.classList.remove('active');
                popupVisible = false;
            });
        }
        
        // Close popup when clicking outside
        document.addEventListener('click', function(event) {
            if (!whatsappPopup.contains(event.target) && !whatsappFloat.contains(event.target)) {
                whatsappPopup.classList.remove('active');
                popupVisible = false;
            }
        });
    }
}

// Animation on scroll
function initAnimations() {
    const animatedElements = document.querySelectorAll('.animate-slide-up, .animate-slide-left, .animate-slide-right, .animate-scale-up');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const delay = element.classList.contains('delay-1') ? 200 : 
                             element.classList.contains('delay-2') ? 400 : 
                             element.classList.contains('delay-3') ? 600 : 0;
                
                setTimeout(() => {
                    element.style.opacity = '1';
                    element.style.transform = 'translate(0, 0) scale(1)';
                }, delay);
                
                observer.unobserve(element);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Load Products for Homepage
function loadProducts() {
    const productsGrid = document.getElementById('productsGrid');
    
    if (productsGrid) {
        const products = [
            {
                id: 1,
                name: 'Hair Growth Serum',
                category: 'Hair Care',
                description: 'Advanced formula for hair regrowth with Minoxidil and natural extracts',
                price: 1299,
                image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            },
            {
                id: 2,
                name: 'Acne Control Kit',
                category: 'Skin Care',
                description: 'Complete solution for acne with topical and oral medications',
                price: 1899,
                image: 'https://images.unsplash.com/photo-1556228578-9d1c8d56c5d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            },
            {
                id: 3,
                name: 'Anti-Dandruff Shampoo',
                category: 'Hair Care',
                description: 'Medicated shampoo for dandruff and scalp psoriasis',
                price: 699,
                image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            },
            {
                id: 4,
                name: 'Brightening Cream',
                category: 'Skin Care',
                description: 'Reduces pigmentation and dark spots for even skin tone',
                price: 1599,
                image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            },
            {
                id: 5,
                name: 'Biotin Supplements',
                category: 'Wellness',
                description: 'Hair growth vitamins with Biotin, Zinc, and essential nutrients',
                price: 899,
                image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            },
            {
                id: 6,
                name: 'Moisturizing Lotion',
                category: 'Skin Care',
                description: 'Hydrating lotion for dry and sensitive skin with ceramides',
                price: 799,
                image: 'https://images.unsplash.com/photo-1556228578-9d1c8d56c5d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            }
        ];
        
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card animate-scale-up';
            
            productCard.innerHTML = `
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <span class="product-category">${product.category}</span>
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-footer">
                        <div class="product-price">₹${product.price}</div>
                        <button class="add-to-cart" onclick="addToCart(${product.id}, '${product.name}', ${product.price}, '${product.image}')">
                            <i class="fas fa-shopping-cart"></i>
                        </button>
                    </div>
                </div>
            `;
            
            productsGrid.appendChild(productCard);
        });
    }
}

// Load Testimonials
function loadTestimonials() {
    const testimonialTrack = document.getElementById('testimonialTrack');
    
    if (testimonialTrack) {
        const testimonials = [
            {
                text: "After struggling with hair loss for 5 years, Skinnly's personalized treatment worked wonders. I've seen 80% regrowth in just 6 months!",
                name: "Rahul Sharma",
                role: "Marketing Executive, Delhi",
                avatar: "https://randomuser.me/api/portraits/men/32.jpg"
            },
            {
                text: "My acne scars made me so insecure. The custom skincare plan from Skinnly has transformed my skin completely. Best decision ever!",
                name: "Priya Patel",
                role: "Software Engineer, Mumbai",
                avatar: "https://randomuser.me/api/portraits/women/44.jpg"
            },
            {
                text: "The convenience of online consultation and doorstep delivery is amazing. The dermatologists are so attentive and the results speak for themselves.",
                name: "Amit Kumar",
                role: "Business Owner, Bangalore",
                avatar: "https://randomuser.me/api/portraits/men/67.jpg"
            },
            {
                text: "I was skeptical about online treatments, but Skinnly proved me wrong. My dandruff and hair fall reduced by 90% in just 3 months.",
                name: "Neha Gupta",
                role: "Teacher, Pune",
                avatar: "https://randomuser.me/api/portraits/women/68.jpg"
            },
            {
                text: "The combination of medicines and lifestyle guidance worked perfectly for my psoriasis. Thank you Skinnly for giving me my confidence back!",
                name: "Vikram Singh",
                role: "Bank Manager, Hyderabad",
                avatar: "https://randomuser.me/api/portraits/men/75.jpg"
            },
            {
                text: "As a busy professional, I couldn't find time for clinic visits. Skinnly made premium dermatology accessible from home. Highly recommended!",
                name: "Anjali Mehta",
                role: "Lawyer, Chennai",
                avatar: "https://randomuser.me/api/portraits/women/26.jpg"
            }
        ];
        
        testimonials.forEach(testimonial => {
            const testimonialCard = document.createElement('div');
            testimonialCard.className = 'testimonial-card';
            
            testimonialCard.innerHTML = `
                <div class="testimonial-content">
                    <p class="testimonial-text">${testimonial.text}</p>
                    <div class="testimonial-author">
                        <div class="author-avatar">
                            <img src="${testimonial.avatar}" alt="${testimonial.name}">
                        </div>
                        <div class="author-info">
                            <h4>${testimonial.name}</h4>
                            <p>${testimonial.role}</p>
                        </div>
                    </div>
                </div>
            `;
            
            testimonialTrack.appendChild(testimonialCard);
        });
    }
}

// Notification System
function showNotification(message, type = 'success') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">&times;</button>
    `;
    
    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: ${type === 'success' ? '#4CAF50' : '#F44336'};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
            display: flex;
            align-items: center;
            justify-content: space-between;
            min-width: 300px;
            z-index: 9999;
            animation: slideInRight 0.3s ease forwards;
            transform: translateX(100%);
        }
        
        .notification.success {
            background-color: #4CAF50;
        }
        
        .notification.error {
            background-color: #F44336;
        }
        
        @keyframes slideInRight {
            to { transform: translateX(0); }
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 10px;
            flex: 1;
        }
        
        .notification-close {
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            padding: 0;
            margin-left: 15px;
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Close button
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Razorpay Payment Integration
function initializeRazorpay(options) {
    return new Promise((resolve, reject) => {
        if (!window.Razorpay) {
            // Load Razorpay script if not already loaded
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.onload = () => createRazorpayInstance(options, resolve, reject);
            script.onerror = () => reject(new Error('Failed to load Razorpay'));
            document.body.appendChild(script);
        } else {
            createRazorpayInstance(options, resolve, reject);
        }
    });
}

function createRazorpayInstance(options, resolve, reject) {
    try {
        const rzp = new Razorpay({
            key: 'YOUR_RAZORPAY_KEY_ID', // Replace with actual key
            amount: options.amount,
            currency: 'INR',
            name: 'Skinnly',
            description: options.description || 'Payment for Skinnly Services',
            image: 'assets/images/logo.png',
            handler: function(response) {
                resolve(response);
            },
            prefill: {
                name: options.name || '',
                email: options.email || '',
                contact: options.phone || ''
            },
            notes: options.notes || {},
            theme: {
                color: '#1a7f7b'
            }
        });
        
        rzp.on('payment.failed', function(response) {
            reject(response.error);
        });
        
        rzp.open();
    } catch (error) {
        reject(error);
    }
}

// Utility function for making API calls
async function makeApiCall(url, method = 'GET', data = null) {
    try {
        const options = {
            method,
            headers: {
                'Content-Type': 'application/json',
            },
        };
        
        if (data && (method === 'POST' || method === 'PUT')) {
            options.body = JSON.stringify(data);
        }
        
        const response = await fetch(url, options);
        const result = await response.json();
        
        if (!response.ok) {
            throw new Error(result.message || 'API call failed');
        }
        
        return result;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// Form validation utility
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;
    
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('error');
            
            // Add error message if not already present
            if (!input.nextElementSibling || !input.nextElementSibling.classList.contains('error-message')) {
                const errorMsg = document.createElement('div');
                errorMsg.className = 'error-message';
                errorMsg.textContent = 'This field is required';
                errorMsg.style.color = '#F44336';
                errorMsg.style.fontSize = '0.85rem';
                errorMsg.style.marginTop = '5px';
                input.parentNode.appendChild(errorMsg);
            }
        } else {
            input.classList.remove('error');
            
            // Remove error message if present
            if (input.nextElementSibling && input.nextElementSibling.classList.contains('error-message')) {
                input.nextElementSibling.remove();
            }
            
            // Email validation
            if (input.type === 'email') {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(input.value)) {
                    isValid = false;
                    input.classList.add('error');
                    
                    if (!input.nextElementSibling || !input.nextElementSibling.classList.contains('error-message')) {
                        const errorMsg = document.createElement('div');
                        errorMsg.className = 'error-message';
                        errorMsg.textContent = 'Please enter a valid email address';
                        errorMsg.style.color = '#F44336';
                        errorMsg.style.fontSize = '0.85rem';
                        errorMsg.style.marginTop = '5px';
                        input.parentNode.appendChild(errorMsg);
                    }
                }
            }
            
            // Phone validation
            if (input.type === 'tel') {
                const phoneRegex = /^[0-9]{10}$/;
                if (!phoneRegex.test(input.value.replace(/\D/g, ''))) {
                    isValid = false;
                    input.classList.add('error');
                    
                    if (!input.nextElementSibling || !input.nextElementSibling.classList.contains('error-message')) {
                        const errorMsg = document.createElement('div');
                        errorMsg.className = 'error-message';
                        errorMsg.textContent = 'Please enter a valid 10-digit phone number';
                        errorMsg.style.color = '#F44336';
                        errorMsg.style.fontSize = '0.85rem';
                        errorMsg.style.marginTop = '5px';
                        input.parentNode.appendChild(errorMsg);
                    }
                }
            }
        }
    });
    
    return isValid;
}

// Initialize tooltips
function initTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            const tooltipText = this.getAttribute('data-tooltip');
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = tooltipText;
            
            // Position tooltip
            const rect = this.getBoundingClientRect();
            tooltip.style.position = 'fixed';
            tooltip.style.left = rect.left + rect.width / 2 + 'px';
            tooltip.style.top = rect.top - 40 + 'px';
            tooltip.style.transform = 'translateX(-50%)';
            tooltip.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
            tooltip.style.color = 'white';
            tooltip.style.padding = '5px 10px';
            tooltip.style.borderRadius = '4px';
            tooltip.style.fontSize = '0.85rem';
            tooltip.style.zIndex = '10000';
            tooltip.style.whiteSpace = 'nowrap';
            
            document.body.appendChild(tooltip);
            
            // Remove on mouse leave
            this.addEventListener('mouseleave', function() {
                tooltip.remove();
            }, { once: true });
        });
    });
}

// Initialize all tooltips on page load
initTooltips();