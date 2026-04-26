// Product Data
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 5999,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
        category: "electronics",
        description: "Premium wireless headphones with noise cancellation",
        rating: 4.5,
        inStock: true,
        featured: true,
        discount: 0
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 22499,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        category: "electronics",
        description: "Advanced fitness tracking and smartphone integration",
        rating: 4.8,
        inStock: true,
        featured: true,
        discount: 10
    },
    {
        id: 3,
        name: "Leather Backpack",
        price: 9749,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
        category: "fashion",
        description: "Genuine leather backpack with laptop compartment",
        rating: 4.3,
        inStock: true,
        featured: false,
        discount: 0
    },
    {
        id: 4,
        name: "Running Shoes",
        price: 6749,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
        category: "sports",
        description: "Lightweight running shoes with advanced cushioning",
        rating: 4.6,
        inStock: true,
        featured: true,
        discount: 15
    },
    {
        id: 5,
        name: "Coffee Maker",
        price: 11249,
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500",
        category: "home",
        description: "Programmable coffee maker with thermal carafe",
        rating: 4.4,
        inStock: false,
        featured: false,
        discount: 0
    },
    {
        id: 6,
        name: "Yoga Mat",
        price: 2249,
        image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=500",
        category: "sports",
        description: "Non-slip yoga mat with extra cushioning",
        rating: 4.7,
        inStock: true,
        featured: false,
        discount: 20
    },
    {
        id: 7,
        name: "Desk Lamp",
        price: 3449,
        image: "https://images.unsplash.com/photo-1534993238969-6ca9f2d49b15?w=500",
        category: "home",
        description: "LED desk lamp with adjustable brightness",
        rating: 4.2,
        inStock: true,
        featured: false,
        discount: 0
    },
    {
        id: 8,
        name: "Water Bottle",
        price: 1874,
        image: "https://images.unsplash.com/photo-1602143407391-40552dea702e?w=500",
        category: "sports",
        description: "Insulated stainless steel water bottle",
        rating: 4.5,
        inStock: true,
        featured: false,
        discount: 0
    },
    {
        id: 9,
        name: "Laptop Stand",
        price: 2999,
        image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500",
        category: "electronics",
        description: "Adjustable aluminum laptop stand",
        rating: 4.6,
        inStock: true,
        featured: false,
        discount: 0
    },
    {
        id: 10,
        name: "Sunglasses",
        price: 11999,
        image: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=500",
        category: "fashion",
        description: "Polarized sunglasses with UV protection",
        rating: 4.4,
        inStock: true,
        featured: true,
        discount: 25
    },
    {
        id: 11,
        name: "Bluetooth Speaker",
        price: 5249,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500",
        category: "electronics",
        description: "Portable bluetooth speaker with 360-degree sound",
        rating: 4.7,
        inStock: true,
        featured: false,
        discount: 0
    },
    {
        id: 12,
        name: "Gym Bag",
        price: 4124,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500",
        category: "sports",
        description: "Spacious gym bag with shoe compartment",
        rating: 4.3,
        inStock: true,
        featured: false,
        discount: 0
    }
];

// Global Variables
let cart = [];
let currentUser = null;
let currentFilter = 'all';
let currentSort = 'name';
let orders = []; // Store user orders
let orderIdCounter = 100000; // Starting order ID number

// Daily Content Variables
let dailyDeals = [];
let featuredProducts = [];
let dailyPromotions = [];
let seasonalThemes = [];
let currentDay = new Date().getDay();

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    console.log('JavaScript loaded successfully');
    
    // Test buttons immediately
    setTimeout(() => {
        console.log('Testing buttons...');
        const shopNowBtn = document.querySelector('button[onclick*="products"]');
        const hotDealsBtn = document.querySelector('button[onclick*="deals"]');
        console.log('Shop Now button found:', !!shopNowBtn);
        console.log('Hot Deals button found:', !!hotDealsBtn);
    }, 1000);
    
    loadProducts();
    loadDeals();
    updateCart();
    
    // Check authentication status
    checkAuthStatus();
    
    // Setup event listeners
    setupEventListeners();
    
    // Initialize hero section animations
    initHeroAnimations();
    
    // Animate hero stats on scroll
    animateHeroStats();
});

// Hero Section Animations
function initHeroAnimations() {
    // Add parallax effect to hero shapes
    const shapes = document.querySelectorAll('.shape');
    
    window.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        shapes.forEach((shape, index) => {
            const speed = (index + 1) * 20;
            const xOffset = (x - 0.5) * speed;
            const yOffset = (y - 0.5) * speed;
            
            shape.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
        });
    });
    
    // Add typing effect to hero heading
    const heroHeading = document.querySelector('.hero-content h1');
    if (heroHeading) {
        const text = heroHeading.textContent;
        heroHeading.textContent = '';
        let index = 0;
        
        function typeText() {
            if (index < text.length) {
                heroHeading.textContent += text.charAt(index);
                index++;
                setTimeout(typeText, 50);
            }
        }
        
        setTimeout(typeText, 500);
    }
    
    // Animate hero badge
    const heroBadge = document.querySelector('.hero-badge');
    if (heroBadge) {
        setInterval(() => {
            heroBadge.style.animation = 'none';
            setTimeout(() => {
                heroBadge.style.animation = 'bounceIn 0.6s ease';
            }, 10);
        }, 3000);
    }
}

// Animate Hero Stats
function animateHeroStats() {
    const stats = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const stat = entry.target;
                const target = stat.textContent;
                const number = parseInt(target.replace(/\D/g, ''));
                const suffix = target.replace(/[0-9]/g, '');
                
                let current = 0;
                const increment = number / 50;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= number) {
                        current = number;
                        clearInterval(timer);
                    }
                    stat.textContent = Math.floor(current) + suffix;
                }, 30);
                
                observer.unobserve(stat);
            }
        });
    });
    
    stats.forEach(stat => observer.observe(stat));
}

// Add floating animation to hero elements
function addFloatingAnimation() {
    const heroElements = document.querySelectorAll('.hero-badge, .overlay-badge');
    
    heroElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            element.style.animation = 'float 1s ease-in-out';
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.animation = '';
        });
    });
}

// Daily Content System
function initializeDailyContent() {
    // Set up daily deals based on day of week
    const dayBasedDeals = {
        0: [1, 3, 5], // Sunday
        1: [2, 4, 6], // Monday
        2: [1, 7, 8], // Tuesday
        3: [3, 5, 9], // Wednesday
        4: [2, 6, 10], // Thursday
        5: [1, 4, 7], // Friday
        6: [3, 8, 9]  // Saturday
    };
    
    dailyDeals = dayBasedDeals[currentDay].map(id => 
        products.find(p => p.id === id)
    ).filter(p => p);
    
    // Set up daily promotions
    dailyPromotions = [
        { type: 'flash', discount: 20, duration: '2 hours', products: [1, 2] },
        { type: 'bundle', discount: 15, duration: 'Today only', products: [3, 4] },
        { type: 'weekend', discount: 25, duration: 'Weekend special', products: [5, 6] }
    ];
    
    // Set up seasonal themes
    const month = new Date().getMonth();
    seasonalThemes = {
        0: 'Winter Sale', // January
        1: 'New Year Deals', // February
        2: 'Spring Collection', // March
        3: 'Easter Special', // April
        4: 'Summer Kickoff', // May
        5: 'Mid-Year Sale', // June
        6: 'Summer Festival', // July
        7: 'Back to School', // August
        8: 'Fall Harvest', // September
        9: 'Halloween Special', // October
        10: 'Thanksgiving Deals', // November
        11: 'Holiday Season' // December
    };
    
    // Select random featured products
    featuredProducts = products.slice(0, 6).sort(() => Math.random() - 0.5).slice(0, 3);
}

function updateDailyElements() {
    // Update hero section with daily content
    updateHeroDailyContent();
    
    // Update deals section with daily deals
    updateDailyDeals();
    
    // Add daily banners
    addDailyBanners();
    
    // Update product recommendations
    updateDailyRecommendations();
    
    // Add countdown timers for flash sales
    addCountdownTimers();
    
    // Update seasonal theme
    updateSeasonalTheme();
}

function updateHeroDailyContent() {
    const heroBadge = document.querySelector('.hero-badge span');
    const heroHeading = document.querySelector('.hero-content h1');
    const heroDescription = document.querySelector('.hero-content p');
    
    if (heroBadge && heroHeading && heroDescription) {
        const dayNames = ['Sunday Special', 'Monday Madness', 'Tuesday Treats', 'Wednesday Wonders', 'Thursday Thrills', 'Friday Fiesta', 'Saturday Spectacular'];
        const currentTheme = seasonalThemes[new Date().getMonth()];
        
        heroBadge.textContent = dayNames[currentDay] + ' - ' + currentTheme;
        
        // Rotate hero content daily
        const heroMessages = [
            { heading: 'Discover Today\'s Exclusive Deals', desc: 'Limited time offers just for you! Shop now and save big.' },
            { heading: 'Flash Sale Alert!', desc: 'Huge discounts on selected items. Don\'t miss out!' },
            { heading: 'Daily Deals Await', desc: 'New deals every day. Check back tomorrow for more!' },
            { heading: 'Special Sunday Offers', desc: 'Weekend special prices on your favorite items.' },
            { heading: 'Monday Must-Haves', desc: 'Start your week with amazing deals and savings.' },
            { heading: 'Tuesday Treasure Hunt', desc: 'Find hidden gems at unbeatable prices.' },
            { heading: 'Wednesday Winners', desc: 'Mid-week deals you can\'t resist!' }
        ];
        
        const todayMessage = heroMessages[currentDay];
        heroHeading.textContent = todayMessage.heading;
        heroDescription.textContent = todayMessage.desc;
    }
}

function updateDailyDeals() {
    const dealsGrid = document.getElementById('dealsGrid');
    if (!dealsGrid) return;
    
    // Clear existing deals
    dealsGrid.innerHTML = '';
    
    // Add daily deals with enhanced styling
    dailyDeals.forEach((deal, index) => {
        const dealCard = createDailyDealCard(deal, index);
        dealsGrid.appendChild(dealCard);
    });
    
    // Add flash sale banner if applicable
    if (currentDay === 0 || currentDay === 6) { // Weekend
        addFlashSaleBanner();
    }
}

function createDailyDealCard(product, index) {
    const card = document.createElement('div');
    card.className = 'deal-card daily-deal';
    card.style.animationDelay = `${index * 0.1}s`;
    
    const discountedPrice = (product.price * (1 - (product.discount + 10) / 100)).toFixed(2);
    
    card.innerHTML = `
        <div class="deal-timer">Daily Deal - ${currentDay === 0 ? 'Sunday' : currentDay === 6 ? 'Saturday' : 'Weekday'}</div>
        <div class="deal-image">
            <img src="${product.image}" alt="${product.name}">
            <div class="deal-badge">-${product.discount + 10}%</div>
        </div>
        <div class="deal-info">
            <h3>${product.name}</h3>
            <div class="deal-price">
                <span class="current-price">Rs ${discountedPrice}</span>
                <span class="original-price">Rs ${product.price}</span>
            </div>
            <div class="deal-savings">Save Rs ${(product.price - discountedPrice).toFixed(2)}</div>
            <button class="btn btn-primary" onclick="addToCart(${product.id})">
                <i class="fas fa-shopping-cart"></i> Add to Cart
            </button>
        </div>
    `;
    
    return card;
}

function addDailyBanners() {
    const heroSection = document.querySelector('.hero');
    if (!heroSection) return;
    
    // Add daily announcement banner
    const banner = document.createElement('div');
    banner.className = 'daily-banner';
    banner.innerHTML = `
        <div class="banner-content">
            <i class="fas fa-bolt"></i>
            <span class="banner-text">Today's Special: Extra 10% off on all daily deals!</span>
            <button class="banner-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    heroSection.appendChild(banner);
}

function updateDailyRecommendations() {
    // Add recommended products section
    const productsSection = document.querySelector('.products');
    if (!productsSection) return;
    
    const recommendationsDiv = document.createElement('div');
    recommendationsDiv.className = 'daily-recommendations';
    recommendationsDiv.innerHTML = `
        <div class="section-header">
            <h3>Today's Picks For You</h3>
            <p>Handpicked based on today's trends</p>
        </div>
        <div class="recommendations-grid">
            ${featuredProducts.map(product => `
                <div class="recommendation-card">
                    <img src="${product.image}" alt="${product.name}">
                    <h4>${product.name}</h4>
                    <div class="price">Rs ${product.price}</div>
                    <button class="btn btn-outline" onclick="addToCart(${product.id})">
                        Quick Add
                    </button>
                </div>
            `).join('')}
        </div>
    `;
    
    productsSection.appendChild(recommendationsDiv);
}

function addCountdownTimers() {
    // Add countdown timer for flash sales
    const dealsSection = document.querySelector('.deals');
    if (!dealsSection) return;
    
    const timerDiv = document.createElement('div');
    timerDiv.className = 'countdown-timer';
    timerDiv.innerHTML = `
        <div class="timer-content">
            <h4>Flash Sale Ends In:</h4>
            <div class="timer-display">
                <span class="time-unit" id="hours">00</span>
                <span class="time-separator">:</span>
                <span class="time-unit" id="minutes">00</span>
                <span class="time-separator">:</span>
                <span class="time-unit" id="seconds">00</span>
            </div>
        </div>
    `;
    
    dealsSection.insertBefore(timerDiv, dealsSection.querySelector('.deals-grid'));
    
    // Start countdown
    startCountdown();
}

function startCountdown() {
    const endTime = new Date();
    endTime.setHours(23, 59, 59); // End of today
    
    function updateTimer() {
        const now = new Date();
        const timeLeft = endTime - now;
        
        if (timeLeft > 0) {
            const hours = Math.floor(timeLeft / (1000 * 60 * 60));
            const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
            
            document.getElementById('hours').textContent = String(hours).padStart(2, '0');
            document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
            document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
        } else {
            // Reset for next day
            initializeDailyContent();
            updateDailyElements();
        }
    }
    
    setInterval(updateTimer, 1000);
    updateTimer(); // Initial call
}

function updateSeasonalTheme() {
    const month = new Date().getMonth();
    const currentTheme = seasonalThemes[month];
    
    // Add seasonal banner to header
    const header = document.querySelector('.top-nav');
    if (header) {
        const seasonalBanner = document.createElement('div');
        seasonalBanner.className = 'seasonal-banner';
        seasonalBanner.innerHTML = `
            <div class="seasonal-content">
                <i class="fas fa-snowflake"></i>
                <span>${currentTheme} - Limited Time Offers!</span>
                <i class="fas fa-gift"></i>
            </div>
        `;
        header.appendChild(seasonalBanner);
    }
    
    // Update body class for seasonal styling
    document.body.className = document.body.className + ` season-${month}`;
}

function addFlashSaleBanner() {
    const dealsSection = document.querySelector('.deals');
    if (!dealsSection) return;
    
    const flashBanner = document.createElement('div');
    flashBanner.className = 'flash-sale-banner';
    flashBanner.innerHTML = `
        <div class="flash-content">
            <div class="flash-icon">
                <i class="fas fa-bolt"></i>
            </div>
            <div class="flash-text">
                <h3>FLASH SALE!</h3>
                <p>Up to 40% off on selected items - Limited time only!</p>
            </div>
            <div class="flash-timer" id="flashTimer">
                Ends in: <span>02:00:00</span>
            </div>
        </div>
    `;
    
    dealsSection.insertBefore(flashBanner, dealsSection.querySelector('.deals-grid'));
}

// Load Products
function loadProducts() {
    const productsGrid = document.getElementById('productsGrid');
    const filteredProducts = filterAndSortProducts();
    
    productsGrid.innerHTML = '';
    
    filteredProducts.forEach((product, index) => {
        const productCard = createProductCard(product);
        productCard.style.animationDelay = `${index * 0.1}s`;
        productsGrid.appendChild(productCard);
    });
}

// Create Product Card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const discountedPrice = product.discount > 0 
        ? (product.price * (1 - product.discount / 100)).toFixed(2)
        : product.price;
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
            ${product.discount > 0 ? `<div class="product-badge">-${product.discount}%</div>` : ''}
            ${!product.inStock ? '<div class="product-badge" style="background: #666;">Out of Stock</div>' : ''}
        </div>
        <div class="product-info">
            <div class="product-category">${product.category}</div>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-rating">
                <div class="stars">${generateStars(product.rating)}</div>
                <span class="rating-count">(${product.rating})</span>
            </div>
            <div class="product-price">
                <span class="price">Rs ${discountedPrice}</span>
                ${product.discount > 0 ? `<span class="old-price">Rs ${product.price}</span>` : ''}
            </div>
            <div class="product-buttons">
                <button class="add-to-cart" onclick="addToCart(${product.id})" 
                        ${!product.inStock ? 'disabled' : ''}>
                    ${product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </button>
                <button class="view-details" onclick="showProductDetails(${product.id})">
                    View Details
                </button>
            </div>
        </div>
    `;
    
    return card;
}

// Generate Star Rating
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (halfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    for (let i = fullStars + (halfStar ? 1 : 0); i < 5; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Filter and Sort Products
function filterAndSortProducts() {
    let filtered = currentFilter === 'all' 
        ? products 
        : products.filter(p => p.category === currentFilter);
    
    // Apply search filter
    const searchValue = document.getElementById('searchInput').value.toLowerCase();
    if (searchValue) {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchValue) ||
            p.description.toLowerCase().includes(searchValue)
        );
    }
    
    // Apply sorting
    filtered.sort((a, b) => {
        switch (currentSort) {
            case 'name':
                return a.name.localeCompare(b.name);
            case 'price-low':
                return a.price - b.price;
            case 'price-high':
                return b.price - a.price;
            case 'rating':
                return b.rating - a.rating;
            default:
                return 0;
        }
    });
    
    return filtered;
}

// Load Deals
function loadDeals() {
    const dealsGrid = document.getElementById('dealsGrid');
    if (!dealsGrid) {
        console.error('Deals grid not found');
        return;
    }
    
    const deals = products.filter(p => p.discount > 0);
    console.log('Found deals:', deals.length, deals);
    
    dealsGrid.innerHTML = '';
    
    if (deals.length === 0) {
        dealsGrid.innerHTML = `
            <div class="no-deals-message" style="grid-column: 1 / -1; text-align: center; padding: 60px 20px;">
                <i class="fas fa-tag" style="font-size: 48px; color: #667eea; margin-bottom: 20px;"></i>
                <h3 style="color: #333; margin-bottom: 10px;">No Hot Deals Available</h3>
                <p style="color: #666; margin-bottom: 20px;">Check back soon for amazing deals and discounts!</p>
                <button class="btn btn-primary" onclick="scrollToSection('products')">
                    <i class="fas fa-shopping-bag"></i> Shop All Products
                </button>
            </div>
        `;
        return;
    }
    
    deals.forEach((deal, index) => {
        const dealCard = createDealCard(deal);
        dealCard.style.animationDelay = `${index * 0.1}s`;
        dealsGrid.appendChild(dealCard);
    });
}

// Create Deal Card
function createDealCard(product) {
    const card = document.createElement('div');
    card.className = 'deal-card';
    
    const discountedPrice = (product.price * (1 - product.discount / 100)).toFixed(2);
    
    card.innerHTML = `
        <div class="deal-timer">Limited Time</div>
        <div class="deal-discount">-${product.discount}% OFF</div>
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-price">
                <span class="price">Rs ${discountedPrice}</span>
                <span class="old-price">Rs ${product.price}</span>
            </div>
            <button class="add-to-cart" onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `;
    
    return card;
}

// Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product || !product.inStock) return;
    
    // Find the button and add animation
    const button = document.querySelector(`button[onclick="addToCart(${productId})"]`);
    if (button) {
        button.classList.add('animate-bounceIn');
        button.disabled = true;
        
        // Add rotating cart icon
        const originalContent = button.innerHTML;
        button.innerHTML = '<i class="fas fa-spinner animate-rotate"></i> Adding...';
        
        setTimeout(() => {
            button.classList.remove('animate-bounceIn');
            button.disabled = false;
            button.innerHTML = originalContent;
        }, 800);
    }
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCart();
    
    // Animate cart count
    const cartCount = document.getElementById('cartCount');
    cartCount.classList.add('animate-bounceIn');
    setTimeout(() => {
        cartCount.classList.remove('animate-bounceIn');
    }, 800);
    
    showNotification(`${product.name} added to cart!`, 'success');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCart();
    }
}

function updateCart() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartCount.textContent = totalItems;
    cartTotal.textContent = `Rs ${totalPrice.toFixed(2)}`;
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
                <button class="btn btn-primary" onclick="scrollToSection('products')">Continue Shopping</button>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">Rs ${item.price}</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="quantity-btn" onclick="removeFromCart(${item.id})" style="margin-left: auto;">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
    }
    
    saveCartToStorage();
}

function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    cartSidebar.classList.toggle('active');
}

// Generate Unique Order ID
function generateOrderId() {
    const orderId = `ORD-${orderIdCounter}`;
    orderIdCounter++;
    return orderId;
}

// Create Order
function createOrder() {
    const orderId = generateOrderId();
    
    // Safely get user information with fallbacks
    const userId = currentUser && currentUser.id ? currentUser.id : 1;
    const userEmail = currentUser && currentUser.email ? currentUser.email : 'guest@example.com';
    
    const order = {
        id: orderId,
        userId: userId,
        userEmail: userEmail,
        items: [...cart],
        totalAmount: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        subtotal: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        shipping: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) > 1000 ? 0 : 50,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + (cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) > 1000 ? 0 : 50),
        orderDate: new Date().toISOString(),
        status: 'Processing',
        trackingNumber: `TRK-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
    };
    
    // Store order
    orders.push(order);
    
    // Save orders to localStorage
    localStorage.setItem('orders', JSON.stringify(orders));
    
    return order;
}

function checkout() {
    if (!currentUser) {
        showNotification('Please login to checkout');
        openModal('loginModal');
        return;
    }
    
    if (cart.length === 0) {
        showNotification('Your cart is empty');
        return;
    }
    
    // Show payment modal instead of direct checkout
    showPaymentModal();
}

// Payment Functions
let selectedPaymentMethod = null;

function showPaymentModal() {
    // Populate order summary
    populatePaymentSummary();
    
    // Show payment modal
    openModal('paymentModal');
}

function populatePaymentSummary() {
    const summaryItems = document.getElementById('paymentSummaryItems');
    const subtotal = document.getElementById('paymentSubtotal');
    const shipping = document.getElementById('paymentShipping');
    const total = document.getElementById('paymentTotal');
    
    // Clear existing items
    summaryItems.innerHTML = '';
    
    // Add cart items to summary
    cart.forEach(item => {
        const summaryItem = document.createElement('div');
        summaryItem.className = 'summary-item';
        summaryItem.innerHTML = `
            <div class="summary-item-info">
                <div class="summary-item-name">${item.name}</div>
                <div class="summary-item-quantity">Quantity: ${item.quantity}</div>
            </div>
            <div class="summary-item-price">Rs ${(item.price * item.quantity).toFixed(2)}</div>
        `;
        summaryItems.appendChild(summaryItem);
    });
    
    // Calculate totals
    const subtotalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shippingAmount = subtotalAmount > 1000 ? 0 : 50; // Free shipping over Rs 1000
    const totalAmount = subtotalAmount + shippingAmount;
    
    // Update totals
    subtotal.textContent = `Rs ${subtotalAmount.toFixed(2)}`;
    shipping.textContent = `Rs ${shippingAmount.toFixed(2)}`;
    total.textContent = `Rs ${totalAmount.toFixed(2)}`;
}

function selectPaymentMethod(method) {
    // Update selected method
    selectedPaymentMethod = method;
    
    // Update UI
    document.querySelectorAll('.payment-option').forEach(option => {
        option.classList.remove('selected');
    });
    
    // Add selected class to clicked option
    event.currentTarget.classList.add('selected');
    
    // Check the radio button
    document.getElementById(method + 'Option').checked = true;
    
    // Hide all payment forms
    document.querySelectorAll('.payment-form').forEach(form => {
        form.style.display = 'none';
    });
    
    // Show relevant payment form
    document.getElementById(method + 'Form').style.display = 'block';
    document.getElementById('paymentDetailsForm').style.display = 'block';
    
    // Enable pay button
    document.getElementById('payNowBtn').disabled = false;
}

function processPayment() {
    if (!selectedPaymentMethod) {
        showNotification('Please select a payment method', 'error');
        return;
    }
    
    // Validate card details if credit card is selected
    if (selectedPaymentMethod === 'creditcard') {
        const cardNumber = document.getElementById('cardNumber').value;
        const cardExpiry = document.getElementById('cardExpiry').value;
        const cardCvv = document.getElementById('cardCvv').value;
        const cardName = document.getElementById('cardName').value;
        
        if (!cardNumber || !cardExpiry || !cardCvv || !cardName) {
            showNotification('Please fill in all card details', 'error');
            return;
        }
        
        // Basic card validation
        if (cardNumber.replace(/\s/g, '').length < 16) {
            showNotification('Please enter a valid card number', 'error');
            return;
        }
    }
    
    // Check if payment has been completed for methods that require actual payment
    if (selectedPaymentMethod === 'upi' || selectedPaymentMethod === 'paypal' || selectedPaymentMethod === 'creditcard') {
        // Show payment not completed error
        const paymentMethodNames = {
            'upi': 'UPI',
            'paypal': 'PayPal',
            'creditcard': 'Credit/Debit Card'
        };
        
        showNotification(`Payment has not been done yet. Please complete the ${paymentMethodNames[selectedPaymentMethod]} payment first.`, 'error');
        
        // Show alert with more details
        alert(`Payment Required!\n\nYou have selected ${paymentMethodNames[selectedPaymentMethod]} as your payment method, but the payment has not been completed yet.\n\nPlease complete the payment through ${paymentMethodNames[selectedPaymentMethod]} before proceeding with your order.\n\nFor Cash on Delivery (COD), no upfront payment is required.`);
        
        return;
    }
    
    // Only COD can proceed without actual payment
    if (selectedPaymentMethod === 'cod') {
        // Simulate order processing
        showNotification('Processing your order...', 'info');
        
        // Create order data
        const order = createOrder();
        order.paymentMethod = selectedPaymentMethod;
        order.paymentStatus = 'pending';
        
        // Safely get user ID
        let userId = 1; // Default guest user ID
        if (currentUser && currentUser.id) {
            userId = parseInt(currentUser.id);
        }
        if (isNaN(userId) || userId <= 0) {
            userId = 1; // Fallback to default
        }
        
        // Get user address safely
        const userAddress = (currentUser && currentUser.address) ? currentUser.address : 'Not provided';
        
        // Prepare order data for database
        const orderData = {
            user_id: userId,
            order_number: order.id,
            total_amount: order.total,
            subtotal: order.subtotal,
            shipping_cost: order.shipping,
            discount_amount: 0,
            status: 'pending',
            payment_method: selectedPaymentMethod,
            payment_status: 'pending',
            shipping_address: userAddress,
            billing_address: userAddress,
            items: order.items.map(item => ({
                product_id: item.id,
                name: item.name,
                image: item.image,
                quantity: item.quantity,
                price: item.price,
                discount: item.discount || 0,
                total_price: item.price * item.quantity
            }))
        };
        
        // Debug log
        console.log('Order data prepared:', orderData);
        console.log('User ID being sent:', userId);
        console.log('Current user:', currentUser);
        
        // Save order to database
        saveOrderToDatabase(orderData, order);
    }
}

// Function to save order to database
function saveOrderToDatabase(orderData, order) {
    console.log('Sending order to API:', orderData);
    
    fetch('api/save_order.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(orderData)
    })
    .then(response => {
        console.log('Response status:', response.status);
        if (!response.ok) {
            throw new Error('HTTP error! Status: ' + response.status);
        }
        return response.text().then(text => {
            console.log('Raw response:', text);
            try {
                return JSON.parse(text);
            } catch (e) {
                console.error('JSON parse error:', e);
                throw new Error('Invalid JSON response from server: ' + text.substring(0, 200));
            }
        });
    })
    .then(data => {
        if (data.success) {
            console.log('Order saved to database:', data);
            
            // Close payment modal
            closeModal('paymentModal');
            
            // Show order confirmation
            showOrderConfirmation(order);
            
            // Clear cart
            cart = [];
            updateCart();
            toggleCart();
            
            // Reset payment method
            selectedPaymentMethod = null;
            
            showNotification('Order placed successfully! Pay on delivery.', 'success');
        } else {
            console.error('Error saving order:', data.message);
            showNotification('Error saving order: ' + data.message, 'error');
        }
    })
    .catch(error => {
        console.error('Full error:', error);
        showNotification('Error: ' + error.message, 'error');
        alert('Error saving order: ' + error.message + '\n\nPlease check the browser console (F12) for more details.');
    });
}

// Function to get user orders from database
function getUserOrdersFromDatabase(userId) {
    return fetch(`api/get_user_orders.php?user_id=${userId}`)
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                console.log('User orders retrieved:', data.orders);
                return data.orders;
            } else {
                console.error('Error getting orders:', data.message);
                return [];
            }
        })
        .catch(error => {
            console.error('Error:', error);
            return [];
        });
}

// Card formatting functions
function formatCardNumber(input) {
    let value = input.value.replace(/\s/g, '');
    let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
    input.value = formattedValue;
}

function formatCardExpiry(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.slice(0, 2) + '/' + value.slice(2, 4);
    }
    input.value = value;
}

// Add event listeners for card formatting
document.addEventListener('DOMContentLoaded', function() {
    // Card number formatting
    const cardNumberInput = document.getElementById('cardNumber');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function() {
            formatCardNumber(this);
        });
    }
    
    // Card expiry formatting
    const cardExpiryInput = document.getElementById('cardExpiry');
    if (cardExpiryInput) {
        cardExpiryInput.addEventListener('input', function() {
            formatCardExpiry(this);
        });
    }
    
    // CVV validation (numbers only)
    const cardCvvInput = document.getElementById('cardCvv');
    if (cardCvvInput) {
        cardCvvInput.addEventListener('input', function() {
            this.value = this.value.replace(/\D/g, '');
        });
    }
});

// Authentication Functions
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Simple validation (in real app, this would be server-side)
    if (email && password) {
        // Generate a unique user ID based on email (consistent for same email)
        const userId = Math.abs(email.split('').reduce((a,b)=>{a=((a<<5)-a)+b.charCodeAt(0);return a&a},0)) % 100000 + 1;
        
        currentUser = {
            id: userId,
            email: email,
            name: email.split('@')[0],
            address: ''
        };
        
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateAuthUI();
        closeModal('loginModal');
        showNotification('Login successful!');
    }
}

function handleRegister(event) {
    event.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match');
        return;
    }
    
    // Simple validation (in real app, this would be server-side)
    if (name && email && password) {
        // Generate a unique user ID based on email (consistent for same email)
        const userId = Math.abs(email.split('').reduce((a,b)=>{a=((a<<5)-a)+b.charCodeAt(0);return a&a},0)) % 100000 + 1;
        
        currentUser = {
            id: userId,
            name: name,
            email: email,
            address: ''
        };
        
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateAuthUI();
        closeModal('registerModal');
        showNotification('Registration successful!');
    }
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateAuthUI();
    showNotification('Logged out successfully!');
}

function checkAuthStatus() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateAuthUI();
    }
}

function updateAuthUI() {
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const profileBtn = document.getElementById('profileBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    
    if (currentUser) {
        loginBtn.style.display = 'none';
        registerBtn.style.display = 'none';
        profileBtn.style.display = 'inline-flex';
        logoutBtn.style.display = 'inline-flex';
        profileBtn.innerHTML = `<i class="fas fa-user"></i> ${currentUser.name}`;
    } else {
        loginBtn.style.display = 'inline-flex';
        registerBtn.style.display = 'inline-flex';
        profileBtn.style.display = 'none';
        logoutBtn.style.display = 'none';
    }
}

// Order Tracking
function trackOrder() {
    const orderNumber = document.getElementById('orderNumber').value.trim();
    
    if (!orderNumber) {
        showNotification('Please enter an order number', 'error');
        return;
    }
    
    // Check if order exists in our orders array
    const order = orders.find(o => o.id === orderNumber || o.trackingNumber === orderNumber);
    const trackingResult = document.getElementById('trackingResult');
    
    if (order) {
        // Show actual order details
        trackingResult.innerHTML = `
            <h3>Order Found!</h3>
            <div class="order-tracking-details">
                <div class="tracking-info">
                    <div class="info-row">
                        <label>Order ID:</label>
                        <span>${order.id}</span>
                    </div>
                    <div class="info-row">
                        <label>Tracking Number:</label>
                        <span>${order.trackingNumber}</span>
                    </div>
                    <div class="info-row">
                        <label>Status:</label>
                        <span class="status-badge ${order.status.toLowerCase()}">${order.status}</span>
                    </div>
                    <div class="info-row">
                        <label>Total Amount:</label>
                        <span>Rs ${order.totalAmount.toFixed(2)}</span>
                    </div>
                    <div class="info-row">
                        <label>Order Date:</label>
                        <span>${new Date(order.orderDate).toLocaleDateString()}</span>
                    </div>
                </div>
                <div class="tracking-timeline">
                    <div class="tracking-step completed">
                        <i class="fas fa-check"></i>
                        <span>Order Placed</span>
                    </div>
                    <div class="tracking-step completed">
                        <i class="fas fa-check"></i>
                        <span>Order Confirmed</span>
                    </div>
                    <div class="tracking-step ${order.status === 'Processing' ? 'active' : 'completed'}">
                        <i class="fas fa-box"></i>
                        <span>Processing</span>
                    </div>
                    <div class="tracking-step ${order.status === 'Shipped' ? 'active' : order.status === 'Delivered' ? 'completed' : ''}">
                        <i class="fas fa-truck"></i>
                        <span>Shipped</span>
                    </div>
                    <div class="tracking-step ${order.status === 'Delivered' ? 'active' : ''}">
                        <i class="fas fa-home"></i>
                        <span>Delivered</span>
                    </div>
                </div>
            </div>
        `;
    } else {
        // Show not found message
        trackingResult.innerHTML = `
            <div class="order-not-found">
                <i class="fas fa-exclamation-triangle"></i>
                <h3>Order Not Found</h3>
                <p>No order found with the number: <strong>${orderNumber}</strong></p>
                <p>Please check your order number and try again.</p>
            </div>
        `;
    }
    
    trackingResult.style.display = 'block';
    trackingResult.scrollIntoView({ behavior: 'smooth' });
}

// Show Order Confirmation
function showOrderConfirmation(order) {
    const confirmationModal = document.createElement('div');
    confirmationModal.className = 'modal active';
    confirmationModal.id = 'orderConfirmationModal';
    confirmationModal.innerHTML = `
        <div class="modal-content order-confirmation-content">
            <div class="modal-header">
                <h2>Order Confirmed! Thank You!</h2>
                <button class="close-modal" onclick="closeModal('orderConfirmationModal')">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <div class="order-success-icon">
                    <i class="fas fa-check-circle"></i>
                </div>
                <div class="order-details">
                    <h3>Order Details</h3>
                    <div class="order-info">
                        <div class="info-item">
                            <label>Order ID:</label>
                            <span class="order-id">${order.id}</span>
                        </div>
                        <div class="info-item">
                            <label>Tracking Number:</label>
                            <span class="tracking-number">${order.trackingNumber}</span>
                        </div>
                        <div class="info-item">
                            <label>Total Amount:</label>
                            <span class="order-total">Rs ${order.totalAmount.toFixed(2)}</span>
                        </div>
                        <div class="info-item">
                            <label>Order Date:</label>
                            <span class="order-date">${new Date(order.orderDate).toLocaleDateString()}</span>
                        </div>
                        <div class="info-item">
                            <label>Status:</label>
                            <span class="order-status">${order.status}</span>
                        </div>
                    </div>
                    <div class="order-items-summary">
                        <h4>Items Ordered:</h4>
                        ${order.items.map(item => `
                            <div class="order-item-summary">
                                <span>${item.name} x ${item.quantity}</span>
                                <span>Rs ${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        `).join('')}
                    </div>
                    <div class="order-actions">
                        <p class="track-info">Use your Order ID to track your order anytime!</p>
                        <button class="btn btn-primary" onclick="closeModal('orderConfirmationModal'); scrollToSection('track-order')">
                            <i class="fas fa-search"></i> Track Order
                        </button>
                        <button class="btn btn-outline" onclick="closeModal('orderConfirmationModal')">
                            Continue Shopping
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(confirmationModal);
}

// Customer Support
function handleSupport(event) {
    event.preventDefault();
    
    const name = document.getElementById('supportName').value;
    const email = document.getElementById('supportEmail').value;
    const subject = document.getElementById('supportSubject').value;
    const message = document.getElementById('supportMessage').value;
    
    // Here you would typically send this to a server
    showNotification('Message sent successfully! We\'ll respond within 24 hours.');
    
    // Reset form
    document.getElementById('supportForm').reset();
}

// Search Functions
function searchProducts() {
    const searchInput = document.getElementById('searchInput');
    const searchValue = searchInput.value.trim();
    
    console.log('Search triggered with value:', searchValue);
    
    // Add search animation
    searchInput.classList.add('animate-shake');
    setTimeout(() => {
        searchInput.classList.remove('animate-shake');
    }, 500);
    
    // Show loading state
    const productsGrid = document.getElementById('productsGrid');
    if (productsGrid) {
        productsGrid.style.opacity = '0.5';
        productsGrid.style.transform = 'scale(0.95)';
    }
    
    setTimeout(() => {
        loadProducts();
        if (productsGrid) {
            productsGrid.style.opacity = '1';
            productsGrid.style.transform = 'scale(1)';
        }
        
        if (searchValue && document.querySelectorAll('.product-card').length === 0) {
            showNotification('No products found for your search', 'warning');
        } else if (searchValue) {
            const resultCount = document.querySelectorAll('.product-card').length;
            showNotification(`Found ${resultCount} product${resultCount !== 1 ? 's' : ''}`, 'info');
        }
    }, 300);
}

function filterByCategory(category) {
    currentFilter = category;
    
    // Update filter tabs with animation
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.category === category) {
            tab.classList.add('animate-bounceIn');
            setTimeout(() => {
                tab.classList.add('active');
                tab.classList.remove('animate-bounceIn');
            }, 400);
        }
    });
    
    // Show loading animation
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.style.opacity = '0.5';
    productsGrid.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        loadProducts();
        productsGrid.style.opacity = '1';
        productsGrid.style.transform = 'scale(1)';
        
        // Show notification for filter
        const categoryName = category.charAt(0).toUpperCase() + category.slice(1);
        const resultCount = document.querySelectorAll('.product-card').length;
        showNotification(`${categoryName === 'All' ? 'All products' : categoryName}: ${resultCount} items`, 'info');
    }, 300);
    
    scrollToSection('products');
}

// Product Details Functions
let currentProduct = null;

function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    currentProduct = product;
    
    // Update modal content
    document.getElementById('productDetailsTitle').textContent = 'Product Details';
    document.getElementById('productDetailsImage').src = product.image;
    document.getElementById('productDetailsImage').alt = product.name;
    document.getElementById('productDetailsCategory').textContent = product.category;
    document.getElementById('productDetailsName').textContent = product.name;
    document.getElementById('productDetailsDescription').textContent = product.description;
    
    // Update rating
    const ratingElement = document.getElementById('productDetailsRating');
    ratingElement.innerHTML = `
        <div class="stars">${generateStars(product.rating)}</div>
        <span class="rating-count">(${product.rating})</span>
    `;
    
    // Update price
    const discountedPrice = product.discount > 0 
        ? (product.price * (1 - product.discount / 100)).toFixed(2)
        : product.price;
    
    const priceElement = document.getElementById('productDetailsPrice');
    priceElement.innerHTML = `
        <span class="price">Rs ${discountedPrice}</span>
        ${product.discount > 0 ? `<span class="old-price">Rs ${product.price}</span>` : ''}
    `;
    
    // Update stock status
    const stockElement = document.getElementById('productDetailsStock');
    stockElement.textContent = product.inStock ? 'In Stock' : 'Out of Stock';
    stockElement.className = `product-details-stock ${product.inStock ? 'in-stock' : 'out-of-stock'}`;
    
    // Show modal
    openModal('productDetailsModal');
    
    // Add animation
    const modalContent = document.querySelector('.product-details-content');
    modalContent.style.animation = 'bounceIn 0.6s ease-out';
}

function addToCartFromDetails() {
    if (!currentProduct) return;
    
    addToCart(currentProduct.id);
    closeModal('productDetailsModal');
    showNotification(`${currentProduct.name} added to cart!`, 'success');
}

// Utility Functions
function scrollToSection(sectionId) {
    console.log('Scrolling to section:', sectionId);
    const section = document.getElementById(sectionId);
    if (section) {
        console.log('Section found:', section);
        section.scrollIntoView({ behavior: 'smooth' });
    } else {
        console.error('Section not found:', sectionId);
    }
}

function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

function switchModal(closeModalId, openModalId) {
    closeModal(closeModalId);
    openModal(openModalId);
}

function toggleFAQ(element) {
    const faqItem = element.parentElement;
    const isActive = faqItem.classList.contains('active');
    
    console.log('FAQ toggle triggered, current state:', isActive);
    
    // Close all FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Open clicked item if it wasn't active
    if (!isActive) {
        faqItem.classList.add('active');
        console.log('FAQ item opened');
    } else {
        console.log('FAQ item closed');
    }
}

function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    const colors = {
        success: 'linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)',
        error: 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)',
        warning: 'linear-gradient(135deg, #f39c12 0%, #e67e22 100%)',
        info: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colors[type]};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideInRight 0.3s ease, bounceIn 0.8s ease-out;
        max-width: 300px;
        font-weight: 500;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Add hover effect
    notification.addEventListener('mouseenter', () => {
        notification.style.transform = 'scale(1.05)';
        notification.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.3)';
    });
    
    notification.addEventListener('mouseleave', () => {
        notification.style.transform = 'scale(1)';
        notification.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2)';
    });
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Local Storage Functions
function saveCartToStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCart();
    }
}

// Setup Event Listeners
function setupEventListeners() {
    // Cart button
    document.getElementById('cartBtn').addEventListener('click', toggleCart);
    
    // Auth buttons
    document.getElementById('loginBtn').addEventListener('click', () => openModal('loginModal'));
    document.getElementById('registerBtn').addEventListener('click', () => openModal('registerModal'));
    document.getElementById('logoutBtn').addEventListener('click', logout);
    
    // Filter tabs
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            currentFilter = tab.dataset.category;
            document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            loadProducts();
        });
    });
    
    // Sort dropdown
    document.getElementById('sortSelect').addEventListener('change', (e) => {
        currentSort = e.target.value;
        loadProducts();
    });
    
    // Search input
    document.getElementById('searchInput').addEventListener('input', () => {
        loadProducts();
    });
    
    // Mobile menu toggle
    document.querySelector('.mobile-menu-toggle').addEventListener('click', () => {
        // Here you would implement mobile menu functionality
        showNotification('Mobile menu would open here');
    });
    
    // Close modals when clicking outside
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });
    
    // Newsletter form
    document.querySelector('.newsletter-form').addEventListener('submit', (e) => {
        e.preventDefault();
        showNotification('Successfully subscribed to newsletter!');
        e.target.reset();
    });
}

// Add more CSS animations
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
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
    
    @keyframes bounceIn {
        0% { transform: scale(0.3); opacity: 0; }
        50% { transform: scale(1.05); }
        70% { transform: scale(0.9); }
        100% { transform: scale(1); opacity: 1; }
    }
    
    @keyframes rotate {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
    
    .animate-shake {
        animation: shake 0.5s ease-in-out;
    }
    
    .animate-bounceIn {
        animation: bounceIn 0.8s ease-out;
    }
    
    .animate-rotate {
        animation: rotate 1s linear infinite;
    }
`;
document.head.appendChild(style);
