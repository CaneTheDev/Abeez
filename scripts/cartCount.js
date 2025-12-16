(() => {
    const cartCountElement = document.querySelector('.cart-badge');

    function updateCartCount() {
        const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
        const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

        if (cartCountElement) {
            cartCountElement.textContent = totalItems;
        }
    }

    // Listen for changes to localStorage to detect cart updates across tabs
    window.addEventListener('storage', (event) => {
        if (event.key === 'cartItems') {
            updateCartCount();
        }
    });

    // Refresh cart count on any screen tap (click)
    document.addEventListener('click', () => {
        updateCartCount();
    });

    // Expose the function globally for manual updates if needed
    window.updateCartCount = updateCartCount;

    // Initialize cart count on page load
    updateCartCount();
})();
