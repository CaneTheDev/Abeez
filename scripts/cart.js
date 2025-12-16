// Cart Page Script
const cartItemsContainer = document.getElementById('cart-items');
const proceedToBuyButton = document.getElementById('proceed-to-buy');

// Display cart items
function displayCartItems() {
    const cartItems = cartService.getCartItems();
    cartItemsContainer.innerHTML = '';

    // Add cart headers
    const headerElement = document.createElement('div');
    headerElement.classList.add('cart-header');
    headerElement.innerHTML = `
        <div>Product</div>
        <div>Quantity</div>
        <div>Price</div>
        <div>Subtotal</div>
    `;
    cartItemsContainer.appendChild(headerElement);

    // Check if cart is empty
    if (cartItems.length === 0) {
        const emptyMessage = document.createElement('div');
        emptyMessage.style.cssText = 'text-align: center; padding: 3rem; width: 100%; grid-column: 1 / -1;';
        emptyMessage.innerHTML = `
            <p style="font-size: 1.2rem; color: #666; margin-bottom: 1rem;">Your cart is empty</p>
            <a href="shop.html" style="color: #333; text-decoration: underline;">Continue Shopping</a>
        `;
        cartItemsContainer.appendChild(emptyMessage);
        updateCartTotal();
        return;
    }

    // Add cart items
    cartItems.forEach((item) => {
        const itemElement = document.createElement('div');
        itemElement.classList.add('cart-item');
        itemElement.innerHTML = `
            <div class="product">
                <img src="${item.imageUrl.replace('/images/', '/images/thumbnails/')}" 
                     alt="${item.name}" 
                     class="product-image"
                     loading="lazy"
                     decoding="async"
                     onerror="this.src='${item.imageUrl}'">
                <div class="product-details">
                    <div class="product-name">${item.name}</div>
                    <div class="product-color">Size: ${item.size || "N/A"}</div>
                    <button class="remove-item" onclick="handleRemoveItem(${item.id})">
                        <span class="remove-item-icon">✖</span>
                        Remove
                    </button>
                </div>
            </div>
            <div class="quantity">
                <button class="quantity-btn" onclick="handleUpdateQuantity(${item.id}, -1)">-</button>
                <span class="quantity-number">${item.quantity}</span>
                <button class="quantity-btn" onclick="handleUpdateQuantity(${item.id}, 1)">+</button>
            </div>
            <div class="price">${productService.formatPrice(item.price)}</div>
            <div class="total">${productService.formatPrice(item.price * item.quantity)}</div>
        `;
        cartItemsContainer.appendChild(itemElement);
    });

    updateCartTotal();
}

// Update cart total display
function updateCartTotal() {
    const subtotalPrice = document.getElementById('subtotal-price');
    const totalAmount = cartService.getCartTotal();
    subtotalPrice.innerText = productService.formatPrice(totalAmount);
}

// Global handlers for inline onclick
function handleUpdateQuantity(itemId, change) {
    cartService.updateQuantity(itemId, change);
    displayCartItems();
}

function handleRemoveItem(itemId) {
    cartService.removeFromCart(itemId);
    displayCartItems();
}

// Handle proceed to buy button
proceedToBuyButton.addEventListener('click', () => {
    const success = cartService.sendToWhatsApp();
    if (success) {
        displayCartItems();
    }
});

// Initialize cart page
document.addEventListener('DOMContentLoaded', () => {
    displayCartItems();
    cartService.updateCartCount();
});
