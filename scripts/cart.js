// Cart Page Script
const cartItemsContainer = document.getElementById('cart-items');
const proceedToBuyButton = document.getElementById('proceed-to-buy');

// Display cart items
function displayCartItems() {
    try {
        const cartItems = cartService.getCartItems();
        cartItemsContainer.innerHTML = '';

        // Add cart headers
        const headerElement = document.createElement('div');
        headerElement.classList.add('cart-header');
        headerElement.setAttribute('role', 'row');
        headerElement.innerHTML = `
            <div role="columnheader">Product</div>
            <div role="columnheader">Quantity</div>
            <div role="columnheader"></div>
        `;
        cartItemsContainer.appendChild(headerElement);

        // Check if cart is empty
        if (cartItems.length === 0) {
            const emptyMessage = document.createElement('div');
            emptyMessage.setAttribute('role', 'status');
            emptyMessage.style.cssText = 'text-align: center; padding: 3rem; width: 100%; grid-column: 1 / -1;';
            emptyMessage.innerHTML = `
                <p style="font-size: 1.2rem; color: #666; margin-bottom: 1rem;">Your selection is empty</p>
                <a href="shop.html" style="color: #333; text-decoration: underline;">Browse Catalog</a>
            `;
            cartItemsContainer.appendChild(emptyMessage);
            return;
        }

        // Add cart items
        cartItems.forEach((item) => {
            const itemElement = document.createElement('div');
            itemElement.classList.add('cart-item');
            itemElement.setAttribute('role', 'row');
            itemElement.innerHTML = `
                <div class="product" role="cell">
                    <img src="${item.imageUrl.replace('/images/', '/images/thumbnails/')}" 
                         alt="${UIHelpers.escapeHtml(item.name)}" 
                         class="product-image"
                         loading="lazy"
                         decoding="async"
                         onerror="this.src='${item.imageUrl}'; this.onerror=null;">
                    <div class="product-details">
                        <div class="product-name">${UIHelpers.escapeHtml(item.name)}</div>
                        <div class="product-color">Size: ${UIHelpers.escapeHtml(item.size || "N/A")}</div>
                    </div>
                </div>
                <div class="quantity-wrapper">
                    <div class="quantity" role="cell">
                        <button class="quantity-btn" onclick="handleUpdateQuantity(${item.id}, -1)" aria-label="Decrease quantity">-</button>
                        <span class="quantity-number" aria-label="Quantity">${item.quantity}</span>
                        <button class="quantity-btn" onclick="handleUpdateQuantity(${item.id}, 1)" aria-label="Increase quantity">+</button>
                    </div>
                    <div class="remove-column" role="cell">
                        <button class="remove-item" onclick="handleRemoveItem(${item.id})" aria-label="Remove ${UIHelpers.escapeHtml(item.name)} from cart" title="Remove item">
                            <i class="fas fa-trash-alt"></i>
                        </button>
                    </div>
                </div>
            `;
            cartItemsContainer.appendChild(itemElement);
        });
    } catch (error) {
        UIHelpers.handleError(error, 'Failed to display cart items.');
    }
}

// Global handlers for inline onclick
function handleUpdateQuantity(itemId, change) {
    try {
        cartService.updateQuantity(itemId, change);
        displayCartItems();
    } catch (error) {
        UIHelpers.handleError(error, 'Failed to update quantity.');
    }
}

function handleRemoveItem(itemId) {
    try {
        cartService.removeFromCart(itemId);
        displayCartItems();
        UIHelpers.showNotification('Item removed from cart');
    } catch (error) {
        UIHelpers.handleError(error, 'Failed to remove item.');
    }
}

// Handle proceed to buy button
proceedToBuyButton.addEventListener('click', () => {
    try {
        const success = cartService.sendToWhatsApp();
        if (success) {
            displayCartItems();
        }
    } catch (error) {
        UIHelpers.handleError(error, 'Failed to send quote request.');
    }
});

// Initialize cart page
document.addEventListener('DOMContentLoaded', () => {
    try {
        // Initialize SEO
        if (typeof SEOHelper !== 'undefined') {
            SEOHelper.initCartPage();
        }
        
        displayCartItems();
        cartService.updateCartCount();
        
        // Setup mobile menu toggle
        const menuButton = document.getElementById('menu-button');
        if (menuButton) {
            menuButton.addEventListener('click', UIHelpers.toggleMobileMenu);
        }
    } catch (error) {
        UIHelpers.handleError(error, 'Failed to initialize cart page.');
    }
});
