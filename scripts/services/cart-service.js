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
        imageUrl: productService.getProductThumbnailUrl(product.mainImageUrl),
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

  // Generate WhatsApp order message
  generateWhatsAppMessage() {
    const cartItems = this.getCartItems();
    const total = this.getCartTotal();

    if (cartItems.length === 0) {
      return null;
    }

    const orderDetails = cartItems.map(item => {
      const itemSubtotal = item.price * item.quantity;
      return `${item.name}\t(Size: ${item.size || "N/A"})\t${item.quantity}\t${productService.formatPrice(item.price)}\t${productService.formatPrice(itemSubtotal)}`;
    }).join('\n');

    const message = `Order Details:\n\nProduct\tSize\tQuantity\tPrice\tSubtotal\n${orderDetails}\n\nTotal:\t${productService.formatPrice(total)}`;
    
    return message;
  }

  // Send order to WhatsApp
  sendToWhatsApp() {
    const message = this.generateWhatsAppMessage();
    
    if (!message) {
      alert('Your cart is empty.');
      return false;
    }

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${APP_CONFIG.whatsapp.phoneNumber}?text=${encodedMessage}`;
    
    window.location.href = whatsappUrl;
    
    // Clear cart after sending
    this.clearCart();
    
    return true;
  }
}

// Create singleton instance
const cartService = new CartService();

// Expose updateCartCount globally for backward compatibility
window.updateCartCount = () => cartService.updateCartCount();
