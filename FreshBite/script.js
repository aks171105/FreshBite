/**
 * FreshBite - Online Food Ordering Platform
 * Task ID: WD-EC-001 | Student Code: DAS-EC-001
 * Data Alcott Systems - Free Web Development Internship Online
 */

// ==================== DATA STORAGE ====================

const foodItems = [
    {
        id: 1,
        name: "Margherita Pizza",
        price: 399,
        category: "Pizza",
        restaurant: "Pizza Palace",
        restaurantId: 1,
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop",
        description: "Classic Italian pizza with fresh mozzarella, tomato sauce, and basil.",
        ingredients: ["Pizza dough", "Tomato sauce", "Mozzarella", "Fresh basil", "Olive oil"],
        nutrition: { calories: 850, protein: "32g", carbs: "98g", fat: "28g" },
        veg: true,
        vegan: false,
        glutenFree: false,
        rating: 4.8,
        reviews: 234,
        featured: true
    },
    {
        id: 2,
        name: "Chicken Burger",
        price: 249,
        category: "Burgers",
        restaurant: "Burger House",
        restaurantId: 2,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
        description: "Juicy grilled chicken patty with lettuce, tomato, and special sauce.",
        ingredients: ["Chicken patty", "Brioche bun", "Lettuce", "Tomato", "Special sauce"],
        nutrition: { calories: 620, protein: "35g", carbs: "45g", fat: "28g" },
        veg: false,
        vegan: false,
        glutenFree: false,
        rating: 4.6,
        reviews: 189,
        featured: true
    },
    {
        id: 3,
        name: "Paneer Tikka",
        price: 299,
        category: "Indian",
        restaurant: "Spice Garden",
        restaurantId: 3,
        image: "https://images.unsplash.com/photo-1565557623262-b51dbf251417?w=400&h=300&fit=crop",
        description: "Marinated cottage cheese grilled to perfection with Indian spices.",
        ingredients: ["Paneer", "Yogurt", "Spices", "Bell peppers", "Onions"],
        nutrition: { calories: 380, protein: "18g", carbs: "12g", fat: "28g" },
        veg: true,
        vegan: false,
        glutenFree: true,
        rating: 4.7,
        reviews: 156,
        featured: true
    },
    {
        id: 4,
        name: "Veg Fried Rice",
        price: 199,
        category: "Chinese",
        restaurant: "Dragon Wok",
        restaurantId: 4,
        image: "https://images.unsplash.com/photo-1603133872878-684fc097d390?w=400&h=300&fit=crop",
        description: "Wok-tossed rice with fresh vegetables and soy sauce.",
        ingredients: ["Rice", "Mixed vegetables", "Soy sauce", "Garlic", "Spring onions"],
        nutrition: { calories: 420, protein: "8g", carbs: "72g", fat: "10g" },
        veg: true,
        vegan: true,
        glutenFree: false,
        rating: 4.4,
        reviews: 98,
        featured: false
    },
    {
        id: 5,
        name: "Chicken Biryani",
        price: 349,
        category: "Indian",
        restaurant: "Spice Garden",
        restaurantId: 3,
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&h=300&fit=crop",
        description: "Aromatic basmati rice cooked with tender chicken and royal spices.",
        ingredients: ["Basmati rice", "Chicken", "Saffron", "Spices", "Fried onions"],
        nutrition: { calories: 720, protein: "42g", carbs: "68g", fat: "24g" },
        veg: false,
        vegan: false,
        glutenFree: true,
        rating: 4.9,
        reviews: 312,
        featured: true
    },
    {
        id: 6,
        name: "Caesar Salad",
        price: 229,
        category: "Salads",
        restaurant: "Green Bowl",
        restaurantId: 5,
        image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop",
        description: "Crisp romaine lettuce with parmesan, croutons, and Caesar dressing.",
        ingredients: ["Romaine lettuce", "Parmesan", "Croutons", "Caesar dressing"],
        nutrition: { calories: 280, protein: "12g", carbs: "18g", fat: "18g" },
        veg: true,
        vegan: false,
        glutenFree: false,
        rating: 4.3,
        reviews: 67,
        featured: false
    },
    {
        id: 7,
        name: "Chocolate Lava Cake",
        price: 179,
        category: "Desserts",
        restaurant: "Sweet Treats",
        restaurantId: 6,
        image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&h=300&fit=crop",
        description: "Warm chocolate cake with a molten center, served with vanilla ice cream.",
        ingredients: ["Dark chocolate", "Butter", "Eggs", "Flour", "Vanilla ice cream"],
        nutrition: { calories: 480, protein: "6g", carbs: "52g", fat: "28g" },
        veg: true,
        vegan: false,
        glutenFree: false,
        rating: 4.8,
        reviews: 145,
        featured: true
    },
    {
        id: 8,
        name: "Mango Smoothie",
        price: 149,
        category: "Beverages",
        restaurant: "Juice Bar",
        restaurantId: 7,
        image: "https://images.unsplash.com/photo-1505252585467-12604617d0f1?w=400&h=300&fit=crop",
        description: "Fresh mango blended with yogurt and honey.",
        ingredients: ["Fresh mango", "Yogurt", "Honey", "Ice"],
        nutrition: { calories: 220, protein: "4g", carbs: "48g", fat: "2g" },
        veg: true,
        vegan: false,
        glutenFree: true,
        rating: 4.5,
        reviews: 89,
        featured: false
    },
    {
        id: 9,
        name: "Fish Tacos",
        price: 329,
        category: "Mexican",
        restaurant: "Taco Fiesta",
        restaurantId: 8,
        image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=400&h=300&fit=crop",
        description: "Crispy fish with cabbage slaw and chipotle mayo in soft tortillas.",
        ingredients: ["White fish", "Tortillas", "Cabbage slaw", "Chipotle mayo", "Lime"],
        nutrition: { calories: 450, protein: "28g", carbs: "38g", fat: "22g" },
        veg: false,
        vegan: false,
        glutenFree: false,
        rating: 4.6,
        reviews: 112,
        featured: false
    },
    {
        id: 10,
        name: "Vegan Buddha Bowl",
        price: 279,
        category: "Salads",
        restaurant: "Green Bowl",
        restaurantId: 5,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
        description: "Quinoa bowl with roasted vegetables, chickpeas, and tahini dressing.",
        ingredients: ["Quinoa", "Chickpeas", "Roasted vegetables", "Tahini", "Avocado"],
        nutrition: { calories: 380, protein: "14g", carbs: "48g", fat: "16g" },
        veg: true,
        vegan: true,
        glutenFree: true,
        rating: 4.7,
        reviews: 78,
        featured: false
    },
    {
        id: 11,
        name: "Pepperoni Pizza",
        price: 449,
        category: "Pizza",
        restaurant: "Pizza Palace",
        restaurantId: 1,
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop",
        description: "Classic pepperoni pizza with extra cheese and Italian herbs.",
        ingredients: ["Pizza dough", "Tomato sauce", "Mozzarella", "Pepperoni", "Oregano"],
        nutrition: { calories: 920, protein: "38g", carbs: "88g", fat: "42g" },
        veg: false,
        vegan: false,
        glutenFree: false,
        rating: 4.7,
        reviews: 198,
        featured: false
    },
    {
        id: 12,
        name: "Butter Chicken",
        price: 379,
        category: "Indian",
        restaurant: "Spice Garden",
        restaurantId: 3,
        image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&h=300&fit=crop",
        description: "Tender chicken in rich, creamy tomato-based curry with butter and cream.",
        ingredients: ["Chicken", "Tomato", "Butter", "Cream", "Indian spices"],
        nutrition: { calories: 580, protein: "36g", carbs: "18g", fat: "38g" },
        veg: false,
        vegan: false,
        glutenFree: true,
        rating: 4.9,
        reviews: 267,
        featured: true
    }
];

const restaurants = [
    {
        id: 1,
        name: "Pizza Palace",
        cuisine: "Italian",
        rating: 4.8,
        deliveryTime: "25-35 min",
        priceRange: "mid",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=200&fit=crop",
        description: "Authentic Italian pizzas made with fresh ingredients."
    },
    {
        id: 2,
        name: "Burger House",
        cuisine: "American",
        rating: 4.6,
        deliveryTime: "20-30 min",
        priceRange: "budget",
        image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=200&fit=crop",
        description: "Gourmet burgers and crispy fries."
    },
    {
        id: 3,
        name: "Spice Garden",
        cuisine: "Indian",
        rating: 4.9,
        deliveryTime: "30-40 min",
        priceRange: "mid",
        image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=200&fit=crop",
        description: "Traditional Indian cuisine with modern twists."
    },
    {
        id: 4,
        name: "Dragon Wok",
        cuisine: "Chinese",
        rating: 4.5,
        deliveryTime: "25-35 min",
        priceRange: "budget",
        image: "https://images.unsplash.com/photo-1525755662774-4a9867ce4479?w=400&h=200&fit=crop",
        description: "Authentic Chinese wok-fried dishes."
    },
    {
        id: 5,
        name: "Green Bowl",
        cuisine: "Healthy",
        rating: 4.4,
        deliveryTime: "20-30 min",
        priceRange: "mid",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=200&fit=crop",
        description: "Fresh salads and healthy bowls."
    },
    {
        id: 6,
        name: "Sweet Treats",
        cuisine: "Desserts",
        rating: 4.7,
        deliveryTime: "15-25 min",
        priceRange: "budget",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=200&fit=crop",
        description: "Decadent desserts and pastries."
    }
];

const categories = [
    { name: "Pizza", icon: "🍕" },
    { name: "Burgers", icon: "🍔" },
    { name: "Indian", icon: "🍛" },
    { name: "Chinese", icon: "🥡" },
    { name: "Salads", icon: "🥗" },
    { name: "Desserts", icon: "🍰" },
    { name: "Beverages", icon: "🥤" },
    { name: "Mexican", icon: "🌮" }
];

const coupons = {
    FRESH50: { discount: 0.5, maxDiscount: 150, minOrder: 200, description: "50% off up to ₹150" },
    FREEDEL: { freeDelivery: true, minOrder: 499, description: "Free delivery" },
    WEEKEND100: { discount: 100, minOrder: 400, description: "Flat ₹100 off" }
};

const customerReviews = [
    { name: "Priya S.", rating: 5, comment: "Absolutely delicious! Best pizza in town.", date: "2026-01-15" },
    { name: "Rahul M.", rating: 4, comment: "Great taste, quick delivery. Will order again.", date: "2026-01-10" },
    { name: "Ananya K.", rating: 5, comment: "Fresh ingredients and perfect seasoning.", date: "2026-01-08" }
];

// ==================== STATE MANAGEMENT ====================

let cart = [];
let wishlist = [];
let orders = [];
let currentUser = null;
let appliedCoupon = null;
let currentDietFilter = 'all';
let orderCounter = 1001;

const DELIVERY_FEE = 40;

// Load from localStorage
function loadState() {
    try {
        cart = JSON.parse(localStorage.getItem('freshbite_cart')) || [];
        wishlist = JSON.parse(localStorage.getItem('freshbite_wishlist')) || [];
        orders = JSON.parse(localStorage.getItem('freshbite_orders')) || [];
        currentUser = JSON.parse(localStorage.getItem('freshbite_user')) || null;
        orderCounter = parseInt(localStorage.getItem('freshbite_orderCounter')) || 1001;
    } catch (e) {
        console.error('Error loading state:', e);
    }
}

function saveState() {
    localStorage.setItem('freshbite_cart', JSON.stringify(cart));
    localStorage.setItem('freshbite_wishlist', JSON.stringify(wishlist));
    localStorage.setItem('freshbite_orders', JSON.stringify(orders));
    localStorage.setItem('freshbite_user', JSON.stringify(currentUser));
    localStorage.setItem('freshbite_orderCounter', orderCounter.toString());
}

// ==================== UTILITY FUNCTIONS ====================

function formatPrice(price) {
    return `₹${price.toLocaleString('en-IN')}`;
}

function getDietBadge(item) {
    if (item.vegan) return { class: 'vegan', text: 'Vegan' };
    if (item.veg) return { class: 'veg', text: 'Veg' };
    return { class: 'nonveg', text: 'Non-Veg' };
}

function showToast(message) {
    const toast = document.getElementById('toast');
    document.getElementById('toastMessage').textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
    document.body.style.overflow = '';
}

// ==================== CART FUNCTIONS ====================

function addToCart(itemId, quantity = 1) {
    const item = foodItems.find(f => f.id === itemId);
    if (!item) return;

    const existingItem = cart.find(c => c.id === itemId);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ ...item, quantity });
    }

    saveState();
    updateCartUI();
    showToast(`${item.name} added to cart!`);
}

function removeFromCart(itemId) {
    cart = cart.filter(c => c.id !== itemId);
    saveState();
    updateCartUI();
    showToast('Item removed from cart');
}

function updateQuantity(itemId, change) {
    const item = cart.find(c => c.id === itemId);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
        removeFromCart(itemId);
    } else {
        saveState();
        updateCartUI();
    }
}

function getCartSubtotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

function getDeliveryFee() {
    const subtotal = getCartSubtotal();
    if (appliedCoupon?.freeDelivery || subtotal >= 499) return 0;
    return DELIVERY_FEE;
}

function getDiscount() {
    if (!appliedCoupon) return 0;
    const subtotal = getCartSubtotal();

    if (appliedCoupon.discount && appliedCoupon.discount <= 1) {
        const discount = subtotal * appliedCoupon.discount;
        return Math.min(discount, appliedCoupon.maxDiscount || discount);
    }
    if (appliedCoupon.discount) {
        return appliedCoupon.discount;
    }
    return 0;
}

function getCartTotal() {
    return getCartSubtotal() + getDeliveryFee() - getDiscount();
}

function updateCartUI() {
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('navCartCount').textContent = cartCount;

    const cartItemsEl = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    const proceedBtn = document.getElementById('proceedCheckout');

    if (cart.length === 0) {
        cartItemsEl.innerHTML = '';
        cartItemsEl.appendChild(emptyCart.cloneNode(true));
        emptyCart.style.display = 'block';
        proceedBtn.disabled = true;
    } else {
        emptyCart.style.display = 'none';
        cartItemsEl.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p>${item.restaurant}</p>
                    <div class="cart-item-actions">
                        <div class="quantity-control">
                            <button onclick="updateQuantity(${item.id}, -1)">−</button>
                            <span>${item.quantity}</span>
                            <button onclick="updateQuantity(${item.id}, 1)">+</button>
                        </div>
                        <span class="cart-item-price">${formatPrice(item.price * item.quantity)}</span>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
        proceedBtn.disabled = false;
    }

    document.getElementById('subtotal').textContent = formatPrice(getCartSubtotal());
    document.getElementById('deliveryFee').textContent = getDeliveryFee() === 0 ? 'FREE' : formatPrice(getDeliveryFee());
    document.getElementById('cartTotal').textContent = formatPrice(getCartTotal());

    const discount = getDiscount();
    const discountRow = document.getElementById('discountRow');
    if (discount > 0) {
        discountRow.style.display = 'flex';
        document.getElementById('discountAmount').textContent = `-${formatPrice(discount)}`;
    } else {
        discountRow.style.display = 'none';
    }

    updateCheckoutSummary();
}

function applyCoupon() {
    const code = document.getElementById('couponInput').value.trim().toUpperCase();
    const coupon = coupons[code];

    if (!coupon) {
        showToast('Invalid coupon code');
        return;
    }

    const subtotal = getCartSubtotal();
    if (coupon.minOrder && subtotal < coupon.minOrder) {
        showToast(`Minimum order of ${formatPrice(coupon.minOrder)} required`);
        return;
    }

    appliedCoupon = { ...coupon, code };
    saveState();
    updateCartUI();
    showToast(`Coupon ${code} applied! ${coupon.description}`);
}

// ==================== WISHLIST FUNCTIONS ====================

function toggleWishlist(itemId) {
    if (!currentUser) {
        showToast('Please login to add to wishlist');
        openModal('authModal');
        return;
    }

    const index = wishlist.indexOf(itemId);
    if (index > -1) {
        wishlist.splice(index, 1);
        showToast('Removed from wishlist');
    } else {
        wishlist.push(itemId);
        showToast('Added to wishlist');
    }

    saveState();
    renderMenu();
    renderWishlist();
}

function isInWishlist(itemId) {
    return wishlist.includes(itemId);
}

// ==================== RENDER FUNCTIONS ====================

function renderCategories() {
    const grid = document.getElementById('categoriesGrid');
    grid.innerHTML = categories.map(cat => `
        <div class="category-card" onclick="filterByCategory('${cat.name}')">
            <div class="icon">${cat.icon}</div>
            <h4>${cat.name}</h4>
        </div>
    `).join('');
}

function renderFeaturedDishes() {
    const grid = document.getElementById('featuredDishes');
    const featured = foodItems.filter(item => item.featured);
    grid.innerHTML = featured.map(item => createDishCard(item)).join('');
}

function createDishCard(item) {
    const badge = getDietBadge(item);
    return `
        <div class="dish-card" onclick="showProductDetail(${item.id})">
            <div class="dish-image">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
                <span class="diet-badge ${badge.class}">${badge.text}</span>
                <button class="wishlist-btn ${isInWishlist(item.id) ? 'active' : ''}" 
                        onclick="event.stopPropagation(); toggleWishlist(${item.id})">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
            <div class="dish-content">
                <h4>${item.name}</h4>
                <div class="dish-meta">
                    <span class="rating"><i class="fas fa-star"></i> ${item.rating}</span>
                    <span>${item.restaurant}</span>
                </div>
                <div class="dish-footer">
                    <span class="price">${formatPrice(item.price)}</span>
                    <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); addToCart(${item.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `;
}

function renderMenu() {
    const grid = document.getElementById('menuGrid');
    let filtered = [...foodItems];

    // Diet filter
    if (currentDietFilter === 'veg') {
        filtered = filtered.filter(item => item.veg && !item.vegan);
    } else if (currentDietFilter === 'nonveg') {
        filtered = filtered.filter(item => !item.veg);
    } else if (currentDietFilter === 'vegan') {
        filtered = filtered.filter(item => item.vegan);
    } else if (currentDietFilter === 'glutenfree') {
        filtered = filtered.filter(item => item.glutenFree);
    }

    // Search filter
    const searchTerm = document.getElementById('menuSearch')?.value.toLowerCase() || '';
    if (searchTerm) {
        filtered = filtered.filter(item =>
            item.name.toLowerCase().includes(searchTerm) ||
            item.category.toLowerCase().includes(searchTerm) ||
            item.restaurant.toLowerCase().includes(searchTerm)
        );
    }

    grid.innerHTML = filtered.map(item => `
        <div class="menu-card">
            <div class="menu-card-image" onclick="showProductDetail(${item.id})">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
                <span class="diet-badge ${getDietBadge(item).class}">${getDietBadge(item).text}</span>
                <button class="wishlist-btn ${isInWishlist(item.id) ? 'active' : ''}" 
                        onclick="event.stopPropagation(); toggleWishlist(${item.id})">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
            <div class="menu-card-content">
                <h4>${item.name}</h4>
                <div class="menu-meta">
                    <span class="rating"><i class="fas fa-star"></i> ${item.rating}</span>
                    <span>(${item.reviews} reviews)</span>
                </div>
                <p style="color: var(--gray); font-size: 0.9rem; margin-bottom: 12px;">
                    ${item.description.substring(0, 60)}...
                </p>
                <div class="menu-card-footer">
                    <span class="price">${formatPrice(item.price)}</span>
                    <button class="btn btn-primary btn-sm" onclick="addToCart(${item.id})">
                        <i class="fas fa-plus"></i> Add
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function renderRestaurants() {
    const grid = document.getElementById('restaurantsGrid');
    const cuisine = document.getElementById('cuisineFilter').value;
    const minRating = parseFloat(document.getElementById('ratingFilter').value);
    const priceRange = document.getElementById('priceFilter').value;

    let filtered = restaurants.filter(r => {
        if (cuisine !== 'all' && r.cuisine !== cuisine) return false;
        if (r.rating < minRating) return false;
        if (priceRange !== 'all' && r.priceRange !== priceRange) return false;
        return true;
    });

    const priceSymbols = { budget: '₹', mid: '₹₹', premium: '₹₹₹' };

    grid.innerHTML = filtered.map(r => `
        <div class="restaurant-card" onclick="filterByRestaurant(${r.id})">
            <div class="restaurant-image">
                <img src="${r.image}" alt="${r.name}" loading="lazy">
            </div>
            <div class="restaurant-content">
                <h4>${r.name}</h4>
                <p class="restaurant-cuisine">${r.cuisine} · ${r.description}</p>
                <div class="restaurant-meta">
                    <span class="rating"><i class="fas fa-star"></i> ${r.rating}</span>
                    <span><i class="fas fa-clock"></i> ${r.deliveryTime}</span>
                    <span class="price-tag">${priceSymbols[r.priceRange]}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function showProductDetail(itemId) {
    const item = foodItems.find(f => f.id === itemId);
    if (!item) return;

    const badge = getDietBadge(item);
    const tags = [];
    if (item.veg) tags.push('Vegetarian');
    if (item.vegan) tags.push('Vegan');
    if (item.glutenFree) tags.push('Gluten-Free');
    tags.push(item.category);

    document.getElementById('productDetail').innerHTML = `
        <div class="product-detail">
            <div class="product-detail-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="product-detail-content">
                <span class="diet-badge ${badge.class}">${badge.text}</span>
                <h2>${item.name}</h2>
                <div class="product-tags">
                    ${tags.map(t => `<span class="tag">${t}</span>`).join('')}
                </div>
                <div class="dish-meta" style="margin-bottom: 16px;">
                    <span class="rating"><i class="fas fa-star"></i> ${item.rating}</span>
                    <span>(${item.reviews} reviews)</span>
                    <span>· ${item.restaurant}</span>
                </div>
                <p class="price">${formatPrice(item.price)}</p>
                <p style="color: var(--gray); margin-bottom: 20px;">${item.description}</p>
                
                <div class="product-section">
                    <h4>Ingredients</h4>
                    <ul>
                        ${item.ingredients.map(i => `<li>${i}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="product-section">
                    <h4>Nutritional Info</h4>
                    <p>Calories: ${item.nutrition.calories} | Protein: ${item.nutrition.protein} | 
                       Carbs: ${item.nutrition.carbs} | Fat: ${item.nutrition.fat}</p>
                </div>

                <div class="product-actions">
                    <button class="btn btn-primary" onclick="addToCart(${item.id}); closeModal('productModal')">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button class="btn btn-outline" onclick="toggleWishlist(${item.id})">
                        <i class="fas fa-heart"></i> Wishlist
                    </button>
                </div>

                <div class="reviews-section">
                    <h4>Customer Reviews</h4>
                    ${customerReviews.map(r => `
                        <div class="review-item">
                            <div class="review-header">
                                <strong>${r.name}</strong>
                                <span class="review-rating">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</span>
                            </div>
                            <p>${r.comment}</p>
                            <small style="color: var(--gray);">${r.date}</small>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;

    openModal('productModal');
}

function filterByCategory(category) {
    document.getElementById('menuSearch').value = category;
    currentDietFilter = 'all';
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.diet === 'all');
    });
    renderMenu();
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
}

function filterByRestaurant(restaurantId) {
    const restaurant = restaurants.find(r => r.id === restaurantId);
    if (restaurant) {
        document.getElementById('menuSearch').value = restaurant.name;
        renderMenu();
        document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
    }
}

// ==================== CHECKOUT FUNCTIONS ====================

function updateCheckoutSummary() {
    const checkoutItems = document.getElementById('checkoutItems');
    if (!checkoutItems) return;

    checkoutItems.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <span>${item.name} × ${item.quantity}</span>
            <span>${formatPrice(item.price * item.quantity)}</span>
        </div>
    `).join('');

    document.getElementById('checkoutSubtotal').textContent = formatPrice(getCartSubtotal());
    document.getElementById('checkoutDelivery').textContent = getDeliveryFee() === 0 ? 'FREE' : formatPrice(getDeliveryFee());
    document.getElementById('checkoutTotal').textContent = formatPrice(getCartTotal());

    const discount = getDiscount();
    const discountRow = document.getElementById('checkoutDiscountRow');
    if (discount > 0) {
        discountRow.style.display = 'flex';
        document.getElementById('checkoutDiscount').textContent = `-${formatPrice(discount)}`;
    } else {
        discountRow.style.display = 'none';
    }
}

function placeOrder(e) {
    e.preventDefault();

    if (cart.length === 0) {
        showToast('Your cart is empty');
        return;
    }

    const form = document.getElementById('checkoutForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const deliveryTime = document.querySelector('input[name="deliveryTime"]:checked').value;
    const payment = document.querySelector('input[name="payment"]:checked').value;

    const order = {
        id: `FB${orderCounter++}`,
        items: [...cart],
        subtotal: getCartSubtotal(),
        deliveryFee: getDeliveryFee(),
        discount: getDiscount(),
        total: getCartTotal(),
        address: {
            name: document.getElementById('fullName').value,
            phone: document.getElementById('phone').value,
            street: document.getElementById('address').value,
            city: document.getElementById('city').value,
            pincode: document.getElementById('pincode').value
        },
        deliveryTime: deliveryTime,
        scheduledTime: deliveryTime === 'schedule' ? document.getElementById('scheduleTime').value : null,
        payment: payment,
        status: 'preparing',
        date: new Date().toISOString(),
        userId: currentUser?.email || 'guest'
    };

    orders.unshift(order);
    cart = [];
    appliedCoupon = null;
    saveState();
    updateCartUI();

    document.getElementById('orderIdDisplay').textContent = `#${order.id}`;
    document.getElementById('orderEta').textContent = deliveryTime === 'asap'
        ? 'Estimated delivery: 30-45 minutes'
        : `Scheduled for: ${new Date(order.scheduledTime).toLocaleString()}`;

    openModal('orderSuccessModal');
    form.reset();
}

// ==================== AUTH FUNCTIONS ====================

function login(email, password) {
    const users = JSON.parse(localStorage.getItem('freshbite_users')) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        currentUser = { name: user.name, email: user.email };
        saveState();
        updateAuthUI();
        closeModal('authModal');
        showToast(`Welcome back, ${user.name}!`);
        return true;
    }

    showToast('Invalid email or password');
    return false;
}

function register(name, email, password) {
    const users = JSON.parse(localStorage.getItem('freshbite_users')) || [];

    if (users.find(u => u.email === email)) {
        showToast('Email already registered');
        return false;
    }

    users.push({ name, email, password });
    localStorage.setItem('freshbite_users', JSON.stringify(users));

    currentUser = { name, email };
    saveState();
    updateAuthUI();
    closeModal('authModal');
    showToast(`Welcome to FreshBite, ${name}!`);
    return true;
}

function logout() {
    currentUser = null;
    saveState();
    updateAuthUI();
    showToast('Logged out successfully');
}

function updateAuthUI() {
    const authBtn = document.getElementById('authBtn');
    const accountGuest = document.getElementById('accountGuest');
    const accountDashboard = document.getElementById('accountDashboard');

    if (currentUser) {
        authBtn.textContent = currentUser.name.split(' ')[0];
        authBtn.onclick = () => document.getElementById('account').scrollIntoView({ behavior: 'smooth' });
        accountGuest.style.display = 'none';
        accountDashboard.style.display = 'grid';
        document.getElementById('profileName').textContent = currentUser.name;
        document.getElementById('profileEmail').textContent = currentUser.email;
        document.getElementById('profileAvatar').textContent = currentUser.name.charAt(0).toUpperCase();
        renderOrderHistory();
        renderWishlist();
    } else {
        authBtn.textContent = 'Login';
        authBtn.onclick = () => openModal('authModal');
        accountGuest.style.display = 'block';
        accountDashboard.style.display = 'none';
    }
}

function renderOrderHistory() {
    const container = document.getElementById('orderHistory');
    const userOrders = orders.filter(o => o.userId === currentUser?.email);

    if (userOrders.length === 0) {
        container.innerHTML = '<p style="color: var(--gray);">No orders yet. Start ordering!</p>';
        return;
    }

    container.innerHTML = userOrders.map(order => `
        <div class="order-card">
            <div class="order-header">
                <div>
                    <strong>Order ${order.id}</strong>
                    <p style="color: var(--gray); font-size: 0.9rem;">
                        ${new Date(order.date).toLocaleDateString()} · ${order.items.length} items
                    </p>
                </div>
                <span class="order-status ${order.status.replace(' ', '-')}">${order.status}</span>
            </div>
            <p>${order.items.map(i => i.name).join(', ')}</p>
            <strong style="color: var(--orange);">${formatPrice(order.total)}</strong>
        </div>
    `).join('');
}

function renderWishlist() {
    const container = document.getElementById('wishlistItems');
    if (!container) return;

    const items = foodItems.filter(f => wishlist.includes(f.id));

    if (items.length === 0) {
        container.innerHTML = '<p style="color: var(--gray);">Your wishlist is empty.</p>';
        return;
    }

    container.innerHTML = items.map(item => `
        <div class="wishlist-item">
            <img src="${item.image}" alt="${item.name}">
            <h4>${item.name}</h4>
            <p class="price">${formatPrice(item.price)}</p>
            <button class="btn btn-primary btn-sm" onclick="addToCart(${item.id})">Add to Cart</button>
        </div>
    `).join('');
}

function renderOrderTracking() {
    const container = document.getElementById('orderTracking');
    const latestOrder = orders.find(o => o.userId === currentUser?.email && o.status !== 'delivered');

    if (!latestOrder) {
        container.innerHTML = '<p style="color: var(--gray);">No active orders to track.</p>';
        return;
    }

    const steps = ['Order Placed', 'Preparing', 'On the Way', 'Delivered'];
    const statusIndex = { preparing: 1, 'on-the-way': 2, delivered: 3 };
    const currentStep = statusIndex[latestOrder.status] || 0;

    container.innerHTML = `
        <div class="tracking-card">
            <h4>Order ${latestOrder.id}</h4>
            <p style="color: var(--gray); margin-bottom: 16px;">
                ${latestOrder.items.map(i => i.name).join(', ')}
            </p>
            <div class="tracking-steps">
                ${steps.map((step, i) => `
                    <div class="tracking-step ${i <= currentStep ? (i === currentStep ? 'active' : 'completed') : ''}">
                        <div class="step-icon">${i <= currentStep ? '✓' : i + 1}</div>
                        <span>${step}</span>
                    </div>
                `).join('')}
            </div>
            <p style="text-align: center; color: var(--orange); font-weight: 600;">
                Estimated delivery: 30-45 minutes
            </p>
        </div>
    `;
}

// ==================== EVENT LISTENERS ====================

document.addEventListener('DOMContentLoaded', () => {
    loadState();

    // Render initial content
    renderCategories();
    renderFeaturedDishes();
    renderMenu();
    renderRestaurants();
    updateCartUI();
    updateAuthUI();

    // Navigation
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
    });

    // Menu filters
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentDietFilter = btn.dataset.diet;
            renderMenu();
        });
    });

    document.getElementById('menuSearch').addEventListener('input', renderMenu);

    // Restaurant filters
    ['cuisineFilter', 'ratingFilter', 'priceFilter'].forEach(id => {
        document.getElementById(id).addEventListener('change', renderRestaurants);
    });

    // Cart
    document.getElementById('applyCoupon').addEventListener('click', applyCoupon);
    document.getElementById('proceedCheckout').addEventListener('click', () => {
        document.getElementById('checkout').scrollIntoView({ behavior: 'smooth' });
    });

    // Checkout
    document.getElementById('checkoutForm').addEventListener('submit', placeOrder);

    document.querySelectorAll('input[name="deliveryTime"]').forEach(radio => {
        radio.addEventListener('change', () => {
            document.getElementById('scheduleTimeGroup').style.display =
                radio.value === 'schedule' ? 'block' : 'none';
        });
    });

    document.querySelectorAll('input[name="payment"]').forEach(radio => {
        radio.addEventListener('change', () => {
            const details = document.getElementById('paymentDetails');
            if (radio.value === 'upi') {
                details.style.display = 'block';
                details.innerHTML = `
                    <div class="form-group" style="margin-top: 16px;">
                        <label>UPI ID</label>
                        <input type="text" placeholder="yourname@upi" required>
                    </div>`;
            } else if (radio.value === 'card') {
                details.style.display = 'block';
                details.innerHTML = `
                    <div class="form-row" style="margin-top: 16px;">
                        <div class="form-group">
                            <label>Card Number</label>
                            <input type="text" placeholder="1234 5678 9012 3456" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label>Expiry</label>
                            <input type="text" placeholder="MM/YY" required>
                        </div>
                        <div class="form-group">
                            <label>CVV</label>
                            <input type="text" placeholder="123" required>
                        </div>
                    </div>`;
            } else {
                details.style.display = 'none';
            }
        });
    });

    // Auth
    document.getElementById('authBtn').addEventListener('click', () => openModal('authModal'));
    document.getElementById('accountLoginBtn').addEventListener('click', () => openModal('authModal'));
    document.getElementById('closeAuthModal').addEventListener('click', () => closeModal('authModal'));
    document.getElementById('logoutBtn').addEventListener('click', logout);

    document.querySelectorAll('.auth-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const isLogin = tab.dataset.auth === 'login';
            document.getElementById('loginForm').style.display = isLogin ? 'block' : 'none';
            document.getElementById('registerForm').style.display = isLogin ? 'none' : 'block';
        });
    });

    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        login(
            document.getElementById('loginEmail').value,
            document.getElementById('loginPassword').value
        );
    });

    document.getElementById('registerForm').addEventListener('submit', (e) => {
        e.preventDefault();
        register(
            document.getElementById('registerName').value,
            document.getElementById('registerEmail').value,
            document.getElementById('registerPassword').value
        );
    });

    // Account tabs
    document.querySelectorAll('.account-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.account-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.account-panel').forEach(p => p.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById(`panel-${tab.dataset.tab}`).classList.add('active');
            if (tab.dataset.tab === 'tracking') renderOrderTracking();
        });
    });

    // Modals
    document.getElementById('closeProductModal').addEventListener('click', () => closeModal('productModal'));
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', () => {
            overlay.closest('.modal').classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    document.getElementById('trackOrderBtn').addEventListener('click', () => {
        closeModal('orderSuccessModal');
        document.getElementById('account').scrollIntoView({ behavior: 'smooth' });
        document.querySelector('[data-tab="tracking"]').click();
    });

    document.getElementById('continueShoppingBtn').addEventListener('click', () => {
        closeModal('orderSuccessModal');
        document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
    });

    // Contact form
    document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Message sent successfully! We\'ll get back to you soon.');
        e.target.reset();
    });

    // Saved addresses (demo)
    document.getElementById('savedAddresses').innerHTML = currentUser ? `
        <div class="address-card">
            <strong>Home</strong>
            <p>123 Main Street, Apt 4B<br>Chennai, Tamil Nadu 600001</p>
        </div>
    ` : '';
});