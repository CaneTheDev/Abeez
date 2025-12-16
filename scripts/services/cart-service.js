// Cart Service - Handles all cart-related operations
class CartService {
  constructor() {
    this.storageKey = APP_CONFIG.storage.cartItems;
  }

  // Get all cart items
  getCartItems() {
    const items = localStorage.getItem(this.storageKey);
    return items ? JSON.parse(items) : [];
  }

  // Save cart items
  saveCartItems(items) {
    localStorage.setItem(this.storageKey, JSON.stringify(items));
    this.updateCartCount();
  }

  // Add item to cart
  addToCart(product, quantity = 1) {
    const cartItems = this.getCartItems();
    const existingItemIndex = cartItems.findIndex(item => item.id === product.product_id);

    if (existingItemIndex !== -1) {
      cartItems[existingItemIndex].quantity += quantity;
    } else {
      const cartItem = {
        id: product.product_id,
        name: product.name,
        size: product.size,
        price: product.price,
        imageUrl: productService.getProductImageUrl(product.mainImageUrl, true),
        quantity: quantity
      };
      cartItems.push(cartItem);
    }

    this.saveCartItems(cartItems);
    return cartItems;
  }

  // Update item quantity
  updateQuantity(itemId, change) {
    const cartItems = this.getCartItems();
    const item = cartItems.find(item => item.id === itemId);
    
    if (item) {
      item.quantity += change;
      if (item.quantity <= 0) {
        return this.removeFromCart(itemId);
      }
      this.saveCartItems(cartItems);
    }
    
    return cartItems;
  }

  // Remove item from cart
  removeFromCart(itemId) {
    let cartItems = this.getCartItems();
    cartItems = cartItems.filter(item => item.id !== itemId);
    this.saveCartItems(cartItems);
    return cartItems;
  }

  // Clear cart
  clearCart() {
    localStorage.removeItem(this.storageKey);
    this.updateCartCount();
  }

  // Get cart total
  getCartTotal() {
    const cartItems = this.getCartItems();
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  // Get cart count
  getCartCount() {
    const cartItems = this.getCartItems();
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  }

  // Update cart count badge
  updateCartCount() {
    const cartBadge = document.querySelector('.cart-badge');
    if (cartBadge) {
      cartBadge.textContent = this.getCartCount();
    }
  }

  // Generate WhatsApp quote request message
  generateWhatsAppMessage() {
    const cartItems = this.getCartItems();

    if (cartItems.length === 0) {
      return null;
    }

    let message = `Hello! I would like to request a quote for the following items:\n\n`;
    message += `*QUOTE REQUEST*\n`;
    message += `━━━━━━━━━━━━━━━━━━━━\n\n`;

    cartItems.forEach((item, index) => {
      message += `${index + 1}. *${item.name}*\n`;
      message += `   Size: ${item.size || "N/A"}\n`;
      message += `   Quantity: ${item.quantity}\n\n`;
    });

    message += `━━━━━━━━━━━━━━━━━━━━\n`;
    message += `Total Items: ${cartItems.length}\n`;
    message += `Total Quantity: ${this.getCartCount()}\n\n`;
    message += `Please provide pricing and availability for these items. Thank you!`;
    
    return message;
  }

  // Send quote request to WhatsApp
  sendToWhatsApp() {
    const message = this.generateWhatsAppMessage();
    
    if (!message) {
      alert('Your selection is empty.');
      return false;
    }

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/2347049697710?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    
    // Clear cart after sending
    setTimeout(() => {
      this.clearCart();
      window.location.reload();
    }, 1000);
    
    return true;
  }
}

// Create singleton instance
const cartService = new CartService();

// Expose updateCartCount globally for backward compatibility
window.updateCartCount = () => cartService.updateCartCount();
