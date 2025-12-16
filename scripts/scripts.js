// Main Products Page Script
const productList = document.getElementById('product-list');

// Fetch and display all products
function fetchProducts() {
    try {
        UIHelpers.showLoading('product-list');
        
        // Simulate async loading for better UX
        setTimeout(() => {
            const products = productService.getAllProducts();
            displayProducts(products);
        }, 300);
    } catch (error) {
        UIHelpers.handleError(error, 'Failed to load products. Please refresh the page.');
    }
}

// Fetch and display products by category
function fetchProductsByCategory(category) {
    try {
        UIHelpers.showLoading('product-list');
        
        setTimeout(() => {
            const products = productService.getProductsByCategory(category);
            displayProducts(products);
        }, 300);
    } catch (error) {
        UIHelpers.handleError(error, 'Failed to load category products. Please try again.');
    }
}

// Display products in the grid
function displayProducts(products) {
    try {
        productList.innerHTML = ''; // Clear existing products

        if (products.length === 0) {
            productList.innerHTML = '<p role="status" style="text-align: center; width: 100%; padding: 2rem;">No products found.</p>';
            return;
        }

        products.forEach(product => {
            const productElement = document.createElement('div');
            productElement.classList.add('product-item');
            productElement.setAttribute('role', 'article');
            productElement.setAttribute('aria-label', product.name);
            productElement.innerHTML = UIHelpers.createProductCard(product);

            // Add click handler for navigation to details
            productElement.addEventListener('click', (event) => {
                handleProductClick(product.product_id, event);
            });

            // Add keyboard navigation
            productElement.setAttribute('tabindex', '0');
            productElement.addEventListener('keypress', (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    handleProductClick(product.product_id, event);
                }
            });

            productList.appendChild(productElement);
        });
    } catch (error) {
        UIHelpers.handleError(error, 'Failed to display products.');
    }
}

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    try {
        // Initialize SEO
        if (typeof SEOHelper !== 'undefined') {
            SEOHelper.initHomepage();
        }
        
        fetchProducts();
        cartService.updateCartCount();
        
        // Setup shop now button
        const shopNowBtn = document.querySelector('.shop-now-btn');
        if (shopNowBtn) {
            shopNowBtn.addEventListener('click', () => {
                const shopSection = document.getElementById('product-list');
                if (shopSection) {
                    shopSection.scrollIntoView({ behavior: 'smooth' });
                }
            });
        }
        
        // Setup mobile menu toggle
        const menuButton = document.getElementById('menu-button');
        if (menuButton) {
            menuButton.addEventListener('click', UIHelpers.toggleMobileMenu);
        }
    } catch (error) {
        console.error('Initialization error:', error);
    }
});
