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
    notification.setAttribute('role', 'alert');
    notification.setAttribute('aria-live', 'polite');
    notificationContainer.appendChild(notification);

    // Fade-out effect
    setTimeout(() => {
      notification.classList.add('fade-out');
      setTimeout(() => notification.remove(), APP_CONFIG.ui.notificationFadeOut);
    }, duration);
  },

  // Show loading state
  showLoading(containerId = 'product-list') {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = `
      <div class="loading-container" role="status" aria-live="polite">
        <div class="loading-spinner" aria-hidden="true"></div>
        <p class="loading-text">Loading products...</p>
      </div>
    `;
  },

  // Hide loading state
  hideLoading(containerId = 'product-list') {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const loadingContainer = container.querySelector('.loading-container');
    if (loadingContainer) {
      loadingContainer.remove();
    }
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
        ${isOutOfStock ? '<div class="out-of-stock-badge" aria-label="Out of stock">Out of Stock</div>' : ''}
        <img src="${thumbnailUrl}" 
             data-full-src="${fullUrl}"
             alt="${this.escapeHtml(product.name)}" 
             loading="lazy"
             decoding="async"
             onerror="this.src=this.dataset.fullSrc || 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'200\' height=\'200\'%3E%3Crect fill=\'%23f0f0f0\' width=\'200\' height=\'200\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' text-anchor=\'middle\' dy=\'.3em\' fill=\'%23999\' font-family=\'sans-serif\' font-size=\'14\'%3EImage unavailable%3C/text%3E%3C/svg%3E'">
      </div>
      <div class="product-item-info">
        <h2>${this.escapeHtml(product.name)}</h2>
        <button class="add-item-to-cart-button ${isOutOfStock ? 'disabled' : ''}" 
             ${isOutOfStock ? 'disabled aria-disabled="true"' : `onclick="handleAddToCart(${product.product_id})" aria-label="Add ${this.escapeHtml(product.name)} to cart"`}>
          ${isOutOfStock ? 'Unavailable' : 'Add to Selection'}
        </button>
      </div>
    `;
  },

  // Escape HTML to prevent XSS
  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  },

  // Handle errors gracefully
  handleError(error, userMessage = 'Something went wrong. Please try again.') {
    console.error('Error:', error);
    this.showNotification(userMessage, 3000);
  },

  // Navigate to item details
  navigateToItemDetails(product) {
    // Use SEO-friendly URL with both ID and slug
    window.location.href = productService.getProductUrl(product);
  },
  
  // Get URL parameter
  getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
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
    const body = document.body;
    
    if (navbar) {
      navbar.classList.toggle('active');
      
      // Toggle body scroll
      if (navbar.classList.contains('active')) {
        body.style.overflow = 'hidden';
        
        // Create overlay if it doesn't exist
        if (!document.querySelector('.mobile-menu-overlay')) {
          const overlay = document.createElement('div');
          overlay.classList.add('mobile-menu-overlay', 'active');
          overlay.addEventListener('click', () => {
            UIHelpers.toggleMobileMenu();
          });
          body.appendChild(overlay);
        }
      } else {
        body.style.overflow = '';
        
        // Remove overlay
        const overlay = document.querySelector('.mobile-menu-overlay');
        if (overlay) {
          overlay.remove();
        }
      }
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
