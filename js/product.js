// Product Page Functionality
document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (productId) {
        loadProductDetails(parseInt(productId));
    } else {
        window.location.href = 'index.html';
    }

    setupProductEventListeners();
});

// Load Product Details
function loadProductDetails(productId) {
    const product = getProductById(productId);
    if (!product) {
        window.location.href = 'index.html';
        return;
    }

    // Update page title
    document.title = `${product.name} - ShopHub`;

    // Main image
    const mainImage = document.getElementById('mainProductImage');
    if (mainImage) {
        mainImage.src = product.images[0];
        mainImage.alt = product.name;
    }

    // Thumbnails
    const thumbnailContainer = document.getElementById('thumbnailImages');
    if (thumbnailContainer) {
        thumbnailContainer.innerHTML = '';
        product.images.forEach((image, index) => {
            const thumbnail = document.createElement('div');
            thumbnail.className = `thumbnail ${index === 0 ? 'active' : ''}`;
            thumbnail.innerHTML = `<img src="${image}" alt="${product.name}">`;
            thumbnail.addEventListener('click', function() {
                document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                mainImage.src = image;
            });
            thumbnailContainer.appendChild(thumbnail);
        });
    }

    // Product info
    document.getElementById('productCategory').textContent = product.category;
    document.getElementById('productTitle').textContent = product.name;
    
    // Rating
    const starsContainer = document.getElementById('productStars');
    if (starsContainer) {
        starsContainer.innerHTML = generateStars(product.rating);
    }
    document.getElementById('ratingText').textContent = `${product.rating} (${product.reviews} reviews)`;

    // Price
    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    document.getElementById('currentPrice').textContent = `$${product.price.toFixed(2)}`;
    
    const originalPriceEl = document.getElementById('originalPrice');
    const discountBadgeEl = document.getElementById('discountBadge');
    
    if (product.originalPrice > product.price) {
        originalPriceEl.textContent = `$${product.originalPrice.toFixed(2)}`;
        discountBadgeEl.textContent = `-${discount}% OFF`;
        originalPriceEl.style.display = 'inline';
        discountBadgeEl.style.display = 'inline';
    } else {
        originalPriceEl.style.display = 'none';
        discountBadgeEl.style.display = 'none';
    }

    // Description
    document.getElementById('productDescription').textContent = product.description;
    document.getElementById('fullDescription').textContent = product.fullDescription;

    // Sizes
    const sizeContainer = document.getElementById('sizeOptions');
    if (sizeContainer && product.sizes) {
        sizeContainer.innerHTML = '';
        product.sizes.forEach((size, index) => {
            const sizeOption = document.createElement('div');
            sizeOption.className = `size-option ${index === 0 ? 'active' : ''}`;
            sizeOption.textContent = size;
            sizeOption.addEventListener('click', function() {
                document.querySelectorAll('.size-option').forEach(s => s.classList.remove('active'));
                this.classList.add('active');
            });
            sizeContainer.appendChild(sizeOption);
        });
    }

    // Colors
    const colorContainer = document.getElementById('colorOptions');
    if (colorContainer && product.colors) {
        colorContainer.innerHTML = '';
        product.colors.forEach((color, index) => {
            const colorOption = document.createElement('div');
            colorOption.className = `color-option ${index === 0 ? 'active' : ''}`;
            colorOption.style.backgroundColor = color;
            colorOption.addEventListener('click', function() {
                document.querySelectorAll('.color-option').forEach(c => c.classList.remove('active'));
                this.classList.add('active');
            });
            colorContainer.appendChild(colorOption);
        });
    }

    // Specifications
    const specTable = document.getElementById('specTable');
    if (specTable && product.specifications) {
        specTable.innerHTML = '';
        Object.entries(product.specifications).forEach(([key, value]) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${key}</td>
                <td>${value}</td>
            `;
            specTable.appendChild(row);
        });
    }

    // Reviews
    const reviewsSection = document.getElementById('reviewsSection');
    if (reviewsSection && product.reviews) {
        reviewsSection.innerHTML = '';
        product.reviews.forEach(review => {
            const reviewCard = document.createElement('div');
            reviewCard.className = 'review-card';
            reviewCard.style.cssText = 'padding: 1.5rem; background: #f9fafb; border-radius: 10px; margin-bottom: 1rem;';
            reviewCard.innerHTML = `
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                    <strong>${review.name}</strong>
                    <div class="stars">${generateStars(review.rating)}</div>
                </div>
                <p style="color: #6b7280; margin: 0;">${review.comment}</p>
            `;
            reviewsSection.appendChild(reviewCard);
        });
    }

    // Related Products
    loadRelatedProducts(productId, product.category);

    // Add to cart button
    const addToCartBtn = document.getElementById('addToCartBtn');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function() {
            const quantity = parseInt(document.getElementById('quantity').value);
            addToCart(productId, quantity);
        });
    }

    // Buy now button
    const buyNowBtn = document.getElementById('buyNowBtn');
    if (buyNowBtn) {
        buyNowBtn.addEventListener('click', function() {
            const quantity = parseInt(document.getElementById('quantity').value);
            addToCart(productId, quantity);
            window.location.href = 'cart.html';
        });
    }
}

// Setup Product Event Listeners
function setupProductEventListeners() {
    // Quantity controls
    const decreaseBtn = document.getElementById('decreaseQty');
    const increaseBtn = document.getElementById('increaseQty');
    const quantityInput = document.getElementById('quantity');

    if (decreaseBtn) {
        decreaseBtn.addEventListener('click', function() {
            let qty = parseInt(quantityInput.value);
            if (qty > 1) {
                quantityInput.value = qty - 1;
            }
        });
    }

    if (increaseBtn) {
        increaseBtn.addEventListener('click', function() {
            let qty = parseInt(quantityInput.value);
            if (qty < 10) {
                quantityInput.value = qty + 1;
            }
        });
    }

    // Tab switching
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            
            // Update buttons
            tabButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            // Update panes
            document.querySelectorAll('.tab-pane').forEach(pane => {
                pane.classList.remove('active');
            });
            document.getElementById(tabName).classList.add('active');
        });
    });

    // Wishlist button
    const wishlistBtn = document.getElementById('wishlistBtn');
    if (wishlistBtn) {
        wishlistBtn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            if (icon.classList.contains('far')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                showNotification('Added to wishlist!');
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
                showNotification('Removed from wishlist!');
            }
        });
    }
}

// Load Related Products
function loadRelatedProducts(currentProductId, category) {
    const relatedProducts = getRelatedProducts(currentProductId, category);
    const relatedGrid = document.getElementById('relatedProductsGrid');
    
    if (!relatedGrid || relatedProducts.length === 0) {
        if (relatedGrid) {
            relatedGrid.parentElement.style.display = 'none';
        }
        return;
    }

    relatedGrid.innerHTML = '';
    relatedProducts.forEach(product => {
        const productCard = createProductCard(product);
        relatedGrid.appendChild(productCard);
    });
}

