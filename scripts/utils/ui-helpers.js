// UI Helper Functions
const UIHelpers = {
  // Show notification
  showNotification(message, duration = APP_CONFIG.ui.notificationDuration) {
    const notificationContainer = document.getElementById('notification-container');
    
    if (!notificationContainer) {
      console.warn('Notification container not found');
      return;
    }

    const notification = document.createElement('div');
    notification.textContent = message;
    notification.classList.add('notification');
    notificationContainer.appendChild(notification);

    // Fade-out effect
    setTimeout(() => {
      notification.classList.add('fade-out');
      setTimeout(() => notification.remove(), APP_CONFIG.ui.notificationFadeOut);
    }, duration);
  },

  // Format currency
  formatCurrency(amount) {
    return `${APP_CONFIG.store.currency}${parseFloat(amount).toLocaleString('en-NG')}`;
  },

  // Create product card HTML with lazy loading and thumbnail
  createProductCard(product) {
    // Use thumbnail for product cards (browsing)
    const thumbnailUrl = productService.getProductImageUrl(product.mainImageUrl, true);
    // Full quality URL for fallback
    const fullUrl = productService.getProductImageUrl(product.mainImageUrl, false);
    const isOutOfStock = !product.availability;

    return `
      <div class="product-item-image">
        ${isOutOfStock ? '<div class="out-of-stock-badge">Out of Stock</div>' : ''}
        <img src="${thumbnailUrl}" 
             data-full-src="${fullUrl}"
             alt="${product.name}" 
             loading="lazy"
             decoding="async"
             onerror="this.src=this.dataset.fullSrc">
      </div>
      <div class="product-item-info">
        <h2>${product.name}</h2>
        <div class="product-item-price">${productService.formatPrice(product.price)}</div>
        <div class="add-item-to-cart-button ${isOutOfStock ? 'disabled' : ''}" 
             ${isOutOfStock ? 'disabled' : `onclick="handleAddToCart(${product.product_id})"`}>
          ${isOutOfStock ? 'Unavailable' : 'Add to Cart'}
        </div>
      </div>
    `;
  },

  // Navigate to item details
  navigateToItemDetails(product) {
    const itemDetails = {
      id: product.product_id,
      name: product.name,
      description: product.description,
      price: product.price,
      size: product.size,
      mainImageUrl: product.mainImageUrl,
      auxiliaryImages: product.auxiliaryImages,
      availability: product.availability
    };
    
    localStorage.setItem(APP_CONFIG.storage.itemDetails, JSON.stringify(itemDetails));
    window.location.href = 'item.html';
  },

  // Preload full quality image on hover (optional performance enhancement)
  preloadFullImage(thumbnailElement) {
    const fullSrc = thumbnailElement.dataset.fullSrc;
    if (fullSrc && !thumbnailElement.dataset.preloaded) {
      const img = new Image();
      img.src = fullSrc;
      thumbnailElement.dataset.preloaded = 'true';
    }
  },

  // Scroll to top smoothly
  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  // Toggle mobile menu
  toggleMobileMenu() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      navbar.classList.toggle('active');
    }
  }
};

// Global helper functions for inline onclick handlers
function handleAddToCart(productId) {
  const product = productService.getProductById(productId);
  if (product && product.availability) {
    cartService.addToCart(product, 1);
    UIHelpers.showNotification(`${product.name} added to cart!`);
  }
}

function handleProductClick(productId, event) {
  // Don't navigate if clicking the add to cart button
  if (event.target.classList.contains('add-item-to-cart-button')) {
    return;
  }
  
  const product = productService.getProductById(productId);
  if (product) {
    UIHelpers.navigateToItemDetails(product);
  }
}
