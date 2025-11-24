// Cart Page Functionality
document.addEventListener('DOMContentLoaded', function() {
    loadCartItems();
    setupCartEventListeners();
});

// Load Cart Items
function loadCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    const cartSummary = document.getElementById('cartSummary');
    
    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        emptyCart.style.display = 'block';
        cartSummary.style.display = 'none';
        return;
    }

    emptyCart.style.display = 'none';
    cartSummary.style.display = 'block';

    cartItemsContainer.innerHTML = '';
    
    cart.forEach(item => {
        const product = getProductById(item.id);
        if (!product) return;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image" onerror="this.src='https://via.placeholder.com/150'">
            <div class="cart-item-info">
                <h3 class="cart-item-name">${item.name}</h3>
                <p class="cart-item-details">Category: ${product.category}</p>
                <div class="product-price">
                    <span class="current-price">$${item.price.toFixed(2)}</span>
                </div>
                <div class="cart-item-actions">
                    <div class="quantity-selector">
                        <button class="qty-btn minus" onclick="updateCartQuantity(${item.id}, -1)">-</button>
                        <input type="number" value="${item.quantity}" min="1" max="10" onchange="updateCartQuantityInput(${item.id}, this.value)">
                        <button class="qty-btn plus" onclick="updateCartQuantity(${item.id}, 1)">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i> Remove
                    </button>
                </div>
            </div>
        `;
        cartItemsContainer.appendChild(cartItem);
    });

    updateCartSummary();
}

// Update Cart Quantity
function updateCartQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else if (item.quantity > 10) {
        item.quantity = 10;
    } else {
        saveCart();
        loadCartItems();
        updateCartCount();
    }
}

// Update Cart Quantity from Input
function updateCartQuantityInput(productId, value) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    const quantity = parseInt(value);
    if (quantity >= 1 && quantity <= 10) {
        item.quantity = quantity;
        saveCart();
        loadCartItems();
        updateCartCount();
    } else {
        loadCartItems(); // Reset to current value
    }
}

// Update Cart Summary
function updateCartSummary() {
    const subtotal = getCartTotal();
    const shipping = subtotal >= 50 ? 0 : 10;
    const tax = subtotal * 0.1; // 10% tax
    const total = subtotal + shipping + tax;

    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;

    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.disabled = cart.length === 0;
    }
}

// Setup Cart Event Listeners
function setupCartEventListeners() {
    // Checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            alert('Thank you for your order! This is a demo site.');
            // In a real application, you would redirect to checkout page
        });
    }

    // Coupon code
    const applyCouponBtn = document.getElementById('applyCoupon');
    if (applyCouponBtn) {
        applyCouponBtn.addEventListener('click', function() {
            const couponCode = document.getElementById('couponCode').value.trim().toUpperCase();
            if (couponCode === 'SAVE10') {
                alert('Coupon applied! 10% discount will be applied at checkout.');
            } else if (couponCode === 'WELCOME20') {
                alert('Coupon applied! 20% discount will be applied at checkout.');
            } else {
                alert('Invalid coupon code. Try SAVE10 or WELCOME20');
            }
        });
    }
}

