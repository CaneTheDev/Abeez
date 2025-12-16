// Product Service - Handles all product-related operations
class ProductService {
  constructor() {
    this.products = PRODUCTS_DATA || [];
  }

  // Get all products
  getAllProducts() {
    return [...this.products];
  }

  // Get product by ID
  getProductById(id) {
    return this.products.find(product => product.product_id === parseInt(id));
  }

  // Get product by slug
  getProductBySlug(slug) {
    return this.products.find(product => product.slug === slug);
  }

  // Get product by ID or slug
  getProduct(identifier) {
    // Try by ID first
    const byId = this.getProductById(identifier);
    if (byId) return byId;
    
    // Try by slug
    return this.getProductBySlug(identifier);
  }

  // Get products by category
  getProductsByCategory(category) {
    return this.products.filter(product => 
      product.category.toLowerCase() === category.toLowerCase()
    );
  }

  // Search products by name
  searchProducts(query) {
    const searchTerm = query.toLowerCase();
    return this.products.filter(product => 
      product.name.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm)
    );
  }

  // Get available products only
  getAvailableProducts() {
    return this.products.filter(product => product.availability === true);
  }

  // Get product image URL
  getProductImageUrl(imageUrl, useThumbnail = false) {
    // Convert path from "bedspreads/image.webp" to proper folder structure
    const parts = imageUrl.split('/');
    
    if (parts.length === 2) {
      const [category, filename] = parts;
      
      if (useThumbnail) {
        // Use thumbnail version for browsing (smaller, faster)
        return `${APP_CONFIG.images.basePath}${category}/thumbnails/${filename}`;
      } else {
        // Use full quality for detail views
        return `${APP_CONFIG.images.basePath}${category}/full/${filename}`;
      }
    }
    
    // Fallback for unexpected format
    return `${APP_CONFIG.images.basePath}${imageUrl}`;
  }

  // Format product price
  formatPrice(price) {
    return `${APP_CONFIG.store.currency}${parseFloat(price).toLocaleString('en-NG')}`;
  }

  // Generate SEO-friendly product URL
  getProductUrl(product) {
    if (!product) return 'shop.html';
    
    // Create URL with both ID and slug for best compatibility and SEO
    return `item.html?id=${product.product_id}&name=${product.slug}`;
  }

  // Generate slug from product name (utility function)
  generateSlug(name) {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')  // Replace non-alphanumeric with hyphens
      .replace(/^-+|-+$/g, '');      // Remove leading/trailing hyphens
  }
}

// Create singleton instance
const productService = new ProductService();
