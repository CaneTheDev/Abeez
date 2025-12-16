document.addEventListener('DOMContentLoaded', function () {
    const searchIcon = document.querySelector('.search-icon');
    const searchPopUp = document.querySelector('.search-pop-up'); // Select the existing search pop-up

    // Show the search pop-up when the search icon is clicked
    searchIcon.addEventListener('click', function () {
        searchPopUp.classList.add('visible');
    });

    // Hide the search pop-up when the close button is clicked
    document.querySelector('.search-close').addEventListener('click', function () {
        searchPopUp.classList.remove('visible');
    });

    // Hide the search pop-up when clicking outside of it
    document.addEventListener('click', function (event) {
        if (!searchPopUp.contains(event.target) && !searchIcon.contains(event.target)) {
            searchPopUp.classList.remove('visible');
        }
    });

    // Listen for the custom event to open the pop-up when a card is clicked
    document.addEventListener('openSearchPopup', function () {
        searchPopUp.classList.add('visible');
    });

    // Search items based on user input
    const searchInput = document.querySelector('.search-input');
    searchInput.addEventListener('input', function () {
        const query = searchInput.value.toLowerCase();
        if (!query) {
            document.getElementById('search-results').innerHTML = '';
            return;
        }

        const results = productService.searchProducts(query);
        displaySearchResults(results);
    });

    // Display search results
    function displaySearchResults(results) {
        const searchResults = document.getElementById('search-results');
        searchResults.innerHTML = '';

        if (results.length === 0) {
            searchResults.innerHTML = '<p>No items found</p>';
            return;
        }

        results.forEach(product => {
            const resultItem = document.createElement('div');
            resultItem.classList.add('search-result-item');
            resultItem.innerHTML = `
                <img src="${productService.getProductImageUrl(product.mainImageUrl, true)}" 
                     alt="${product.name}"
                     loading="lazy"
                     decoding="async"
                     onerror="this.src='${productService.getProductImageUrl(product.mainImageUrl, false)}'">
                <div>
                    <h4>${product.name}</h4>
                    <p>${productService.formatPrice(product.price)}</p>
                </div>
            `;
            resultItem.addEventListener('click', () => {
                UIHelpers.navigateToItemDetails(product);
            });
            searchResults.appendChild(resultItem);
        });
    }
});
