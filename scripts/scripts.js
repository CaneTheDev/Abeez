// Main Products Page Script
const productList = document.getElementById('product-list');

// Fetch and display all products
function fetchProducts() {
    const products = productService.getAllProducts();
    displayProducts(products);
}

// Fetch and display products by category
function fetchProductsByCategory(category) {
    const products = productService.getProductsByCategory(category);
    displayProducts(products);
}

// Display products in the grid
function displayProducts(products) {
    productList.innerHTML = ''; // Clear existing products

    if (products.length === 0) {
        productList.innerHTML = '<p style="text-align: center; width: 100%; padding: 2rem;">No products found.</p>';
        return;
    }

    products.forEach(product => {
        const productElement = document.createElement('div');
        productElement.classList.add('product-item');
        productElement.innerHTML = UIHelpers.createProductCard(product);

        // Add click handler for navigation to details
        productElement.addEventListener('click', (event) => {
            handleProductClick(product.product_id, event);
        });

        productList.appendChild(productElement);
    });
}

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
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
});
